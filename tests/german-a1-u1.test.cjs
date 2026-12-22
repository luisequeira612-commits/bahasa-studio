'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.join(__dirname,'..');
function load(file){const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox,{filename:file,timeout:5000});return sandbox.window;}
const manifest=load('languages/de/curriculum/a1/index.js').GUARDI_CURRICULUM_MANIFESTS.de.A1;
const block=load('languages/de/curriculum/a1/units-01.js').GUARDI_CURRICULUM_BLOCKS.de.A1['01'];
const unit=block.units[0];
test('German A1 manifest declares and publishes all 35 units',()=>{
 assert.equal(manifest.totalUnits,35);assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:35},(_,i)=>i+1));assert.equal(manifest.draft,undefined);
 assert.deepEqual(Array.from(manifest.blocks[0].units),[1]);assert.equal(manifest.blocks[0].path,'./languages/de/curriculum/a1/units-01.js');
});
test('German A1 U1 has 15 vocabulary entries and five lessons of 14 exercises',()=>{
 assert.equal(block.units.length,1);assert.equal(unit.id,'de_a1_u1');assert.equal(unit.unitNumber,1);assert.equal(unit.vocab.length,15);assert.equal(unit.lessons.length,5);
 for(const [i,lesson] of unit.lessons.entries()){
  assert.equal(lesson.exercises.length,14,'lesson '+(i+1)+' must have 14 exercises');
  const ids=new Set(unit.vocab.map(v=>v.id));let last='',run=0;
  for(const [j,e] of lesson.exercises.entries()){
   assert.ok(ids.has(e.vocabId),'unknown vocabId in lesson '+(i+1)+' exercise '+(j+1));
   if(e.type===last)run++;else{last=e.type;run=1;}
   assert.ok(run<=3,'more than three consecutive '+e.type+' exercises in lesson '+(i+1));
  }
  assert.ok(new Set(lesson.exercises.map(e=>e.type)).size>=4);
 }
});
test('German A1 U1 uses only supported exercise types and valid answer structures',()=>{
 const ids=new Set(unit.vocab.map(v=>v.id));
 for(const e of [...unit.exercises,...unit.lessons.flatMap(l=>l.exercises)]){
  assert.ok(ids.has(e.vocabId));
  assert.ok(['mc','translate_es_target','fill','order','listen','write'].includes(e.type));
  if(e.type==='mc'){assert.ok(Array.isArray(e.options)&&e.options.length>=2);assert.ok(Number.isInteger(e.answer)&&e.answer>=0&&e.answer<e.options.length);assert.equal(new Set(e.options).size,e.options.length);}
  if(e.type==='fill'||e.type==='translate_es_target')assert.ok(typeof e.answer==='string'&&e.answer.length>0);
  if(e.type==='order'){assert.deepEqual([...e.words].sort(),[...e.correctOrder].sort());}
  if(e.type==='listen'){assert.equal(e.audioText,e.answer);assert.ok(e.audioText.length>0);}
  if(e.type==='write'){assert.ok(e.hint&&e.modelAnswer);}
 }
});
test('German nouns are authored with definite article and plural; eight short phrases are introduced',()=>{
 const byId=Object.fromEntries(unit.vocab.map(v=>[v.id,v]));
 for(const [id,target] of Object.entries({
  de_a1_u1_v12:'der Morgen, die Morgen',
  de_a1_u1_v13:'der Tag, die Tage',
  de_a1_u1_v14:'der Abend, die Abende',
  de_a1_u1_v15:'die Nacht, die Nächte'
 }))assert.equal(byId[id].target,target);
 const phrases=new Set(unit.vocab.map(v=>v.ex).filter(x=>x&&x.includes(' ')));
 assert.equal(phrases.size,8);
 for(const v of unit.vocab)assert.equal(v.verification.status,'not_checked');
});
