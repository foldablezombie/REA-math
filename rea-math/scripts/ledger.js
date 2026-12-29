'use strict';
const Ledger=(()=>{
 // The original schema name is included in the hashes of existing evidence.
 const format='rea-tao-proof/2.0',limit=8*1024*1024;
 const assert=(v,m)=>{if(!v)throw Error(m)};
 function canonical(v,depth=0){
   assert(depth<22,'데이터 중첩 한도 초과');
   if(Array.isArray(v))return '['+v.map(x=>canonical(x,depth+1)).join(',')+']';
   if(v && typeof v==='object')return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k],depth+1)).join(',')+'}';
   assert(['string','number','boolean'].includes(typeof v)||v===null,'지원하지 않는 값');
   return JSON.stringify(v);
 }
 async function id(prefix,v){
   const bytes=new TextEncoder().encode(canonical(v));
   const dig=await globalThis.crypto.subtle.digest('SHA-256',bytes);
   return prefix+'_'+Array.from(new Uint8Array(dig),b=>b.toString(16).padStart(2,'0')).join('');
 }
 function shape(v,keys){
   assert(v && typeof v==='object'&&!Array.isArray(v),'JSON 객체가 필요합니다.');
   for(const k of Object.keys(v))assert(keys.includes(k),'알 수 없는 필드 '+k);
 }
 function str(v,label,optional=false,max=4000){
   if(optional && v===undefined)return '';
   assert(typeof v==='string' && (optional||v.trim())&&v.length<=max,label+' 값이나 길이를 확인하세요.');return v.replace(/\r\n?/g,'\n');
 }
 function key(k){
   assert(typeof k==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,30}$/.test(k),'키는 영문자로 시작하는 영문·숫자·밑줄·하이픈 1~31자입니다.');return k;
 }
 function group(xs,max){
   assert(Array.isArray(xs)&&xs.length<=max,'목록 최대 '+max+'개');
   assert(new Set(xs.map(x=>x.key)).size===xs.length,'중복 키가 있습니다.');return xs;
 }
 function normalize(o){
   shape(o,['title','goal','sources','steps']);
   const title=str(o.title,'제목',false,200),goal=str(o.goal,'목표');
   const sources=group(o.sources,30).map(s=>{
     shape(s,['key','origin','text']);return {key:key(s.key),origin:str(s.origin,'출처',false,800),text:str(s.text,'원문',false,250000)};
   });
   let steps=group(o.steps,80).map(s=>{
     shape(s,['key','claim','kind','refs','deps','why','attempt','move','next']);
     const {kind,refs=[],deps=[]}=s;
     assert(['identity','quote','compare','question'].includes(kind),'알 수 없는 검사 종류');
     for(const a of [refs,deps])assert(Array.isArray(a)&&a.length<=20&&a.length===new Set(a).size,'근거·선행 목록이 잘못됐습니다.');
     for(const r of refs)assert(typeof r==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,30}:[1-9]\d{0,6}(-[1-9]\d{0,6})?$/.test(r),'줄 범위를 S1:2-4처럼 입력하세요.');
     return {key:key(s.key),claim:str(s.claim,'주장'),kind,refs,deps:deps.map(key),why:str(s.why,'장애물',true),attempt:str(s.attempt,'대안',true),move:str(s.move,'재구성',true),next:str(s.next,'후속 조사',true)};
   });
   const sorted=[],seen=new Set();
   while(steps.length){
     const candidates=steps.filter(s=>s.deps.every(d=>seen.has(d)));
     assert(candidates.length,'순환 의존 또는 없는 선행 키 · '+steps.map(s=>s.key).join(', '));
     for(const s of candidates){seen.add(s.key);sorted.push(s)}
     steps=steps.filter(s=>!seen.has(s.key));
   }
   const spec={title,goal,sources,steps:sorted};
   assert(new TextEncoder().encode(canonical(spec)).length<=900000,'한 회차의 입력 한도는 900KB입니다.');
   return spec;
 }
 function propose(text){
   const source=text.replace(/\r\n?/g,'\n');
   const steps=[];
   const lines=source.split('\n');
   for(const [i,line] of lines.entries()){
     const value=line.trim().replace(/^\$+|\$+$/g,'').trim();
     if(value.length>500||!value.includes('=')||!/^[A-Za-z0-9_()+*^ \t-]+=[A-Za-z0-9_()+*^ \t-]+$/.test(value))continue;
     steps.push({key:'C'+(steps.length+1),kind:'identity',claim:value,refs:['S1:'+(i+1)],deps:[],
       why:'이 줄의 등식을 모든 변수에 대해 주장할 수 있는가?',
       attempt:'몇 가지 수를 대입하면 반례를 찾을 수 있지만, 몇 번 맞는 것만으로는 충분하지 않다.',
       move:'양변의 차를 전개해 남는 항을 찾는다. 특정 가정에서만 성립하는 식이라면 이 검사의 범위를 벗어난다.'});
     if(steps.length>=30)break;
   }
   return steps;
 }
 function draft(title,origin,text){
   const steps=propose(text);
   return normalize({title,goal:steps.length?'한 줄 등식을 가환 다항식 항등식으로 가정해 검토한다. 원문의 조건과 변수 범위를 별도로 확인한다.':'핵심 선택과 그 근거를 재구성한다.',sources:[{key:'S1',origin,text}],steps:steps.length?steps:[{key:'C1',kind:'question',claim:'어떤 장애물이 이 선택을 이끌었는가?',refs:['S1:1']}]});
 }
 function blank(){return {format,rounds:[]}}
 const latest=b=>b.rounds[b.rounds.length-1];
 async function record(input,prev,note,at,verify){
   const spec=normalize(input);
   assert(spec.steps.length>0,'주장을 하나 이상 지정하세요.');
   const results=await verify(spec);
   const sources=await Promise.all(spec.sources.map(async s=>({key:s.key,content:await id('src',s.text),observation:await id('obs',s)})));
   const index=new Map(sources.map(s=>[s.key,s.observation]));
   const deps=new Map(),judgments=[];
   for(const [i,res] of results.entries()){
     const step=spec.steps[i];
     assert(res.key===step.key,'검사 순서 불일치');
     const sourceIDs=step.refs.map(r=>index.get(r.split(':')[0])||null);
     const prerequisites=step.deps.map(k=>deps.get(k));
     const claim=await id('cl',[step.key,step.kind,step.claim,step.deps]);
     const evidence=await id('ev',{format,claim,refs:step.refs,sourceIDs,prerequisites,res});
     deps.set(res.key,evidence);
     judgments.push({...res,claim,evidence,sourceIDs,prerequisites});
   }
   assert(judgments.length===spec.steps.length,'일부 주장이 검사되지 않았습니다.');
   const data={at,note:str(note,'기록 설명',true,600),prev:prev||null,spec,sources,judgments};
   return {...data,hash:await id('rev',data)};
 }
 function size(b){
   assert(b.rounds.length<=50&&new TextEncoder().encode(canonical(b)).length<=limit,'기록 한도 50회 또는 8MiB 초과 · 새 파일로 시작하세요.');
   assert(b.rounds.reduce((n,r)=>n+r.spec.steps.length,0)<=800,'총 800단계까지 지원합니다.');
 }
 async function add(bundle,input,verify,note=''){
   const r=await record(input,latest(bundle)?.hash,note,new Date().toISOString(),verify);
   const b={format,rounds:[...bundle.rounds,r]};size(b);return b;
 }
 async function audit(b,verify){
   shape(b,['format','rounds']);assert(b.format===format&&Array.isArray(b.rounds)&&b.rounds.length,'지원하는 증거 묶음이 아닙니다.');
   size(b);let prev=null;
   for(const [i,r] of b.rounds.entries()){
     const {hash,...data}=r;
     assert(typeof r.at==='string'&&new Date(r.at).toISOString()===r.at,'잘못된 기록 시각');
     assert(data.prev===prev && await id('rev',data)===hash,'기록 연결 또는 내용 변조 · '+(i+1)+'회');
     const restored=await record(r.spec,prev,r.note,r.at,verify);
     assert(canonical(restored)===canonical(r),'재검산 불일치 · '+(i+1)+'회');prev=hash;
   }
   return b;
 }
 function history(b){
   const items=new Map();
   const event=(q,round,state,reason,evidence)=>{q.state=state;q.events.push({round,state,reason,evidence})};
   b.rounds.forEach((r,i)=>{
     const active=new Set();
     for(const [j,v] of r.judgments.entries()){
       const s=r.spec.steps[j];active.add(v.claim);
       let q=items.get(v.claim);
       if(!q && v.status==='PASS')continue;
       if(!q){
         q={id:'u_'+v.claim.slice(3),key:v.key,claim:s.claim,kind:s.kind,events:[]};items.set(v.claim,q);
       }
       const last=q.events[q.events.length-1];
       if(last?.evidence===v.evidence&&q.state!=='ARCHIVED'&&s.next===q.next)continue;
       q.next=s.next;q.status=v.status;
       const state=v.status==='PASS'?'RESOLVED':(['RESOLVED','ARCHIVED'].includes(q.state)?'REOPENED':'OPEN');
       event(q,i+1,state,v.reason,v.evidence);
     }
     for(const [k,q] of items)if(!active.has(k)&&q.state!=='ARCHIVED')event(q,i+1,'ARCHIVED','주장이 교체되거나 제거됨 · 해결로 간주하지 않음',null);
   });
   return [...items.values()];
 }
 function advice(s,v){
   if(s.next)return s.next;
   if(v.blockers.length)return '선행 단계 '+v.blockers.join(', ')+'부터 다시 확인하세요.';
   return {quote:'인용할 원문과 줄 번호를 확인하세요.',compare:'독립된 출처 두 곳에서 같은 구간을 확보하세요.',identity:'수식과 반례를 검토하세요. 지원 범위를 벗어나면 별도 증명이 필요합니다.',question:'직접 근거를 찾고 검증 가능한 별도 주장으로 분리하세요.'}[s.kind];
 }
 function summary(r){
   const counts={PASS:0,FAIL:0,UNKNOWN:0};
   for(const v of r.judgments)counts[v.status]++;
   return {counts,status:counts.FAIL?'FAIL':counts.UNKNOWN||!counts.PASS?'UNKNOWN':'PASS'};
 }
 const scope={quote:'해당 문자열 포함',identity:'가환 다항식 항등식',compare:'두 구간의 문자열 일치',question:'해석·미확인'};
 function literal(s){
   const mark=String.fromCharCode(96);
   const fence=mark.repeat(1+Math.max(0,...(s.match(new RegExp(mark+"+", "g"))||[]).map(k=>k.length)));
   return fence+' '+s.replace(/\n/g,' ')+' '+fence;
 }
 function md(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/([*\[\]\x60])/g,'\\$1')}
 function report(b){
   const r=latest(b),a=r.spec,p=summary(r);
   const out=['# '+md(a.title),md(a.goal),'**검사 범위**  '+p.counts.PASS+'건 통과 · '+p.counts.FAIL+'건 불일치 · '+p.counts.UNKNOWN+'건 미확인','판정은 아래에 지정한 검사에 한정됩니다. 설명문, 원저자의 의도, 전체 증명의 타당성은 별도 검토 대상입니다.','## 증명 해설'];
   a.steps.forEach((s,i)=>{
     const v=r.judgments[i];
     out.push('### '+s.key+' · '+scope[s.kind]+' · '+literal(s.claim),'**'+v.status+'** · '+scope[s.kind]+' · '+v.reason);
     if(v.difference)out.push('**남는 항**  좌변에서 우변을 빼면 '+literal(v.difference)+'가 남습니다. 우변에 이 항을 더한 뒤 다시 확인하세요.');
     if(s.why)out.push('**풀어야 할 문제**  '+md(s.why));
     if(s.attempt)out.push('**다른 시도**  '+md(s.attempt));
     if(s.move)out.push('**가능한 재구성**  '+md(s.move));
     if(v.status!=='PASS')out.push('**다음 확인**  '+md(advice(s,v)));
     out.push('근거 '+(s.refs.join(', ')||'별도 원문 없음')+' · 선행 '+(s.deps.join(', ')||'없음')+'  \n'+v.evidence);
   });
   out.push('## 출처');
   a.sources.forEach((s,i)=>out.push('**'+s.key+'** '+md(s.origin)+'  \n'+r.sources[i].observation));
   out.push('## 미해결 문제 이력');
   const h=history(b);
   if(!h.length)out.push('등록된 항목 없음');
   h.forEach(q=>out.push('**'+q.key+' · '+q.state+'** '+literal(q.claim)+'  \n'+q.events.map(e=>e.round+'회 '+e.state+' · '+e.reason).join('  \n')));
   out.push('## 변경 기록');b.rounds.forEach((x,i)=>out.push((i+1)+'회 · '+x.at+' '+md(x.note)+'  \n'+x.hash));
   return out.join('\n\n')+'\n';
 }
 function diff(a,b){
   const pair=new Map(a.judgments.map(v=>[v.key,v]));
   const changes=[];
   for(const [i,v] of b.judgments.entries()){
     const old=pair.get(v.key);
     const label=!old?'added':old.claim!==v.claim?'replaced':old.evidence!==v.evidence?'evidence':canonical(a.spec.steps.find(s=>s.key===v.key))!==canonical(b.spec.steps[i])?'explanation':'unchanged';
     changes.push({key:v.key,change:label,before:old?.status||null,after:v.status});pair.delete(v.key);
   }
   for(const k of pair.keys())changes.push({key:k,change:'removed'});
   return {sameSpec:canonical(a.spec)===canonical(b.spec),changes};
 }
 return {blank,draft,normalize,latest,audit,add,history,advice,summary,report,scope,diff,canonical,limit};
})();
if(typeof module!=='undefined')module.exports=Ledger;
