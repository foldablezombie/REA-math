'use strict';
const {mask}=require('./lean');
// Keep the original splitter only for historical reports and checkpoints.
function legacySignature(graph,sources){
  const node=graph.nodes.find(n=>n.name===graph.target);
  const text=n=>mask(sources[n.file].replace(/\r\n?/g,'\n')).split('\n').slice(n.start-1,n.end).join('\n');
  const source=text(node);
  // Exclude proof binders at top-level. Defaulted parameters need the colon inside brackets.
  let depth=0,end=-1;
  const head=source.match(/(?:theorem|lemma)\s+(?:«[^»]*»|[^\s({[:]+)/u);
  if(!head)throw Error('명제 머리부를 찾을 수 없습니다.');
  const start=head.index+head[0].length;
  for(let i=start;i<source.length;i++){
    if(!depth&&source.startsWith(':=',i)){end=i;break}
    if('([{⦃'.includes(source[i]))depth++;
    if(')]}⦄'.includes(source[i]))depth--;
  }
  if(end<0||depth!==0)throw Error('증명과 명제의 경계가 불분명합니다. 명시적인 := 형식을 사용하세요.');
  return source.slice(start,end).trim();
}

// Only the signature may seed a blind question.
function statementOf(graph,sources,open=false,syntax=require('./declaration').targetDeclaration(graph,sources)){
  let statement=(syntax ? syntax.signature : legacySignature(graph,sources)).replace(/^:\s*/,'');
  if(!statement||/\b(?:by|where|sorry|admit|termination_by)\b/u.test(statement))throw Error('문제에 증명 코드가 섞여 있습니다.');
  if(open){
    if(!/^(?:¬\s*)?[\p{L}_][\p{L}\p{M}\p{N}_.'!?]*$/u.test(statement))throw Error('--open-question은 명제 이름 하나 또는 그 부정에만 사용하세요.');
    statement=statement.replace(/^¬\s*/,'');
  }
  return statement;
}
function question(graph,sources,open=false,syntax){
  const statement=statementOf(graph,sources,open,syntax);
  const text=n=>mask(sources[n.file].replace(/\r\n?/g,'\n')).split('\n').slice(n.start-1,n.end).join('\n');
  const defs=[],seen=new Set();
  const eligible=graph.nodes.filter(n=>['def','abbrev','structure','inductive'].includes(n.kind));
  const collect=s=>{
    const words=new Set(s.match(/[\p{L}_][\p{L}\p{M}\p{N}_'!?]*/gu)||[]);
    for(const n of eligible){
      const leaf=n.name.split('.').at(-1);
      if(seen.has(n.name)||!words.has(leaf))continue;
      const matches=eligible.filter(d=>d.name.split('.').at(-1)===leaf);
      if(matches.length>1&&!s.includes(n.name))continue;
      seen.add(n.name);
      const def=text(n).trim();
      if(/\b(?:by|theorem|lemma|sorry|admit|opaque|example|axiom)\b/u.test(def)||def.includes('#'))continue;
      collect(def);
      defs.push(def);
    }
  };
  collect(statement);
  const body=[open?'Open question. Is the following proposition true or false?':'Problem to establish (Lean binders and proposition)',statement,
    ...(defs.length?['Definitions used by the question',...defs]:[])].join('\n\n');
  if(body.length>32000)throw Error('문제 정의의 범위를 좁혀 주세요.');
  return body+'\n';
}
module.exports=question;
module.exports.statementOf=statementOf;
