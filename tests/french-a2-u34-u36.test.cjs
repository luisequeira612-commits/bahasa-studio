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
test('French A2 U34-U36 have five sequential lessons, twelve new words and fifteen unit exercises',()=>{
 const units=load('units-34-36.js','a2','34-36');
 assert.deepEqual(units.map(u=>u.unitNumber),[34,35,36]);
 for(const u of units){
  assert.equal(u.vocab.length,12);
  assert.equal(u.lessons.length,5);
  assert.equal(u.exercises.length,15);
  assert.equal(new Set(u.vocab.map(w=>w.id)).size,12);
  assert.ok(u.vocab.every(w=>w.verification.status==='not_checked'));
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
test('French A2 U34-U36 keep distinct vocabulary and editorial guardrails',()=>{
 const units=load('units-34-36.js','a2','34-36');
 const fresh=units.flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 assert.equal(new Set(fresh).size,fresh.length);
 assert.ok(units[0].vocab.some(w=>w.target==='un entretien d’embauche'));
 assert.ok(units[1].vocab.some(w=>w.target==='hors ligne'));
 assert.ok(units[2].vocab.some(w=>w.target==='respectueux de l’environnement'));
});
test('French A2 manifest registers U1-U40 while remaining a draft',()=>{
 const source=fs.readFileSync(path.join(root,'a2','index.js'),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 const manifest=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.fr.A2;
 assert.equal(manifest.totalUnits,40);
 assert.equal(manifest.draft,true);
 assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:40},(_,i)=>i+1));
 assert.ok(manifest.blocks.some(b=>b.id==='34-36'&&b.path.endsWith('units-34-36.js')));
});
