'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const app=read('ui.js').replace('/* DEMO */',()=>read('demo.json').trim());
const html=read('shell.html').replace('/* ENGINE */',()=>read('../scripts/verifier.js')+'\n'+read('../scripts/ledger.js')).replace('/* APP */',()=>app);
fs.writeFileSync(path.join(__dirname,'../REA-lean4.html'),html);
