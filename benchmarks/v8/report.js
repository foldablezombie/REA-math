'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {esc}=require('../../rea-math/scripts/publish');
const out='output/v8/',load=k=>JSON.parse(fs.readFileSync(out+k+'.json'));
const v=load('verification'),a=v.verify,p=require('./protocol.json');
const docs=['v7','v8','tao','edited'],names=['7.0 편집본','8.0 초고','타오 v2','8.0 편집본'];
const runs=docs.map(k=>load('test-'+k).result),labels={supported:'충분',partial:'부분',absent:'없음'};
const header=names.map(s=>'<th>'+s+'</th>').join('');
const questions=p.questions.map((q,i)=>'<details><summary><b>0'+(i+1)+'</b> '+esc(q)+'</summary>'+runs.map((r,k)=>{
  const x=r.reading[i];
  return '<h4>'+names[k]+' · '+labels[x.status]+'</h4><p>'+esc(x.answer)+'</p><small>평가 입력의 빈 줄을 제외한 행　'+x.lines.join(' · ')+'</small>';
}).join('')+'</details>').join('');
const table=p.questions.map((q,i)=>'<tr><th>'+['직교쌍','대각과 이동','작은 섭동','유한 성공','공통 하한','양 끝 평균','계수 소거','극한 순서'][i]+'</th>'+runs.map(r=>'<td class="'+r.reading[i].status+'">'+labels[r.reading[i].status]+'</td>').join('')+'</tr>').join('');
const totals=docs.map(k=>'<td>'+v.checks[k].supported+' / 8</td>').join('');
const tasks=p.variations.map((t,i)=>'<details><summary>'+esc(t.prompt)+'</summary><p>기대값　'+p.expected[i].join(' · ')+'</p><p>자료 없이 답한 근거　'+esc(load('test-control').result.transfer[i].reason)+'</p></details>').join('');
const archive=[['초고',a.original],['편집본',a.outcome]].map(([name,g])=>'<tr><th>'+name+'</th>'+['supported','gaps','first','rebuilt','transfer'].map(k=>'<td>'+g[k]+'</td>').join('')+'</tr>').join('');
const outstanding=load('isp/open').map(x=>'<li>'+esc(x.id||x.trial||x.target)+' · '+esc(x.reason)+'</li>').join('');
const outcomes=load('isp/revision-grade').map(x=>'<details><summary>'+x.id+'　'+[x.first,x.rebuilt,x.transfer].join(' · ')+'</summary><p>'+esc(x.note)+'</p></details>').join('');
const test=load('mutations');
const mutations=test.cases.map((x,i)=>'<details><summary>'+esc(x.before+' '+x.after)+'</summary><p>기대 · '+(x.correct?'성립':'오류')+'　판정 · '+esc(test.replies[i].status)+'</p><p>'+esc(test.replies[i].check)+'</p><p>'+esc(test.replies[i].lesson)+'</p></details>').join('');
const samples=v.samples.map((t,i)=>'<tr><th>'+['사전 궤도','사슬 연결','끝점 분리','오차 평균'][i]+'</th><td>'+t.points+'</td><td>'+t.results.join(' · ')+'</td><td>'+t.conditions+'</td><td>'+v.reconstruction[i].matched+'/'+v.reconstruction[i].total+'</td></tr>').join('');
const data={header,questions,table,totals,tasks,archive,mutations,samples,outstanding,outcomes,first:a.original.first,second:a.outcome.first,prompts:v.promptChanges.join(' · '),focused:a.focused,fields:a.fields};
const body=fs.readFileSync(__dirname+'/report.html','utf8').replace(/@@([a-zA-Z]+)@@/g,(_,k)=>{assert(Object.hasOwn(data,k));return data[k]});
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(out+'index.html','utf8'),body);
else fs.writeFileSync(out+'index.html',body,{flag:'wx'});

