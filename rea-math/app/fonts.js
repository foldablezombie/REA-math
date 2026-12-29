'use strict';
const fs=require('node:fs'),path=require('node:path');
module.exports=function styles(){
  const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
  return read('../assets/katex/katex.min.css').replace(/,url\([^)]+\) format\([^)]+\)/g,'').replace(/url\((?:.\/)?fonts\/([\w.-]+)\)/g,(_,name)=>'url(data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,'../assets/katex/fonts',name)).toString('base64')+')');
};
