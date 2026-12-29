"""Independent mathematical implementation for the four registered ISP models."""
from fractions import Fraction as Q
from collections import Counter
import json,sys

def dot(x,y):
    return sum(a*b for a,b in zip(x,y))

def mv(m,x):
    return tuple(dot(row,x) for row in m)

basis=[(1,0,0),(0,1,0),(0,0,1)]
def generates(m,x):
    # Row reduction on x, Mx, M²x without the recorded determinant expressions
    rows=[list(map(Q,y)) for y in (x,mv(m,x),mv(m,mv(m,x)))]
    for i in range(3):
        j=next((j for j in range(i,3) if rows[j][i]),None)
        if j is None:return False
        rows[i],rows[j]=rows[j],rows[i]
        for k in range(i+1,3):
            factor=rows[k][i]/rows[i][i]
            rows[k]=[v-factor*w for v,w in zip(rows[k],rows[i])]
    return True

def checks(name,a,b,t=None):
    if name=='orbit3':
        x=(1-a*a-b*b,a,b)
        for p,q in [(0,0),(0,1),(1,0)]:
            m=[(0,p,q),(1,0,p),(0,1,0)]
            yield [generates(m,x),generates(list(zip(*m)),x)]
    elif name=='chain3':
        for h,r in [(0,0),(t,t),(t,0)]:
            m=[(0,0,r),(h,0,0),(0,h,0)]
            def twice(x):return mv(m,mv(m,x))
            yield [all(dot(mv(m,x),mv(m,x))<=t*t for x in basis),generates(m,basis[0]),
                   all(not any(mv(m,twice(x))) for x in basis),dot(twice((1,a,0)),(b,0,1))!=0]
    elif name=='sign_split':
        for c,d,f in [((a+b)/2,0,0),(0,(b-a)/2,(a+b)/2),((a+b)/2,(b-a)/2,0)]:
            y=[c*s*s+d*s+f for s in (-1,0,1)]
            yield [y[0]==a,y[2]==b,y[1]==0,all(abs(v)<=1 for v in y)]
    else:
        assert name=='fiber_budget'
        errors=[(a/16,b/16)]+[((4-a)/32,(4-b)/32)]*3
        for i in range(2):assert sum(x[i]**2 for x in errors)<=Q(1,16)
        truth=[int(max(e,f)<Q(1,4)) for e,f in errors]
        for loss in [lambda e,f:4*(e+f),lambda e,f:8*(e*e+f*f),lambda e,f:16*(e*e+f*f)]:
            lower=[1-loss(e,f) for e,f in errors]
            yield [lower[0]<=truth[0],all(a<=b for a,b in zip(lower[1:],truth[1:])),sum(lower)/4>=Q(1,2)]

count=Counter()
for raw in sys.stdin:
    x=json.loads(raw)
    rows=list(checks(x['id'],**{k:Q(v) for k,v in x['point'].items()}))
    assert x['bits']==rows,(x,rows)
    count[x['id']]+=sum(map(len,rows))
assert sum(count.values())==903
print(json.dumps(count))
