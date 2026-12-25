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
test('German A1 publication exposes all 35 units',()=>{
 const registry=load('languages/de/curriculum/a1/index.js','GUARDI_CURRICULUM_MANIFESTS');
 const manifest=registry.de.A1;
 assert.equal(manifest.totalUnits,35);
 assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:35},(_,i)=>i+1));
 assert.equal(manifest.blocks.length,8);
 const units=[];
 for(const block of manifest.blocks){
  const exports=load(block.path.replace(/^\.\//,''),'GUARDI_CURRICULUM_BLOCKS');
  units.push(...exports.de.A1[block.id].units);
 }
 assert.deepEqual(units.map(unit=>unit.unitNumber),Array.from({length:35},(_,i)=>i+1));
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
    if(unit.unitNumber>=21 && exercise.type==='order') assert.notDeepEqual(Array.from(exercise.words),Array.from(exercise.correctOrder),unit.id+' word-order exercise must be shuffled');
   }
  }
 }
});


test('German A1 U21-U35 add 225 vocabulary entries without repeating A1 terms',()=>{
 const registry=load('languages/de/curriculum/a1/index.js','GUARDI_CURRICULUM_MANIFESTS');
 const oldUnits=[];
 for(const block of registry.de.A1.blocks.slice(0,7)){
  const exports=load(block.path.replace(/^\.\//,''),'GUARDI_CURRICULUM_BLOCKS');
  oldUnits.push(...exports.de.A1[block.id].units);
 }
 const draft=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A1['21-35-draft'].units;
 assert.equal(draft.length,15);
 assert.equal(draft.reduce((n,u)=>n+u.vocab.length,0),225);
 const existing=new Set(oldUnits.flatMap(u=>u.vocab.map(v=>v.target.toLocaleLowerCase('de'))));
 const added=draft.flatMap(u=>u.vocab.map(v=>v.target.toLocaleLowerCase('de')));
 assert.equal(new Set(added).size,225,'new A1 vocabulary must be unique');
 for(const word of added) assert.ok(!existing.has(word),'repeated A1 vocabulary: '+word);
});

test('German A1 U24 distinguishes informal and polite imperatives',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===24);
 assert.match(unit.grammar,/Imperativo informal \(du\): Schneide das Gemüse!/);
 assert.match(unit.grammar,/forma cortés \(Sie\): Rühren Sie bitte die Suppe!/);
});

test('German A1 U34 marks wünschen as a reflexive construction',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===34);
 const entry=unit.vocab.find(item=>item.target==='sich etwas wünschen');
 assert.ok(entry,'U34 should teach the reflexive lemma');
 assert.equal(entry.ex,'Ich wünsche mir einen Kaffee.');
 assert.equal(entry.exEsp,'Me gustaría tomar un café.');
});

test('German A1 U29 keeps grammar explanations in Spanish',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===29);
 assert.match(unit.grammar,/Para citas se emplea/);
 assert.doesNotMatch(unit.grammar,/Für citas/);
});

test('German A1 U29 teaches the standard appointment collocation',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===29);
 assert.match(unit.grammar,/einen Termin haben\/vereinbaren/);
 assert.match(unit.grammar,/vereinbaren es la opción más precisa/);
});

test('German A1 U31 gives nehmen a natural money-context example',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===31);
 const entry=unit.vocab.find(item=>item.target==='nehmen');
 assert.equal(entry.ex,'Ich nehme fünf Euro aus meinem Portemonnaie.');
 assert.equal(entry.exEsp,'Saco cinco euros de mi cartera.');
});

test('German A1 U23 uses the natural expression Staub wischen',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===23);
 assert.ok(unit.vocab.some(item=>item.target==='Staub wischen' && item.ex==='Am Freitag wische ich Staub.'));
});

test('German A1 U29 teaches useful appointment cancellation vocabulary',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===29);
 const entry=unit.vocab.find(item=>item.target==='absagen');
 assert.ok(entry,'U29 should teach the verb absagen');
 assert.equal(entry.esp,'cancelar');
 assert.equal(entry.ex,'Ich muss den Termin absagen.');
 assert.equal(entry.exEsp,'Tengo que cancelar la cita.');
});

test('German A1 draft exercise answers match their referenced vocabulary and model sentences',()=>{
 const draft=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS').de.A1['21-35-draft'].units;
 for(const unit of draft){
  const vocabById=new Map(unit.vocab.map(item=>[item.id,item]));
  const exercises=[...unit.exercises,...unit.lessons.flatMap(lesson=>lesson.exercises)];
  for(const exercise of exercises){
   const entry=vocabById.get(exercise.vocabId);
   assert.ok(entry,unit.id+' exercise must reference vocabulary');
   if(exercise.type==='mc'){
    assert.equal(exercise.options[exercise.answer],entry.esp,unit.id+' MC answer');
    assert.equal(new Set(exercise.options).size,exercise.options.length,unit.id+' MC distractors must be distinct');
   }else if(exercise.type==='translate_es_target'){
    assert.equal(exercise.answer,entry.target,unit.id+' translation answer');
   }else if(exercise.type==='fill'){
    assert.ok(exercise.acceptedAnswers.includes(entry.target),unit.id+' fill answer');
   }else if(exercise.type==='listen'){
    assert.equal(exercise.audioText,entry.ex,unit.id+' listening text');
    assert.equal(exercise.answer,entry.ex,unit.id+' listening answer');
   }else if(exercise.type==='write'){
    assert.equal(exercise.modelAnswer,entry.ex,unit.id+' writing model answer');
   }else if(exercise.type==='order'){
    assert.equal(exercise.correctOrder.join(' '),entry.ex,unit.id+' word-order target');
    assert.deepEqual([...exercise.words].sort(),[...exercise.correctOrder].sort(),unit.id+' word-order tokens');
   }
  }
 }
});

test('German A1 U27 distinguishes einfach from its ticket-specific meaning',()=>{
 const blocks=load('languages/de/curriculum/a1/units-21-35.draft.js','GUARDI_CURRICULUM_BLOCKS');
 const unit=blocks.de.A1['21-35-draft'].units.find(item=>item.unitNumber===27);
 const entry=unit.vocab.find(item=>item.target==='einfach');
 assert.equal(entry.esp,'sencillo/a; simple');
 assert.equal(entry.ex,'Die Aufgabe ist einfach.');
 assert.equal(entry.exEsp,'La tarea es sencilla.');
});

test('German A1 blocks remain published without being precached',()=>{
 const registry=load('languages/de/curriculum/a1/index.js','GUARDI_CURRICULUM_MANIFESTS');
 const serviceWorker=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
 assert.equal(registry.de.A1.blocks.length,8);
 for(const block of registry.de.A1.blocks){
  assert.equal(serviceWorker.includes("'" + block.path + "'"),false,'curriculum block must load on demand: '+block.path);
 }
});
