'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..','languages','it','curriculum');
function loadLevel(level,files){
 const sandbox={window:{},globalThis:{}};
 for(const file of files)vm.runInNewContext(fs.readFileSync(path.join(root,level,file),'utf8'),sandbox,{timeout:5000});
 return sandbox.window.GUARDI_CURRICULUM_BLOCKS.it[level.toUpperCase()];
}
const a1Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js'];
const a2Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js'];
const b1Files=['units-01-03.js','units-04-08.js','units-09-10.js','units-11-12.js','units-13-14.js','units-15-16.js','units-17-18.js','units-19-20.js','units-21-22.js','units-23-24.js','units-25-26.js','units-27-28.js','units-29-30.js','units-31-32.js','units-33-34.js','units-35-36.js','units-37-38.js','units-39-40.js','units-41-42.js','units-43-44.js','units-45-46.js'];
const blockIds=files=>files.map(file=>file.match(/units-(\d+)-(\d+)/)).map(m=>String(Number(m[1])).padStart(2,'0')+'-'+String(Number(m[2])).padStart(2,'0'));
test('Italian B1 U45-U46 have five sequential lessons, twelve new words and sixteen varied unit exercises',()=>{
 const b1=loadLevel('b1',b1Files),units=Array.from(b1['45-46'].units);
 assert.deepEqual(units.map(u=>u.unitNumber),[45,46]);
 for(const u of units){
  assert.equal(u.vocab.length,12,u.id);assert.equal(u.lessons.length,5,u.id);assert.equal(u.exercises.length,12,u.id);assert.equal(u.exercises.length+u.lessons.reduce((n,l)=>n+l.exercises.length,0),22,u.id+' BS-ADS exercise contract');
  assert.equal(new Set(u.vocab.map(w=>w.id)).size,12,u.id);
  assert.ok(u.vocab.every(w=>w.verification.status==='not_checked'&&w.ex&&w.exEsp&&/[.!?]/.test(w.ex)),u.id);
  const ids=new Set(u.vocab.map(w=>w.id)),introduced=new Set();
  for(const l of u.lessons){
   assert.ok(l.title&&l.objective&&l.grammar,u.id);assert.ok(l.exercises.length===2,u.id+' '+l.title);
   for(const id of l.reviewVocabIds)assert.ok(introduced.has(id),u.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...l.vocabIds]),exercised=new Set(l.exercises.map(e=>e.vocabId));
   for(const e of l.exercises)assert.ok(available.has(e.vocabId),u.id+' exercises before introduction: '+e.vocabId);
   assert.ok(l.vocabIds.some(id=>exercised.has(id)),u.id+' does not practice new vocabulary');if(l.reviewVocabIds.length)assert.ok(l.reviewVocabIds.some(id=>exercised.has(id)),u.id+' does not practice review vocabulary');
   for(const id of l.vocabIds){assert.ok(!introduced.has(id),id);introduced.add(id);}
  }
  assert.deepEqual([...introduced],Array.from(u.vocab,w=>w.id),u.id+' vocabulary order');
  assert.deepEqual([...new Set(u.exercises.map(e=>e.type))].sort(),['mc','order','translate_es_target','write'],u.id);
  assert.deepEqual([...new Set(u.exercises.map(e=>e.vocabId))].sort(),Array.from(ids).sort(),u.id+' unit exercises do not cover all vocabulary');
  for(const e of u.exercises)assert.ok(ids.has(e.vocabId),u.id+' unknown exercise vocabulary '+e.vocabId);
  for(const e of u.exercises.filter(e=>e.type==='order')){assert.notDeepEqual([...e.words],[...e.correctOrder],u.id+' order is not shuffled');assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort(),u.id+' order tokens differ');}
  for(const e of u.exercises.filter(e=>e.type==='write'))assert.ok(e.prompt&&e.hint&&e.modelAnswer&&e.modelAnswer.split(/\s+/).length>=6,u.id+' incomplete writing model');
 }
});
test('Italian B1 U45-U46 vocabulary has no exact duplicates against A1, A2 or B1 U1-U50',()=>{
 const a1=loadLevel('a1',a1Files),a2=loadLevel('a2',a2Files),b1=loadLevel('b1',b1Files);
 const prior=[...a1Files.flatMap((f,i)=>Array.from(a1[blockIds(a1Files)[i]].units)),...a2Files.flatMap((f,i)=>Array.from(a2[blockIds(a2Files)[i]].units)),...['01-03','04-08','09-10','11-12','13-14','15-16','17-18','19-20','21-22','23-24','25-26','27-28','29-30','31-32','33-34','35-36','37-38','39-40','41-42','43-44'].flatMap(id=>Array.from(b1[id].units))];
 const existing=new Set(prior.flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase('it'))));
 const fresh=Array.from(b1['45-46'].units).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase('it')));
 assert.equal(fresh.filter(w=>existing.has(w)).length,0);assert.equal(new Set(fresh).size,fresh.length);
});
test('Italian B1 manifest registers U1-U50 of a planned 50-unit draft',()=>{
 const source=fs.readFileSync(path.join(root,'b1','index.js'),'utf8'),sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 const m=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.it.B1;
 assert.equal(m.totalUnits,50);assert.equal(m.draft,true);
 assert.deepEqual(Array.from(m.publishedUnits),Array.from({length:50},(_,i)=>i+1));
 assert.ok(m.blocks.some(b=>b.id==='45-46'&&b.path.endsWith('units-45-46.js')));
});
test('Italian B1 U46 explicitly remains audio-pending rather than claiming completed listening practice',()=>{
 const b1=loadLevel('b1',b1Files),u=b1['45-46'].units[1];
 assert.match(u.trap,/non contiene ancora file audio/i);
 assert.match(u.grammar,/gli audio reali saranno aggiunti/i);
 assert.ok(u.exercises.every(e=>e.type!=='listen'));
});
