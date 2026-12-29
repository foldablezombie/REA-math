'use strict';
// Bounded exact rational interpreter. No host-language evaluation.
function check(ok,msg){if(!ok)throw Error(msg)}
function Q(n,d=1n){
  if(!d)throw new RangeError('division by zero');
  if(d<0n){n=-n;d=-d}
  let a=n<0n?-n:n,b=d;
  while(b)[a,b]=[b,a%b];
  n/=a;d/=a;
  check(n.toString(2).length<=1024&&d.toString(2).length<=1024,'유리수 크기 한도 초과');
  return {n,d,toString(){return ''+n+(d===1n?'':'/'+d)}};
}
function rational(s){
  check((typeof s==='string'||Number.isSafeInteger(s))&&/^-?\d{1,14}(\/[1-9]\d{0,13})?$/.test(s),'정수 또는 유리수 필요 '+s);
  return Q(...String(s).split('/').map(BigInt));
}
const cmp=(a,b)=>a.n*b.d-b.n*a.d;
const ops={
  '+':(a,b)=>Q(a.n*b.d+b.n*a.d,a.d*b.d),'-':(a,b)=>Q(a.n*b.d-b.n*a.d,a.d*b.d),
  '*':(a,b)=>Q(a.n*b.n,a.d*b.d),'/':(a,b)=>Q(a.n*b.d,a.d*b.n),
  '**':(a,b)=>{check(b.d===1n&&b.n>=0n&&b.n<=32n,'거듭제곱 범위는 정수 0..32');return Q(a.n**b.n,a.d**b.n)},
  abs:a=>Q(a.n<0n?-a.n:a.n,a.d),min:(a,b)=>cmp(a,b)<0n?a:b,max:(a,b)=>cmp(a,b)>0n?a:b
};
const relation={'==':x=>x===0n,'!=':x=>x!==0n,'<':x=>x<0n,'>':x=>x>0n,'<=':x=>x<=0n,'>=':x=>x>=0n};
function compile(s,names){
  check(typeof s==='string'&&s.length<=360&&/^[ a-zA-Z0-9_()+*/,\-]+$/.test(s),'산술식 확인 '+s);
  const t=s.match(/\*\*|[A-Za-z][A-Za-z0-9_]*|\d+|\S/g)||[];
  let i=0;
  const match=k=>t[i]===k&&++i;
  const must=k=>check(match(k),'필요한 기호 '+k+' in '+s);
  const binary=(op,a,b)=>env=>ops[op](a(env),b(env));
  function atom(){
    if(match('(')){const x=sum();must(')');return x}
    const token=t[i++];
    if(/^\d+$/.test(token)){
      check(!/^0\d/.test(token),'leading zero '+token);
      const q=rational(token);return ()=>q;
    }
    if(['abs','min','max'].includes(token)){
      must('(');const a=sum();let b;
      if(token!=='abs'){must(',');b=sum()}
      must(')');return env=>ops[token](a(env),b?.(env));
    }
    check(names.has(token),'미정의 변수 '+token+' in '+s);
    return env=>env.get(token);
  }
  function power(){
    if(match('-')){const a=power();return env=>ops['-'](Q(0n),a(env))}
    if(match('+'))return power();
    const a=atom();return match('**')?binary('**',a,power()):a;
  }
  function prod(){let a=power();while(['*','/'].includes(t[i]))a=binary(t[i++],a,power());return a}
  function sum(){let a=prod();while(['+','-'].includes(t[i]))a=binary(t[i++],a,prod());return a}
  const fn=sum();check(i===t.length,'식 끝에 잘못된 기호 '+s);return fn;
}
module.exports={Q,ops,check,compile,rational,cmp,relation};
