'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.join(__dirname,'..');
function load(file,globalName){
 const context={window:{}};
 vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context);
 return context.window[globalName];
}
test('German A1 draft contains four structurally complete units while only U1 is published',()=>{
 const registry=load('languages/de/curriculum/a1/index.js','GUARDI_CURRICULUM_MANIFESTS');
 const manifest=registry.de.A1;
 assert.equal(manifest.totalUnits,20);
 assert.deepEqual(Array.from(manifest.publishedUnits),[1]);
 assert.deepEqual(Array.from(manifest.blocks,block=>block.units.length),[1,3]);
 const first=load('languages/de/curriculum/a1/units-01.js','GUARDI_CURRICULUM_BLOCKS');
 const next=load('languages/de/curriculum/a1/units-02-04.js','GUARDI_CURRICULUM_BLOCKS');
 const units=[...first.de.A1['01'].units,...next.de.A1['02-04'].units];
 assert.deepEqual(units.map(unit=>unit.unitNumber),[1,2,3,4]);
 for(const unit of units){
  assert.ok(unit.title && unit.desc && unit.grammar && unit.trap);
  assert.equal(unit.vocab.length,15,unit.id+' vocabulary');
  assert.equal(unit.lessons.length,5,unit.id+' lessons');
  assert.equal(unit.exercises.length,14,unit.id+' unit review exercises');
  const vocabIds=new Set(unit.vocab.map(item=>item.id));
  assert.equal(vocabIds.size,unit.vocab.length,unit.id+' unique vocabulary IDs');
  for(const lesson of unit.lessons){
   assert.equal(lesson.exercises.length,14,unit.id+' '+lesson.title);
   for(const id of [...lesson.vocabIds,...lesson.reviewVocabIds]) assert.ok(vocabIds.has(id),unit.id+' dangling vocabulary '+id);
   for(const exercise of lesson.exercises){
    assert.ok(vocabIds.has(exercise.vocabId),unit.id+' exercise vocabulary reference');
    assert.ok(['mc','translate_es_target','fill','listen','write','order'].includes(exercise.type),unit.id+' exercise type');
   }
  }
 }
});
