'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..','languages','fr','curriculum');
const a1Files=['01-03','04-06','07-09','10-12','13-15','16-18','19-21','22-24'];
const a2Files=['01-03','04-06','07-09','10-12','13-15','16-18','19-21','22-24','25-27','28-30','31-33','34-36','37-40'];
const b1Files=['01-03','04-06','07-09','10-12','13-15','16-18','19-21','22-24','25-27','28-30','31-33','34-36','37-39','40-42','43-45','46-48','49-50'];
const b2Files=['01-10','11-20','21-30','31-40','41-50'];
function loadLevel(level,files){
 const sandbox={window:{},globalThis:{}};
 for(const block of files)vm.runInNewContext(fs.readFileSync(path.join(root,level,'units-'+block+'.js'),'utf8'),sandbox,{timeout:5000});
 return sandbox.window.GUARDI_CURRICULUM_BLOCKS.fr[level.toUpperCase()];
}
function allUnits(level,files){
 const blocks=loadLevel(level,files);
 return files.flatMap(block=>Array.from(blocks[block].units));
}
const normalize=s=>s.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('fr');
test('French B2 U1-U50 contain five sequential lessons, twelve new terms and seventy-two total exercises',()=>{
 const units=allUnits('b2',b2Files);
 assert.deepEqual(units.map(u=>u.unitNumber),Array.from({length:50},(_,i)=>i+1));
 const introduced=new Set();
 for(const u of units){
  assert.equal(u.vocab.length,12,u.id);
  assert.equal(u.lessons.length,5,u.id);
  assert.equal(u.exercises.length,12,u.id);
  assert.equal(u.exercises.length+u.lessons.reduce((n,l)=>n+l.exercises.length,0),72,u.id+' total exercise contract');
  assert.equal(new Set(u.vocab.map(w=>w.id)).size,12,u.id);
  assert.ok(u.vocab.every(w=>w.verification.status==='not_checked'&&Object.keys(w).sort().join(',')==='esp,id,target,verification'),u.id);
  const ids=new Set(u.vocab.map(w=>w.id)),unitIntroduced=new Set();
  for(const l of u.lessons){
   assert.ok(l.title&&l.objective&&l.grammar,u.id);
   assert.equal(l.exercises.length,12,u.id+' '+l.title);
   assert.equal(new Set(l.exercises.map(e=>e.prompt)).size,12,u.id+' '+l.title+' unique prompts');
   assert.deepEqual([...new Set(l.exercises.map(e=>e.type))].sort(),['mc','order','translate_es_target','write'],u.id+' '+l.title+' exercise modalities');
   for(const id of l.reviewVocabIds)assert.ok(unitIntroduced.has(id),u.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...unitIntroduced,...l.vocabIds]),exercised=new Set(l.exercises.map(e=>e.vocabId));
   for(const e of l.exercises)assert.ok(available.has(e.vocabId),u.id+' exercises before introduction: '+e.vocabId);
   for(const id of l.vocabIds)assert.ok(ids.has(id),u.id+' unknown new vocabulary: '+id);
   for(const id of l.vocabIds)assert.ok(exercised.has(id),u.id+' does not practice new vocabulary '+id);
   for(const id of l.reviewVocabIds)assert.ok(exercised.has(id),u.id+' does not actively retrieve '+id);
   for(const id of l.vocabIds){assert.ok(!unitIntroduced.has(id),u.id+' introduces twice: '+id);unitIntroduced.add(id);}
  }
  assert.deepEqual([...unitIntroduced],Array.from(u.vocab,w=>w.id),u.id+' introduction order');
  assert.deepEqual([...new Set(u.exercises.map(e=>e.type))].sort(),['mc','order','translate_es_target','write'],u.id);
  assert.deepEqual([...new Set(u.exercises.map(e=>e.vocabId))].sort(),Array.from(ids).sort(),u.id+' unit exercises must cover all vocabulary');
  for(const e of u.exercises)assert.ok(ids.has(e.vocabId),u.id+' unknown exercise vocabulary '+e.vocabId);
  for(const e of u.exercises.filter(e=>e.type==='order')){
   assert.notDeepEqual([...e.words],[...e.correctOrder],u.id+' order is not shuffled');
   assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort(),u.id+' order tokens differ');
   assert.ok(!e.prompt.includes(e.correctOrder.join(' ')),u.id+' leaks ordering answer');
  }
  for(const e of u.exercises.filter(e=>e.type==='write'))assert.ok(e.prompt&&e.hint&&e.modelAnswer&&e.modelAnswer.split(/\s+/).length>=6,u.id+' incomplete writing model');
  for(const id of unitIntroduced)introduced.add(id);
 }
});
test('French B2 U1-U50 have no exact vocabulary duplicates against A1, A2, B1 or within B2',()=>{
 const previous=[...allUnits('a1',a1Files),...allUnits('a2',a2Files),...allUnits('b1',b1Files)];
 const prior=new Set(previous.flatMap(u=>u.vocab.map(w=>normalize(w.target))));
 const fresh=allUnits('b2',b2Files).flatMap(u=>u.vocab.map(w=>normalize(w.target)));
 const repeated=fresh.filter(w=>prior.has(w));
 assert.equal(repeated.length,0,'B2 repeats exact targets from A1/A2/B1: '+repeated.join(' | '));
 assert.equal(new Set(fresh).size,fresh.length,'French B2 U1-U50 contain exact duplicates');
});
test('French B2 manifest registers all fifty units and retains its draft marker',()=>{
 const source=fs.readFileSync(path.join(root,'b2','index.js'),'utf8'),sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 const m=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.fr.B2;
 assert.equal(m.totalUnits,50);
 assert.equal(m.draft,true);
 assert.deepEqual(Array.from(m.publishedUnits),Array.from({length:50},(_,i)=>i+1));
 assert.deepEqual(Array.from(m.blocks,b=>b.id),b2Files);
});
