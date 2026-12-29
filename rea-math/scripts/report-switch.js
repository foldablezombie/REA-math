'use strict';
const {createHash}=require('node:crypto');
const {check}=require('./arithmetic');
const {switchLanguage,chooser,style,labels}=require('../app/language');
function combine(pages,source){
  const codes=Object.keys(pages);
  check(codes.includes('en')&&codes.every(k=>Object.hasOwn(labels,k)),'Missing English edition');
  const script='('+switchLanguage.toString()+')();';
  const hash=createHash('sha256').update(script).digest('base64');
  function body(lang){
    const html=pages[lang].split('<body>')[1].split('</body>')[0];
    return html.replace('</nav>',()=>chooser(codes,lang,source)+'</nav>');
  }
  const template=lang=>{
    const title=pages[lang].match(/<title>([\s\S]*?)<\/title>/)[1].replaceAll('"','&quot;');
    return '<template data-lang="'+lang+'" data-title="'+title+'">'+body(lang)+'</template>';
  };
  const head=pages.en.split('<body>')[0].replace(/<html lang="[^"]+">/,'<html lang="en">')
    .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/,'<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'sha256-'+hash+'\'; base-uri \'none\'; form-action \'none\'">')
    .replace('</head>','<style>'+style+'</style></head>');
  return head+'<body><div id="edition-view" data-current="en">'+body('en')+'</div>'+
    codes.filter(k=>k!=='en').map(template).join('')+'<script>'+script+'</script></body></html>\n';
}
module.exports=combine;
