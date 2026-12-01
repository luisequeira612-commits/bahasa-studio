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
const normalize=value=>value.normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase();
test('French B1 U49-U50 have five progressive lessons, twelve new terms and sixteen exercises each',()=>{
 const units=load('units-49-50.js','b1','49-50');
 assert.deepEqual(units.map(u=>u.unitNumber),[49,50]);
 for(const unit of units){
  assert.equal(unit.vocab.length,12);
  assert.equal(unit.lessons.length,5);
  assert.equal(unit.exercises.length,16);
  assert.equal(new Set(unit.vocab.map(w=>w.id)).size,12);
  assert.ok(unit.vocab.every(w=>w.verification.status==='not_checked'));
  assert.ok(unit.vocab.every(w=>w.ex&&w.exEsp&&/[.!?]/.test(w.ex)));
  const ids=new Set(unit.vocab.map(w=>w.id)),introduced=new Set();
  for(const lesson of unit.lessons){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar);
   assert.ok(lesson.exercises.length>=3);
   for(const id of lesson.vocabIds)assert.ok(ids.has(id));
   for(const id of lesson.reviewVocabIds)assert.ok(introduced.has(id),unit.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...lesson.vocabIds]);
   const exercised=new Set(lesson.exercises.map(e=>e.vocabId));
   for(const exercise of lesson.exercises)assert.ok(available.has(exercise.vocabId),unit.id+' exercises before introduction: '+exercise.vocabId);
   for(const id of lesson.vocabIds)assert.ok(exercised.has(id),unit.id+' does not practice new vocabulary: '+id);
   for(const id of lesson.reviewVocabIds)assert.ok(exercised.has(id),unit.id+' does not actively retrieve '+id);
   for(const id of lesson.vocabIds){assert.ok(!introduced.has(id));introduced.add(id);}
  }
  assert.deepEqual([...introduced].sort(),Array.from(unit.vocab,w=>w.id).sort());
  assert.deepEqual([...new Set(unit.exercises.map(e=>e.type))].sort(),['mc','order','translate_es_target','write']);
  for(const exercise of unit.exercises)assert.ok(ids.has(exercise.vocabId));
  for(const exercise of unit.exercises.filter(e=>e.type==='order')){
   assert.notEqual(JSON.stringify(exercise.words),JSON.stringify(exercise.correctOrder));
   assert.deepEqual([...exercise.words].sort(),[...exercise.correctOrder].sort());
   assert.ok(!exercise.prompt.includes(exercise.correctOrder.join(' ')),unit.id+' leaks the ordering answer');
  }
  for(const exercise of unit.exercises.filter(e=>e.type==='write')){
   assert.ok(exercise.prompt&&exercise.hint&&exercise.modelAnswer&&exercise.explanation);
   assert.ok(exercise.modelAnswer.split(/\s+/).length>=6,unit.id+' writing model is too short');
  }
 }
});
test('French B1 U49-U50 introduce no exact vocabulary duplicates against A1, A2 or B1 U1-U48',()=>{
 const a1Files=['01-03','04-06','07-09','10-12','13-15','16-18','19-21','22-24'];
 const a1=a1Files.flatMap(block=>load('units-'+block+'.js','a1',block).flatMap(u=>u.vocab.map(w=>normalize(w.target))));
 const a2Files=['01-03','04-06','07-09','10-12','13-15','16-18','19-21','22-24','25-27','28-30','31-33','34-36','37-40'];
 const a2=a2Files.flatMap(block=>load('units-'+block+'.js','a2',block).flatMap(u=>u.vocab.map(w=>normalize(w.target))));
 const priorB1=['01-03','04-06','07-09','10-12','13-15','16-18','19-21','22-24','25-27','28-30','31-33','34-36','37-39','40-42','43-45','46-48'].flatMap(block=>
  load('units-'+block+'.js','b1',block).flatMap(u=>u.vocab.map(w=>normalize(w.target)))
 );
 const fresh=load('units-49-50.js','b1','49-50').flatMap(u=>u.vocab.map(w=>normalize(w.target)));
 const existing=[...a1,...a2,...priorB1];
 assert.deepEqual(fresh.filter(word=>existing.includes(word)),[]);
 assert.equal(new Set(fresh).size,fresh.length);
});
test('French B1 manifest registers U1-U50 of a planned 50-unit draft',()=>{
 const source=fs.readFileSync(path.join(root,'b1','index.js'),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 const manifest=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.fr.B1;
 assert.equal(manifest.totalUnits,50);
 assert.equal(manifest.draft,true);
 assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:50},(_,i)=>i+1));
 assert.ok(manifest.blocks.some(b=>b.id==='49-50'&&b.path.endsWith('units-49-50.js')));
});
