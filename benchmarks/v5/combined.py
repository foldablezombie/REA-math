"""Emit the same declaration bodies as one Lean file for low-memory testing of this pinned snapshot."""
from pathlib import Path
from hashlib import sha256
import json,re,sys
here=Path(__file__).resolve().parents[2]
case=here/'output/v5/isp'
g=json.loads((case/'graph.json').read_text())
mods={x['file']:x for x in g['modules']}
seen=set()
blocks=['import Mathlib','set_option autoImplicit false']
def load(k):
    if k in seen:return
    seen.add(k)
    m=mods[k]
    for dep in m['local']:load(dep)
    raw=(case/'src'/k).read_bytes()
    assert sha256(raw).hexdigest()==m['sha256']
    body=re.sub(r'^import [^\n]+$', '', raw.decode(),flags=re.M)
    blocks.append('section\n'+body+'\n'+'end\n'*(1+body.count('\nnoncomputable section\n')))
load(g['entry'])
assert len(seen)==13
blocks.append('#print axioms Solution.not_ISP')
trace=(here/'rea-lean4/scripts/trace.lean').read_text().replace('import Lean','').replace('TARGET_HERE',g['target'])
trace=trace.replace('let modules : Array String := #[] -- modules here','').replace('| none => false','| none => true').replace('| some idx => modules.contains env.header.moduleNames[idx.toNat]!.toString','| some _ => false')
blocks.append(trace)
print('\n'.join(blocks))
