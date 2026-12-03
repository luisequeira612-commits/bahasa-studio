'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const repo=path.join(__dirname,'..');
const managerSource=fs.readFileSync(path.join(repo,'language-manager.js'),'utf8');
const loaderSource=fs.readFileSync(path.join(repo,'curriculum-loader.js'),'utf8');
const a2Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js','units-25-27.js','units-28-30.js'];
const sources={
 './languages/pt-BR/curriculum/b2/index.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/index.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-01-03.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-01-03.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-04-06.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-04-06.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-07-09.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-07-09.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-10-12.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-10-12.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-13-15.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-13-15.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-16-18.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-16-18.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-19-21.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-19-21.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-22-24.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-22-24.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/units-25-27.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-25-27.js'),'utf8'),
 './languages/pt-BR/curriculum/a2/index.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a2/index.js'),'utf8'),
 './languages/pt-BR/curriculum/b1/index.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b1/index.js'),'utf8'),
 './languages/pt-BR/curriculum/b1/units-01-03.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b1/units-01-03.js'),'utf8'),
 './languages/pt-BR/curriculum/b1/units-04-06.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b1/units-04-06.js'),'utf8')
};
for(const file of a2Files)sources['./languages/pt-BR/curriculum/a2/'+file]=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a2',file),'utf8');
function createPilot(){
 const window={localStorage:{getItem(){return 'id';},setItem(){}},document:{createElement(){return {};},head:{appendChild(script){const source=sources[script.src];if(!source){script.onerror();return;}vm.runInNewContext(source,sandbox);script.onload();}}}};
 const sandbox={window,Object,Map,Set,Promise,Error,String,Array,Number};
 vm.runInNewContext(managerSource,sandbox);vm.runInNewContext(loaderSource,sandbox);
 vm.runInNewContext(sources['./languages/pt-BR/curriculum/b2/index.js'],sandbox);
 return {window,loader:window.CurriculumLoader};
}
test('pt-BR B2 U1-U3 load as a partial internal block while the course is selectable',async()=>{
 const {window,loader}=createPilot();
 assert.equal(window.LanguageManager.isSupported('pt-BR'),true);
 assert.equal(window.LanguageManager.isAvailable('pt-BR'),true);
 assert.ok(loader.resolve('pt-BR', 'B2'));
 const {units,totalUnits}=await loader.loadUnits('pt-BR','B2',[1,2,3]);
 assert.equal(totalUnits,40);assert.deepEqual(Array.from(units,u=>u.unitNumber),[1,2,3]);
 for(const unit of units){
  assert.equal(unit.vocab.length,10,unit.id);assert.equal(unit.lessons.length,5,unit.id);assert.equal(unit.exercises.length,10,unit.id);
  assert.equal(new Set(unit.vocab.map(word=>word.id)).size,10,unit.id);
  for(const word of unit.vocab){assert.equal(word.verification.status,'not_checked',word.id);assert.ok(word.ex&&word.exEsp,word.id);}
  for(const lesson of unit.lessons){
   assert.equal(lesson.vocabIds.length,2,unit.id);
   const grammar=lesson.grammar.toLocaleLowerCase('pt-BR');
   for(const id of lesson.vocabIds){const word=unit.vocab.find(item=>item.id===id);assert.ok(word,id);assert.ok(grammar.includes(word.target.toLocaleLowerCase('pt-BR')),unit.id+' '+lesson.title+' must explain '+word.target);}
   assert.ok(lesson.exercises.length>=12 && lesson.exercises.length<=14,unit.id);
  }
  for(const ex of unit.exercises){
   assert.equal(ex.type,'order',unit.id);const word=unit.vocab.find(item=>item.id===ex.vocabId);assert.ok(word,ex.vocabId);
   const expected=word.ex.replace(/[.,!?;:]/g,'').trim().split(/\s+/).filter(Boolean);
   assert.deepEqual(Array.from(ex.correctOrder),expected,ex.vocabId+' correct sentence order');
   assert.deepEqual([...ex.words].sort(),[...ex.correctOrder].sort(),ex.vocabId+' order tokens');
   assert.notDeepEqual(ex.words,ex.correctOrder,ex.vocabId+' must shuffle the sentence');
   assert.ok(ex.prompt.includes(word.target),ex.vocabId+' prompt identifies target');
  }
  for(const ex of unit.lessons.flatMap(lesson=>lesson.exercises)){
   assert.equal(ex.type,'mc',unit.id);const word=unit.vocab.find(item=>item.id===ex.vocabId);assert.ok(word,ex.vocabId);
   assert.equal(ex.options.length,3,ex.vocabId);assert.equal(ex.options[ex.answer],word.esp,ex.vocabId);
  }
 }
});
test('B2 manifest declares 40 units and publishes only the authored U1-U40 blocks',()=>{
 const {window}=createPilot(),manifest=window.GUARDI_CURRICULUM_MANIFESTS['pt-BR'].B2;
 assert.equal(manifest.totalUnits,40);assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:40},(_,i)=>i+1));
 assert.deepEqual(Array.from(manifest.blocks[0].units),[1,2,3]);
 assert.deepEqual(Array.from(manifest.blocks[1].units),[4,5,6]);
 assert.deepEqual(Array.from(manifest.blocks[2].units),[7,8,9]);
 assert.deepEqual(Array.from(manifest.blocks[3].units),[10,11,12]);
 assert.deepEqual(Array.from(manifest.blocks[4].units),[13,14,15]);
 assert.deepEqual(Array.from(manifest.blocks[5].units),[16,17,18]);
 assert.equal(window.LanguageManager.isAvailable('pt-BR'),true);
});
test('B2 review references resolve to existing A2-B1 vocabulary IDs',async()=>{
 const {loader}=createPilot();
 const [{units},{units:a2},{units:b1}]=await Promise.all([
  loader.loadUnits('pt-BR','B2',[1,2,3,4,5,6]),
  loader.loadUnits('pt-BR','A2',Array.from({length:30},(_,i)=>i+1)),
  loader.loadUnits('pt-BR','B1',[2,4])
 ]);
 const ids=new Set([...a2,...b1].flatMap(unit=>unit.vocab.map(word=>word.id)));
 for(const unit of units)for(const lesson of unit.lessons)for(const id of lesson.reviewVocabIds)assert.ok(ids.has(id),id);
});
test('B2 U1-U6 add no exact normalized vocabulary duplicates against A1, A2 or B1',()=>{
 const prior=[];
 const a1Files=['units-01-06.js','units-07-12.js','units-13-18.js','units-19-21.js','units-22-24.js'];
 const b1Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js','units-25-27.js','units-28-30.js','units-31-33.js','units-34-36.js'];
 for(const file of a1Files){const source=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a1',file),'utf8');for(const match of source.matchAll(/v\('(?:[^']+)'\s*,\s*'([^']+)'/g))prior.push(match[1]);}
 for(const file of a2Files){const source=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a2',file),'utf8');for(const match of source.matchAll(/vocab\(\s*\d+\s*,\s*\d+\s*,\s*'([^']+)'/g))prior.push(match[1]);}
 for(const file of b1Files){const source=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b1',file),'utf8');for(const match of source.matchAll(/vocab\(\s*\d+\s*,\s*\d+\s*,\s*'([^']+)'/g))prior.push(match[1]);}
 const source=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-01-03.js'),'utf8')+'\\n'+fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/units-04-06.js'),'utf8');
 const added=[...source.matchAll(/vocab\(\d+,\d+,'([^']+)'/g)].map(match=>match[1]);
 const normalize=value=>value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
 const previous=new Set(prior.map(normalize)),normalized=added.map(normalize);
 assert.equal(added.length,60);assert.equal(new Set(normalized).size,60);
 assert.deepEqual(normalized.filter(word=>previous.has(word)),[]);
});
test('service worker precaches B2 U1-U15 and advances the app-shell cache',()=>{
 const source=fs.readFileSync(path.join(repo,'service-worker.js'),'utf8');
 assert.ok(source.includes("./languages/pt-BR/curriculum/b2/index.js"));
 assert.ok(source.includes("./languages/pt-BR/curriculum/b2/units-01-03.js"));
 assert.ok(source.includes("./languages/pt-BR/curriculum/b2/units-04-06.js"));
 assert.ok(source.includes("./languages/pt-BR/curriculum/b2/units-07-09.js"));
 assert.ok(source.includes("./languages/pt-BR/curriculum/b2/units-10-12.js"));
 assert.ok(source.includes("./languages/pt-BR/curriculum/b2/units-13-15.js"));
 assert.ok(source.includes("./languages/pt-BR/curriculum/b2/units-16-18.js"));
 assert.match(source,/bahasa-studio-v3\.8\.168/);
});

test('pt-BR B2 U4-U6 load offline as an internal block with five lessons and ten contextual entries per unit',async()=>{
 const {window,loader}=createPilot();
 const {units,totalUnits}=await loader.loadUnits('pt-BR','B2',[4,5,6]);
 assert.equal(totalUnits,40);assert.deepEqual(Array.from(units,u=>u.unitNumber),[4,5,6]);
 assert.equal(window.LanguageManager.isAvailable('pt-BR'),true);
 for(const unit of units){
  assert.equal(unit.vocab.length,10,unit.id);assert.equal(unit.lessons.length,5,unit.id);assert.equal(unit.exercises.length,10,unit.id);
  for(const word of unit.vocab){assert.equal(word.verification.status,'not_checked',word.id);assert.ok(word.ex&&word.exEsp,word.id);}
  for(const lesson of unit.lessons){
   assert.equal(lesson.vocabIds.length,2,unit.id);assert.ok(lesson.exercises.length>=12 && lesson.exercises.length<=14,unit.id);
   const grammar=lesson.grammar.toLocaleLowerCase('pt-BR');
   for(const id of lesson.vocabIds){const word=unit.vocab.find(item=>item.id===id);assert.ok(word,id);assert.ok(grammar.includes(word.target.toLocaleLowerCase('pt-BR')),unit.id+' '+lesson.title+' must explain '+word.target);}
  }
 }
});
