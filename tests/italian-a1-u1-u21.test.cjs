'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function loadBlock(filename,id){
 const source=fs.readFileSync(path.join(__dirname,'..','languages','it','curriculum','a1',filename),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.it.A1[id].units);
}
test('Italian A1 U1-U21 have five explicit lessons, ordered vocabulary and four practice types',()=>{
 const units=[
 ...loadBlock('units-01-03.js','01-03'),...loadBlock('units-04-06.js','04-06'),
 ...loadBlock('units-07-09.js','07-09'),...loadBlock('units-10-12.js','10-12'),
 ...loadBlock('units-13-15.js','13-15'),...loadBlock('units-16-18.js','16-18'),
 ...loadBlock('units-19-21.js','19-21')];
 assert.deepEqual(units.map(x=>x.unitNumber),Array.from({length:21},(_,i)=>i+1));
 const previous=new Set(),globalIds=new Set();
 for(const unit of units){
  assert.equal(unit.lessons.length,5,unit.id);
  assert.ok(unit.exercises.length>=14&&unit.exercises.length<=22,unit.id);
  const ids=new Set(Array.from(unit.vocab,x=>x.id));
  assert.equal(ids.size,unit.vocab.length);
  for(const word of unit.vocab){assert.ok(!globalIds.has(word.id),word.id);globalIds.add(word.id);assert.equal(word.verification.status,'not_checked');}
  const introduced=new Set();
  for(const [i,lesson] of unit.lessons.entries()){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar);
   assert.ok(lesson.exercises.length>=12&&lesson.exercises.length<=14,unit.id+' lesson '+(i+1)+' must have 12-14 exercises');
   assert.equal(new Set(lesson.exercises.map(x=>String(x.prompt||'').trim().toLocaleLowerCase('it'))).size,lesson.exercises.length,unit.id+' lesson '+(i+1)+' must not repeat prompts');
   assert.deepEqual([...new Set(lesson.exercises.map(x=>x.type))].sort(),['fill','mc','order','translate_es_target'],unit.id+' lesson '+(i+1)+' must use four practice types');
   for(const id of lesson.vocabIds||[]){assert.ok(ids.has(id),id);assert.ok(!introduced.has(id),id);}
   for(const id of lesson.reviewVocabIds||[])assert.ok(previous.has(id)||introduced.has(id),unit.id+' premature review '+id);
   const available=new Set([...previous,...introduced,...(lesson.vocabIds||[])]);
   for(const exercise of lesson.exercises)assert.ok(available.has(exercise.vocabId),unit.id+' premature exercise '+exercise.vocabId);
   const exercised=new Set(lesson.exercises.map(x=>x.vocabId));
   for(const id of lesson.reviewVocabIds||[])assert.ok(exercised.has(id),unit.id+' inactive review '+id);
   for(const id of lesson.vocabIds||[])introduced.add(id);
  }
  assert.deepEqual([...introduced],Array.from(unit.vocab,word=>word.id),unit.id+' vocabulary order');
  for(const id of introduced)previous.add(id);
  assert.deepEqual([...new Set(unit.exercises.map(x=>x.type))].sort(),['fill','mc','order','translate_es_target']);
 }
});
test('Italian A1 U19-U21 have unique new vocabulary and expected topic coverage',()=>{
 const units=loadBlock('units-19-21.js','19-21');
 assert.deepEqual(units.map(x=>x.unitNumber),[19,20,21]);
 const targets=units.flatMap(x=>x.vocab.map(w=>w.target.toLocaleLowerCase('it')));
 assert.equal(new Set(targets).size,targets.length);
 assert.ok(units[0].lessons[4].reviewVocabIds.includes('it_a1_u7_v12'));
 assert.ok(units[1].lessons[2].grammar.includes('svolta'));
 assert.ok(units[1].lessons[3].vocabIds.includes('it_a1_u20_v09'));
 assert.ok(units[2].lessons[4].reviewVocabIds.includes('it_a1_u21_v05'));
 assert.ok(units[2].exercises.some(x=>x.vocabId==='it_a1_u21_v12'));
});
