'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

function load(){
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','languages','de','curriculum','b2','units-49-50.js'),'utf8'),sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.de.B2['49-50'].units);
}

test('German B2 U49-U50 provide five progressive lessons and complete exercise coverage',()=>{
 const units=load();
 assert.deepEqual(units.map(u=>u.unitNumber),[49,50]);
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
   for(const e of l.exercises.filter(e=>e.type==='mc')){assert.equal(new Set(e.options).size,3);assert.equal(e.options[e.answer],u.vocab.find(v=>v.id===e.vocabId).esp,u.id+' MC answer does not match vocabulary');assert.ok(Number.isInteger(e.answer)&&e.answer>=0&&e.answer<3);}
   for(const e of l.exercises.filter(e=>e.type==='order')){
    assert.notDeepEqual(e.words,e.correctOrder);
    assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort());
    assert.ok(!e.prompt.includes(e.correctOrder.join(' ')));
   }
   for(const e of l.exercises.filter(e=>e.type==='write'))assert.ok(e.modelAnswer.split(/\s+/).length>=8);
   l.vocabIds.forEach(id=>introduced.add(id));
  }
  assert.deepEqual([...introduced],Array.from(u.vocab,v=>v.id));
  for(const e of u.exercises)assert.ok(ids.has(e.vocabId));
  for(const e of u.exercises.filter(e=>e.type==='mc')){assert.equal(e.options[e.answer],u.vocab.find(v=>v.id===e.vocabId).esp,u.id+' review MC answer does not match vocabulary');assert.ok(Number.isInteger(e.answer)&&e.answer>=0&&e.answer<3);}
  assert.deepEqual(Array.from(new Set(u.exercises.map(e=>e.type))).sort(),['mc','order','translate_es_target','write']);
 }
});

test('German B2 U49-U50 have unique vocabulary IDs and complete final inventory',()=>{
 const units=load(),ids=units.flatMap(u=>u.vocab.map(v=>v.id));
 assert.equal(new Set(ids).size,24);
 assert.equal(units.reduce((n,u)=>n+u.lessons.length,0),10);
 assert.equal(units.reduce((n,u)=>n+u.lessons.reduce((m,l)=>m+l.exercises.length,0),0),120);
 assert.equal(units.reduce((n,u)=>n+u.exercises.length,0),32);
});

test('German B2 draft manifest reaches 50 units while audio inventory stays at U1-U24',()=>{
 const sandbox={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','languages','de','curriculum','b2','index.js'),'utf8'),sandbox,{timeout:5000});
 const manifest=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.de.B2;
 assert.equal(manifest.totalUnits,50);
 assert.equal(manifest.blocks.length,17);
 assert.deepEqual(Array.from(manifest.blocks.find(b=>b.id==='49-50').units),[49,50]);
 assert.equal(manifest.audioBlocks.length,8);
 assert.deepEqual(Array.from(manifest.audioBlocks.flatMap(b=>b.units)),Array.from({length:24},(_,i)=>i+1));
 assert.ok(!manifest.audioBlocks.some(b=>['25-27','28-30','31-33','34-36','37-39','40-42','43-45','46-48','49-50'].includes(b.id)));
});
