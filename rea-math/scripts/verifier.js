// This function runs in a dedicated Worker or Node child. No model verdict is an input.
function checkProof(spec) {
  'use strict';
  const problem = msg => {throw new Error(msg)};
  const verdict = (status,reason,detail={})=>({status,reason,...detail});
  const ok = (s,more)=>verdict("PASS",s,more);
  const fail = (s,more)=>verdict("FAIL",s,more);
  const unknown = s=>verdict("UNKNOWN",s);

  // Bounded grammar. A variable is one identifier. Nothing is evaluated as code.
  function parse(source) {
    const pieces=source.match(/[A-Za-z][A-Za-z_0-9]*|[0-9]+|[^\s]/gu)||[];
    if (!pieces.length || pieces.length>110 || source.length>500) problem("식 길이 또는 토큰 한도 초과");
    let i=0;
    const accept=c=>pieces[i]===c && (++i>0);
    function atom(){
      if(accept('(')){let a=sum();if(!accept(')'))problem("괄호 확인");return a}
      const token=pieces[i++];
      if(!token)problem("피연산자 누락");
      if(/^[0-9]{1,12}$/.test(token))return ['n',BigInt(token)];
      if(/^[A-Za-z][A-Za-z0-9_]{0,30}$/.test(token))return ['v',token];
      problem("허용되지 않는 기호 또는 긴 계수");
    }
    function power(){
      if(accept('-'))return ['*',['n',-1n],power()];
      if(accept('+'))return power();
      const a=atom();
      if(!accept('^'))return a;
      const p=pieces[i++];
      if(!p||!/^([0-9]|1[0-2])$/.test(p))problem("지수는 0부터 12까지의 정수");
      return ['^',a,Number(p)];
    }
    function product(){let a=power();while(accept('*'))a=['*',a,power()];return a}
    function sum(){let a=product();while(['+','-'].includes(pieces[i]))a=[pieces[i++],a,product()];return a}
    const a=sum();if(i!==pieces.length)problem("곱셈은 *로 표시하고 정수 다항식만 입력");return a;
  }
  function identity(statement){
    try{
      const sides=statement.split('=');
      if(sides.length!==2||sides.some(x=>!x.trim()))problem("등호 하나가 있는 항등식이 필요");
      const [left,right]=sides.map(parse);
      // Upper bounds for the degree in each variable and intermediate value sizes.
      function bound([op,a,b]){
        if(op==='n')return [{},String(a).length+1];
        if(op==='v')return [{[a]:1},3];
        const [d,len]=bound(a);
        const [f,size]=op==='^'?[{},0]:bound(b);
        const vars=[...new Set([...Object.keys(d),...Object.keys(f)])];
        const degrees={};
        for(const v of vars){
          const j=Object.hasOwn(d,v)?d[v]:0, k=Object.hasOwn(f,v)?f[v]:0;
          degrees[v]=op==='^'?j*b:op==='*'?j+k:Math.max(j,k);
          if(degrees[v]>24)problem("변수별 차수 한도 24 초과");
        }
        const bits=op==='^'?len*b+1:op==='*'?len+size:Math.max(len,size)+1;
        if(bits>700)problem("중간 계산 크기 한도 초과");
        return [degrees,bits];
      }
      const degrees=bound(['-',left,right])[0],vars=Object.keys(degrees).sort();
      const count=vars.reduce((n,v)=>n*(degrees[v]+1),1);
      if(count>4096||vars.length>10)problem("격자 4096점 또는 변수 10개 한도 초과");
      // Independent arithmetic routes. First expand monomials as sorted variable lists.
      const plus=(x,y,s=1n)=>{
        const z=new Map(x);
        for(const [m,c] of y){
          const v=(z.get(m)||0n)+c*s;
          if(v===0n)z.delete(m);else z.set(m,v);
        }
        return z;
      };
      let work=0;
      const times=(x,y)=>{
        work+=x.size*y.size;if(work>30000)problem("다항식 전개 한도 초과");
        const z=new Map();
        for(const [m,c] of x)for(const [n,d] of y){
          const k=[m,n].filter(Boolean).join(',').split(',').sort().join(',');
          const v=(z.get(k)||0n)+c*d;
          if(v===0n)z.delete(k);else z.set(k,v);
        }
        return z;
      };
      function expand([op,a,b]){
        if(op==='n')return a?new Map([['',a]]):new Map();
        if(op==='v')return new Map([[a,1n]]);
        const x=expand(a);
        if(op==='^'){
          let ans=new Map([['',1n]]);
          for(let j=0;j<b;j++)ans=times(ans,x);
          return ans;
        }
        const y=expand(b);
        return op==='*'?times(x,y):plus(x,y,op==='+'?1n:-1n);
      }
      const delta=expand(['-',left,right]),zero=delta.size===0;
      function difference(){
        if(delta.size>10)return '';
        return Array.from(delta.entries()).map(([m,c],i)=>{
          const sign=c<0n?'-':i?'+':'',abs=String(c<0n?-c:c);
          const coeff=m&&abs==='1'?'':abs;
          return sign+[coeff,...m.split(',')].filter(Boolean).join('*');
        }).join('');
      }
      // Degree d in a coordinate needs d+1 distinct values, not random samples.
      const point=Object.create(null);
      function value([op,a,b]){
        if(op==='n')return a;
        if(op==='v')return BigInt(point[a]);
        const l=value(a);if(op==='^')return l**BigInt(b);
        const r=value(b);return op==='*'?l*r:op==='+'?l+r:l-r;
      }
      let checked=0;
      function walk(i){
        if(i===vars.length){
          checked++;const l=value(left),r=value(right);
          if(l!==r)return {point:{...point},left:String(l),right:String(r)};
        }else{
          const v=vars[i];
          for(let j=0;j<=degrees[v];j++){
            point[v]=j;const ex=walk(i+1);if(ex)return ex;
          }
        }
      }
      const ex=walk(0),info={degrees,checked,count};
      if(zero===Boolean(ex))return unknown("전개와 격자 검산이 일치하지 않음");
      if(ex){
        const term=difference();
        if(term&&term.length<=180)info.difference=term;
        return fail("반례 "+(Object.entries(ex.point).map(([k,v])=>k+'='+v).join(', ')||'상수식')+' 에서 '+ex.left+' ≠ '+ex.right,{...info,counterexample:ex});
      }
      return ok("다항식 전개와 차수별 격자 "+count+"점의 정확한 계산이 일치함",info);
    }catch(e){return unknown("다항식 판정 보류 · "+e.message)}
  }
  const sources=new Map(spec.sources.map(s=>[s.key,{...s,lines:s.text.split('\n')}]));
  function slice(ref){
    const [id,range]=ref.split(':'),src=sources.get(id);
    if(!src)return null;
    const [start,end=start]=range.split('-').map(Number);
    if(start<1||end<start||end>src.lines.length)return null;
    const text=src.lines.slice(start-1,end).join('\n');
    return text.trim()?{src,text}:null;
  }
  function check(step){
    const items=step.refs.map(slice);
    if(items.some(x=>!x))return unknown("출처 키 또는 줄 범위를 다시 확인하세요.");
    if(step.kind==='question')return unknown("설계 동기와 자연어 주장은 별도 근거가 필요합니다.");
    if(step.kind==='identity')return identity(step.claim);
    if(step.kind==='quote'){
      if(items.length!==1)return unknown("인용은 원문 구간 하나를 지정하세요.");
      return items[0].text.includes(step.claim)?ok("지정 범위에 해당 문자열이 있음 · 진위는 별도"):fail("인용 문자열이 지정 범위에 없음");
    }
    if(step.kind!=='compare'||items.length!==2)return unknown("대조에는 두 출처의 줄 범위가 필요합니다.");
    const [a,b]=items;
    if(a.text!==b.text)return fail("두 구간의 문자가 다름 · 수학적 동치 여부는 별도");
    if(a.text!==step.claim)return fail('입력한 대조 문구가 두 구간 전체와 일치하지 않음');
    if(a.src.text===b.src.text||a.src.origin.trim()===b.src.origin.trim())
      return unknown("문자는 같지만 원문 내용 또는 출처가 같아 독립 자료로 볼 수 없음");
    return ok("서로 다른 원문과 출처에서 두 구간의 문자가 일치함 · 출처의 독립성 자체는 미검증");
  }
  const done=new Map();
  for(const step of spec.steps){
    const local=check(step);
    const blockers=step.deps.filter(k=>done.get(k)?.status!=='PASS');
    const result={key:step.key,...local,blockers,local:local.status};
    if(blockers.length && local.status!=='FAIL'){
      result.status='UNKNOWN';
      result.reason='선행 미확인 '+blockers.join(', ')+' · 자체 검사 '+local.status+' · '+local.reason;
    }
    done.set(step.key,result);
  }
  return [...done.values()];
}
if(typeof module!=='undefined')module.exports=checkProof;
