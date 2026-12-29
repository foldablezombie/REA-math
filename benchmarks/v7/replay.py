"""Independent checks on the fixed v7 ISP examples, without parsing the proposed formula strings."""
from fractions import Fraction as Q
from itertools import product
from pathlib import Path
import json,sys
def mv(A,x):
    return [sum(a*b for a,b in zip(r,x)) for r in A]
def dot(x,y):
    return sum(a*b for a,b in zip(x,y))
def endpoint_reach(a,b,d):
    x,w=[1,a,b],[-b-a*d,d,1]
    assert dot(x,w)==0 and dot(x,x)<=4 and dot(w,w)<=4
    S=[[0,0,0],[1,0,0],[0,1,0]]
    R=list(zip(*S))
    B=[[0,1,0],[1,0,1],[0,1,0]]
    C=[[0,0,1],[1,0,0],[0,1,0]]
    for A,m,n in [(S,1,1),(R,1,1),(B,2,4),(C,1,1)]:
        y=mv(A,mv(A,x))
        signal=max(abs(dot(y,w))/m,abs(dot(mv(A,y),w))/n)
        yield [signal>0,signal>=Q(1,2)]
def multiplier_product(n,r):
    # Convolve in the variable Y = X^2. Resolve moduli via the discriminant.
    for A,B in [(0,0),(1/n,0),(1/n,1/n),(1/n,(n+1)/(2*n*n))]:
        p,q,s=1,-1,0
        for _ in range(int(n)):
            p,q,s=p,q+p*A,s+q*A+p*B
        if A*A>=4*B:
            assert B==0
            fits=A<=r*r
        else:
            fits=B<=r**4
        yield [q==0,s==0,fits]
def limit_margin(m,L):
    for j,h in enumerate([Q(1,2),Q(1,4),Q(1,2),Q(1,4)]):
        step=[Q(1,384),1/(384*L),m/(384*L),m/(384*L)][j]
        terms=[]
        for i in range(8):
            terms.append(24*L*step*2**i)
            step*=h
        converges=terms[1]<terms[0]
        yield [terms[0]<m/2,sum(terms)<m/2,converges,converges and terms[0]/(1-terms[1]/terms[0])<=m/4]
checks={f.__name__:f for f in [endpoint_reach,multiplier_product,limit_margin]}
counts={k:0 for k in checks}
for line in sys.stdin:
    row=json.loads(line)
    k=row['id']
    bits=list(checks[k](**{name:Q(x) for name,x in row['point'].items()}))
    assert row['bits']==bits,(row,bits)
    counts[k]+=sum(map(len,bits))
assert counts=={'endpoint_reach':360,'multiplier_product':288,'limit_margin':256}
lab=json.loads((Path(__file__).resolve().parents[2]/'output/v7/isp/lab.json').read_text())
assert [x['d'] for x in lab['cases']]==list(range(2,9))
for case in lab['cases']:
    d=case['d']
    for k,segments in [('diag',[1]*d),('shift',[d]),('split',[d//2,d-d//2])]:
        x=case[k]
        groups=[i for i,n in enumerate(segments) for _ in range(n)]
        grid=[[j-i if i<=j and groups[i]==groups[j] else None for j in range(d)] for i in range(d)]
        assert grid==x['paths']
        assert x['reached']==sum(n*(n+1)//2 for n in segments)
        ends=[sum(segments[:i+1]) for i in range(len(segments))]
        masks=sorted(sum((2**m-1)<<(end-m) for end,m in zip(ends,ms)) for ms in product(*(range(n+1) for n in segments)))
        assert x['closed']==masks and len(masks)==x['count']
    for t in (Q(1,2),Q(1,4),Q(1,8)):
        # Verify the two relevant matrix entries and T^d = t I on all basis vectors.
        for j in range(d):
            v=[int(i==j) for i in range(d)]
            y=v
            for r in range(d):
                if j==0:assert y[1]==int(r==1)
                if j==d-1:assert y[0]==t*int(r==1)
                y=[t*y[-1],*y[:-1]]
            assert y==[t*z for z in v]
print(json.dumps(counts))
