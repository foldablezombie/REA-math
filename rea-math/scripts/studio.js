#!/usr/bin/env node
'use strict';
// One local user. Browser requests never select a server path, command or executable.
const fs=require('node:fs'), path=require('node:path'), http=require('node:http');
const {randomBytes}=require('node:crypto'), {spawn}=require('node:child_process');
const cli=path.join(__dirname,'cli.js');
const {book}=require('./brief');
function validate(body){
  const {files,entry,target,lang,writer,reviewer}=body;
  if(!Array.isArray(files)||!files.length||files.length>1200||!['en','ko','ja','zh','all'].includes(lang)||
    ![writer,reviewer].every(v=>['codex','claude','gemini'].includes(v)))throw Error('Invalid project or provider');
  const seen=new Set();
  for(const f of files){
    if(typeof f.name!=='string'||!f.name.endsWith('.lean')||f.name.length>500||
      f.name.split('/').some(s=>!s||s.startsWith('.')||s.startsWith('-')||/[:\\\x00-\x1f]/.test(s))||
      typeof f.text!=='string'||seen.has(f.name))throw Error('Invalid Lean path');
    seen.add(f.name);
  }
  const src=files.find(f=>f.name===entry);
  if(!src||typeof target!=='string'||target.startsWith('-')||
    !require('./lean-parser')(require('./strip'),()=>null).parse(entry,src.text).nodes.some(n=>n.name===target&&['lemma','theorem'].includes(n.kind)))
    throw Error('Invalid entry or target');
}
function studio({archive,root=path.resolve('rea-books')}={}){
  const key=randomBytes(32).toString('hex');
  let current=archive?{dir:path.resolve(archive),state:'ready'}:null;
  const html=fs.readFileSync(path.join(__dirname,'../REA-math.html'),'utf8')
    .replace('<head>','<head><meta name="rea-session" content="'+key+'">');
  function execute(job,args,done){
    job.stage=args[0];job.state='running';job.error='';
    const child=spawn(process.execPath,[cli,...args],{stdio:['ignore','pipe','pipe']});
    let stdout='',stderr='';
    child.stdout.setEncoding('utf8').on('data',s=>stdout+=s);
    child.stderr.setEncoding('utf8').on('data',s=>{
      stderr=(stderr+s).slice(-1600);
      const match=stderr.match(/· ([\w-]+) \d+\s*$/);
      if(match)job.stage=match[1];
    });
    child.on('error',e=>stderr=e.message);
    child.on('close',code=>{
      try{
        if(code!==0)throw Error(stderr||'CLI '+code);
        done(JSON.parse(stdout));
      }catch(e){job.state='error';job.error=e.message.slice(-1200)}
    });
  }
  function audit(job){
    job.audit=null;
    job.discovery=job.discovery||fs.existsSync(path.join(job.dir,'discovery'));
    execute(job,[job.discovery?'audit-reverse':'audit8',job.dir],result=>{
      if(job.discovery){
        const page=fs.readFileSync(path.join(job.dir,'report.html'),'utf8');
        if(require('./lean').digest(page)!==result.page)throw Error('Report changed');
        const paper=fs.readFileSync(path.join(job.dir,'paper.html'),'utf8');
        if(require('./lean').digest(paper)!==result.paper)throw Error('Article changed');
        Object.defineProperty(job,'pages',{value:{'/report.html':page,'/paper.html':paper},configurable:true});
      }
      job.data=book(job.dir);job.audit=result;job.state='ready';
    });
  }
  function generate(body){
    validate(body);
    fs.mkdirSync(root,{recursive:true,mode:0o700});
    const run=fs.mkdtempSync(path.join(root,'run-')),src=path.join(run,'project');
    for(const file of body.files){
      const dest=path.join(src,file.name);
      fs.mkdirSync(path.dirname(dest),{recursive:true});
      fs.writeFileSync(dest,file.text,{mode:0o600,flag:'wx'});
    }
    const job=current={dir:path.join(run,'book'),generation:true,discovery:true};
    execute(job,['decompile',src,body.entry,body.target,job.dir,'--lang',body.lang,'--provider',body.writer,'--reviewer',body.reviewer],()=>audit(job));
  }
  const server=http.createServer(async(req,res)=>{
    const origin='http://127.0.0.1:'+server.address().port;
    const send=(code,body,mime='application/json')=>{
      res.writeHead(code,{'Content-Type':mime+'; charset=utf-8','Cache-Control':'no-store','X-Frame-Options':'DENY',
        'Cross-Origin-Resource-Policy':'same-origin','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
      res.end(mime==='application/json'?JSON.stringify(body):body);
    };
    if(req.headers.host!==origin.slice(7))return send(403,{});
    if(req.method==='GET'){
      const pathname=req.url.split('?')[0];
      if(pathname==='/')return send(200,html,'text/html');
      if(['/report.html','/paper.html'].includes(pathname)&&current?.state==='ready'&&current.audit?.page&&current.pages){
        // The verified page's own CSP pins the static language switch by hash.
        res.setHeader('Content-Security-Policy',current.audit.languages?.length>1?'sandbox allow-scripts':'sandbox');
        return send(200,current.pages[pathname],'text/html');
      }
      if(pathname==='/ledger.html')return send(200,fs.readFileSync(path.join(__dirname,'../ledger.html')),'text/html');
    }
    if(req.method!=='POST'||req.headers.origin!==origin||req.headers['x-rea-session']!==key||
      req.headers['content-type']!=='application/json')return send(403,{});
    try{
      const chunks=[];let size=0;
      for await(const c of req){
        size+=c.length;
        if(size>24*1024*1024)return send(413,{error:'24 MiB'});
        chunks.push(c);
      }
      if(req.url==='/status')return send(200,current||{state:'idle'});
      if(current?.state==='running')return send(409,{error:'Busy'});
      if(req.url==='/generate')generate(JSON.parse(Buffer.concat(chunks).toString()));
      else if(req.url==='/audit'&&current)audit(current);
      else if(req.url==='/resume'&&current?.generation&&current.state==='error'&&!current.stage.startsWith('audit')){
        const job=current;
        execute(job,['resume-reverse',job.dir],()=>audit(job));
      }else return send(400,{error:'Invalid action'});
      send(202,{state:'running'});
    }catch(e){send(400,{error:e.message})}
  });
  if(archive)audit(current);
  return server;
}
module.exports={studio,validate,book};
if(require.main===module){
  const server=studio({archive:process.argv[2]});
  server.listen(0,'127.0.0.1',()=>console.log('REA-math  ·  http://127.0.0.1:'+server.address().port+'/'));
}
