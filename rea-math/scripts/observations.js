'use strict';
const {check}=require('./arithmetic');
const {checkPlanTrials}=require('./trials');
function connect(sections,plan,trials){
  const {spec,result}=trials;
  checkPlanTrials(plan,spec);
  const remaining=new Set(spec.map(h=>h.id));
  for(const s of sections){
    s.observations=[];
    const lines=s.content.split('\n');
    while(lines.length){
      const tail=lines.at(-1).trim();
      if(!tail){lines.pop();continue}
      if(!tail.startsWith('@trial'))break;
      const ids=tail.split(/\s+/);
      check(ids.shift()==='@trial'&&ids.length,'잘못된 실험 표지 '+tail);
      lines.pop();
      for(const id of ids.reverse()){
        const h=spec.find(h=>h.id===id);
        check(remaining.delete(id),'잘못되었거나 중복된 실험 ID '+id);
        check(h.refs.some(r=>s.refs.includes(r)),'해설의 실험에 연결된 Lean 근거가 없습니다. '+id);
        s.observations.unshift({h,t:result.trials.find(t=>t.id===id)});
      }
    }
    s.content=lines.join('\n').trim();
    check(s.content&&!/^@trial/m.test(s.content),'@trial은 @lean 바로 앞에 넣으세요.');
  }
  check(!remaining.size,'해설에 실험 누락 '+[...remaining].join(' '));
}
// Keep the full Cartesian point in results.json. Display only coordinates
// that the offending expression (transitively) actually reads.
function relevant(h,c,k){
  const vars=new Set(),defs={...c.values,...h.metrics};
  function visit(expr){
    for(const name of expr.match(/[A-Za-z][A-Za-z0-9_]*/g)||[]){
      if(vars.has(name))continue;
      vars.add(name);
      if(Object.hasOwn(defs,name))visit(defs[name]);
    }
  }
  visit(h.tests[k].lhs);visit(h.tests[k].rhs);
  return vars;
}
function observation({h,t},esc,words){
  const mdText=s=>s.replace(/[\r\n]+/g,' ').replace(/([\\<>\[\]*`$|])/g,'\\$1');
  const lines=t.results.map((c,j)=>{
    const x=c.conditions.find(v=>v.witness),w=x?.witness;
    const point=w?.point||c.firstUndefined;
    const inputs=w?relevant(h,h.candidates[j],c.conditions.indexOf(x)):null;
    const coords=point?Object.entries(point).filter(([k])=>!inputs||inputs.has(k)).map(([k,v])=>k+'='+v).join(', '):'';
    const reverse={'<=':'>','>=':'<','==':'≠','!=':'=','<':'≥','>':'≤'};
    if(words){
      const summary=w?words.violated+' · '+x.label+' · '+(coords?coords+' → ':'')+w.lhs+' '+reverse[w.op]+' '+w.rhs:
        c.undefinedPoints?words.undefined+' · '+coords:words.noneFound;
      return [c.label,c.passed+' / '+t.points,summary+(c.undefinedPoints?' · '+words.undefined+' '+c.undefinedPoints:'')];
    }
    const summary=w?x.label+' 위반 · '+(coords?coords+'일 때 ':'')+w.lhs+' '+reverse[w.op]+' '+w.rhs:
      c.undefinedPoints?coords+' 에서 정의되지 않음':'이 범위에서 반례 미발견';
    return [c.label,c.passed+' / '+t.points,summary+(c.undefinedPoints?' · 미정의 '+c.undefinedPoints+'건':'')];
  });
  const title=(words?.try||'계산으로 비교하기')+' · '+h.question;
  const notes=words?[h.bridge,...t.unresolved.map(s=>require('./locales').localReason(words,s)),words.finiteNote]:[h.bridge,...t.unresolved,'표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.'];
  const rows=[words?[words.candidate,words.passed,words.observed]:['후보','통과','관찰'],...lines];
  const html='<figure id="trial-'+h.id+'"><figcaption>'+esc(title)+'</figcaption><table>'+rows.map((r,i)=>{
    const cell=i?'td':'th';return '<tr>'+r.map(s=>'<'+cell+'>'+esc(s)+'</'+cell+'>').join('')+'</tr>';
  }).join('')+'</table>'+notes.map(s=>'<p>'+esc(s)+'</p>').join('')+'</figure>';
  const md='\n\n**'+mdText(title)+'**\n\n'+lines.map(r=>'- '+r.map(mdText).join(' · ')).join('\n')+'\n\n'+notes.map(mdText).join(' ');
  return {md,html};
}
module.exports={connect,observation};
