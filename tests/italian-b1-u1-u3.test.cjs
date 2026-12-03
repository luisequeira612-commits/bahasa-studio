'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..','languages','it','curriculum');
function loadLevel(level,files){
 const sandbox={window:{},globalThis:{}};
 for(const file of files){
  const source=fs.readFileSync(path.join(root,level,file),'utf8');
  vm.runInNewContext(source,sandbox,{timeout:5000});
 }
 return sandbox.window.GUARDI_CURRICULUM_BLOCKS.it[level.toUpperCase()];
}
const a1Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js'];
const a2Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js'];
const blockIds=files=>files.map(file=>file.match(/units-(\d+)-(\d+)/)).map(m=>String(Number(m[1])).padStart(2,'0')+'-'+String(Number(m[2])).padStart(2,'0'));
test('Italian B1 U1-U3 have five sequential lessons, twelve new words and sixteen unit exercises',()=>{
 const blocks=loadLevel('b1',['units-01-03.js']);
 const units=Array.from(blocks['01-03'].units);
 assert.deepEqual(units.map(u=>u.unitNumber),[1,2,3]);
 for(const u of units){
  assert.equal(u.vocab.length,12,u.id);
  assert.equal(u.lessons.length,5,u.id);
  assert.equal(u.exercises.length,16,u.id);
  assert.equal(new Set(u.vocab.map(w=>w.id)).size,12,u.id);
  assert.ok(u.vocab.every(w=>w.verification.status==='not_checked'),u.id);
  assert.ok(u.vocab.every(w=>w.ex&&w.exEsp&&/[.!?]/.test(w.ex)),u.id);
  const ids=new Set(u.vocab.map(w=>w.id)),introduced=new Set();
  for(const l of u.lessons){
   assert.ok(l.title&&l.objective&&l.grammar,u.id);
   assert.ok(l.exercises.length>=3,u.id+' '+l.title);
   for(const id of l.vocabIds)assert.ok(ids.has(id),id);
   for(const id of l.reviewVocabIds)assert.ok(introduced.has(id),u.id+' reviews before introduction: '+id);
   const available=new Set([...introduced,...l.vocabIds]);
   const exercised=new Set(l.exercises.map(e=>e.vocabId));
   for(const e of l.exercises)assert.ok(available.has(e.vocabId),u.id+' exercises before introduction: '+e.vocabId);
   for(const id of l.vocabIds)assert.ok(exercised.has(id),u.id+' does not practice new vocabulary: '+id);
   for(const id of l.reviewVocabIds)assert.ok(exercised.has(id),u.id+' does not retrieve '+id);
   for(const id of l.vocabIds){assert.ok(!introduced.has(id),id);introduced.add(id);}
  }
  assert.deepEqual([...introduced],Array.from(u.vocab,w=>w.id),u.id+' vocabulary order');
  assert.deepEqual([...new Set(u.exercises.map(e=>e.type))].sort(),['mc','order','translate_es_target','write'],u.id);
  for(const e of u.exercises)assert.ok(ids.has(e.vocabId),u.id+' unknown exercise vocabulary '+e.vocabId);
  for(const e of u.exercises.filter(e=>e.type==='order')){
   assert.notDeepEqual([...e.words],[...e.correctOrder],u.id+' order exercise is not shuffled');
   assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort(),u.id+' order tokens differ');
   assert.ok(!e.prompt.includes(e.correctOrder.join(' ')),u.id+' order prompt leaks answer');
  }
  for(const e of u.exercises.filter(e=>e.type==='write')){
   assert.ok(e.prompt&&e.hint&&e.modelAnswer&&e.explanation,u.id);
   assert.ok(e.modelAnswer.split(/\s+/).length>=6,u.id+' writing model is too short');
  }
 }
});
test('Italian B1 U1-U3 add no exact vocabulary duplicates against Italian A1/A2',()=>{
 const a1=loadLevel('a1',a1Files),a2=loadLevel('a2',a2Files);
 const prior=[...a1Files.flatMap((file,i)=>Array.from(a1[blockIds(a1Files)[i]].units)),...a2Files.flatMap((file,i)=>Array.from(a2[blockIds(a2Files)[i]].units))];
 const existing=new Set(prior.flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase('it'))));
 const fresh=loadLevel('b1',['units-01-03.js'])['01-03'].units.flatMap(u=>u.vocab.map(w=>w.target.trim().toLocaleLowerCase('it')));
 assert.equal(fresh.filter(w=>existing.has(w)).length,0);
 assert.equal(new Set(fresh).size,fresh.length);
});
test('Italian B1 manifest registers U1-U50 of a planned 50-unit level without enabling the course',()=>{
 const source=fs.readFileSync(path.join(root,'b1','index.js'),'utf8');
 const sandbox={window:{},globalThis:{}};
 vm.runInNewContext(source,sandbox,{timeout:5000});
 const manifest=sandbox.window.GUARDI_CURRICULUM_MANIFESTS.it.B1;
 assert.equal(manifest.totalUnits,50);
 assert.equal(manifest.draft,true);
 assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:50},(_,i)=>i+1));
 assert.ok(manifest.blocks.some(b=>b.id==='01-03'&&b.path.endsWith('units-01-03.js')));
});

const allB1Files=[
 'units-01-03.js','units-04-08.js','units-09-10.js','units-11-12.js','units-13-14.js',
 'units-15-16.js','units-17-18.js','units-19-20.js','units-21-22.js','units-23-24.js',
 'units-25-26.js','units-27-28.js','units-29-30.js','units-31-32.js','units-33-34.js',
 'units-35-36.js','units-37-38.js','units-39-40.js','units-41-42.js','units-43-44.js',
 'units-45-46.js','units-47-48.js','units-49-50.js'
];
test('Italian B1 has exactly twelve unique, varied exercises in all 250 lessons',()=>{
 const blocks=loadLevel('b1',allB1Files);
 const units=allB1Files.flatMap(file=>{
  const match=file.match(/units-(\\d+)-(\\d+)/);
  const id=String(Number(match[1])).padStart(2,'0')+'-'+String(Number(match[2])).padStart(2,'0');
  return Array.from(blocks[id].units);
 });
 assert.equal(units.length,50);
 let lessonsChecked=0;
 for(const unit of units){
  assert.equal(unit.lessons.length,5,unit.id);
  const introduced=new Set();
  for(const lesson of unit.lessons){
   assert.equal(lesson.exercises.length,12,unit.id+' '+lesson.title);
   const prompts=lesson.exercises.map(item=>String(item.prompt||'').trim().toLocaleLowerCase('it'));
   assert.equal(new Set(prompts).size,12,unit.id+' '+lesson.title+' duplicate prompts');
   assert.deepEqual([...new Set(lesson.exercises.map(item=>item.type))].sort(),['mc','order','translate_es_target','write'],unit.id+' '+lesson.title+' exercise types');
   const allowed=new Set([...introduced,...(lesson.reviewVocabIds||[]),...(lesson.vocabIds||[])]);
   for(const item of lesson.exercises)assert.ok(allowed.has(item.vocabId),unit.id+' '+lesson.title+' practices vocabulary before introduction: '+item.vocabId);
   for(const id of lesson.vocabIds||[])introduced.add(id);
   lessonsChecked++;
  }
 }
 assert.equal(lessonsChecked,250);
});
