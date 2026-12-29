'use strict';
const {esc}=require('./publish');
function proof({fieldsOrder,titles,src,trail,units,checks,t,e,draft,ctx,api,open,fields,trials,contrasts,extra}){
  const files={},index=[],timeline=['# '+t.timeline],link=(name,f)=>'['+name+']('+f+')';
  const lines=xs=>xs.filter(Boolean).join('\n\n')+'\n';
  function table(h){
    const pairs=[...contrasts.prior,...contrasts.proof].filter(x=>x.id===h.id).flatMap(x=>x.pairs);
    return ['### '+h.id,...h.results.map(c=>'- '+esc(c.label)+'　'+c.passed+'/'+h.points+' · '+t.undefined+' '+c.undefinedPoints),
      ...pairs.map(({best:b,candidates})=>b?'- '+esc(b.pass)+' / '+esc(b.fail)+' · '+JSON.stringify(b.point)+' · '+esc(b.condition)+' · '+b.positive.join(' '+b.op+' ')+' / '+b.negative.join(' '+b.op+' '):
        '- '+t.notDistinct+' · '+candidates.map(esc).join(' / ')),
      ...extra.filter(x=>x.id===h.id).flatMap(x=>x.witnesses.map(w=>'- '+esc(w.condition)+' · '+JSON.stringify(w.point)+' · '+w.values.map(v=>v.slice(0,2).join(' '+w.op+' ')).join(' / ')))].join('\n');
  }
  units.forEach((u,i)=>{
    const prefix=String(i).padStart(2,'0'),file=prefix+'-'+u.id+'.md',name=prefix+'　'+esc(titles[i]);
    const p=u.pivot,r=u.review,n=ctx.anchor(p.anchor),line=u.span?.[0]||n.start;
    const points=fieldsOrder.map(k=>'- **'+t[k]+'**　'+esc(p[k]));
    const models=i?trials.slice(api.observations.trials.length).filter(x=>p.trials.includes(x.id)):api.observations.trials;
    index.push('- '+link(name,'proof/'+file)+' · '+t[r.referee.source]+' · '+t.issues+' '+r.issues.length);
    timeline.push('## '+link(name,file),...points);
    files['proof/'+file]=lines(['# '+name,link(t.index,'../PROOF.md')+' · '+link(t.report,'../paper.html#s-'+u.id),
      '## '+t.source,link(p.anchor,src(n,line,'../'))+' · '+n.file+' L'+line,'    '+p.quote.split('\n').join('\n    '),trail(u.usePath),trail(u.targetPath),
      '## '+t.reconstruction,...points,...(models.length?['## '+t.trial,...models.map(table),t.finiteNote]:[]),
      '## '+t.review,esc(r.referee.note),...r.checks.flatMap(x=>[link(esc(x.anchor),src(ctx.anchor(x.anchor),ctx.anchor(x.anchor).start,'../'))+' · '+t[x.status],
      '    '+x.quote.split('\n').join('\n    '),esc(x.check),esc(x.lesson)]),'## '+t.answers,
      [t.first+' · '+t[r.grade.first],t.reconstruction+' · '+t[r.grade.rebuilt],t.transfer+' · '+t[r.grade.transfer]].join(' / '),esc(r.grade.note),
      '## '+t.issues,...(r.issues.length?r.issues.map(esc):[t.noIssue])]);
  });
  files['proof/timeline.md']=lines(timeline);
  files['proof/fields.md']=lines(['# '+t.fields,...fields.map(x=>'- '+link(esc(x.name),src(x,x.line,'../'))+' · '+x.file+' L'+x.line+' · '+esc(x.text))]);
  const links=entries=>entries.map(([k,f])=>link(t[k],f)).join(' · ');
  files['PROOF.md']=lines(['# '+draft.title,require('./project').title(api.meta)+' 8.0 · '+e.target+' · '+e.state,api.meta.base,'SHA-256 '+e.graph,checks+' · '+t.disclaimer,
    links([['timeline','proof/timeline.md'],['fields','proof/fields.md'],['path','evidence.json'],['firstTest','prior-lock.json'],['trial','results.json'],['formula','separation.json']]),
    '## '+t.toc,index.join('\n'),'## '+t.review,links([['raw','reading.md'],['source','source.json'],['zoom','zoom.json'],['questions','questions.json'],['answers','grade.json']]),
    e.edited?links([['edition','edits.json'],['edited','revision-reading.md'],['review','revision-source.json'],['answers','revision-grade.json']]):'',
    '## '+t.issues,...(open.length?open.map(x=>'- '+(x.id||x.trial||x.target)+' · '+esc(x.reason)):[t.noIssue])]);
  return files;
}
module.exports=proof;
