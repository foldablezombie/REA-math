'use strict';
const fs=require('node:fs'),path=require('node:path');
const {esc}=require('./publish'),{htmlLang}=require('./locales');
const E=x=>esc(String(x)),P=x=>'<p>'+E(x)+'</p>',H=x=>'<h3>'+E(x)+'</h3>';
const label=(x,y)=>'<h4>'+E(x)+'</h4>'+P(y);
const fold=(title,content)=>'<details><summary>'+E(title)+'</summary>'+content+'</details>';
const section=(id,title,body)=>`<section id="${id}"><h2>${E(title)}</h2>${body}</section>`;
const table=(head,rows)=>'<div class="scroll"><table><thead><tr>'+head.map(k=>'<th>'+E(k)+'</th>').join('')+'</tr></thead><tbody>'+
  rows.map(r=>'<tr>'+r.map(x=>'<td>'+E(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const style=()=>fs.readFileSync(path.join(__dirname,'discovery.css'),'utf8');
module.exports=function render(data,summary,meta,t){
  const {model,rows,review,open,list,strategy:s,lesson:v,chain,critique}=data;
  const {caseStudy:m,contrast:w,inverse:i,affine:a,simplify:o}=v;
  const verdict=k=>t.dLabels.split(' / ')[['supported','uncertain','conflict'].indexOf(k)];
  const title=k=>list[k].title||t.dInference;
  const trail=r=>r.targetPath&&r.usePath?[...r.targetPath,...r.usePath.slice(1)].join(' → '):t.dNoPath;
  function source(r,q){
    const text=E(r.file+' · L'+r.start+'–'+r.end);
    const link=/^https:\/\//.test(meta.base||'')?'<a rel="noreferrer" href="'+E(meta.base+'/'+r.file.split('/').map(encodeURIComponent).join('/')+'#L'+r.start+'-L'+r.end)+'">'+text+' ↗</a>':text;
    return '<pre>'+E(q)+'</pre><small>'+E(r.name)+' · '+link+'</small>';
  }
  const cite=(key,q)=>source(v.references.find(r=>r.name===key),q);
  function inspect(k){
    const c=critique[k];
    return '<aside>'+label(t.dReview+' · '+verdict(c.status),c.reason)+label(t.dNext,c.next)+'</aside>';
  }
  const hybrid=data.supplement?require('./hybrid-render')(data,summary,meta,t,{E,P,H,label,fold,section,source,title,trail,verdict,table}):null;
  if(hybrid)t={...t,dStatus:hybrid.status};
  const overview=section('overview',t.dSummary,P(model.overview.result)+
    '<div class="strip">'+[[summary.modules,t.dFiles],[summary.paths+'/'+summary.pivots,t.dLogic],[summary.points,t.dPoints],[open.length,t.dOpen]].map(([n,k])=>'<b>'+E(k)+'　'+n+'</b>').join('')+'</div>'+
    model.overview.steps.map(x=>'<article><a href="#unit-'+E(x.id)+'">'+E(x.title)+'</a>'+P(x.detail)+'</article>').join(''));
  const discovery=summary.discovery?require('./discovery-path-render')(data,meta.lang,t,
    {E,P,H,label,source,inspect,section,verdict}):{html:'',md:[]};
  const road=section('strategy',t.dRoad,P(v.problem)+P(v.need)+(v.comparison?P(v.comparison):'')+
    label(t.dDecision,s.preferred||t.dUnpicked)+P(s.reason)+fold(t.dAssumption,P(s.assumption)+P(s.criterion)+s.routes.map(r=>
      H(r.id+' · '+r.title)+P(r.construction)+(summary.discovery?P(r.basis)+P(r.prediction):'')+(r.partial?label(t.dPartial,r.partial):'')+(r.obstruction?label(t.dBarrier,r.obstruction):'')+label(t.dNext,r.next)).join(''))+
    label(t.dSource,v.derivation));
  const point=x=>Object.entries(x).map(([k,v])=>k+' = '+v).join(', ');
  function finite(){
    if(!w)return '';
    const y=w.witness,eq=r=>r[0]+' '+y.op+' '+r[1]+(r[2]?' ✓':' ×');
    return '<article>'+H(t.dWitness+' · '+point(y.point))+P(y.test)+P(w.old+'　'+eq(y.old))+P(w.repair+'　'+eq(y.repair))+
      (w.shared?P(t.dShared+' · '+point(w.shared)):'')+(w.regression?P(t.dRegression+' · '+point(w.regression)):'')+
      '<small>'+E(w.bridge)+'</small></article>';
  }
  const failure=!m?.attempt?'':section('obstruction',t.dFailed,P(m.attempt)+P(m.step1)+P(m.step2)+P(m.salvage)+P(m.breaks)+finite()+
    (m.newDefinition?'':cite(m.anchor,m.quote)+inspect('definition')));
  const repair=!m?.newDefinition?'':section('repair',t.dRepair,P(m.oldDefinition)+H(m.newDefinition)+P(m.repair)+P(m.use)+label(t.dCost,m.price)+cite(m.anchor,m.quote)+inspect('definition'));
  const formula=r=>[r.a+'u',...[[r.b,''],[r.c,'e']].filter(([q])=>String(q)!=='0').map(([q,z])=>String(q).startsWith('-')?'− '+String(q).slice(1)+z:'+ '+q+z),r.op,0].join(' ').replace(/^1u/,'u');
  const inverse=!critique.inverse?'':section('inverse',t.dInv,(a.skip?P(a.skip):
    H('u ∈ '+a.label)+P(i.unknown)+P(i.scope)+P(i.derivation)+
    table([t.dTest,t.dPremise,t.dRemaining],i.rows.map((r,k)=>['#'+(k+1)+'　'+formula(r),r.why,a.steps[k].joint]))+
    P(t.dRedundant+' · '+(a.removed.map(x=>'#'+(x+1)).join(', ')||'—'))+
    '<div class="strip">'+a.examples.map(p=>`<b data-ok="${p.fail<0}">${E(p.value)} ${p.fail<0?'✓':'× #'+(p.fail+1)}</b>`).join('')+'</div><small>'+E(t.dScope)+' · '+E(i.anchor)+'</small>')+inspect('inverse'));
  const tree=section('dependencies',t.dTree,'<pre>'+E(chain.path.map(r=>r.name).join('\n  → '))+'</pre>'+
    chain.path.map((r,k)=>fold(k+' · '+r.name,P(r.need)+(r.failed?label(t.dBarrier,r.failed):'')+P(r.move)+P(r.use)+source(r,r.quote)+'<small>'+E(r.basis)+(r.clipped?' · …':'')+'</small>')).join('')+
    label(t.dBoundary,chain.boundary)+inspect('path'));
  const simple=!o?'':section('simplify',t.dSimple,P(o.old)+cite(o.anchor,o.quote)+H(o.proposal)+P(o.proof)+P(o.scope)+label(t.dNext,o.obligation)+inspect('simplification'));
  const proof=hybrid?.proof||section('structure',t.dProof,rows.map((r,k)=>{
    const x=r.pivot,y=review[k];
    return '<article id="unit-'+E(r.id)+'">'+H(String(k+1).padStart(2,'0')+'　'+title(k))+P(x.derivation)+
      (y.gap?'<aside>'+label(t.dCorrection,y.gap)+'</aside>':'')+
      fold(t.dInference+' · '+x.anchor,label(t.dPremise,x.before)+label(t.dCompare,x.temptation)+label(t.dBarrier,x.failure)+
        label(t.dDirect,x.repair)+label(t.dUse,x.after)+source(r.anchor,x.quote)+P(trail(r))+label(t.dReview+' · '+verdict(y.status),y.note))+'</article>';
  }).join(''));
  const limits=section('evidence',t.dCheck,P(t.dStatus)+P(model.limits)+
    (hybrid?.reviews||table([t.dLogic,t.dReview],rows.map((r,k)=>[title(k),verdict(review[k].status)])))+
    H(t.dOpen+' · '+open.length)+open.map(x=>label(x.id||x.trial||x.target,x.reason)).join(''));
  function page(paper){
    const nav=paper?'<a href="report.html">'+E(t.reconstructMode)+' ↗</a>':
      '<a href="#structure">'+E(t.dProof)+'</a><a href="#evidence">'+E(t.dCheck)+'</a><a href="paper.html">'+E(t.dPaper)+' ↗</a>';
    const body=hybrid?(paper?hybrid.head+proof+limits:overview+hybrid.head+road+discovery.html+failure+repair+inverse+tree+simple+proof+hybrid.index+limits):
      (paper?proof+limits:overview+road+failure+repair+inverse+tree+simple+proof+limits);
    const css=hybrid?fs.readFileSync(path.join(__dirname,'hybrid.css'),'utf8'):'';
    const extra=hybrid&&!paper?'<a href="#declarations">'+E(hybrid.label)+'</a>':'';
    return `<!doctype html><html lang="${htmlLang(meta.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>${E(model.title)} · REA-math</title><style>${style()}${css}</style></head>
<body><header><nav><b>REA-math　<i>${summary.version}</i></b>${nav}${extra}</nav>
<div class="hero"><small>${E(summary.target)}　·　${E(summary.status)}</small><h1>${E(model.title)}</h1>${P(paper?model.abstract:model.overview.method)}</div></header>
<main>${body}</main>
<footer>${E(t.dStatus)}<br>REA-math · ${E(summary.graph)}</footer></body></html>\n`;
  }
  const article=['# '+model.title,model.abstract,...(hybrid?.paper||rows.flatMap((r,k)=>['## '+title(k),r.pivot.before,r.pivot.derivation,r.pivot.after,...(review[k].gap?[t.dCorrection+' · '+review[k].gap]:[])])),'## '+t.dBoundary,model.limits,t.dStatus];
  const index=['# '+meta.target,t.dStatus,...discovery.md,...(hybrid?.references||rows.flatMap((r,k)=>['## '+title(k),r.pivot.repair,r.anchor.file+' · '+r.anchor.start+'–'+r.anchor.end,trail(r),verdict(review[k].status)+' · '+review[k].note])),'## '+t.dOpen,...open.map(x=>x.reason)];
  return {'report.html':page(false),'paper.html':page(true),'paper.md':article.join('\n\n')+'\n','PROOF.md':index.join('\n\n')+'\n'};
};
