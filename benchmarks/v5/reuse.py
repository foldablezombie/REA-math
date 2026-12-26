"""Bind the saved Lean trace to byte-identical modules. Do not claim a new compilation."""
import json, hashlib, sys, subprocess
from pathlib import Path
home=Path(__file__).resolve().parents[2]
old=home/'output/v4/isp'
new=home/'output/v5'/(sys.argv[1] if len(sys.argv)>1 else 'isp')
def read(p): return json.loads(p.read_text())
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
graph=read(new/'graph.json')
prior=read(old/'lean-check.json')
assert graph==read(old/'graph.json')
assert sha(new/'graph.json')==prior['graph']==read(new/'input.json')['graph']
assert prior['script']==hashlib.sha256(subprocess.check_output([sys.executable,str(Path(__file__).with_name('combined.py'))])).hexdigest()
for m in graph['modules']:
    f=m['file']
    assert sha(old/'src'/f)==sha(new/'src'/f)==m['sha256']
for f in ['lean-toolchain','lakefile.toml','lake-manifest.json']:
    assert sha(old/'src'/f)==sha(new/'src'/f)
log=(old/'lean-trace.log').read_text().splitlines()
assert not any('error:' in line for line in log)
edges=dict(json.loads(x[9:]) for x in log if x.startswith('RTP-EDGE '))
assert edges==prior['dependencies']
assert [json.loads(x[7:]) for x in log if x.startswith('RTP-AX ')]==[prior['axioms']]
cited={a['name'] for item in read(new/'evidence.json')['evidence'] for a in item['anchors']}
report={**prior,'mode':'REUSED 4.0 single-file trace, identical stripped inputs and generated Lean file, no new project build',
        'reference':'../../v4/isp/lean-check.json','referenceHash':sha(old/'lean-check.json'),
        'traceHash':sha(old/'lean-trace.log'),'cited':len(cited),'citedOutsideTrace':sorted(cited-edges.keys())}
print('Cited',report['cited'],'outside',report['citedOutsideTrace'])
out=new/'lean-check.json'
if out.exists(): assert read(out)==report
else: out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
