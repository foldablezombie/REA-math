'use strict';
const sentences={
  ko:['순서의 추이성','두 부등식의 중간항을 연결한다.','방향을 뒤집는다.','결론이 뒤집히면 성립하지 않는다.','공통 중간항을 찾는다.','가정을 바꾸면 어떻게 될까?','순서를 유지해 결론을 얻는다.'],
  en:['Transitivity of order','Join two inequalities at their middle term.','Reverse the inequalities.','Reversing the conclusion fails.','Look for the shared term.','What if we changed the premise?','Keep the order to reach the conclusion.'],
  ja:['順序の推移性','二つの不等式を中間項でつなぐ。','不等号を逆にする。','結論を逆にすると成立しない。','共通の項を探す。','仮定を変えたらどうなるか。','順序を保つと結論が得られる。'],
  zh:['序的传递性','通过中间项连接两个不等式。','改变不等号的方向。','反向的结论不成立。','寻找两式的公共项。','改变假设会怎样？','保持方向即可得到结论。']
};
function provider(lang){
  const [title,law,invert,obstacle,tip,ask,conclusion]=sentences[lang];
  const anchor='Demo.chain',quote='(hab : a ≤ b)';
  const routes=[law,invert].map((label,i)=>({id:'p'+i,label,construction:label,mechanism:label,comparison:ask,obstacle}));
  const experiment={id:'order',refs:['problem'],question:ask,bridge:law,domain:{x:[-1,0,1]},candidates:routes.map(({label},i)=>({label,values:{y:i?'-x':'x'}})),metrics:{},tests:[{label:law,lhs:'y',op:'>=',rhs:'0'}]};
  const m={id:'step',key:law,demand:ask,risk:'direct',title,anchor,consumer:anchor,quote,refs:[],trials:[]};
  const exercise={prompt:'$a ≤ b ≤ c$ ?',hint1:tip,hint2:law,answer:conclusion,transfer:ask,solution:obstacle};
  const rows=['q01','q02'].map(id=>({id,answer:law,transfer:obstacle}));
  return {
    scout:{problem:ask,reduction:tip,criterion:law,observable:tip,reject:obstacle,uncertainty:ask,routes,experiment},
    decide:{preferred:'p0',reason:law,rival:invert,falsifier:obstacle},hypotheses:{skip:tip},
    design:{opening:{question:ask,criterion:tip,choices:routes,selected:'p0',decision:law,limit:obstacle,bridge:law,prior:tip,anchor,consumer:anchor,quote,lab:'none'},units:[m]},
    exposition:{title,abstract:law,overview:{result:'a ≤ b, b ≤ c  ⇒  a ≤ c',method:law,steps:[{id:'step',title,detail:tip}]},units:[{...m,why:tip,strategy:law,concept:tip,given:'$a ≤ b ≤ c$',claim:'$a ≤ c$',derivation:law,use:conclusion,alternative:{kind:'loss',text:obstacle},exercise,pivot:{before:tip,temptation:invert,failure:obstacle,repair:law,after:conclusion}}]},
    reader:rows,rebuild:rows,source:rows.map(({id})=>({id,source:'supported',gap:null,note:law})),
    zoom:rows.map(({id})=>({id,anchor,quote,status:'supported',check:tip,lesson:law})),
    grade:rows.map(({id})=>({id,first:'yes',rebuilt:'yes',transfer:'yes',note:law}))
  };
}
module.exports=provider;
