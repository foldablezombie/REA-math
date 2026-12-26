"""Reconstruct the three negative-branch probes from the matrices.
Cross-check cancellation by interval intersection rather than determinant tests.
"""
import runpy,json,math
from pathlib import Path
from fractions import Fraction as F
samples=runpy.run_path(str(Path(__file__).with_name('matrix-check.py')))['samples']
matrices=[[[0,1,1],[1,0,0],[0,1,0]],[[1,1,-1],[1,-1,-1],[1,1,0]],[[1,-1,1],[1,-1,1],[1,-1,0]]]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def apply(M,x):return [dot(z,x) for z in M]
def norm(v):return dot(v,v)
def line(M,t,w,eps):
    u=apply(M,[1,t,0]);v=apply(M,[0,w,0])
    det=[u[1]-t*u[0]+w*v[0],v[1]-t*v[0]-w*u[0]]
    return norm(det),eps**2*norm([1,t,w])**2
def cancel(M,t,R,e):
    q=apply(M,[1,t,0]);w=apply(M,q)
    a,b=q[1]-t*q[0],q[2]
    c,d=w[1]-t*w[0],w[2]
    lo,hi=-R,R
    for k,m in [(a,b),(c,d)]:
        if m==0:
            if abs(k)>e:lo,hi=1,0
        else:
            x,y=sorted([(-e-k)/m,(e-k)/m])
            lo,hi=max(lo,x),min(hi,y)
    value=max(abs(a)-R*abs(b)-e,abs(c)-R*abs(d)-e,abs(a*d-b*c)-e*(abs(b)+abs(d)))
    assert (value>0)==(lo>hi)
    return value,0
def cross(a,b):
    return [a[i-2]*b[i-1]-a[i-1]*b[i-2] for i in range(3)]
def tail(M,t,z,r,h):
    p=[1,t,z];q=apply(M,p);w=apply(M,q)
    assert sum(map(norm,M))<9
    cof=sum(norm(cross(a,b)) for a,b in [(p,q),(q,w),(w,p)])
    err=r*r+2*(h*h*norm(p)+(3*r)**2)+3*(9*h*h*norm(p)+h*h*norm(q)+(9*r)**2)
    return dot(p,cross(q,w))**2,4*cof*err
def tight(M,t,z,r,h):
    # Rigorous enclosing intervals for the two square roots in the tighter error bound.
    v=[1,t,z];q=apply(M,v);w=apply(M,q)
    lhs=dot(v,cross(q,w))**2
    if not lhs:return True
    cof=sum(norm(cross(a,b)) for a,b in [(v,q),(q,w),(w,v)])
    def bounds(x):
        d=10**20
        a=math.isqrt(x.numerator*d*d//x.denominator)
        return F(a,d),F(a if a*a*x.denominator==x.numerator*d*d else a+1,d)
    def rhs(p,q):
        return 4*cof*(r**2+(h*p+3*r)**2+(3*h*p+h*q+9*r)**2)
    lo,hi=[rhs(p,q) for p,q in zip(bounds(norm(v)),bounds(norm(q)))]
    assert lhs<=lo or lhs>hi
    return lhs<=lo
counts={};losses=[]
for name,grid in samples('sides/refute'):
    if name=='Tail':losses.append([0]*3)
    for sample in grid:
        pt={k:F(v) for k,v in sample['point'].items()}
        rows=[{'Line':line,'Cancel':cancel,'Tail':tail}[name](M,**pt) for M in matrices]
        expected=[(F(row[0][0]),F(row[0][1])) for row in sample['rows']]
        assert rows==expected,(name,pt,rows,expected)
        if name=='Tail':
            for j,M in enumerate(matrices):losses[-1][j]+=tight(M,**pt)
        counts[name]=counts.get(name,0)+len(rows)
assert losses==[[64,49,70],[42,36,63]],losses
print(json.dumps({'checks':counts,'total':sum(counts.values()),'tighterTailFailures':losses}))
