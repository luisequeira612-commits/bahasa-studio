'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function loadUnits(){
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','languages','de','curriculum','b1','units-43-45.js'),'utf8'),sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B1['43-45'].units);
}
test('German B1 U43-U45 have five progressive lessons and complete exercise coverage',()=>{
 const units=loadUnits();assert.deepEqual(units.map(u=>u.unitNumber),[43,44,45]);
 for(const unit of units){
  assert.equal(unit.vocab.length,12,unit.id);assert.equal(unit.lessons.length,5,unit.id);assert.equal(unit.exercises.length,16,unit.id);
  assert.deepEqual(Array.from(unit.lessons,lesson=>lesson.vocabIds.length),[3,2,2,3,2],unit.id+' vocabulary distribution');
  assert.equal(new Set(Array.from(unit.vocab,w=>w.id)).size,12,unit.id);
  assert.ok(unit.vocab.every(w=>w.verification.status==='not_checked'&&w.ex&&w.exEsp),unit.id);
  const ids=new Set(unit.vocab.map(w=>w.id)),introduced=new Set();
  for(const lesson of unit.lessons){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar,unit.id);assert.equal(lesson.exercises.length,12,unit.id);
   assert.equal(new Set(Array.from(lesson.exercises,e=>String(e.prompt).toLocaleLowerCase('de'))).size,12,unit.id+' duplicate prompts');
   assert.deepEqual(Array.from(new Set(lesson.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
   for(const e of lesson.exercises.filter(e=>e.type==='mc')){assert.equal(e.options.length,3,unit.id+' MC option count');assert.equal(new Set(e.options.map(option=>String(option).trim().toLocaleLowerCase('de'))).size,3,unit.id+' duplicate MC options');assert.ok(Number.isInteger(e.answer)&&e.answer>=0&&e.answer<e.options.length,unit.id+' invalid MC answer');assert.equal(e.options[e.answer],unit.vocab.find(w=>w.id===e.vocabId).esp,unit.id+' MC answer does not match vocabulary');}
   for(const id of lesson.vocabIds){assert.ok(ids.has(id));assert.ok(!introduced.has(id));}
   for(const id of lesson.reviewVocabIds)assert.ok(introduced.has(id),unit.id+' reviews before introduction');
   const available=new Set([...introduced,...lesson.vocabIds]);
   for(const e of lesson.exercises)assert.ok(available.has(e.vocabId),unit.id+' practices before introduction');
   for(const id of [...lesson.vocabIds,...lesson.reviewVocabIds])assert.ok(lesson.exercises.some(e=>e.vocabId===id),unit.id+' missing practice '+id);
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
  for(const e of unit.exercises.filter(e=>e.type==='mc')){assert.equal(e.options.length,3,unit.id+' review MC option count');assert.equal(new Set(e.options.map(option=>String(option).trim().toLocaleLowerCase('de'))).size,3,unit.id+' duplicate review MC options');assert.ok(Number.isInteger(e.answer)&&e.answer>=0&&e.answer<e.options.length,unit.id+' invalid review MC answer');}
  assert.deepEqual(Array.from(new Set(unit.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
 }
});
test('German B1 U43-U45 vocabulary IDs are unique and remain draft-only',()=>{
 const units=loadUnits(),ids=units.flatMap(u=>Array.from(u.vocab,w=>w.id));
 assert.equal(new Set(ids).size,36);
 assert.equal(units.reduce((n,u)=>n+u.lessons.length,0),15);
 assert.equal(units.reduce((n,u)=>n+u.lessons.reduce((m,l)=>m+l.exercises.length,0),0),180);
 assert.equal(units.reduce((n,u)=>n+u.exercises.length,0),48);
});
