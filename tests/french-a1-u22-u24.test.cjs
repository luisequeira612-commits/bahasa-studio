'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function loadFile(relative,block){
 const source=fs.readFileSync(path.join(__dirname,'..','languages','fr','curriculum','a1',relative),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.fr.A1[block].units);
}
function load(){return loadFile('units-22-24.js','22-24');}
test('French A1 U22-U24 contain five lessons, twelve words and fifteen unit exercises',()=>{
 const units=load();
 assert.deepEqual(units.map(u=>u.unitNumber),[22,23,24]);
 for(const unit of units){
  assert.equal(unit.lessons.length,5);
  assert.equal(unit.vocab.length,12);
  assert.equal(unit.exercises.length,15);
  assert.equal(new Set(unit.vocab.map(w=>w.id)).size,12);
  for(const word of unit.vocab) assert.equal(word.verification.status,'not_checked');
  const vocabIds=new Set(unit.vocab.map(w=>w.id));
  const introduced=new Set();
  for(const lesson of unit.lessons){
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar);
   assert.ok(lesson.exercises.length>=3);
   for(const id of lesson.vocabIds) assert.ok(vocabIds.has(id));
   for(const id of lesson.reviewVocabIds) assert.ok(introduced.has(id),unit.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...lesson.vocabIds]);
   const exercised=new Set(lesson.exercises.map(e=>e.vocabId));
   for(const exercise of lesson.exercises) assert.ok(available.has(exercise.vocabId),unit.id+' exercises before introduction: '+exercise.vocabId);
   for(const id of lesson.reviewVocabIds) assert.ok(exercised.has(id),unit.id+' review must be active: '+id);
   for(const id of lesson.vocabIds){assert.ok(!introduced.has(id));introduced.add(id);}
  }
  assert.deepEqual([...introduced],[...unit.vocab].map(w=>w.id));
  assert.deepEqual([...new Set(unit.exercises.map(e=>e.type))].sort(),['fill','mc','order','translate_es_target']);
  for(const exercise of unit.exercises) assert.ok(vocabIds.has(exercise.vocabId));
  for(const exercise of unit.exercises.filter(e=>e.type==='order')){
   assert.ok(exercise.words.length>1);
   assert.notDeepEqual([...exercise.words],[...exercise.correctOrder]);
   assert.deepEqual([...exercise.words].sort(),[...exercise.correctOrder].sort());
  }
 }
});
test('French A1 U22-U24 introduce no exact vocabulary duplicates from U1-U21',()=>{
 const previous=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js'];
 const known=new Set(previous.flatMap(file=>{
  const first=Number(file.match(/units-(\d+)/)[1]);
  const block=String(first).padStart(2,'0')+'-'+String(first+2).padStart(2,'0');
  return loadFile(file,block).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 }));
 const duplicates=load().flatMap(u=>u.vocab.filter(w=>known.has(w.target.trim().toLocaleLowerCase())).map(w=>w.target));
 assert.deepEqual(duplicates,[]);
});
test('French A1 U22-U24 remain draft and unavailable',()=>{
 const source=fs.readFileSync(path.join(__dirname,'..','languages','fr','curriculum','a1','index.js'),'utf8');
 assert.match(source,/totalUnits:24/);
 assert.match(source,/publishedUnits:Object\.freeze\(\[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24\]\)/);
 assert.match(source,/draft:true/);
});
