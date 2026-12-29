'use strict';
// Erase comments without joining tokens or moving source coordinates.
// Strings (including r##"..."##), quoted names and character literals are data.
function strip(s,maskStrings=false){
  let i=0,out='',line=0,block=0,nested=0;
  const blank=x=>x.replace(/[^\r\n\t]/gu,' ');
  function take(end,hide){
    const part=s.slice(i,end);
    out+=hide?blank(part):part;i=end;
  }
  while(i<s.length){
    if(s.startsWith('--',i)){
      line++;let j=i+2;
      while(j<s.length&&!/[\n\r]/.test(s[j]))j++;
      take(j,true);continue;
    }
    if(s.startsWith('/-',i)){
      block++;let depth=1,j=i+2;
      while(j<s.length&&depth){
        if(s.startsWith('/-',j)){nested++;depth++;j+=2}
        else if(s.startsWith('-/',j)){depth--;j+=2}
        else j++;
      }
      if(depth)throw Error('닫히지 않은 Lean 주석');
      take(j,true);continue;
    }
    if(s[i]==='«'){
      const j=s.indexOf('»',i+1);
      if(j<0)throw Error('닫히지 않은 Lean 이름');
      take(j+1,false);continue;
    }
    if(s[i]==='r'&&!/[\p{L}\p{N}_']/u.test(s[i-1]||'')){
      const m=s.slice(i,i+256).match(/^r(#*)"/);
      if(m){
        const end='"'+m[1],j=s.indexOf(end,i+m[0].length);
        if(j<0)throw Error('닫히지 않은 Lean 원시 문자열');
        take(j+end.length,maskStrings);continue;
      }
    }
    if(s[i]==="'"&&!/[\p{L}\p{N}_']/u.test(s[i-1]||'')){
      const m=s.slice(i,i+12).match(/^'(?:\\(?:x[\da-fA-F]{2}|u[\da-fA-F]{4}|.)|[^'\\\n])'/u);
      if(m){take(i+m[0].length,maskStrings);continue}
    }
    if(s[i]==='"'){
      let j=i+1;
      while(j<s.length&&s[j]!=='"')j+=s[j]==='\\'?2:1;
      if(j>=s.length)throw Error('닫히지 않은 Lean 문자열');
      take(j+1,maskStrings);continue;
    }
    out+=s[i++];
  }
  return {text:out,line,block,nested};
}
module.exports=strip;
