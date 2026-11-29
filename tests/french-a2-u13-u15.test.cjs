'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function run(relative,level,block){
 const source=fs.readFileSync(path.join(__dirname,'..','languages','fr','curriculum',level,relative),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.fr[level.toUpperCase()][block].units);
}
test('French A2 U13-U15 have five lessons, twelve new words and fifteen unit exercises',()=>{
 const units=run('units-13-15.js','a2','13-15');
 assert.deepEqual(units.map(u=>u.unitNumber),[13,14,15]);
 for(const u of units){
  assert.equal(u.vocab.length,12);
  assert.equal(u.lessons.length,5);
  assert.equal(u.exercises.length,15);
  assert.equal(new Set(u.vocab.map(w=>w.id)).size,12);
  assert.ok(u.vocab.every(w=>w.verification.status==='not_checked'));
  const ids=new Set(u.vocab.map(w=>w.id));
  const introduced=new Set();
  for(const l of u.lessons){
   assert.ok(l.title&&l.objective&&l.grammar);
   assert.ok(l.exercises.length>=3);
   for(const id of l.vocabIds)assert.ok(ids.has(id));
   for(const id of l.reviewVocabIds)assert.ok(introduced.has(id),u.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...l.vocabIds]);
   const exercised=new Set(l.exercises.map(e=>e.vocabId));
   for(const e of l.exercises)assert.ok(available.has(e.vocabId),u.id+' exercises before introduction: '+e.vocabId);
   for(const id of l.vocabIds)assert.ok(exercised.has(id),u.id+' does not practice new vocabulary: '+id);
   for(const id of l.reviewVocabIds)assert.ok(exercised.has(id),u.id+' does not actively retrieve '+id);
   for(const id of l.vocabIds){assert.ok(!introduced.has(id));introduced.add(id);}
  }
  assert.deepEqual([...introduced],[...u.vocab].map(w=>w.id));
  assert.deepEqual([...new Set(u.exercises.map(e=>e.type))].sort(),['fill','mc','order','translate_es_target']);
  for(const e of u.exercises)assert.ok(ids.has(e.vocabId));
  for(const e of u.exercises.filter(e=>e.type==='fill'))assert.ok(e.prompt.includes('___'));
  for(const e of u.exercises.filter(e=>e.type==='order')){
   assert.notDeepEqual([...e.words],[...e.correctOrder]);
   assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort());
   assert.ok(!e.prompt.includes(e.correctOrder.join(' ')),u.id+' leaks the answer in the ordering prompt');
  }
 }
});
test('French A2 U13-U15 introduce no exact vocabulary duplicates from A1 or U1-U12',()=>{
 const a1Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js'];
 const a1=a1Files.flatMap(file=>{
  const source=fs.readFileSync(path.join(__dirname,'..','languages','fr','curriculum','a1',file),'utf8');
  const sandbox={window:{},globalThis:{}};
  vm.runInNewContext(source,sandbox,{timeout:5000});
  const first=Number(file.match(/units-(\d+)/)[1]);
  const block=String(first).padStart(2,'0')+'-'+String(first+2).padStart(2,'0');
  return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.fr.A1[block].units).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 });
 const priorFiles=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js'];
 const prior=priorFiles.flatMap((file,i)=>{
  const first=Number(file.match(/units-(\d+)/)[1]);
  const block=String(first).padStart(2,'0')+'-'+String(first+2).padStart(2,'0');
  return run(file,'a2',block).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 });
 const fresh=run('units-13-15.js','a2','13-15').flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 assert.deepEqual(fresh.filter(w=>[...a1,...prior].includes(w)),[]);
});
