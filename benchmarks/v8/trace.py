"""Rebuild the merged 13-module ISP proof in the pinned Lake environment.
--check replays the saved output without claiming to run Lean.
"""
import json, hashlib, sys, subprocess
from pathlib import Path
home=Path(__file__).resolve().parents[2]
case=home/'output/v8/isp'
def sha(b):return hashlib.sha256(b).hexdigest()
def check(proof,log,version):
    graph=(case/'graph.json').read_bytes()
    target=json.loads(graph)['target']
    lines=log.decode().splitlines()
    assert not any('error:' in line or 'sorryAx' in line for line in lines)
    edges=dict(json.loads(x[9:]) for x in lines if x.startswith('RTP-EDGE '))
    ax,=[json.loads(x[7:]) for x in lines if x.startswith('RTP-AX ')]
    assert target in edges and set(ax)=={'propext','Classical.choice','Quot.sound'}
    assert all(r in edges for deps in edges.values() for r in deps)
    assert any("'"+target+"' depends on axioms:" in x for x in lines)
    return {'target':target,'graph':sha(graph),'version':version,'sourceMode':'stripped',
        'mode':'Combined modules, Mathlib import and per-file sections. No proof of the prose.',
        'script':sha(proof),'traceHash':sha(log),'axioms':ax,'additionalAxioms':[],
        'reachableDeclarations':sum(n['name'] in edges for n in json.loads(graph)['nodes']),
        'dependencies':edges}
proof=subprocess.check_output([sys.executable,str(Path(__file__).with_name('combined.py'))])
for f in ['lean-toolchain','lake-manifest.json','lakefile.toml']:
    assert (case/'src'/f).read_bytes()==(home/'output/v7/isp/src'/f).read_bytes()
dest=case/'lean-check.json'
raw=case/'lean-trace.log'
if sys.argv[1:]==['--check']:
    record=json.loads(dest.read_text())
    assert check(proof,raw.read_bytes(),record['version'])==record
else:
    if len(sys.argv)==3 and sys.argv[1]=='--import-log':
        log=Path(sys.argv[2]).read_bytes()
    else:
        log=subprocess.check_output(['lake','env','lean','-j','2','--stdin'],input=proof,cwd=case/'src',stderr=subprocess.STDOUT)
    version=subprocess.check_output(['lean','--version'],cwd=case/'src',text=True).strip()
    assert '4.34.1' in version
    record=check(proof,log,version)
    if dest.exists():
        assert json.loads(dest.read_text())==record and raw.read_bytes()==log
    else:
        with raw.open('xb') as f:f.write(log)
        with dest.open('x') as f:json.dump(record,f,ensure_ascii=False,indent=2)
print(record['version'],record['reachableDeclarations'],record['axioms'])
