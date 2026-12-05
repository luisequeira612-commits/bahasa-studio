'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {test}=require('node:test');
test('German A2 U1-U3 have complete draft units and five progressive lessons',()=>{
 const sandbox={window:{},globalThis:{}};
 const file=path.join(__dirname,'..','languages/de/curriculum/a2/units-01-03.js');
 vm.runInNewContext(fs.readFileSync(file,'utf8'),sandbox,{timeout:5000});
 const units=sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.A2['01-03'].units;
 assert.deepEqual(units.map(u=>u.unitNumber),[1,2,3]);
 const introducedBefore=new Set();
 for(const unit of units){
  assert.equal(unit.vocab.length,12);
  assert.equal(unit.lessons.length,5);
  assert.equal(unit.exercises.length,15);
  const ids=new Set(unit.vocab.map(v=>v.id));
  assert.equal(ids.size,12);
  assert.ok(unit.vocab.every(v=>v.verification.status==='not_checked'));
  const introduced=new Set();
  for(const [i,lesson] of unit.lessons.entries()){
   assert.equal(lesson.exercises.length,12,unit.id+' lesson '+(i+1));
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar);
   const prompts=lesson.exercises.map(e=>e.prompt.toLocaleLowerCase('de'));
   assert.equal(new Set(prompts).size,prompts.length);
   assert.deepEqual([...new Set(lesson.exercises.map(e=>e.type))].sort(),['fill','listen','mc','order','translate_es_target','write'].sort());
   for(const id of lesson.vocabIds){assert.ok(ids.has(id));assert.ok(!introduced.has(id));}
   for(const id of lesson.reviewVocabIds)assert.ok(introduced.has(id));
   const available=new Set([...introduced,...lesson.vocabIds]);
   for(const e of lesson.exercises)assert.ok(available.has(e.vocabId),unit.id+' references vocabulary before introduction');
   for(const id of lesson.reviewVocabIds)assert.ok(lesson.exercises.some(e=>e.vocabId===id),'review must be actively retrieved');
   lesson.vocabIds.forEach(id=>introduced.add(id));
  }
  assert.deepEqual([...introduced],unit.vocab.map(v=>v.id));
  for(const e of unit.exercises)assert.ok(ids.has(e.vocabId));
 }
});
