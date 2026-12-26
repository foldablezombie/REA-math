'use strict';
const {check}=require('./arithmetic');
const {checkComparison}=require('./strategy');
const titles={match:'주요 단계 일치',partial:'일부 일치',different:'다른 방향',open:'선택 보류'};
function connect(sections,plan,research){
  const item=checkComparison(plan,research);
  let hits=0;
  sections.forEach((s,i)=>{
    const lines=s.content.split('\n');
    if(!lines.some(l=>l.trim().startsWith('@strategy')))return;
    hits++;
    check(i<4&&lines.pop().trim()==='@strategy'&&lines.join('\n').trim()&&!lines.some(l=>l.trim().startsWith('@strategy')),
      '첫 네 절 중 한 곳에서 @lean 또는 @trial 직전에 @strategy가 필요합니다.');
    check(s.refs.some(r=>item.refs.includes(r)),'@strategy 절에 대조한 선언을 인용하세요. '+item.refs[0]);
    s.content=lines.join('\n').trim();
    s.research={...research,comparison:item.comparison};
  });
  check(hits===1,'@strategy 표지가 정확히 하나 필요합니다.');
}
function note({directions:d,scores:s,decision:c,comparison:m},esc){
  const mdText=x=>x.replace(/[\r\n]+/g,' ').replace(/([\\<>\[\]*`$|])/g,'\\$1');
  const heading='전략 단계에서 고정한 연구 방향';
  const selected=d.routes?.find(r=>r.id===c.choice);
  const lines=['사전 선택 · '+(selected?.label||'보류')];
  if(s.scope==='SKIPPED')lines.push(c.reason);
  else{
    lines.push('공통 실험 '+d.probes.length+'개에서 기본 표본과 추가 표본을 각각 검사했다. 아래 수치는 실험별 실패율의 최댓값과 평균이다.');
    for(const a of s.ranking)lines.push(d.routes.find(r=>r.id===a.id).label+'　'+a.worst+' / '+a.mean);
    if(s.unstable)lines.push('표본 집합이나 조건을 바꾸면 최우선 후보군이 달라진다.');
    if(s.shortlist.length>1)lines.push('동률이 있어 수치만으로는 한 경로를 고를 수 없다.');
    lines.push('유한 모형 안에서의 연구 우선순위다. 실패는 모형의 조건을 위반했다는 뜻이다.');
  }
  lines.push('증명과 대조 · '+titles[m.status]+'　'+m.gap);
  return {
    html:'<figure id="strategy"><figcaption>'+heading+'</figcaption>'+lines.map(x=>'<p>'+esc(x)+'</p>').join('')+'</figure>',
    md:'\n\n**'+heading+'**\n\n'+lines.map(x=>'- '+mdText(x)).join('\n')
  };
}
module.exports={connect,note};
