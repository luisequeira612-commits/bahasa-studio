'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const {test}=require('node:test');
test('German-only audio export includes complete A1-B2 draft without traversing other languages',()=>{
 const root=path.join(__dirname,'..');
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'guardi-de-audio-'));
 try{
  const output=path.join(temp,'manifest.json');
  const result=spawnSync(process.execPath,[path.join(root,'scripts/export-audio-manifest.mjs'),'--all-languages','--language','de','--include-planned','--include-german-draft','--output',output],{cwd:root,encoding:'utf8',timeout:60000});
  assert.equal(result.status,0,result.stderr||result.stdout);
  assert.doesNotMatch(result.stdout,/Audio stage id:/);
  const entries=JSON.parse(fs.readFileSync(output,'utf8'));
  assert.ok(entries.length>0);
  assert.ok(entries.every(entry=>entry.language==='de'));
  assert.ok(entries.some(entry=>entry.text==='Guten Morgen'));
  const coveredUnits=new Set(entries.flatMap(entry=>(entry.sources||[]).map(source=>source.unit)));
  for(const [level,count] of [['a1',20],['a2',24],['b1',24],['b2',24]]){
   for(const unit of Array.from({length:count},(_,i)=>i+1)){
    assert.ok(coveredUnits.has('de_'+level+'_u'+unit),'German-only export must include '+level.toUpperCase()+' unit '+unit);
   }
  }
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
