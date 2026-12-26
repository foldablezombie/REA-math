"""Independently reconstruct Head, Span, Tail via the displayed rational matrices."""
from fractions import Fraction as F
from pathlib import Path
import runpy,json
samples=runpy.run_path(str(Path(__file__).with_name('matrix-check.py')))['samples']
matrices=[[[0,0,1],[F(4,5),0,0],[0,F(3,5),0]],
          [[F(-1,2),0,F(1,2)],[0,F(1,2),F(1,2)],[F(1,2),F(-1,2),0]],
          [[0,F(1,5),0],[F(4,5),0,F(3,5)],[0,F(4,5),0]]]
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def norm(x):return dot(x,x)
def apply(M,v):return [dot(row,v) for row in M]
def head(M,a,b,h):
    re,im=[1,a,0],[0,b,0]
    yr,yi=[-a,1,0],[-b,0,0]
    bounds=(h*(norm(re)+norm(im)))**2
    vals=[]
    for i in range(2):
        re,im=apply(M,re),apply(M,im)
        vals.append((dot(yr,re)-dot(yi,im))**2+(dot(yr,im)+dot(yi,re))**2)
    return [(max(vals),bounds)]
def span(M,t,z,h):
    x=[1,t,z];s=apply(M,x);ss=apply(M,s)
    basis=[[-t,1,0],[-z,0,1]]
    def gram(v,w):
        return dot(s,v)*dot(s,w)+dot(ss,v)*dot(ss,w)-h*h*norm(x)*dot(v,w)
    a,b=[ [gram(v,w) for v in basis] for w in basis ]
    return [(a[0],0),(a[0]*b[1]-a[1]*b[0],0)]
def tail(M,s,t,r):
    x,y=[s,t,0],[-t,s,0];L=norm(x)
    a=apply(M,x);b=apply(zip(*M),y)
    u,v=dot(y,a)/L,dot(b,a)/L
    f,g=1-norm(a)/L,1-norm(b)/L
    assert min(f,g)>=0
    return [(max(max(0,abs(u)-r*r)**2-2*r*r*(f+g),max(0,abs(v)-2*r-r*r)**2-f*g),0)]
counts={}
for name,grid in samples('targeted'):
    for sample in grid:
        point={k:F(v) for k,v in sample['point'].items()}
        calculated=[{'Head':head,'Span':span,'Tail':tail}[name](M,**point) for M in matrices]
        actual=[[(F(l),F(r)) for l,r,p in row] for row in sample['rows']]
        assert actual==calculated,(name,point,actual,calculated)
        counts[name]=counts.get(name,0)+sum(map(len,calculated))
# The proposed 4x4 extension of B really cancels the second moment.
M=[row+[j] for row,j in zip(matrices[1],[F(1,2),F(-1,2),0])]+[[F(1,2),F(1,2),0,0]]
def unit(j):return [int(i==j) for i in range(4)]
assert apply(M,unit(1))==[0,F(1,2),F(-1,2),F(1,2)]
assert apply(M,[0,0,-1,1])==[0,-1,0,0]
assert apply(M,apply(M,unit(1)))[0]==0
# The weighted cycle A cannot preserve this architecture unchanged globally.
for j in range(3):
    x=unit(j)[:3]
    for k in range(3):x=apply(matrices[0],x)
    assert x==[F(12,25)*i for i in unit(j)[:3]]
print(json.dumps({'checks':counts,'total':sum(counts.values())}))
