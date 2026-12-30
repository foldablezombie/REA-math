'use strict';
const {paragraphs}=require('./pipeline/review');
const labels={
  ko:['명제와 전제','발상 복원','원고만 읽은 검토','선언과 사용처','직접 참조','공개 또는 로컬 컴파일 기록의 참조를 대조했습니다. 독립적인 커널 재검증과 자연어의 형식 검증은 수행하지 않았습니다.','최초 탐색에는 명제의 이름만 주어졌습니다.','타입','본문','둘 다','구분 없음','이름 추정','독자 검토','전제 인용','근거 자료','해설 순서','사용처','수정 후 별도 대조','원문 위치','수학적 진술','보조정리 경로'],
  en:['Claims and premises','Reconstructed motivation','Reading without sources','Declarations and uses','Direct references','Checked references in imported compilation records. No independent kernel replay or formal verification of prose.','The initial exploration had only the name of the proposition.','Type','Body','Both','Combined','Lexical','Reader','Clause citations','Evidence','Contents','Used by','Independently rechecked','Source','Statement','Proof path'],
  ja:['命題と前提','動機の再構成','原稿のみの検討','宣言と使用箇所','直接参照','コンパイル記録の参照を照合しました。独立したカーネル再検証と自然言語の形式検証は行っていません。','初期探索には命題名のみが与えられました。','型','本体','両方','区別なし','名前の推定','読者','条件の引用','根拠','目次','使用先','修正後の再検討','原文','命題','証明経路'],
  zh:['命题与前提','动机重构','仅审阅文章','声明和使用位置','直接引用','已核对编译记录中的引用。未独立重放内核，也未形式化验证文章。','初步探索仅获得命题名称。','类型','正文','两者','未区分','名称推断','读者','条件引文','依据','目录','使用处','修改后独立复核','原文','命题','证明路径']
};
function render(data,summary,meta,t,ui){
  const {E,P,H,label,fold,section,source,title,trail,verdict,table}=ui;
  const s=data.supplement,L=labels[meta.lang],{rows,review}=data;
  const modern=!!s.plan;
  const M={en:['Discovery review','Final reading','Revisions accepted','Evidence coverage','Source','Reading'],
    ko:['발상 검토','최종 독해','채택된 수정','근거 대응','출처','독해'],
    ja:['発想の検討','最終読解','採用した修正','根拠の対応','出典','読解'],
    zh:['思路审查','最终阅读','已采纳的修订','依据覆盖','来源','阅读']}[meta.lang];
  const role=k=>({T:L[7],V:L[8],TV:L[9],combined:L[10],name:L[11],root:'◎'}[k]||k);
  const names=new Map(rows.map((r,i)=>[r.id,title(i)]));
  const jump=id=>'<a href="#unit-'+E(id)+'">'+E(names.get(id))+'</a>';
  const link=(r,k)=>'<a href="#unit-'+E(r.id)+'"><small>'+String(k+1).padStart(2,'0')+'</small> '+E(title(k))+'</a>';
  const head='<div class="proof-meta"><b>'+E(summary.basis)+'</b>　'+E(L[13])+' '+summary.clauses+'　·　'+E(L[1])+' '+summary.forks+
    '　·　'+E(L[17])+' '+summary.rechecked+'</div>'+(summary.definitionMissing?'<small>'+E(L[6])+'</small>':'')+
    (s.notes?.length?'<div class="proof-meta">'+E(summary.basis==='source-lexical'?t.dStatus:L[5])+'</div>':'')+
    '<div class="contents" aria-label="'+E(L[15])+'">'+rows.map(link).join('')+'</div>';
  function clauses(id){return s.clauses.filter(c=>c.claimId===id)}
  const notes=id=>(s.notes||[]).filter(n=>n.id===id);
  const editor={ko:'검토 후 보충 · 인용만 자동 대조',en:'After review · only quotations checked automatically',ja:'検討後の補足 · 引用のみ自動照合',zh:'审阅后补充 · 仅自动核对引文'}[meta.lang];
  const supplement=id=>notes(id).map(n=>'<div class="fork"><small>'+E(editor)+'</small><h4>'+E(n.title)+'</h4>'+
    n.body.split(/\n\n+/).map(P).join('')+fold(L[14],n.sources.map(c=>source({...c,name:'Lean'},c.quote)).join(''))+'</div>').join('');
  const appendix=id=>notes(id).flatMap(n=>['### '+editor+' · '+n.title,n.body,
    ...n.sources.map(c=>'- '+c.file+' L'+c.start+'–'+c.end+'　`'+c.quote.replace(/\s+/g,' ')+'`')]);
  const agentLabels={
    en:['Semantic Auditor','Challenger'],ko:['의미 대조','반론 검토'],
    ja:['意味の照合','反論の検討'],zh:['语义核对','反驳审查']
  }[meta.lang];
  function independent(k){
    if(!s.agents)return [];
    const r=rows[k].review;
    const semantic=r.semantic.map(x=>[x.basis ? M[4]+' · '+x.clause+' · '+x.basis : agentLabels[0]+' · '+x.clause,x]);
    return [...semantic,[agentLabels[1],r.challenger]];
  }
  function reviewExtra(k){
    if(!modern)return '';
    return [s.motivation[k],s.holdout[k]].map((v,j)=>fold(M[j]+' · '+verdict(v.status),P(v.note)+(v.gap?P(v.gap):''))).join('')+
      independent(k).map(([name,v])=>fold(name+' · '+verdict(v.status),
        (v.lean?P(v.lean.quote)+(v.article.quote?P(v.article.quote):''):P(v.quote))+
        P(v.note)+(v.test?P(v.test):'')+(v.gap?P(v.gap):''))).join('');
  }
  function article(r,k){
    const x=r.pivot,y=review[k],z=s.reader[k],statement=s.spine[k];
    const alternative = x.fork && ('partial' in x.fork ? P(x.fork.partial)+P(x.failure)
      : P(x.fork.comparison || x.fork.reason));
    const explanation=x.fork?'<div class="fork"><small>'+E(L[1])+'</small>'+P(x.temptation)+alternative+P(x.repair)+'</div>':P(x.repair);
    const material=clauses(r.id).map((c,j)=>{
      const ref=modern&&s.links[k].claims[j].paragraph;
      return '<div class="condition">'+(ref?'<small>'+E(c.id+' → '+ref)+'</small>':'')+P(c.condition)+source({...c,name:c.source},c.quote)+'</div>';
    }).join('');
    const path=r.references.length?r.references.map(v=>'<li><code>'+E(v.from)+'</code> → <code>'+E(v.to)+'</code> <b>'+E(role(v.role))+'</b></li>').join(''):'<li>'+E(r.anchor.name)+'</li>';
    return '<article id="unit-'+E(r.id)+'">'+H(String(k+1).padStart(2,'0')+'　'+title(k))+P(x.before)+explanation+
      (modern?x.derivation.split(/\n\n+/).map(P).join(''):P(x.derivation))+(x.fork?.cost?P(x.fork.cost):'')+(x.fork?.revisit?P(x.fork.revisit):'')+P(x.after)+
      (y.gap?'<aside>'+label(t.dCorrection,y.gap)+'</aside>':'')+
      supplement(r.id)+
      fold(L[0]+' · '+clauses(r.id).length,label(L[19],statement.statement)+label(L[16],statement.use)+material)+
      fold(L[20]+' · '+r.anchor.name,source(r.anchor,x.quote)+'<ol>'+path+'</ol>'+label(t.dReview+' · '+verdict(y.status),y.note))+
      fold(L[2]+' · '+verdict(z.status),P(z.note)+(z.gap?P(z.gap):''))+reviewExtra(k)+'</article>';
  }
  function entry(v){
    const direct=v.references.map(([n,r])=>'<li><code>'+E(n)+'</code>　'+E(role(r))+'</li>').join('');
    return fold(v.name+'　·　'+v.references.length,source(v,v.name)+'<p>'+v.usedBy.map(jump).join(' · ')+'</p>'+
      (direct?'<h4>'+E(L[4])+'</h4><ul>'+direct+'</ul>':'')+P(v.path?.join(' → ')||t.dNoPath));
  }
  const index=section('declarations',L[3]+' · '+s.references.length,
    P(summary.basis+'　·　T '+L[7]+'　·　V '+L[8]+'　·　TV '+L[9])+
    s.references.map(entry).join(''));
  const proof=section('structure',t.dProof,rows.map(article).join(''));
  const reviews=modern?P(M[2]+' '+summary.rewritten+'/'+summary.attempted+'　·　'+M[3]+' '+summary.coverage+'/'+summary.clauses)+
    table([t.dLogic,M[4],M[5],M[0],M[1]],rows.map((r,k)=>[title(k),...[review,s.reader,s.motivation,s.holdout].map(a=>verdict(a[k].status))])):table([t.dLogic,t.dReview,L[12]],rows.map((r,k)=>[title(k),verdict(review[k].status),verdict(s.reader[k].status)]));
  const paper=rows.flatMap((r,k)=>['## '+title(k),...paragraphs(r.pivot),...(review[k].gap?[t.dCorrection+' · '+review[k].gap]:[]),...appendix(r.id)]);
  const references=rows.flatMap((r,k)=>['## '+title(k),s.spine[k].statement,s.spine[k].use,trail(r),
    ...clauses(r.id).map(c=>'- '+c.condition+'　`'+c.source+'` · '+c.file+' L'+c.start+'–'+c.end+'　`'+c.quote.replace(/\s+/g,' ')+'`'),
    verdict(review[k].status)+' · '+review[k].note,L[12]+' · '+s.reader[k].note,
    ...(modern?[M[0]+' · '+s.motivation[k].note,M[1]+' · '+s.holdout[k].note]:[]),...independent(k).flatMap(([name,v])=>
      [name+' · '+verdict(v.status),v.note,v.test,v.gap].filter(Boolean)),...appendix(r.id)]);
  const sources=s.references.map(x=>'- `'+x.name+'`　'+x.file+' L'+x.start+'–'+x.end+' → '+x.usedBy.join(', '));
  return {head,proof,index,reviews,paper,references:[...references,'## '+L[3],...sources],status:summary.basis==='source-lexical'?t.dStatus:L[5],label:L[3]};
}
module.exports=render;
