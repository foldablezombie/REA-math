'use strict';
module.exports=function reverseProvider(legacy=false,release=require('../scripts/release').version){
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
    statements:['entry','step'].map(id=>({id,statement:'statement',use:'use',clauses:[{source:anchor,condition:'antecedent',quote}]})),
    'reader-review':['entry','step'].map(id=>({id,status:'supported',note:'readable',gap:null})),
    reconstruction:{title:'Proof',abstract:'a',overview:mock.exposition.overview,limits:'scope',
      units:['entry','step'].map(id=>({id,before:'a',temptation:'b',failure:'c',repair:'d',after:'e',derivation:'f',fork:id==='step'?{partial:'partial',cost:'cost',revisit:'later'}:null}))},
    'source-review':['entry','step'].map(id=>({id,status:'supported',note:'n',gap:null}))
  });
  for(const v of mock['source-review'])v.support=[3];
  mock['motivation-review']=structuredClone(mock['reader-review']);
  mock['final-reading']=structuredClone(mock['reader-review']);
  mock['explanation-plan']={reason:'Introduce the comparison first',objects:[],growth:null,
    units:['entry','step'].map(id=>({id,title:'Transitivity',need:'order',derive:'chain',bridge:'bound',symbols:[],extra:[],alternative:null,inverse:null,simplify:null}))};
  if(!legacy){
    Object.assign(mock.reconstruction.units[0],{temptation:'',failure:''});
    mock['explanation-plan'].units[1].alternative={attempt:'b',partial:'partial',breaks:'c',salvage:'d',price:'cost'};
  }
  if(!legacy && require('../scripts/release').forecast(release)){
    for(const route of routes)Object.assign(route,{basis:'a ≤ b',prediction:'Combine the two bounds to eliminate b'});
    mock['discovery-case'].turn={route:'A',clause:'step.1',status:'aligned',
      constraint:'Link the bounds at b',retained:'Both inequalities have the same orientation',
      obstacle:null,idea:'Transitivity removes the intermediate term b',cost:null,
      action:{source:anchor,quote:'Nat.le_trans hab hbc'}};
    mock.critique.turn={status:'supported',reason:'The same b occurs in both bounds',next:'Check the endpoint'};
    if(require('../scripts/release').splitForecast({release})){
      const turn=mock['discovery-case'].turn;
      delete turn.status;
      delete turn.obstacle;
      turn.validity={status:'valid',argument:'From a ≤ b and b ≤ c transitivity gives a ≤ c'};
      turn.alignment={status:'aligned',reason:'The source applies transitivity to both hypotheses'};
      mock.critique.validity=mock.critique.turn;
      mock.critique.alignment={status:'supported',reason:'The source uses the predicted step',next:'Read both premises'};
      delete mock.critique.turn;
    }
    mock['source-review'][1].motivation=[1,2];
  }
  if(!legacy && require('../scripts/release').reviewPolicy(release)){
    mock['explanation-plan'].units[1].failureClause='step.1';
    mock['reader-review']={
      reader:mock['reader-review'],
      motivation:mock['motivation-review'].map(row=>({...row,origin:'direct',note:'The shared bound suggests transitivity.'}))
    };
    delete mock['motivation-review'];
  }
  if(!legacy && require('../scripts/release').compareChoices({release}))mock['discovery-case'].variation=null;
  const policy=!legacy && require('../scripts/release').agentPolicy(release);
  if(policy){
    if(policy==='independent-v1'){
      const reading = (id, quote) => ({ id, quote, quantifiers: [], relations: ['le'], logic: [], note: 'Weak bound', gap: null });
      mock['semantic-lean'] = ['entry.1','step.1'].map(id=>reading(id,quote));
      mock['semantic-article'] = [reading('entry.1','f'),reading('step.1','partial')];
    }else{
      mock['source-review'][0].alignment=[['supported','f']];
      mock['source-review'][1].alignment=[['supported','partial']];
    }
    mock.challenger = mock['reader-review'].reader.map((row,i)=>({...row,quote:'a',kind:i?'failure':'direct',
      test:i?'Check the two inequalities with equal endpoints.':null}));
    for(const round of [1,2])for(const key of ['semantic-article','challenger'])
      if(mock[key])mock['rounds/'+round+'/'+key]=structuredClone(mock[key]);
  }
  return mock;
}

module.exports.translate=function translate(stage,files){
  const lang=stage.slice('translate-'.length);
  const prefix={ko:'한국어',ja:'日本語',zh:'简体中文'}[lang];
  return Object.fromEntries(Object.entries(JSON.parse(files['passages.json'])).map(([k,x])=>[k,prefix+' '+x.text]));
};
