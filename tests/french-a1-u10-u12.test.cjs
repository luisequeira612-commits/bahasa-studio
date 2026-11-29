'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function loadFrenchA1(){
 const source=fs.readFileSync(path.join(__dirname,'..','languages','fr','curriculum','a1','units-10-12.js'),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.fr.A1['10-12'].units);
}
test('French A1 U10-U12 have five explicit lessons, active review, and four practice types',()=>{
 const units=loadFrenchA1();
 assert.deepEqual(units.map(unit=>unit.unitNumber),[10,11,12]);
 const previouslyIntroduced=new Set();
 for(const unit of units){
  assert.equal(unit.lessons.length,5,unit.id+' must have five explicit lessons');
  assert.equal(unit.vocab.length,12,unit.id+' must have twelve vocabulary entries');
  assert.equal(unit.exercises.length,15,unit.id+' must have fifteen unit exercises');
  const vocabIds=new Set(unit.vocab.map(word=>word.id));
  assert.equal(vocabIds.size,unit.vocab.length,unit.id+' must not duplicate vocabulary IDs');
  for(const word of unit.vocab) assert.equal(word.verification.status,'not_checked',unit.id+' must remain linguistically unchecked');
  const introduced=new Set();
  for(const [index,lesson] of unit.lessons.entries()){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar);
   assert.ok(Array.isArray(lesson.exercises)&&lesson.exercises.length>=3,unit.id+' lesson '+(index+1)+' needs active practice');
   for(const id of lesson.vocabIds||[]){
    assert.ok(vocabIds.has(id),unit.id+' introduces unknown vocabulary '+id);
    assert.ok(!introduced.has(id),unit.id+' introduces vocabulary more than once: '+id);
   }
   for(const id of lesson.reviewVocabIds||[]) assert.ok(previouslyIntroduced.has(id)||introduced.has(id),unit.id+' reviews vocabulary before it was introduced: '+id);
   const available=new Set([...previouslyIntroduced,...introduced,...(lesson.vocabIds||[])]);
   for(const exercise of lesson.exercises) assert.ok(available.has(exercise.vocabId),unit.id+' lesson '+(index+1)+' exercises vocabulary before introduction: '+exercise.vocabId);
   const exercised=new Set(lesson.exercises.map(exercise=>exercise.vocabId));
   for(const id of lesson.reviewVocabIds||[]) assert.ok(exercised.has(id),unit.id+' lesson '+lesson.title+' must actively retrieve reviewed vocabulary: '+id);
   for(const id of lesson.vocabIds||[]) introduced.add(id);
  }
  assert.deepEqual([...introduced],Array.from(unit.vocab,word=>word.id),unit.id+' must introduce every unit vocabulary item exactly once and in order');
  for(const id of introduced) previouslyIntroduced.add(id);
  assert.deepEqual([...new Set(unit.exercises.map(exercise=>exercise.type))].sort(),['fill','mc','order','translate_es_target'],unit.id+' must use four distinct practice types');
  for(const exercise of unit.exercises) assert.ok(vocabIds.has(exercise.vocabId),unit.id+' unit exercise references unknown vocabulary '+exercise.vocabId);
 }
});
test('French A1 U10-U12 stay draft and unavailable in the manifest',()=>{
 const source=fs.readFileSync(path.join(__dirname,'..','languages','fr','curriculum','a1','index.js'),'utf8');
 assert.match(source,/totalUnits:24/);
 assert.match(source,/publishedUnits:Object\.freeze\(\[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24\]\)/);
 assert.match(source,/draft:true/);
});
