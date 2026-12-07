'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function load(){
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','languages','de','curriculum','b2','units-37-39.js'),'utf8'),sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B2['37-39'].units);
}

test('German B2 U37-U39 provide five progressive lessons and complete exercise coverage',()=>{
 const units=load();
 assert.deepEqual(units.map(u=>u.unitNumber),[37,38,39]);
 for(const u of units){
  assert.equal(u.vocab.length,12);
  assert.equal(u.lessons.length,5);
  assert.equal(u.exercises.length,16);
  assert.equal(new Set(u.vocab.map(v=>v.id)).size,12);
  assert.ok(u.vocab.every(v=>v.verification.status==='not_checked'&&v.ex&&v.exEsp));
  const ids=new Set(u.vocab.map(v=>v.id));
  const introduced=new Set();
  for(const l of u.lessons){
   assert.ok(l.title&&l.objective&&l.grammar);
   assert.equal(l.exercises.length,12);
   assert.equal(new Set(l.exercises.map(e=>e.prompt.toLocaleLowerCase('de'))).size,12);
   assert.deepEqual(Array.from(new Set(l.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
   for(const id of l.vocabIds){assert.ok(ids.has(id));assert.ok(!introduced.has(id));}
   for(const id of l.reviewVocabIds)assert.ok(introduced.has(id));
   const available=new Set([...introduced,...l.vocabIds]);
   const practiced=new Set(l.exercises.map(e=>e.vocabId));
   for(const e of l.exercises)assert.ok(available.has(e.vocabId));
   for(const id of [...l.vocabIds,...l.reviewVocabIds])assert.ok(practiced.has(id),u.id+' missing '+id);
   const lessonAnswerPositions=new Set();
   for(const e of l.exercises.filter(e=>e.type==='mc')){assert.equal(new Set(e.options).size,3);assert.ok([0,1,2].includes(e.answer));lessonAnswerPositions.add(e.answer);assert.equal(e.options[e.answer],u.vocab.find(v=>v.id===e.vocabId).esp,u.id+' lesson MC answer mismatch '+e.vocabId);}
   assert.deepEqual([...lessonAnswerPositions].sort(),[0,1,2],u.id+' lesson MC answers must use all three positions');
   for(const e of l.exercises.filter(e=>e.type==='order')){
    assert.ok(e.correctOrder.length>1);
    assert.notDeepEqual(e.words,e.correctOrder);
    assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort());
    assert.ok(!e.prompt.includes(e.correctOrder.join(' ')));
   }
   for(const e of l.exercises.filter(e=>e.type==='write'))assert.ok(e.modelAnswer.split(/\s+/).length>=8);
   l.vocabIds.forEach(id=>introduced.add(id));
  }
  assert.deepEqual([...introduced],Array.from(u.vocab,v=>v.id));
  const reviewAnswerPositions=new Set();
  for(const e of u.exercises){assert.ok(ids.has(e.vocabId));if(e.type==='mc'){assert.equal(new Set(e.options).size,3);assert.ok([0,1,2].includes(e.answer));reviewAnswerPositions.add(e.answer);assert.equal(e.options[e.answer],u.vocab.find(v=>v.id===e.vocabId).esp,u.id+' review MC answer mismatch '+e.vocabId);}}
  assert.deepEqual([...reviewAnswerPositions].sort(),[0,1,2],u.id+' review MC answers must use all three positions');
  assert.deepEqual(Array.from(new Set(u.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
 }
});

test('German B2 U37-U39 have unique vocabulary IDs and 180 lesson exercises',()=>{
 const units=load(),ids=units.flatMap(u=>u.vocab.map(v=>v.id));
 assert.equal(new Set(ids).size,36);
 const terms=units.flatMap(u=>u.vocab.map(v=>v.target.trim().toLocaleLowerCase('de')));
 assert.equal(new Set(terms).size,36,'German B2 U37-U39 contain duplicate vocabulary lemmas');
 assert.equal(units.reduce((n,u)=>n+u.lessons.length,0),15);
 assert.equal(units.reduce((n,u)=>n+u.lessons.reduce((m,l)=>m+l.exercises.length,0),0),180);
 assert.equal(units.reduce((n,u)=>n+u.exercises.length,0),48);
});

test('German B2 draft manifest includes U37-U39 but excludes draft units from audio inventory',()=>{
 const sandbox={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','languages','de','curriculum','b2','index.js'),'utf8'),sandbox,{timeout:5000});
 const manifest=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.de.B2;
 assert.ok(manifest.totalUnits>=39);
 assert.ok(manifest.blocks.length>=13);
 assert.deepEqual(Array.from(manifest.blocks.find(b=>b.id==='37-39').units),[37,38,39]);
 assert.equal(manifest.audioBlocks.length,8);
 assert.deepEqual(Array.from(manifest.audioBlocks.flatMap(b=>b.units)),Array.from({length:24},(_,i)=>i+1));
 assert.ok(!manifest.audioBlocks.some(b=>['25-27','28-30','31-33','34-36','37-39'].includes(b.id)));
});
