'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
test('German B1 U1-U3 have five progressive lessons and complete exercise coverage',()=>{
 const sandbox={window:{},globalThis:{}};
 const file=path.join(__dirname,'..','languages','de','curriculum','b1','units-01-03.js');
 vm.runInNewContext(fs.readFileSync(file,'utf8'),sandbox,{timeout:5000});
 const units=Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B1['01-03'].units);
 assert.deepEqual(units.map(u=>u.unitNumber),[1,2,3]);
 for(const unit of units){
  assert.equal(unit.vocab.length,12,unit.id);
  assert.equal(unit.lessons.length,5,unit.id);
  assert.equal(unit.exercises.length,16,unit.id);
  assert.equal(new Set(Array.from(unit.vocab,w=>w.id)).size,12,unit.id);
  assert.ok(unit.vocab.every(w=>w.verification.status==='not_checked'&&w.ex&&w.exEsp),unit.id);
  const ids=new Set(Array.from(unit.vocab,w=>w.id));
  const introduced=new Set();
  for(const [index,lesson] of unit.lessons.entries()){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar,unit.id);
   assert.equal(lesson.exercises.length,12,unit.id+' '+lesson.title);
   const prompts=Array.from(lesson.exercises,e=>String(e.prompt||'').trim().toLocaleLowerCase('de'));
   assert.equal(new Set(prompts).size,12,unit.id+' '+lesson.title+' duplicate prompts');
   assert.deepEqual(Array.from(new Set(lesson.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write'],unit.id+' '+lesson.title);
   for(const id of lesson.vocabIds){assert.ok(ids.has(id),id);assert.ok(!introduced.has(id),id+' introduced twice');}
   for(const id of lesson.reviewVocabIds)assert.ok(introduced.has(id),unit.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...lesson.vocabIds]);
   const exercised=new Set(Array.from(lesson.exercises,e=>e.vocabId));
   for(const exercise of lesson.exercises)assert.ok(available.has(exercise.vocabId),unit.id+' practices vocabulary before introduction');
   for(const id of lesson.vocabIds)assert.ok(exercised.has(id),unit.id+' does not practice new vocabulary: '+id);
   for(const id of lesson.reviewVocabIds)assert.ok(exercised.has(id),unit.id+' does not retrieve: '+id);
   for(const exercise of lesson.exercises.filter(e=>e.type==='order')){
    assert.notDeepEqual(Array.from(exercise.words),Array.from(exercise.correctOrder),unit.id+' order is not shuffled');
    assert.deepEqual(Array.from(exercise.words).sort(),Array.from(exercise.correctOrder).sort(),unit.id+' order tokens differ');
    assert.ok(!exercise.prompt.includes(exercise.correctOrder.join(' ')),unit.id+' order prompt leaks answer');
   }
   for(const exercise of lesson.exercises.filter(e=>e.type==='write')){
    assert.ok(exercise.prompt&&exercise.hint&&exercise.modelAnswer,unit.id);
    assert.ok(exercise.modelAnswer.split(/\s+/).length>=6,unit.id+' writing model is too short');
   }
   lesson.vocabIds.forEach(id=>introduced.add(id));
  }
  assert.deepEqual([...introduced],Array.from(unit.vocab,w=>w.id),unit.id+' vocabulary progression');
  for(const exercise of unit.exercises)assert.ok(ids.has(exercise.vocabId),unit.id+' unit review references unknown vocabulary');
  assert.deepEqual(Array.from(new Set(unit.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write'],unit.id+' unit review types');
 }
});
test('German B1 U1-U3 use unique vocabulary IDs and do not alter app availability',()=>{
 const sandbox={window:{},globalThis:{}};
 const file=path.join(__dirname,'..','languages','de','curriculum','b1','units-01-03.js');
 vm.runInNewContext(fs.readFileSync(file,'utf8'),sandbox,{timeout:5000});
 const block=sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B1['01-03'];
 const words=Array.from(block.units).flatMap(unit=>Array.from(unit.vocab,w=>w.id));
 assert.equal(new Set(words).size,36);
 assert.equal(sandbox.window.GUARDI_CURRICULUM_MANIFESTS,undefined);
});
