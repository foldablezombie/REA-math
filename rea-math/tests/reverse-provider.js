'use strict';
module.exports=function reverseProvider(){
  const anchor='Demo.chain',quote='(hab : a ≤ b)';
  const inverse={anchor,unknown:'u',scope:'example',derivation:'algebra',rows:[{a:1,b:0,c:-8,op:'>',why:'lo'},{a:1,b:-1,c:4,op:'<',why:'hi'}],probes:['0','1/2','1']};
  const mock=require('./sample-provider')('en');
  const review={reason:'review',next:'proof',status:'uncertain'};
  const routes=['A','B','C'].map(id=>({id,title:id,construction:id,partial:'test',obstruction:'x',next:'y'}));
  Object.assign(mock,{
    'directions-blind':{routes,preferred:null,assumption:'a',criterion:'b',reason:'c'},
    'discovery-case':{title:'path',problem:'</script><script>bad()</script>',need:'1',comparison:'2',derivation:'3',root:anchor,rootQuote:quote,
      caseStudy:{pair:null,attempt:'0',step1:'1',step2:'2',salvage:'3',breaks:'4',oldDefinition:'5',newDefinition:'6',repair:'7',price:'8',use:'9',anchor,quote},
      inverse,simplify:{anchor,quote,old:'a',proposal:'b',proof:'c',scope:'d',obligation:'e'},
    },unfold:{path:[{name:anchor,quote,need:'1',failed:'2',move:'3',use:'4'}],boundary:'stop'},
    critique:{inverse:review,simplification:review,path:review,definition:review},
    reconstruction:{title:'Proof',abstract:'a',overview:mock.exposition.overview,limits:'scope',
      units:['entry','step'].map(id=>({id,before:'a',temptation:'b',failure:'c',repair:'d',after:'e',derivation:'f'}))},
    'source-review':['entry','step'].map(id=>({id,status:'supported',note:'n',gap:null}))
  });
  return mock;
}

module.exports.translate=function translate(stage,files){
  const lang=stage.slice('translate-'.length);
  const prefix={ko:'한국어',ja:'日本語',zh:'简体中文'}[lang];
  return Object.fromEntries(Object.entries(JSON.parse(files['passages.json'])).map(([k,x])=>[k,prefix+' '+x.text]));
};
