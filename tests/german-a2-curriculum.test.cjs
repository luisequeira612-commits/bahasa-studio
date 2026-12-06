'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.join(__dirname,'..');
function load(file,name){const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context);return context.window[name];}
test('German A2 draft registers 40 planned units with none published and forty complete draft units',()=>{
 const manifests=load('languages/de/curriculum/a2/index.js','GUARDI_CURRICULUM_MANIFESTS');
 const manifest=manifests.de.A2;
 assert.equal(manifest.totalUnits,40);
 assert.deepEqual(Array.from(manifest.publishedUnits),[]);
 assert.equal(manifest.draft,true);
 assert.equal(manifest.blocks.length,8);
 assert.deepEqual(Array.from(manifest.blocks[0].units),[1,2,3,4,5]);
 assert.deepEqual(Array.from(manifest.blocks[1].units),[6,7,8,9,10]);
 assert.deepEqual(Array.from(manifest.blocks[2].units),[11,12,13,14,15]);
 assert.deepEqual(Array.from(manifest.blocks[3].units),[16,17,18,19,20]);
 assert.deepEqual(Array.from(manifest.blocks[4].units),[21,22,23,24,25]);
 assert.deepEqual(Array.from(manifest.blocks[5].units),[26,27,28,29,30]);
 assert.deepEqual(Array.from(manifest.blocks[6].units),[31,32,33,34,35]);
 assert.deepEqual(Array.from(manifest.blocks[7].units),[36,37,38,39,40]);
 const blocks=load('languages/de/curriculum/a2/units-01-05.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const units=[...blocks.de.A2['01-05'].units,...load('languages/de/curriculum/a2/units-06-10.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A2['06-10'].units,...load('languages/de/curriculum/a2/units-11-15.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A2['11-15'].units,...load('languages/de/curriculum/a2/units-16-20.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A2['16-20'].units,...load('languages/de/curriculum/a2/units-21-25.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A2['21-25'].units,...load('languages/de/curriculum/a2/units-26-30.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A2['26-30'].units,...load('languages/de/curriculum/a2/units-31-35.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A2['31-35'].units,...load('languages/de/curriculum/a2/units-36-40.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A2['36-40'].units];
 const allTerms=units.flatMap(u=>u.vocab.map(v=>v.target.toLocaleLowerCase('de')));
 const duplicateTerms=allTerms.filter((term,index)=>allTerms.indexOf(term)!==index);
 assert.deepEqual(duplicateTerms,[],'A2 draft vocabulary must not repeat across Units 1–40: '+JSON.stringify(duplicateTerms));
 assert.equal(units.length,40);
 assert.deepEqual(Array.from(units,u=>u.unitNumber),Array.from({length:40},(_,i)=>i+1));
 for(const unit of units){
  assert.equal(unit.vocab.length,15,unit.id+' vocabulary');
  assert.equal(unit.lessons.length,5,unit.id+' lessons');
  assert.equal(unit.exercises.length,14,unit.id+' review exercises');
  const ids=new Set(unit.vocab.map(v=>v.id));
  assert.equal(ids.size,15,unit.id+' unique vocabulary IDs');
  for(const lesson of unit.lessons){
   assert.equal(lesson.exercises.length,14,unit.id+' '+lesson.title);
   assert.equal(lesson.vocabIds.length,3);
   for(const id of [...lesson.vocabIds,...lesson.reviewVocabIds]) assert.ok(ids.has(id),unit.id+' dangling vocabulary reference');
   for(const exercise of lesson.exercises){
    assert.ok(ids.has(exercise.vocabId),unit.id+' exercise vocabulary reference');
    assert.ok(['mc','translate_es_target','fill','listen','write','order'].includes(exercise.type));
    if(exercise.type==='order') assert.notDeepEqual(Array.from(exercise.words),Array.from(exercise.correctOrder),unit.id+' order exercise must be shuffled');
    if(exercise.type==='mc'){assert.equal(exercise.options.length,3);assert.ok(exercise.answer>=0&&exercise.answer<exercise.options.length);}
   }
  }
  for(const exercise of unit.exercises) assert.ok(ids.has(exercise.vocabId),unit.id+' review vocabulary reference');
  for(const item of unit.vocab) assert.equal(item.verification.status,'not_checked');
 }
});
