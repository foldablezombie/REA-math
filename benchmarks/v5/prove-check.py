"""Direct iteration, including all the intermediate powers in the positive branch."""
import json,runpy
from fractions import Fraction as F
from pathlib import Path
samples=runpy.run_path(str(Path(__file__).with_name('matrix-check.py')))['samples']
def graphs(a,f,c,g):
    # Spectral graph, orbit span and range of T on the input plane.
    for det in (a-f,None,a):
        if det is None:yield 0,c
        else:
            t=g/det
            yield (c-t)/det,t
def first(c,g,f,scale=F(1)):
    def T(X,Y,Z):return (2*X,X+2*Y,c*X+g*Y+f*Z)
    for s,t in graphs(2,f,c,g):
        def m(X,Y,Z):return Z-s*X-t*Y
        y=T(1,0,s)
        yield (s*s+t*t,max(abs(m(*y))*scale,abs(m(*T(*y)))*scale**2))
def cycle(n,u,v,w,scale=F(1)):
    n=int(n)
    for s,t in graphs(1,-1,u/n,v/n):
        moments=[]
        X,Y,Z,W=1,0,s,0
        for k in range(2*n+2):
            moments.append((Z-s*X-t*Y)*scale**k)
            X,Y,Z,W=X,X+Y,u/n*X+v/n*Y-Z+W,w/n**2*Y+W
        yield (s*s+t*t,abs(moments[1]))+tuple(max(abs(moments[j]),abs(moments[j+1])) for j in (n,2*n))
def tail(n,u,v,scale=F(1)):
    a=2;f=a-1/n;c=u/n**2;g=v/n**2
    for s,t in graphs(a,f,c,g):
        residual1=c+f*s-(a*s+t)
        residual2=g+f*t-a*t
        yield tuple(n*n*x for x in (s*s,s*s+t*t,(residual1**2+residual2**2)*scale**2))
counts={};scaled=[]
for name,grid in samples('sides/prove'):
    losses=[0]*3
    for sample in grid:
        pt={k:F(v) for k,v in sample['point'].items()}
        rows=list({'First':first,'Return':cycle,'Tail':tail}[name](**pt))
        expected=[tuple(F(test[0]) for test in row) for row in sample['rows']]
        assert rows==expected,(name,pt,rows,expected)
        for i,values in enumerate({'First':first,'Return':cycle,'Tail':tail}[name](**pt,scale=F(1,4))):
            losses[i]+=int(any(value>F(test[1]) for value,test in zip(values,sample['rows'][i])))
        counts[name]=counts.get(name,0)+sum(map(len,rows))
    scaled.append(losses)
assert [x[1] for x in scaled]==[0]*6
assert [x[2] for x in scaled]==[0,0,3,0,0,3]
print(json.dumps({'checks':counts,'total':sum(counts.values()),'quarterScaleFailures':scaled}))
