'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..','languages','fr','curriculum');
function load(relative,level,block){
 const source=fs.readFileSync(path.join(root,level,relative),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.fr[level.toUpperCase()][block].units);
}
test('French B1 U7-U9 have five sequential lessons, twelve new words and sixteen unit exercises',()=>{
 const units=load('units-07-09.js','b1','07-09');
 assert.deepEqual(units.map(u=>u.unitNumber),[7,8,9]);
 for(const u of units){
  assert.equal(u.vocab.length,12);
  assert.equal(u.lessons.length,5);
  assert.equal(u.exercises.length,16);
  assert.equal(new Set(u.vocab.map(w=>w.id)).size,12);
  assert.ok(u.vocab.every(w=>w.verification.status==='not_checked'));
  assert.ok(u.vocab.every(w=>w.ex&&w.exEsp&&/[.!?]/.test(w.ex)));
  const ids=new Set(u.vocab.map(w=>w.id)),introduced=new Set();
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
  assert.deepEqual([...new Set(u.exercises.map(e=>e.type))].sort(),['mc','order','translate_es_target','write']);
  for(const e of u.exercises)assert.ok(ids.has(e.vocabId));
  for(const e of u.exercises.filter(e=>e.type==='order')){
   assert.notDeepEqual([...e.words],[...e.correctOrder]);
   assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort());
   assert.ok(!e.prompt.includes(e.correctOrder.join(' ')),u.id+' leaks the answer in the ordering prompt');
  }
  for(const e of u.exercises.filter(e=>e.type==='write')){
   assert.ok(e.prompt&&e.hint&&e.modelAnswer&&e.explanation);
   assert.ok(e.modelAnswer.split(/\s+/).length>=6,u.id+' writing model is too short');
  }
 }
});
test('French B1 U7-U9 introduce no exact vocabulary duplicates against A1, A2 or B1 U1-U6',()=>{
 const a1Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js'];
 const a1=a1Files.flatMap(file=>{
  const first=Number(file.match(/units-(\d+)/)[1]);
  const block=String(first).padStart(2,'0')+'-'+String(first+2).padStart(2,'0');
  return load(file,'a1',block).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 });
 const a2Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js','units-25-27.js','units-28-30.js','units-31-33.js','units-34-36.js','units-37-40.js'];
 const a2=a2Files.flatMap(file=>{
  const first=Number(file.match(/units-(\d+)/)[1]),last=file.match(/units-(\d+)-(\d+)/);
  const block=String(first).padStart(2,'0')+'-'+String(Number(last[2])).padStart(2,'0');
  return load(file,'a2',block).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 });
 const priorB1=['01-03','04-06'].flatMap(block=>{
  const first=Number(block.slice(0,2));
  return load('units-'+block+'.js','b1',block).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 });
 const fresh=load('units-07-09.js','b1','07-09').flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 const existing=[...a1,...a2,...priorB1];
 assert.deepEqual(fresh.filter(w=>existing.includes(w)),[]);
 assert.equal(new Set(fresh).size,fresh.length);
});
test('French B1 manifest registers U1-U9 of a planned 50-unit draft',()=>{
 const source=fs.readFileSync(path.join(root,'b1','index.js'),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 const manifest=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.fr.B1;
 assert.equal(manifest.totalUnits,50);
 assert.equal(manifest.draft,true);
 assert.deepEqual(Array.from(manifest.publishedUnits),[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]);
 assert.ok(manifest.blocks.some(b=>b.id==='07-09'&&b.path.endsWith('units-07-09.js')));
 assert.ok(manifest.blocks.some(b=>b.id==='10-12'&&b.path.endsWith('units-10-12.js')));
 assert.ok(manifest.blocks.some(b=>b.id==='13-15'&&b.path.endsWith('units-13-15.js')));
 assert.ok(manifest.blocks.some(b=>b.id==='10-12'&&b.path.endsWith('units-10-12.js')));
});
