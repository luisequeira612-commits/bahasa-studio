'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');

const repo=path.join(__dirname,'..');
const a1Files=['units-01-06.js','units-07-12.js','units-13-18.js','units-19-21.js','units-22-24.js'];
const b1Files=['units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js','units-16-18.js','units-19-21.js','units-22-24.js','units-25-27.js','units-28-30.js','units-31-33.js','units-34-36.js'];
const a2Files=[
 'units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js',
 'units-16-18.js','units-19-21.js','units-22-24.js','units-25-27.js','units-28-30.js'
];
const b2Files=[
 'units-01-03.js','units-04-06.js','units-07-09.js','units-10-12.js','units-13-15.js',
 'units-16-18.js','units-19-21.js','units-22-24.js','units-25-27.js','units-28-30.js',
 'units-31-33.js','units-34-36.js','units-37-40.js'
];
const sources={
 './languages/pt-BR/curriculum/a1/index.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a1/index.js'),'utf8'),
 './languages/pt-BR/curriculum/a2/index.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a2/index.js'),'utf8'),
 './languages/pt-BR/curriculum/b1/index.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b1/index.js'),'utf8'),
 './languages/pt-BR/curriculum/b2/index.js':fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2/index.js'),'utf8')
};
for(const file of a1Files)sources['./languages/pt-BR/curriculum/a1/'+file]=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a1',file),'utf8');
for(const file of a2Files)sources['./languages/pt-BR/curriculum/a2/'+file]=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/a2',file),'utf8');
for(const file of b1Files)sources['./languages/pt-BR/curriculum/b1/'+file]=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b1',file),'utf8');
for(const file of b2Files)sources['./languages/pt-BR/curriculum/b2/'+file]=fs.readFileSync(path.join(repo,'languages/pt-BR/curriculum/b2',file),'utf8');

function createPilot(){
 const window={
  localStorage:{getItem(){return 'id';},setItem(){}},
  document:{createElement(){return {};},head:{appendChild(script){
   const source=sources[script.src];
   if(!source){script.onerror();return;}
   vm.runInNewContext(source,sandbox);
   script.onload();
  }}}
 };
 const sandbox={window,Object,Map,Set,Promise,Error,String,Array,Number};
 vm.runInNewContext(fs.readFileSync(path.join(repo,'language-manager.js'),'utf8'),sandbox);
 vm.runInNewContext(fs.readFileSync(path.join(repo,'curriculum-loader.js'),'utf8'),sandbox);
 vm.runInNewContext(sources['./languages/pt-BR/curriculum/a1/index.js'],sandbox);
 vm.runInNewContext(sources['./languages/pt-BR/curriculum/a2/index.js'],sandbox);
 vm.runInNewContext(sources['./languages/pt-BR/curriculum/b1/index.js'],sandbox);
 vm.runInNewContext(sources['./languages/pt-BR/curriculum/b2/index.js'],sandbox);
 return {window,loader:window.CurriculumLoader};
}
function normalize(value){
 return String(value??'').normalize('NFD').replace(/\p{M}/gu,'')
  .toLocaleLowerCase('pt-BR').replace(/[^\p{L}\p{N}]+/gu,' ')
  .trim().replace(/\s+/g,' ');
}
function assertExercise(exercise,unit,wordById,pathLabel){
 assert.ok(typeof exercise.prompt==='string'&&exercise.prompt.trim(),pathLabel+' prompt');
 assert.ok(typeof exercise.explanation==='string'&&exercise.explanation.trim(),pathLabel+' explanation');
 const word=wordById.get(exercise.vocabId);
 assert.ok(word,pathLabel+' vocabulary reference '+exercise.vocabId);
 assert.ok(exercise.prompt.includes(word.target),pathLabel+' prompt must identify target '+word.target);
 if(exercise.type==='mc'){
  assert.ok(Array.isArray(exercise.options),pathLabel+' options array');
  assert.equal(exercise.options.length,3,pathLabel+' option count');
  assert.ok(exercise.options.every(option=>typeof option==='string'&&option.trim()),pathLabel+' non-empty options');
  assert.equal(new Set(exercise.options.map(normalize)).size,3,pathLabel+' distinct options');
  assert.ok(Number.isInteger(exercise.answer)&&exercise.answer>=0&&exercise.answer<3,pathLabel+' answer index');
  assert.equal(exercise.options[exercise.answer],word.esp,pathLabel+' keyed answer');
 }else if(exercise.type==='order'){
  const expected=word.ex.replace(/[.,!?;:]/g,'').trim().split(/\s+/).filter(Boolean);
  assert.deepEqual(Array.from(exercise.correctOrder),expected,pathLabel+' correct sentence order');
  assert.deepEqual(Array.from(exercise.words).sort(),expected.slice().sort(),pathLabel+' order token inventory');
  assert.notDeepEqual(Array.from(exercise.words),expected,pathLabel+' order tokens must be shuffled');
 }else{
  assert.fail(pathLabel+' unsupported exercise type '+exercise.type);
 }
}

test('pt-BR B2 manifest declares exactly U1-U40 across the 13 authored blocks',()=>{
 const {window}=createPilot();
 const manifest=window.GUARDI_CURRICULUM_MANIFESTS['pt-BR'].B2;
 assert.equal(manifest.totalUnits,40);
 assert.deepEqual(Array.from(manifest.publishedUnits),Array.from({length:40},(_,i)=>i+1));
 assert.deepEqual(Array.from(manifest.blocks.flatMap(block=>Array.from(block.units))),Array.from({length:40},(_,i)=>i+1));
 assert.deepEqual(Array.from(manifest.blocks,block=>block.path),b2Files.map(file=>'./languages/pt-BR/curriculum/b2/'+file));
});

test('all 40 PT-BR B2 units have complete structure, lesson coverage and valid exercises',async()=>{
 const {window,loader}=createPilot();
 assert.equal(window.LanguageManager.isSupported('pt-BR'),true);
 assert.equal(window.LanguageManager.isAvailable('pt-BR'),true);
 assert.ok(loader.resolve('pt-BR', 'B2'));
 const numbers=Array.from({length:40},(_,i)=>i+1);
 const [{units,totalUnits},{units:a2Units},{units:a1Units},{units:b1Units}]=await Promise.all([
  loader.loadUnits('pt-BR','B2',numbers),
  loader.loadUnits('pt-BR','A2',Array.from({length:30},(_,i)=>i+1)),
  loader.loadUnits('pt-BR','A1',Array.from({length:24},(_,i)=>i+1)),
  loader.loadUnits('pt-BR','B1',Array.from({length:36},(_,i)=>i+1))
 ]);
 assert.equal(totalUnits,40);
 assert.deepEqual(Array.from(units,unit=>unit.unitNumber),numbers);
 const priorLevelIds=new Set([...a1Units,...a2Units,...b1Units].flatMap(unit=>unit.vocab.map(word=>word.id)));
 const previousTargets=new Map();
 for(const [level,priorUnits] of [['A1',a1Units],['A2',a2Units],['B1',b1Units]])for(const priorUnit of priorUnits)for(const priorWord of priorUnit.vocab){
  const key=normalize(priorWord.target);
  if(!previousTargets.has(key))previousTargets.set(key,level+'.'+priorUnit.id);
 }
 const globalIds=new Set(),globalTargets=new Map(),globalExamples=new Map(),priorLevelDuplicates=[];
 let lessonCount=0,vocabCount=0,exerciseCount=0;

 for(const unit of units){
  const unitPath='B2.U'+unit.unitNumber;
  assert.equal(unit.id,'ptbr_b2_u'+unit.unitNumber,unitPath+' id');
  assert.ok(unit.title&&unit.desc&&unit.grammar,unitPath+' metadata');
  assert.ok(unit.trap&&unit.trap.title&&unit.trap.detail,unitPath+' trap');
  assert.equal(unit.vocab.length,10,unitPath+' vocabulary count');
  assert.equal(unit.lessons.length,5,unitPath+' lesson count');
  assert.equal(unit.exercises.length,10,unitPath+' unit exercise count');
  if(unit.unitNumber>=28){
   assert.ok(unit.exercises.every(exercise=>exercise.type==='order'),unitPath+' unit bank uses sentence-order tasks');
   assert.ok(unit.lessons.flatMap(lesson=>lesson.exercises).every(exercise=>exercise.type==='mc'),unitPath+' lesson bank retains contextual MC practice');
  }
  const wordById=new Map(unit.vocab.map(word=>[word.id,word]));
  assert.equal(wordById.size,10,unitPath+' unique local IDs');
  const introduced=[];
  for(let i=0;i<unit.vocab.length;i++){
   const word=unit.vocab[i],wordPath=unitPath+'.vocab['+i+']';
   const expectedId='ptbr_b2_u'+unit.unitNumber+'_v'+String(i+1).padStart(2,'0');
   assert.equal(word.id,expectedId,wordPath+' canonical ID');
   assert.ok(typeof word.target==='string'&&word.target.trim(),wordPath+' target');
   assert.ok(typeof word.esp==='string'&&word.esp.trim(),wordPath+' Spanish gloss');
   assert.ok(typeof word.ex==='string'&&word.ex.trim(),wordPath+' Portuguese example');
   assert.ok(typeof word.exEsp==='string'&&word.exEsp.trim(),wordPath+' Spanish example');
   assert.equal(word.verification?.status,'not_checked',wordPath+' review status');
   assert.ok(Array.isArray(word.verification?.sources),wordPath+' sources');
   assert.equal(word.verification.sources.length,0,wordPath+' unverified sources');
   assert.ok(!globalIds.has(word.id),wordPath+' globally unique ID');
   globalIds.add(word.id);vocabCount++;
   const targetKey=normalize(word.target),exampleKey=normalize(word.ex);
   if(previousTargets.has(targetKey))priorLevelDuplicates.push(wordPath+' repeats prior-level term '+previousTargets.get(targetKey));
   assert.ok(!globalTargets.has(targetKey),wordPath+' duplicate target with '+globalTargets.get(targetKey));
   assert.ok(!globalExamples.has(exampleKey),wordPath+' duplicate example with '+globalExamples.get(exampleKey));
   globalTargets.set(targetKey,wordPath);globalExamples.set(exampleKey,wordPath);
  }

  for(let i=0;i<unit.exercises.length;i++){
   const exercise=unit.exercises[i];
   assertExercise(exercise,unit,wordById,unitPath+'.exercises['+i+']');
   introduced.push(exercise.vocabId);exerciseCount++;
  }
  assert.deepEqual([...introduced].sort(),[...wordById.keys()].sort(),unitPath+' unit exercises cover each vocabulary item once');

  const lessonCoverage=[];
  for(let i=0;i<unit.lessons.length;i++){
   const lesson=unit.lessons[i],lessonPath=unitPath+'.lessons['+i+']';
   assert.ok(lesson.title&&lesson.objective&&lesson.grammar,lessonPath+' metadata');
   assert.equal(lesson.vocabIds.length,2,lessonPath+' new vocabulary count');
   assert.equal(new Set(lesson.vocabIds).size,2,lessonPath+' distinct new vocabulary');
   assert.equal(lesson.exercises.length,12,lessonPath+' exercise count');
   for(const id of lesson.vocabIds){
    const word=wordById.get(id);
    assert.ok(word,lessonPath+' missing new vocabulary '+id);
    assert.ok(lesson.grammar.toLocaleLowerCase('pt-BR').includes(word.target.toLocaleLowerCase('pt-BR')),
      lessonPath+' must explicitly explain '+word.target);
    lessonCoverage.push(id);
   }
   for(const id of lesson.reviewVocabIds??[]){
    assert.ok(priorLevelIds.has(id),lessonPath+' review ID must resolve to a previously introduced A1/A2/B1 term: '+id);
    assert.ok(!lesson.vocabIds.includes(id),lessonPath+' cannot mark new vocabulary as review: '+id);
   }
   const lessonExerciseIds=[];
   for(let j=0;j<lesson.exercises.length;j++){
    const exercise=lesson.exercises[j];
    assertExercise(exercise,unit,wordById,lessonPath+'.exercises['+j+']');
    lessonExerciseIds.push(exercise.vocabId);exerciseCount++;
   }
   assert.deepEqual([...new Set(lessonExerciseIds)].sort(),[...lesson.vocabIds].sort(),lessonPath+' exercises must cover both new terms');
   for(const id of lesson.vocabIds) assert.equal(lessonExerciseIds.filter(exerciseId=>exerciseId===id).length,6,lessonPath+' must provide six exercises for '+id);
   lessonCount++;
  }
  assert.deepEqual([...lessonCoverage].sort(),[...wordById.keys()].sort(),unitPath+' five lessons cover all ten new terms exactly once');
 }
 assert.equal(lessonCount,200);
 assert.equal(vocabCount,400);
 assert.equal(exerciseCount,2800);
 assert.equal(globalIds.size,400);
 assert.equal(globalTargets.size,400);
 assert.equal(globalExamples.size,400);
 assert.deepEqual(priorLevelDuplicates,[],'B2 must not repeat A1/A2/B1 terms: '+priorLevelDuplicates.join('; '));
});


test('PT-BR A1-B2 global lexical progression documents every exact repeated target',async()=>{
 const {loader}=createPilot();
 const levels=[
  ['A1',24],['A2',30],['B1',36],['B2',40]
 ];
 const loaded=await Promise.all(levels.map(([level,count])=>loader.loadUnits('pt-BR',level,Array.from({length:count},(_,i)=>i+1))));
 const seen=new Map(),duplicates=[];
 for(let i=0;i<levels.length;i++){
  const [level]=levels[i],units=loaded[i].units;
  for(const unit of units)for(const word of unit.vocab){
   const key=normalize(word.target),previous=seen.get(key);
   if(previous)duplicates.push({
    target:key,first:previous.id,firstUnit:previous.level+'.U'+previous.unit,
    repeated:word.id,repeatedUnit:level+'.U'+unit.unitNumber,
    markedForReview:unit.lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes(previous.id))
   });
   else seen.set(key,{id:word.id,level,unit:unit.unitNumber});
  }
 }
 assert.ok(duplicates.length>0,'The global audit should detect known planned recycling');
 const unmarked=duplicates.filter(item=>!item.markedForReview);
 assert.deepEqual(unmarked,[],'Every exact lexical reuse across A1-B2 must be intentional and explicitly marked as review: '+JSON.stringify(unmarked));
 const [a1,a2,b1,b2]=loaded.map(item=>item.units);
 const get=(units,number)=>units.find(unit=>unit.unitNumber===number);
 const b1u8=get(b1,8),b1u23=get(b1,23),b1u31=get(b1,31),b1u34=get(b1,34);
 assert.ok(b1u8.vocab.some(word=>word.target==='pesquisa aplicada'));
 assert.ok(b1u8.vocab.some(word=>word.target==='revisão por pares'));
 assert.ok(b1u23.vocab.some(word=>word.target==='plano de contingência'));
 assert.ok(b1u31.vocab.some(word=>word.target==='periódico científico'));
 assert.ok(b1u31.vocab.some(word=>word.target==='repositório institucional'));
 assert.ok(!b1u31.vocab.some(word=>['pesquisa aplicada','revisão por pares','protocolo experimental','reprodutibilidade'].includes(word.target)));
 assert.ok(b1u34.vocab.some(word=>word.target==='avaliação de vulnerabilidade'));
 assert.ok(!b1u34.vocab.some(word=>word.target==='plano de contingência'));
 assert.ok(b1u34.lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u23_v02')));

 const b2u12=get(b2,12),b2u19=get(b2,19),b2u20=get(b2,20),b2u25=get(b2,25),b2u28=get(b2,28);
 assert.ok(b2u12.lessons.some(lesson=>lesson.grammar.includes('no necesariamente idéntico')&&lesson.grammar.includes('misma proporción')));
 assert.ok(b2u19.lessons.some(lesson=>lesson.grammar.includes('categoría gramatical')&&lesson.grammar.includes('transparente')));
 assert.ok(b2u19.lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_a2_u12_v07')&&(lesson.reviewVocabIds||[]).includes('ptbr_b1_u11_v06')));
 assert.ok(b2u20.lessons.some(lesson=>lesson.grammar.includes('locución fija')&&lesson.grammar.includes('levar em conta')));
 assert.ok(get(b2,1).lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u2_v09')));
 assert.ok(get(b2,2).lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u2_v03')));
 assert.ok(get(b2,3).lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u2_v03')));
 assert.ok(get(b2,11).lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u2_v03')));
 assert.ok(get(b2,21).lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u4_v06')));
 assert.ok(get(b2,15).lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u11_v06')));
 assert.ok(get(b2,18).lessons.some(lesson=>(lesson.reviewVocabIds||[]).includes('ptbr_b1_u11_v06')));
 assert.ok(b2u25.lessons.some(lesson=>lesson.grammar.includes('sustantivo')&&lesson.grammar.toLocaleLowerCase('pt-BR').includes('antecipação')));
 assert.ok(b2u28.grammar.includes('no es lo mismo que un hallazgo o una conclusión'));
 const b2u28Source=fs.readFileSync(path.join(__dirname,'../languages/pt-BR/curriculum/b2/units-28-30.js'),'utf8');
 assert.ok(b2u28Source.includes('cada fila representa un caso')&&b2u28Source.includes('cada columna una variable'));
});


test('PT-BR A2-B2 lesson multiple-choice keys are evenly distributed',async()=>{
 const {loader}=createPilot();
 for(const [level,count] of [['A2',30],['B1',36],['B2',40]]){
  const {units}=await loader.loadUnits('pt-BR',level,Array.from({length:count},(_,i)=>i+1));
  for(const unit of units)for(let lessonIndex=0;lessonIndex<unit.lessons.length;lessonIndex++){
   const lesson=unit.lessons[lessonIndex];
   const multipleChoice=lesson.exercises.filter(exercise=>exercise.type==='mc');
   assert.equal(multipleChoice.length,12,level+'.U'+unit.unitNumber+' '+lesson.title+' MC count');
   const positions=[0,0,0];
   for(const exercise of multipleChoice){
    assert.equal(exercise.options[exercise.answer],unit.vocab.find(word=>word.id===exercise.vocabId).esp,level+'.U'+unit.unitNumber+' keyed answer');
    positions[exercise.answer]++;
   }
   assert.deepEqual(positions,[4,4,4],level+'.U'+unit.unitNumber+' '+lesson.title+' answer-position balance');
  }
 }
});


test('PT-BR A2-B2 uses same-class distractors whenever a class has enough alternatives',async()=>{
 const {loader}=createPilot();
 const normalize=value=>String(value??'').normalize('NFD').replace(/\\p{M}/gu,'').toLocaleLowerCase('pt-BR').trim().replace(/\\s+/g,' ');
 const classify=word=>{
  const target=normalize(word.target),spanish=normalize(word.esp);
  if(/\\b(ontem|anteontem|hoje|amanha|depois|antes|sempre|nunca|talvez|enquanto|logo|ainda|recentemente|atualmente|antigamente|semana|mes|ano|fim de semana|proximo|passado|quando eu era)\\b/.test(target)||
     /\\b(ayer|anteayer|hoy|manana|despues|antes|siempre|nunca|quiza|mientras|luego|todavia|recientemente|actualmente|semana|mes|ano|fin de semana|proximo|pasado|cuando era)\\b/.test(spanish))return 'temporal';
  if(/\\b(porque|embora|portanto|contudo|entretanto|apesar|caso|conforme|por isso)\\b/.test(target))return 'connector';
  if(/(ar|er|ir)$/.test(target)||/(aba|avam|ava|iam|ia|ei|ou|aram|eram|iram|ando|endo|indo|asse|esse|isse)$/.test(target)||
     /(ar|er|ir)$/.test(spanish)||/(aba|avam|ava|ia|aron|ieron|ando|iendo)$/.test(spanish))return 'verb';
  if(/(avel|ivel|oso|osa|ante|ente|ico|ica|vel)$/.test(target)||/(able|ible|oso|osa|ante|ente|ico|ica)$/.test(spanish))return 'adjective';
  return 'noun';
 };
 let eligible=0,matched=0;
 for(const [level,count] of [['A2',30],['B1',36],['B2',40]]){
  const {units}=await loader.loadUnits('pt-BR',level,Array.from({length:count},(_,i)=>i+1));
  for(const unit of units)for(const lesson of unit.lessons)for(const exercise of lesson.exercises){
   if(exercise.type!=='mc')continue;
   const correctWord=unit.vocab.find(word=>word.id===exercise.vocabId);
   assert.ok(correctWord,level+'.U'+unit.unitNumber+' MC must reference vocabulary');
   assert.equal(exercise.options.length,3);
   assert.equal(new Set(exercise.options.map(normalize)).size,3);
   const group=classify(correctWord);
   const candidates=new Set(unit.vocab.filter(word=>word.id!==correctWord.id&&classify(word)===group&&normalize(word.esp)!==normalize(correctWord.esp)).map(word=>normalize(word.esp)));
   if(candidates.size>=2){
    eligible++;
    const distractors=exercise.options.filter((option,index)=>index!==exercise.answer).map(normalize);
    assert.ok(distractors.every(option=>candidates.has(option)),level+'.U'+unit.unitNumber+' '+lesson.title+' should use same-class distractors for '+correctWord.target);
    matched++;
   }
  }
 }
 assert.ok(eligible>0,'The curriculum should include cases with at least two same-class distractors');
 assert.equal(matched,eligible,'Every eligible MC question should use same-class distractors');
});
