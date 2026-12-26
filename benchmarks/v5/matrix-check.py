"""Independent coordinate calculation for the three question-only probes.
No expression from the generated DSL is used to construct a vector or matrix.
Run with Python 3.9+ and Node 22+ from the repository or anywhere else.
"""
from fractions import Fraction as F
from pathlib import Path
import json, subprocess
root=Path(__file__).resolve().parents[2]
def samples(name):
    return json.loads(subprocess.check_output(['node','-e',"""
const d=require('./output/v5/'+process.argv[1]+'/directions.json')
const {spec}=require('./rea-lean4/scripts/strategy'),{probe}=require('./rea-lean4/scripts/trials')
const out=[]
for(const alt of [false,true])for(const p of spec(d,alt)){
 const rows=[];probe(p,{nodes:[{name:'Problem'}]},rows,true)
 out.push([p.id,rows])
}
console.log(JSON.stringify(out))
""",name],cwd=root))
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def compressed(a,b,c):
    v=b/2;u=c-a*v
    x=[1,-a,c-a*b,0];N=dot(x,x)
    yield x,[N*(i==2)-x[2]*w for i,w in enumerate(x)]
    yield [1,0,0,0],[0,-c,a,0]
    yield [1+v*v,-u*v,u,0],[-u,-v,1,0]
def powers(a,b,c,t,r):
    def T(e,g,f,h):return [0,a*e+g,c*e+b*g-f+r*h,t*f]
    for x,y in compressed(a,b,c):
        den=dot(x,x)*dot(y,y)
        assert dot(x,y)==dot(T(*x),y)==0
        z=T(*T(*x))
        yield [F(dot(z,y)**2,den),F(dot(T(*z),y)**2,den)]
def energy(a,b,c):
    for x,y in compressed(a,b,c):
        yield [F(x[0]**2,dot(x,x)),F(y[2]**2,dot(y,y))]
def tail(a,b,c,m):
    # Each pair represents A+B*d_j, A-B*d_j. Pairwise inner products are rational.
    m=int(m)
    w=[F(1,2*j*(j+1)) for j in range(1,3*m+1)]
    R=sum(2*x for x in w)
    u=c-a*b*R
    def norm(x,start=0):
        e,f,A,B=x
        return (e*e+f*f if not start else 0)+sum(2*(A*A+B*B*v) for v in w[start:])
    z=[1,u,-a,0];N=norm(z)
    y=[-u,1,0,-b]
    for x,y in [(z,[-u,N-u*u,u*a,0]),([1,0,0,0],[0,a*a*R,0,-a*c]),([norm(y)-u*u,u,0,-u*b],y)]:
        yield [x[0]**2/norm(x),y[1]**2/norm(y),norm(x,m)/norm(x)]
def main():
    counts={}
    for name,grid in samples('isp'):
        for sample in grid:
            point={k:F(v) for k,v in sample['point'].items()}
            calculated=list({'Seed':energy,'Return':powers,'Escape':tail}[name](**point))
            actual=[[F(test[0]) for test in row] for row in sample['rows']]
            assert actual==calculated,(name,point,actual,calculated)
            counts[name]=counts.get(name,0)+sum(map(len,calculated))
    print(json.dumps({'checks':counts,'total':sum(counts.values())}))
if __name__=='__main__':main()
