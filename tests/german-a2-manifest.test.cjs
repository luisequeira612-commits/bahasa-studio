'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.join(__dirname,'..');
function evaluate(file,context){
 vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),context,{timeout:5000});
}
test('German A2 draft manifest assembles all 24 units without publishing the course',()=>{
 const context={window:{}};
 evaluate('languages/de/curriculum/a2/index.js',context);
 const manifest=context.window.GUARDI_CURRICULUM_MANIFESTS.de.A2;
 assert.equal(manifest.totalUnits,24);
 assert.deepEqual(Array.from(manifest.publishedUnits),[1]);
 assert.equal(manifest.draft,true);
 const all=[];
 for(const block of manifest.blocks){
  evaluate(block.path.replace(/^\.\//,''),context);
  const entry=context.window.GUARDI_CURRICULUM_BLOCKS.de.A2[block.id];
  assert.ok(entry,block.id+' block should register');
  assert.deepEqual(Array.from(entry.units,unit=>unit.unitNumber),Array.from(block.units));
  all.push(...entry.units);
 }
 all.sort((a,b)=>a.unitNumber-b.unitNumber);
 assert.deepEqual(all.map(unit=>unit.unitNumber),Array.from({length:24},(_,i)=>i+1));
 for(const unit of all){
  assert.equal(unit.vocab.length,12,unit.id);
  assert.equal(unit.lessons.length,5,unit.id);
  assert.equal(unit.exercises.length,15,unit.id);
  const ids=new Set(unit.vocab.map(word=>word.id));
  assert.equal(ids.size,12,unit.id+' unique vocabulary');
  const introduced=new Set();
  for(const lesson of unit.lessons){
   assert.equal(lesson.exercises.length,12,unit.id+' '+lesson.title);
   for(const id of lesson.vocabIds){assert.ok(ids.has(id));assert.ok(!introduced.has(id));}
   for(const id of lesson.reviewVocabIds||[])assert.ok(introduced.has(id));
   for(const exercise of lesson.exercises)assert.ok(ids.has(exercise.vocabId));
   lesson.vocabIds.forEach(id=>introduced.add(id));
  }
  assert.equal(introduced.size,12,unit.id+' all vocabulary introduced');
  for(const exercise of unit.exercises)assert.ok(ids.has(exercise.vocabId));
 }
});
test('German remains unavailable while A2 is registered as draft content',()=>{
 const source=fs.readFileSync(path.join(root,'language-manager.js'),'utf8');
 const context={window:{}};vm.runInNewContext(source,context,{timeout:5000});
 const config=context.window.LanguageManager.getLanguage('de');
 assert.equal(config.available,false);
 assert.equal(config.curriculum.A2,undefined);
});

test('German A2 draft passes the shared curriculum schema and vocabulary-reference validator',async()=>{
 const {validateManifest,validateCurriculumUnits,validateVocabReferences}=await import('../scripts/validate-curriculum.mjs');
 const context={window:{}};
 evaluate('languages/de/curriculum/a2/index.js',context);
 const manifest=context.window.GUARDI_CURRICULUM_MANIFESTS.de.A2;
 assert.deepEqual(validateManifest(manifest,'de/A2').filter(item=>item.severity==='error'),[]);
 const allVocabIds=[];const allReferences=[];
 for(const block of manifest.blocks){
  evaluate(block.path.replace(/^\\.\\//,''),context);
  const units=context.window.GUARDI_CURRICULUM_BLOCKS.de.A2[block.id].units;
  const result=validateCurriculumUnits(units,{language:'de',level:'A2',path:'de/A2/'+block.id});
  const errors=result.issues.filter(item=>item.severity==='error');
  assert.deepEqual(errors,[],block.id+' schema errors');
  allVocabIds.push(...result.vocabIds);
  allReferences.push(...result.references);
 }
 const referenceIssues=validateVocabReferences(allVocabIds,allReferences,'de');
 assert.deepEqual(referenceIssues.filter(item=>item.severity==='error'),[]);
});
