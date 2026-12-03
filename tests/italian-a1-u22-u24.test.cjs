'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function load(){
 const file=path.join(__dirname,'..','languages','it','curriculum','a1','units-22-24.js');
 const source=fs.readFileSync(file,'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.it.A1['22-24'].units);
}
test('Italian A1 U22-U24 contain five explicit lessons and 12 new unverified vocabulary entries each',()=>{
 const units=load();
 assert.deepEqual(units.map(x=>x.unitNumber),[22,23,24]);
 const ids=new Set();
 for(const unit of units){
  assert.equal(unit.lessons.length,5,unit.id);
  assert.equal(unit.vocab.length,12,unit.id);
  assert.equal(unit.exercises.length,15,unit.id);
  assert.equal(new Set(unit.vocab.map(x=>x.id)).size,12,unit.id);
  for(const word of unit.vocab){
   assert.ok(!ids.has(word.id),word.id);
   ids.add(word.id);
   assert.equal(word.verification.status,'not_checked');
  }
  const introduced=new Set();
  for(const [i,lesson] of unit.lessons.entries()){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar);
   assert.ok(lesson.exercises.length>=12&&lesson.exercises.length<=14,unit.id+' lesson '+(i+1)+' must have 12-14 exercises');
   assert.equal(new Set(lesson.exercises.map(x=>String(x.prompt||'').trim().toLocaleLowerCase('it'))).size,lesson.exercises.length,unit.id+' lesson '+(i+1)+' must not repeat prompts');
   assert.deepEqual([...new Set(lesson.exercises.map(x=>x.type))].sort(),['fill','mc','order','translate_es_target'],unit.id+' lesson '+(i+1)+' must use four practice types');
   for(const id of lesson.vocabIds)assert.ok(unit.vocab.some(x=>x.id===id),id);
   for(const id of lesson.reviewVocabIds||[]){const match=id.match(/^it_a1_u(\d+)_v\d{2}$/);assert.ok(match,'review ID must use the Italian A1 vocabulary format: '+id);assert.ok(Number(match[1])<unit.unitNumber,'review must come from an earlier unit: '+id);assert.ok(!id.startsWith(unit.id+'_v'),'review cannot reuse current-unit vocabulary: '+id);}
   const available=new Set([...introduced,...lesson.vocabIds,...(lesson.reviewVocabIds||[])]);
   for(const exercise of lesson.exercises)assert.ok(available.has(exercise.vocabId),unit.id+' premature exercise '+exercise.vocabId);
   for(const id of lesson.vocabIds)introduced.add(id);
  }
  assert.deepEqual([...introduced],Array.from(unit.vocab,word=>word.id),unit.id+' vocabulary order');
  assert.deepEqual([...new Set(unit.exercises.map(x=>x.type))].sort(),['fill','mc','order','translate_es_target']);
 }
});
test('Italian A1 U22-U24 cover services, messages and integrated everyday communication',()=>{
 const [u22,u23,u24]=load();
 assert.ok(u22.vocab.some(x=>x.target==='ufficio postale'));
 assert.ok(u22.vocab.some(x=>x.target==='sportello'));
 assert.ok(u23.vocab.some(x=>x.target==='rispondere'));
 assert.ok(u23.vocab.some(x=>x.target==='richiamare'));
 assert.ok(u24.vocab.some(x=>x.target==='bisogno'));
 assert.ok(u24.vocab.some(x=>x.target==='possibile'));
 assert.ok(u24.lessons[4].reviewVocabIds.includes('it_a1_u23_v08'));
 assert.ok(u24.lessons[4].reviewVocabIds.includes('it_a1_u22_v01'));
});
