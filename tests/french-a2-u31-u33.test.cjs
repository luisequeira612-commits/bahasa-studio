'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..','languages','fr','curriculum');
function load(relative,level,block){
 const source=fs.readFileSync(path.join(root,level,relative),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 return Array.from(sandbox.window.GUARDI_CURRICULUM_BLOCKS.fr[level.toUpperCase()][block].units);
}
test('French A2 U31-U33 have five sequential lessons, twelve new words and fifteen unit exercises',()=>{
 const units=load('units-31-33.js','a2','31-33');
 assert.deepEqual(units.map(u=>u.unitNumber),[31,32,33]);
 for(const u of units){
  assert.equal(u.vocab.length,12);
  assert.equal(u.lessons.length,5);
  assert.equal(u.exercises.length,15);
  assert.equal(new Set(u.vocab.map(w=>w.id)).size,12);
  assert.ok(u.vocab.every(w=>w.verification.status==='not_checked'));
  const ids=new Set(u.vocab.map(w=>w.id)),introduced=new Set();
  for(const l of u.lessons){
   assert.ok(l.title&&l.objective&&l.grammar);
   assert.ok(l.exercises.length>=3);
   for(const id of l.vocabIds)assert.ok(ids.has(id));
   for(const id of l.reviewVocabIds)assert.ok(introduced.has(id),u.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...l.vocabIds]);
   const exercised=new Set(l.exercises.map(e=>e.vocabId));
   for(const e of l.exercises)assert.ok(available.has(e.vocabId),u.id+' exercises before introduction: '+e.vocabId);
   for(const id of l.vocabIds)assert.ok(exercised.has(id),u.id+' does not practice new vocabulary: '+id);
   for(const id of l.reviewVocabIds)assert.ok(exercised.has(id),u.id+' does not actively retrieve '+id);
   for(const id of l.vocabIds){assert.ok(!introduced.has(id));introduced.add(id);}
  }
  assert.deepEqual([...introduced],[...u.vocab].map(w=>w.id));
  assert.deepEqual([...new Set(u.exercises.map(e=>e.type))].sort(),['fill','mc','order','translate_es_target']);
  for(const e of u.exercises)assert.ok(ids.has(e.vocabId));
  for(const e of u.exercises.filter(e=>e.type==='fill'))assert.ok(e.prompt.includes('___'));
  for(const e of u.exercises.filter(e=>e.type==='order')){
   assert.notDeepEqual([...e.words],[...e.correctOrder]);
   assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort());
   assert.ok(!e.prompt.includes(e.correctOrder.join(' ')),u.id+' leaks the answer in the ordering prompt');
  }
 }
});
test('French A2 U31-U33 introduce no exact vocabulary duplicates against A1 or A2 U1-U30',()=>{
 const a1Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js'];
 const a1=a1Files.flatMap(file=>{
  const first=Number(file.match(/units-(\d+)/)[1]);
  const block=String(first).padStart(2,'0')+'-'+String(first+2).padStart(2,'0');
  return load(file,'a1',block).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 });
 const priorFiles=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js','units-25-27.js','units-28-30.js'];
 const prior=priorFiles.flatMap(file=>{
  const first=Number(file.match(/units-(\d+)/)[1]);
  const block=String(first).padStart(2,'0')+'-'+String(first+2).padStart(2,'0');
  return load(file,'a2',block).flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 });
 const fresh=load('units-31-33.js','a2','31-33').flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase()));
 const existing=[...a1,...prior];
 assert.deepEqual(fresh.filter(w=>existing.includes(w)),[]);
 assert.equal(new Set(fresh).size,fresh.length);
});
test('French A2 U31-U33 use natural examples and avoid the repeated generic celebration term',()=>{
 const units=load('units-31-33.js','a2','31-33');
 const weather=units[0].vocab.find(w=>w.target==='faire doux');
 assert.equal(weather.esp,'hacer una temperatura agradable');
 assert.equal(weather.exEsp,'En primavera hace una temperatura agradable.');
 const theatre=units[1].vocab.find(w=>w.target==='une scène');
 assert.equal(theatre.ex,'L’actrice entre en scène.');
 assert.equal(theatre.exEsp,'La actriz entra en escena.');
 const celebrations=units[2].vocab;
 assert.ok(celebrations.some(w=>w.target==='un festival culturel'));
 assert.ok(!celebrations.some(w=>w.target==='une fête traditionnelle'));
});

test('French A2 manifest registers U1-U33 while remaining a draft',()=>{
 const source=fs.readFileSync(path.join(root,'a2','index.js'),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 const manifest=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.fr.A2;
 assert.equal(manifest.totalUnits,40);
 assert.equal(manifest.draft,true);
 assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:33},(_,i)=>i+1));
 assert.ok(manifest.blocks.some(b=>b.id==='31-33'&&b.path.endsWith('units-31-33.js')));
});
