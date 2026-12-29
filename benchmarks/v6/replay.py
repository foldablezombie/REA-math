"""Independent exact checks of the seven ISP models. No formula evaluator.
Candidate order belongs to this one fixed snapshot. Each row in stdin has
a Cartesian point and the recorded truth vector for each candidate.
"""
from fractions import Fraction as Q
from itertools import permutations
from math import prod
import json,sys
def mv(a,b):
    return [sum(x*y for x,y in zip(r,b)) for r in a]
def mm(a,b):
    return list(map(list,zip(*(mv(a,c) for c in zip(*b)))))
def power(a,k):
    m=[[int(i==j) for j in range(len(a))] for i in range(len(a))]
    for _ in range(k):m=mm(m,a)
    return m
def det(m):
    return sum((-1)**sum(i>j for k,i in enumerate(p) for j in p[k+1:])*prod(r[i] for r,i in zip(m,p)) for p in permutations(range(len(m))))
def poly(a,b,limit):
    c=[Q(0)]*limit
    for i,x in enumerate(a):
        for j,y in enumerate(b[:limit-i]):c[i+j]+=x*y
    return c
def orbit_reach(a,b,c,u,v,w):
    f=[a,b,c];goal=[1,u,v,w];z=[0,0,0]
    once=poly([1/a,-b/a**2,-c/a**2],goal,4)
    inv=[1/a]
    for j in range(1,4):inv.append(-sum(f[k]*inv[j-k] for k in range(1,min(j,2)+1))/a)
    for y in [[1],[x/a for x in goal],once,poly(inv,goal,4)]:
        hit=poly(z+f,z+y,10)[6:]
        yield [sum(x*y for x,y in zip(goal,hit))!=0,hit[0]==1,hit[1:3]==goal[1:3],hit[3]==w]
def multipliers(h):
    r=1/h**2
    for n,c,d in [(1,1,0),(1,r,r*r)]+[(int(n),1/n,(n+1)/(2*n*n)) for n in (h**2,2*h**4+1)]:
        p=[1,0,-1]
        for _ in range(n):p=poly(p,[1,0,c,0,d],6)
        yield [p[2]==0,p[4]==0,d<=r*r,r*r-c*r+d>=0]
def chain(eps,x,y,j,k):
    for h,c,s,t in [(1,0,1,0),(0,1,0,0),(0,1,0,1),(1,1,-1,0)]:
        a=[[0,0,0,eps*t],[1,0,0,0],[eps*h,eps*c,0,0],[0,eps*s,1,0]]
        q=power(a,2)
        cols=[[1,0,0,0]]
        for _ in range(3):cols.append(mv(a,cols[-1]))
        v=[x,y,j,k]
        yield [det(cols)!=0,not any(mv(power(a,4),v)),mv(q,v)==[0,0,eps*x,eps*y]]
def separator(sg,eta,frac):
    # A shift of length three on each of three slots.
    t=[[int(i==j+1) for j in range(3)] for i in range(3)]
    d=[-1,eta*frac,1]
    L=[[t[i%3][j%3]*int(i//3==j//3) for j in range(9)] for i in range(9)]
    Y=[[d[i//3]*L[i][j]+eta*int(i==j+3) for j in range(9)] for i in range(9)]
    LL,LY,YY=mm(L,L),mm(L,Y),mm(Y,Y)
    for a,b,c in [(0,sg,0),(0,0,1),(Q(1,2),sg/2,0),(0,sg/2,Q(1,2))]:
        err=[[a*LL[i][j]+b*LY[i][j]+c*YY[i][j]-int(i//3==1+sg)*LL[i][j] for j in range(9)] for i in range(9)]
        yield [err[2][0]==0,err[8][6]==0,a==0,all(sum(x*x for x in col)<=(9*eta/2)**2 for col in zip(*err))]
def fibers(dx,dy):
    xs=[[e]+[min(Q(1,8),(Q(1,2)-e)/3)]*15 for e in (dx,dy)]
    assert all(sum(x*x for x in row)<=Q(1,4) for row in xs)
    for c,f in [(Q(1,4),lambda x,y:4*(x+y)),(Q(1,4),lambda x,y:16*x*y),(Q(3,8),lambda x,y:Q(64,9)*(x+y)**2),(Q(1,4),lambda x,y:16*(x*x+y*y))]:
        loss=[f(x,y) for x,y in zip(*xs)]
        yield [2*c*c<=Q(3,8)**2,loss[0]>=int(max(dx,dy)>=c),sum(loss)<=8]
def polynomial_error(scale,first,last,pa,pb,pc):
    diag=[first,1,1,1,last]
    def vector(j,coeff):
        return [coeff.get(i-j,0)*(diag[j]-scale**(i-j)*diag[i]) if i>=j else 0 for i in range(5)]
    defect=max(abs(x) for j in range(5) for x in vector(j,{1:1}))
    cols=[vector(j,{2:pa,3:pb,4:pc}) for j in range(2)]
    gram=mm(cols,list(zip(*cols)))
    a,b,c=map(abs,(pa,pb,pc))
    for cost in [a+b+c,b+2*c,max(2*a,3*b,4*c),2*a+3*b+4*c,4*(a+b+c)]:
        z=[[(cost*defect)**2*int(i==j)-gram[i][j] for j in range(2)] for i in range(2)]
        yield [z[0][0]>=0,z[1][1]>=0,det(z)>=0,cost<=2*(a+2*b+3*c)]
def tail_budget(old,ratio,recent):
    a,b,c=old/2,recent/(64*ratio),1/(64*ratio)
    for step in [a,min(b,c),min(a,b),min(a,b,c)]:
        yield [2*step<=old,64*ratio*step<=recent,64*ratio*step<=1,old+ratio*step<=Q(1,4)]
cases={f.__name__:f for f in [orbit_reach,multipliers,chain,separator,fibers,polynomial_error,tail_budget]}
count={}
for row in map(json.loads,sys.stdin):
    k=row['id']
    truth=list(cases[k](**{name:Q(x) for name,x in row['point'].items()}))
    assert truth==row['bits'],(k,row['point'],truth,row['bits'])
    count[k]=count.get(k,0)+sum(map(len,truth))
assert set(count)==set(cases)
print(json.dumps(count))

