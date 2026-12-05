'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
test('German B1 U4-U6 have five progressive lessons and complete exercise coverage',()=>{
 const sandbox={window:{},globalThis:{}};
 const file=path.join(__dirname,'..','languages','de','curriculum','b1','units-04-06.js');
 vm.runInNewContext(fs.readFileSync(file,'utf8'),sandbox,{timeout:5000});
 const units=Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B1['04-06'].units);
 assert.deepEqual(units.map(u=>u.unitNumber),[4,5,6]);
 for(const unit of units){
  assert.equal(unit.vocab.length,12,unit.id);
  assert.equal(unit.lessons.length,5,unit.id);
  assert.equal(unit.exercises.length,16,unit.id);
  assert.equal(new Set(Array.from(unit.vocab,w=>w.id)).size,12,unit.id);
  assert.ok(unit.vocab.every(w=>w.verification.status==='not_checked'&&w.ex&&w.exEsp),unit.id);
  const ids=new Set(Array.from(unit.vocab,w=>w.id)),introduced=new Set();
  for(const lesson of unit.lessons){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar,unit.id);
   assert.equal(lesson.exercises.length,12,unit.id+' '+lesson.title);
   assert.equal(new Set(Array.from(lesson.exercises,e=>String(e.prompt).toLocaleLowerCase('de'))).size,12,unit.id+' duplicate prompts');
   assert.deepEqual(Array.from(new Set(lesson.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
   for(const id of lesson.vocabIds){assert.ok(ids.has(id));assert.ok(!introduced.has(id));}
   for(const id of lesson.reviewVocabIds)assert.ok(introduced.has(id),unit.id+' reviews before introduction');
   const available=new Set([...introduced,...lesson.vocabIds]),exercised=new Set(Array.from(lesson.exercises,e=>e.vocabId));
   for(const e of lesson.exercises)assert.ok(available.has(e.vocabId),unit.id+' practices before introduction');
   for(const id of [...lesson.vocabIds,...lesson.reviewVocabIds])assert.ok(exercised.has(id),unit.id+' missing practice '+id);
   for(const e of lesson.exercises.filter(e=>e.type==='order')){
    assert.notDeepEqual(Array.from(e.words),Array.from(e.correctOrder),unit.id+' unshuffled order');
    assert.deepEqual(Array.from(e.words).sort(),Array.from(e.correctOrder).sort());
    assert.ok(!e.prompt.includes(e.correctOrder.join(' ')),unit.id+' leaks order answer');
   }
   for(const e of lesson.exercises.filter(e=>e.type==='write'))assert.ok(e.prompt&&e.hint&&e.modelAnswer,unit.id);
   lesson.vocabIds.forEach(id=>introduced.add(id));
  }
  assert.deepEqual([...introduced],Array.from(unit.vocab,w=>w.id));
  for(const e of unit.exercises)assert.ok(ids.has(e.vocabId));
  assert.deepEqual(Array.from(new Set(unit.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
 }
});
test('German B1 U4-U6 vocabulary IDs are unique and remain draft-only',()=>{
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','languages','de','curriculum','b1','units-04-06.js'),'utf8'),sandbox,{timeout:5000});
 const units=Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B1['04-06'].units);
 const ids=units.flatMap(u=>Array.from(u.vocab,w=>w.id));
 assert.equal(new Set(ids).size,36);
 assert.equal(sandbox.window.GUARDI_CURRICULUM_MANIFESTS,undefined);
});
