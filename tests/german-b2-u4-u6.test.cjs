'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function loadUnits(){
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','languages','de','curriculum','b2','units-04-06.js'),'utf8'),sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B2['04-06'].units);
}
test('German B2 U4-U6 contain five progressive lessons and full exercise coverage',()=>{
 const units=loadUnits();assert.deepEqual(units.map(u=>u.unitNumber),[4,5,6]);
 for(const unit of units){
  assert.equal(unit.vocab.length,12,unit.id);assert.equal(unit.lessons.length,5,unit.id);assert.equal(unit.exercises.length,16,unit.id);
  assert.equal(new Set(unit.vocab.map(w=>w.id)).size,12,unit.id);
  assert.ok(unit.vocab.every(w=>w.verification.status==='not_checked'&&w.ex&&w.exEsp),unit.id);
  const ids=new Set(unit.vocab.map(w=>w.id)),introduced=new Set();
  for(const lesson of unit.lessons){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar,unit.id);assert.equal(lesson.exercises.length,12,unit.id);
   assert.equal(new Set(lesson.exercises.map(e=>String(e.prompt).toLocaleLowerCase('de'))).size,12,unit.id+' duplicate prompts');
   assert.deepEqual(Array.from(new Set(lesson.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
   for(const id of lesson.vocabIds){assert.ok(ids.has(id));assert.ok(!introduced.has(id));}
   for(const id of lesson.reviewVocabIds)assert.ok(introduced.has(id),unit.id+' reviews before introduction');
   const available=new Set([...introduced,...lesson.vocabIds]),exercised=new Set(lesson.exercises.map(e=>e.vocabId));
   for(const e of lesson.exercises)assert.ok(available.has(e.vocabId),unit.id+' practices before introduction');
   for(const id of [...lesson.vocabIds,...lesson.reviewVocabIds])assert.ok(exercised.has(id),unit.id+' missing practice '+id);
   for(const e of lesson.exercises.filter(e=>e.type==='mc')){
    assert.equal(new Set(e.options).size,3,unit.id+' duplicate multiple-choice options');
    assert.ok(Number.isInteger(e.answer)&&e.answer>=0&&e.answer<3,unit.id+' invalid multiple-choice answer index');
    assert.equal(e.options[e.answer],unit.vocab.find(w=>w.id===e.vocabId).esp,unit.id+' incorrect multiple-choice answer key');
   }
   for(const e of lesson.exercises.filter(e=>e.type==='order')){
    assert.notDeepEqual(e.words,e.correctOrder,unit.id+' order not shuffled');
    assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort(),unit.id+' order tokens differ');
    assert.ok(!e.prompt.includes(e.correctOrder.join(' ')),unit.id+' order answer leaked');
   }
   for(const e of lesson.exercises.filter(e=>e.type==='write'))assert.ok(e.prompt&&e.hint&&e.modelAnswer.split(/\s+/).length>=8,unit.id+' writing model incomplete');
   lesson.vocabIds.forEach(id=>introduced.add(id));
  }
  assert.deepEqual([...introduced],Array.from(unit.vocab,w=>w.id),unit.id+' vocabulary progression');
  for(const e of unit.exercises)assert.ok(ids.has(e.vocabId),unit.id+' review references unknown vocabulary');
  assert.deepEqual(Array.from(new Set(unit.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
  for(const e of unit.exercises.filter(e=>e.type==='mc')){
   assert.equal(new Set(e.options).size,3,unit.id+' duplicate review options');
   assert.ok(Number.isInteger(e.answer)&&e.answer>=0&&e.answer<3,unit.id+' invalid review answer index');
   assert.equal(e.options[e.answer],unit.vocab.find(w=>w.id===e.vocabId).esp,unit.id+' incorrect review answer key');
  }
 }
});
test('German B2 U4-U6 use distinct vocabulary IDs and remain standalone drafts',()=>{
 const units=loadUnits(),ids=units.flatMap(u=>u.vocab.map(w=>w.id));
 assert.equal(new Set(ids).size,36);
 assert.equal(units.reduce((n,u)=>n+u.lessons.length,0),15);
 assert.equal(units.reduce((n,u)=>n+u.lessons.reduce((m,l)=>m+l.exercises.length,0),0),180);
 assert.equal(units.reduce((n,u)=>n+u.exercises.length,0),48);
});
