'use strict';
const {esc}=require('./publish');
const labels={before:'이미 확보한 사실',temptation:'시도할 수 있는 추론',failure:'남은 장애',repair:'더 필요한 조건',after:'처음 얻는 결과'};
function build({api,ctx,draft,e,rows,open,fields,trials,contrasts,extra}){
  const files={},index=[],timeline=['# 전환 순서'],units=[e.entry,...e.units];
  const root=api.meta.base?api.meta.base+'/':'../src/';
  const href=(file,n)=>root+file.split('/').map(encodeURIComponent).join('/')+'#L'+n;
  const route=p=>p?[...p].reverse().join(' → '):'확인 안 됨';
  const trial=t=>['### '+t.id,...t.results.map(v=>'- '+esc(v.label)+'　'+v.passed+'/'+t.points+' · 판정 불가 '+v.undefinedPoints),
    ...[...contrasts.prior,...contrasts.proof].filter(h=>h.id===t.id).flatMap(h=>h.pairs.map(pair=>{
      const v=pair.best;
      return v?'* '+esc(v.pass)+' 통과 / '+esc(v.fail)+' 실패 · '+JSON.stringify(v.point)+' · '+esc(v.condition)+' · '+v.positive.join(' '+v.op+' ')+' / '+v.negative.join(' '+v.op+' '):'* '+pair.candidates.map(esc).join(' / ')+' · 전체 통과로 구별 안 됨';
    })),...extra.filter(x=>x.id===t.id).flatMap(x=>x.witnesses.map(w=>'* 개별 조건 · '+esc(w.condition)+' · '+JSON.stringify(w.point)+' · '+w.values.map(v=>v.slice(0,2).join(' '+w.op+' ')).join(' / ')))].join('\n');
  units.forEach((u,i)=>{
    const n=String(i).padStart(2,'0'),title=i?draft.units[i-1].m.title:'첫 전략';
    const name=n+'-'+u.id+'.md',p=u.pivot,r=u.review;
    const link='['+n+'　'+esc(title)+']('+name+')';
    index.push('- '+link.replace('](','](proof/')+'　'+r.referee.source+' · 미결 '+r.issues.length);
    timeline.push('## '+link,...Object.entries(labels).map(([k,label])=>'- **'+label+'**　'+esc(p[k])));
    const src=ctx.anchor(p.anchor),line=u.span?.[0]||src.start;
    const sampled=i?trials.filter(t=>p.trials.includes(t.id)):api.observations.trials;
    files['proof/'+name]=['# '+n+'　'+esc(title),'[전체 색인](../PROOF.md) · [해설](../paper.html#s-'+u.id+')',
      '## Lean에서 확인할 내용','['+p.anchor+']('+href(src.file,line)+') · '+src.file+' '+line+'행부터',
      '    '+p.quote.split('\n').join('\n    '),route(u.usePath),route(u.targetPath),
      '## 재구성한 동기',...Object.entries(labels).map(([k,label])=>'**'+label+'**　'+esc(p[k])),
      '## 유한 계산',...(sampled.length?sampled.map(trial):['이 전환에 직접 연결된 격자 검사가 없다.']),
      '## 원문과 재대조',esc(r.referee.note),...r.checks.flatMap(x=>['['+esc(x.anchor)+']('+href(ctx.anchor(x.anchor).file,ctx.anchor(x.anchor).start)+') · '+x.status,
        '    '+x.quote.split('\n').join('\n    '),esc(x.check),esc(x.lesson)]),
      '## 복원과 응용','첫 풀이 '+r.grade.first+' · 재구성 '+r.grade.rebuilt+' · 응용 '+r.grade.transfer,esc(r.grade.note),
      '## 미해결',...(r.issues.length?r.issues.map(esc):['이 검사에서 추가 지적 없음'])].join('\n\n')+'\n';
  });
  files['proof/timeline.md']=timeline.join('\n\n')+'\n';
  files['proof/fields.md']=['# 구조체와 필드','원문 들여쓰기와 이름에서 찾은 후보다. 별도 선언으로 검증된 수를 뜻하지 않는다.',
    ...fields.map(x=>'- ['+esc(x.name)+']('+href(x.file,x.line)+') · '+x.file+' '+x.line+'행 · '+esc(x.text))].join('\n')+'\n';
  files['PROOF.md']=['# '+draft.title,require('./project').title(api.meta)+' 8.0 · '+e.target+' · '+e.state,api.meta.base||'로컬 입력','선언 그래프 SHA-256 '+e.graph,
    '## 확인 범위',e.origin+' · Lean 사용 경로와 표본 계산을 대조한다. 동기는 교육용 재구성이다. 자연어의 진위와 저자의 생각은 보증하지 않는다.',
    '[전환 순서](proof/timeline.md) · [구조체 필드](proof/fields.md) · [사용 경로와 판정](evidence.json) · [첫 실험](prior-lock.json) · [후속 실험](results.json) · [후보 구별](separation.json)',
    '## 필요한 발상 찾기',index.join('\n'),'## 검토와 노출 이력','[초고](reading.md) · [최초 원문 심사](source.json) · [확대 검토](zoom.json) · [독립 과제](questions.json) · [최초 응답 평가](grade.json)',
    ...(e.edited?['[편집 내역](edits.json) · [편집본](revision-reading.md) · [재심사](revision-source.json) · [재채점](revision-grade.json)','지문 변경　'+(e.promptChanges.join(' · ')||'없음')]:[]),
    '## 보류한 문제',...(open.length?open.map(x=>'- '+(x.id||x.trial||x.target)+' · '+esc(x.reason)):['이 검사에서 추가 지적 없음'])].join('\n\n')+'\n';
  return files;
}
module.exports=Object.assign(build,{labels});
