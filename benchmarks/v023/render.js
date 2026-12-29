'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {dest}=require('./read'),{books:b,topics,tasks,controls,sample}=require(path.join(dest,'comparison.json'));
const c=b[2];
const e=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,name)=>'<a href="'+e(url)+'">'+e(name)+'</a>';
const book=(v,p,name)=>link('../'+v.name+'/'+p,name);
const count=(x,k)=>x.filter(v=>v[k]==='supported').length;
const tbl=(head,rows)=>'<div class="wrap" tabindex="0"><table><thead><tr>'+head.map(v=>'<th>'+e(v)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const titles=b.map(x=>x.label);
const metrics=[
 ['Source language',x=>x.language==='ko'?'Korean':'English'],['Body characters',x=>x.characters],['Whitespace-delimited words in English',x=>x.words??'—'],
 ['Generation records incl. reused stages',x=>x.providerRecords],['Attempts in saved records',x=>x.recordedAttempts],
 ['Fields in translated editions',x=>x.translatedFields],['Units',x=>x.units],['Frozen citations',x=>x.clauses],
 ['Strategic choices in the text',x=>x.forks],['Local source excerpts',x=>x.excerpts],['Sample present in local excerpts',x=>x.sampled+' / '+x.sampleSize],
 ['Post-review editorial sections',x=>x.corrections],['Citations added by editor',x=>x.correctionCitations],
 ['Source issues at publication',x=>x.source],['Reader issues at publication',x=>x.reader],
 ['All recorded open items',x=>x.open.length],['Fully recovered tasks',x=>'<strong>'+x.full+' / 6</strong>'],['Sum of task medians',x=>x.score+' / 12']
];
const score=t=>'<span class="s s'+t+'">'+['0','1','2'][t]+'</span>';
const scores=topics.map((t,i)=>[link('#task'+i,t),...b.map(x=>score(x.grades[i].median)+' <small>'+x.grades[i].scores.join(' · ')+'</small>')]);
const css=fs.readFileSync(path.join(__dirname,'style.css'),'utf8');
const header=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Reading the same Lean proof · REA-math 0.2.3</title><style>`+css+`</style></head><body>
<nav><a href="#top">REA-math</a><a href="#tasks">Six tasks</a><a href="#generation">Generation</a><a href="#checks">Reviews</a><a href="#method">Method</a></nav>
<main id="top"><header><div class="label">Riemann hypothesis　 /　 0.2.2 → 0.2.3</div>
<h1>Reading the same Lean proof</h1><p class="lead">What can a reader recover from the text alone? Three editions face the same six mathematical tasks. The new edition was written and reviewed in English, with no supplied outline, hand editing or translation.</p></header>`;
const cards=b.map((v,i)=>'<article><h3>'+e(titles[i])+'</h3><b>'+v.full+' <small>/ 6</small></b><div>tasks fully recovered</div><p>'+book(v,'paper.html','Paper ↗')+'　'+book(v,'report.html','Report ↗')+'</p></article>').join('');
const results=topics.map((t,i)=>'<details id="task'+i+'"><summary>'+('0'+(i+1))+'　'+e(t)+'</summary><p>'+e(tasks[i])+'</p>'+b.map(v=>'<section><h4>'+score(v.grades[i].median)+' '+book(v,'paper.html#unit-'+v.anchors[i],v.label+' ↗')+v.related[i].map(id=>'　'+book(v,'paper.html#unit-'+id,id+' ↗')).join('')+'</h4><p>'+e(v.grades[i].reason)+'</p><div class="links">'+[0,1,2].map(j=>link(v.name+'-read'+j+'.json','Reading '+(j+1))).join('　')+'　'+link(v.name+'-grade.json','Grades')+'</div></section>').join('')+'</details>').join('');
const post=`<h2 id="generation">How the editions were built</h2>
<p>All three use the same project graph and compiled local references. The edited edition received eight explanatory additions after its original review. The matched tasks include that prose. The original review counts predate it. The 0.2.3 pipeline adds a motivation review and a final reading, so raw issue totals have different meanings.</p>`+
tbl(['Measure',...titles],metrics.map(([name,f])=>[name,...b.map(f)]))+
'<p>Body counts include the title, abstract, article, limits and any editorial additions. Spaces and formulas count. Generation records include earlier reused experiments and exclude translation and comparison calls. Translation fields count stored strings across all secondary languages. The records do not provide billed tokens or cost.</p>'+
'<p>Local excerpt coverage uses the same 44 sampled declarations. In 0.2.3, a further '+c.extended+' source spans were shortlisted for planning and '+c.revisits+' collected over all revision attempts. Including these, '+c.searchCount+' of '+c.sampleSize+' sample declarations were retrieved. This count includes candidates even when a revision was rejected. Absent from this search were '+e(c.absentFromSearch.join(', ')||'none')+'. Retrieval alone cannot establish comprehension or correctness.</p>'+
'<h3>From proof order to teaching order</h3><p class="chain">'+e(c.designOrder.join(' → '))+'</p><p class="chain new">'+e(c.order.join(' → '))+'</p><p>'+e(c.orderReason)+'</p>'+
'<p>The plan records '+c.witnesses+' common objects, '+c.inverses+' parameter analyses, '+c.alternatives+' candidate alternatives and '+c.simplifications+' simplification tests. These counts describe planning. The published paper may adopt fewer choices.</p>'+
'<p>'+book(c,'explanation-plan.json','Plan')+'　'+book(c,'paragraph-map.json','Paragraph evidence')+'　'+book(c,'PROOF.md','Lean index')+'</p>'+
(c.arithmetic?'<h3>Checking the transcribed exponents</h3><p>For each summand divide by the proposed target power. The two entries of each residual are its constant and its coefficient of ε. Strict negativity is tested on the specified open interval, conditional on the bounds used in the transcription.</p>'+tbl(['Term','Residual','Endpoint values','Strictly negative'],c.arithmetic.terms.map(x=>[e(x.label),x.residual.join(', '),x.endpoints.join(', '),x.strict?'Yes':'No'])):'')+
'<h2 id="checks">Review history of 0.2.3</h2><p>'+c.rounds.initial.length+' initial findings across the source, reading and motivation passes. '+c.rounds.decisions.filter(x=>x.accept).length+' of '+c.rounds.decisions.length+' proposed revisions accepted. '+c.coverage+' of '+c.clauses+' clauses linked to a paragraph. A separate final reader received the selected text without the revision history.</p>'+
(c.rounds.decisions.length?tbl(['Round','Accepted','Reason','Candidate findings'],c.rounds.decisions.map(d=>[d.round,d.accept?'Yes':'No',e(d.reason),d.remaining.length])):'')+
tbl(['Section','Source','Logic','Motivation','Final reading'],c.audits.map(x=>[book(c,'paper.html#unit-'+x.id,x.id),...['source','reader','motivation','holdout'].map(k=>'<span class="'+x[k]+'">'+e(x[k])+'</span>')]))+
'<h3>'+e(c.status)+' · '+c.open.length+' open items</h3>'+c.open.map(v=>'<p><b>'+e([v.kind,v.id||v.trial].filter(Boolean).join(' / '))+'</b>　'+e(v.reason)+'</p>').join('')+
'<p>'+book(c,'review-log.json','Reviews')+'　'+book(c,'rounds.json','Revision decisions')+'　'+book(c,'open.json','Open items')+'</p>';
const method=`<h2 id="method">What this comparison measures</h2>
<p>Three fresh readings per edition used the same six prompts in rotated orders. Readers were asked to give at most 110 English words per task. This limit can penalize recovery of a long derivation even when the article states the necessary premises. Each reader saw title, abstract, numbered prose, limits and any editorial prose. Version labels, headings, citations and previous judgments were withheld. A separate model call for each edition compared all three responses with the article and the same criteria. The median of three scores is the task result.</p>
<p>These are repeated Codex judgments, not a human study. Text length, language, editing and the choice of unit boundaries differ. The tasks target known gaps in 0.2.2 and are not an unseen general benchmark. Readers can omit an available step. A low mark does not by itself prove a mathematical error. No independent Lean kernel replay or verification of the Riemann hypothesis was performed for this comparison.</p>`+
'<h3>Short controls</h3><p>On separate matched micro-examples the reader flagged '+controls.filter(x=>x.invalid==='conflict').length+' of six faulty inferences as conflicts and accepted '+controls.filter(x=>x.valid==='supported').length+' of six intended controls. This checks sensitivity on isolated statements, separately from the full papers.</p>'+
tbl(['Control','Original','Altered'],controls.map((x,i)=>[e(topics[i]),x.valid,x.invalid]))+
'<p>'+link('control-0.json','Control reading A')+'　'+link('control-1.json','Control reading B')+'　'+link('comparison.json','All metrics')+'</p>'+
'<h3>Reproduction</h3><p>Source commit <code>'+sample.revision+'</code><br>Reference archive SHA-256 <code>'+sample.archive+'</code><br>Mathlib revision for 0.2.3 <code>'+c.library+'</code></p>'+
b.map(v=>'<p>'+book(v,'audit.json',v.label+' audit')+'<br><code>'+v.record+'</code></p>').join('')+
'</main></body></html>\n';
const html=header+'<div class="cards">'+cards+'</div><h2 id="tasks">Six tasks, three readings each</h2><p><b>2</b>　Recoverable with the key premises and connection.　<b>1</b>　Partial.　<b>0</b>　Missing or incorrect. Small numbers are individual scores. The proposed target requires at least two full recoveries on every task. Select a task to compare the explanations.</p>'+tbl(['Reading task',...titles],scores)+results+post+method;
const out=path.join(dest,'comparison.html');
if(process.argv.includes('--check'))assert.equal(readFile(out),html);else fs.writeFileSync(out,html);
function readFile(f){return fs.readFileSync(f,'utf8')}
