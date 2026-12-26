"""Post-selection sensitivity. Conjugate the three matrices by each common
basis permutation. Keep every query vector, margin, grid and ranking rule fixed.
"""
from pathlib import Path
import runpy,contextlib,io,json
from itertools import permutations,product
from fractions import Fraction as F
here=Path(__file__).resolve().parent
with contextlib.redirect_stdout(io.StringIO()):
    tests=runpy.run_path(str(here/'target-check.py'))
folder=here.parents[1]/'output/v5/targeted'
d=json.loads((folder/'directions.json').read_text())
panels=[]
for grid in ('domain','stress'):
    for p in d['probes']:
        axes=p[grid]
        pts=[dict(zip(axes,map(F,vs))) for vs in product(*axes.values())]
        panels.append((tests[p['id'].lower()],pts))
table=[]
for perm in permutations(range(3)):
    rows=[]
    for label,M in zip('ABC',tests['matrices']):
        S=[[M[i][j] for j in perm] for i in perm]
        rates=[]
        for f,pts in panels:
            failures=sum(any(a<=b for a,b in f(S,**p)) for p in pts)
            rates.append(F(failures,len(pts)))
        rows.append((max(rates),sum(rates)/len(rates),label))
    ranked=[dict(id=c,worst=str(a),mean=str(b)) for a,b,c in sorted(rows)]
    best=[c for a,b,c in rows if (a,b)==min(rows)[:2]]
    table.append(dict(order=''.join(str(i+1) for i in perm),shortlist=best,ranking=ranked))
assert table[0]['ranking']==json.loads((folder/'scores.json').read_text())['ranking']
result=folder.parent/'coordinate-sensitivity.json'
if result.exists():assert json.loads(result.read_text())==table
else:result.write_text(json.dumps(table,indent=2)+'\n')
print([(row['order'],row['shortlist'],row['ranking'][0]['worst']) for row in table])
