'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const start=html.indexOf('const WrittenResponse = (() => {');
const endMarker='window.WrittenResponse = WrittenResponse;';
const end=html.indexOf(endMarker,start);
assert.ok(start>=0&&end>start,'written-response module must exist');
function makeStorage(initial='[]',fail=false){
 let value=initial;
 return{
  getItem(){if(fail)throw Error('blocked');return value;},
  setItem(_key,next){if(fail)throw Error('quota');value=next;},
  removeItem(){if(fail)throw Error('blocked');value=null;},
  get value(){return value;}
 };
}
function load(localStorage=makeStorage()){
 const sandbox={window:{localStorage,confirm:()=>true},Blob,
  URL:{createObjectURL:()=>'blob:test',revokeObjectURL(){}},
  document:{createElement:()=>({click(){},remove(){}}),body:{appendChild(){}}}};
 vm.runInNewContext(html.slice(start,end)+'\nwindow.WrittenResponse = WrittenResponse;',sandbox);
 return sandbox.window.WrittenResponse;
}
test('normalization handles case, spaces, punctuation and opening Spanish signs',()=>{
 const api=load();
 assert.equal(api.normalize('  BeRaPa   harganya?!  ','id'),'berapa harganya');
 assert.equal(api.normalize('¿ ¡HOLA,   MUNDO! .','es'),'hola mundo');
 assert.equal(api.normalize('“Halo”','id'),'halo');
 assert.equal(api.normalize('’Halo‘','id'),'halo');
});
test('German answers preserve umlauts while normalizing case, spaces and punctuation',()=>{
 const api=load();
 assert.equal(api.normalize('schön','de'),'schön');
 assert.equal(api.normalize('schon','de'),'schon');
 assert.notEqual(api.normalize('schön','de'),api.normalize('schon','de'));
 assert.equal(api.normalize('SCHÖN!!!','de'),'schön');
 assert.equal(api.normalize('  Das   ist schön. ','de'),'das ist schön');
 assert.equal(api.normalize('STRASSE','de'),'strasse');
 assert.equal(api.compare('schon',{type:'listen',answer:'schön',answerLanguage:'de'}).status,'incorrect');
 assert.equal(api.compare('SCHÖN!!!',{type:'listen',answer:'Schön.',answerLanguage:'de'}).status,'correct');
 assert.equal(api.compare('  Das   ist schön. ',{type:'listen',answer:'Das ist schön.',answerLanguage:'de-DE'}).status,'correct');
});
test('Spanish answers accept omitted accents',()=>{
 const api=load();
 assert.equal(api.compare('arbol',{type:'translate_id_es',answer:'árbol'}).status,'correct');
});
test('Indonesian written answers ignore diacritics, case, punctuation and repeated spaces',()=>{
 const api=load();
 const exercise={type:'listen',answer:'Saya dari Peru.'};
 assert.equal(api.normalize('  SAYA   dari Perú?! ;:  ','id'),'saya dari peru');
 assert.equal(api.compare('Saya dari Perú',exercise).status,'correct');
 assert.equal(api.compare('saya dari peru',exercise).status,'correct');
 assert.equal(api.compare('  SAYA   DARI   PERU!!!  ',exercise).status,'correct');
});

test('incorrect written answers report a single real word difference when determinable',()=>{
 const api=load();
 const result=api.compare('Saya dari Chile.',{type:'listen',answer:'Saya dari Peru.'});
 assert.equal(result.status,'incorrect');
 assert.deepEqual(JSON.parse(JSON.stringify(result.difference)),{input:'Chile',expected:'Peru'});
 const multiple=api.compare('Saya tinggal en Chile',{type:'listen',answer:'Saya dari Peru.'});
 assert.equal(multiple.difference,undefined);
});

test('approved accepted answers work but pending-review alternatives do not',()=>{
 const api=load();
 const ex={type:'translate_es_id',answer:'Terima kasih',acceptedAnswers:[
  {text:'Makasih',status:'pending-review'},{text:'Terima kasih',status:'approved'}]};
 assert.equal(api.compare('Makasih',ex).status,'incorrect');
 assert.equal(api.compare('terima kasih',ex).status,'correct');
});
test('one extra, missing or changed character is tolerated only in long words',()=>{
 const api=load(),ex={type:'translate_es_id',answer:'Berapa harganya?'};
 assert.equal(api.compare('Berapa harganyaa',ex).status,'typo');
 assert.equal(api.compare('Berapa hargany',ex).status,'typo');
 assert.equal(api.compare('Berapa harganxa',ex).status,'typo');
 assert.equal(api.compare('Kmu',{type:'translate_es_id',answer:'Kamu'}).status,'incorrect');
});
test('only exercise-declared optional words may be omitted',()=>{
 const api=load(),ex={type:'translate_es_id',answer:'Saya makan nasi',optionalWords:['saya']};
 assert.equal(api.compare('makan nasi',ex).status,'correct');
 assert.equal(api.compare('makan',ex).status,'incorrect');
});
test('missing required words, changed order and different vocabulary remain incorrect',()=>{
 const api=load(),ex={type:'translate_es_id',answer:'Saya tidak makan nasi'};
 assert.equal(api.compare('Saya tidak makan',ex).status,'incorrect');
 assert.equal(api.compare('Saya makan tidak nasi',ex).status,'incorrect');
 assert.equal(api.compare('Saya tidak minum nasi',ex).status,'incorrect');
});
test('correct results are not logged; rejected and typo-accepted results are',()=>{
 const api=load(makeStorage());
 const base={exerciseId:'a1_u1:l1:e2',unit:'a1_u1',unitTitle:'Saludos',lesson:'Lección 1',
  direction:'es→id',expectedAnswer:'Berapa harganya?',originalText:'Berapa harganyaa',normalizedText:'berapa harganyaa'};
 api.recordResult({status:'correct'},{...base,type:'rejected'});
 api.recordResult({status:'incorrect'},base);
 api.recordResult({status:'typo'},base);
 const entries=api.read();
 assert.equal(entries.length,2);
 assert.equal(entries[0].type,'rejected');
 assert.equal(entries[1].type,'accepted-typo');
 assert.equal(entries[0].unitTitle,'Saludos');
 assert.equal(entries[0].direction,'es→id');
});
test('exercise issue reports are stored in the existing response log and counted',()=>{
 const api=load(makeStorage());
 const issue={exerciseId:'a1_u1:lesson-1:exercise-2',unit:'a1_u1',unitTitle:'Saludos',
  lesson:'Lección 1',direction:'mc',expectedAnswer:'Hola',originalText:'¿Qué significa halo?',
  prompt:'¿Qué significa halo?',exerciseType:'mc',options:['Hola','Adiós']};
 api.recordIssue(issue);
 api.recordIssue(issue);
 const entries=api.read();
 assert.equal(entries.length,1);
 assert.equal(entries[0].type,'reported-issue');
 assert.equal(entries[0].issueCategory,'exercise-content');
 assert.equal(entries[0].count,2);
 assert.equal(entries[0].expectedAnswer,'Hola');
});

test('same exercise and rejected answer increments counter and updates date',()=>{
 const api=load(makeStorage());
 const item={exerciseId:'e1',unit:'a1_u1',lesson:'Lección 1',direction:'es→id',
  expectedAnswer:'Halo',originalText:'Hlao',normalizedText:'hlao',type:'rejected'};
 api.record(item);api.record({...item,originalText:' hlao '});
 assert.equal(api.read().length,1);
 assert.equal(api.read()[0].count,2);
 assert.equal(api.read()[0].originalText,' hlao ');
 assert.ok(api.read()[0].date);
});
test('local log keeps only the latest 300 entries',()=>{
 const api=load(makeStorage());
 for(let i=0;i<305;i++)api.record({exerciseId:'e'+i,unit:'a1_u1',lesson:'Lección 1',
  direction:'es→id',expectedAnswer:'x',originalText:'y',normalizedText:'y'+i,type:'rejected'});
 assert.equal(api.read().length,300);
 assert.equal(api.read()[0].exerciseId,'e5');
 assert.equal(api.read()[299].exerciseId,'e304');
});
test('storage errors never escape log methods',()=>{
 const api=load(makeStorage('[]',true));
 assert.doesNotThrow(()=>api.recordResult({status:'incorrect'},{exerciseId:'e1',normalizedText:'bad'}));
 assert.doesNotThrow(()=>api.read());
 assert.doesNotThrow(()=>api.clear());
});
test('UI wiring is separate from backups and keeps tap translation and SRS hooks',()=>{
 assert.match(html,/WrittenResponse\.compare\(originalText, ex\)/);
 assert.match(html,/WrittenResponse\.recordResult\(result, logEntry\)/);
 assert.match(html,/WrittenResponse\.recordIssue\(/);
 assert.match(html,/exercise-report-btn/);
 assert.match(html,/WrittenResponse\.exportLog\(\)/);
 assert.match(html,/WrittenResponse\.clearWithConfirmation\(\)/);
 assert.doesNotMatch(html,/putSetting\(['"]writtenAnswerReviewLog/);
 assert.doesNotMatch(html,/writtenAnswerReviewLog\s*:/);
 assert.match(html,/renderTapTranslationSentence/);
 assert.match(html,/SRSEngine\.recordAttempt/);
});

test('guided writing copy makes clear that the model answer is an example, not an exact-match target', () => {
 assert.match(html, /Antes de revisar tu escritura, comprueba:/);
 assert.match(html, />Revisar mi escritura<\/button>/);
 assert.match(html, /Un ejemplo posible:/);
 assert.match(html, /auto-evaluación|autoevaluación/i);
 assert.doesNotMatch(html, />Comparar con el ejemplo<\/button>/);
});

test('only approved or explicitly unreviewed legacy alternatives can be accepted',()=>{
 const api=load();
 const ex={type:'translate_es_id',answer:'Terima kasih',acceptedAnswers:[
  {text:'Makasih',status:'approved'},
  {text:'Thanks',status:'rejected'},
  {text:'Thx',status:'needs-review'},
  {text:'Terima kasih banyak'}
 ]};
 assert.equal(api.compare('Makasih',ex).status,'correct');
 assert.equal(api.compare('Thanks',ex).status,'incorrect');
 assert.equal(api.compare('Thx',ex).status,'incorrect');
 assert.equal(api.compare('Terima kasih banyak',ex).status,'correct');
});


test('real A1/A2 written-response exercises accept their canonical answer through the production evaluator',()=>{
 const curriculumContext={window:{}};
 for(const file of ['curriculum-a1.js','curriculum-a2.js']){
  const source=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
  vm.runInNewContext(source,curriculumContext,{filename:file});
 }
 const levels=[curriculumContext.window.BAHASA_CURRICULUM_A1,curriculumContext.window.BAHASA_CURRICULUM_A2];
 const api=load();
 const cases=[];
 for(const level of levels){
  for(const unit of level.units){
   const exercises=unit.lessons?.length?(unit.lessons.flatMap(lesson=>lesson.exercises||[])):(unit.exercises||[]);
   for(const exercise of exercises){
    if(!['translate_es_id','translate_id_es','listen'].includes(exercise.type))continue;
    assert.equal(typeof exercise.answer,'string',level.id+'/'+unit.id+' has a text answer');
    assert.ok(exercise.answer.trim(),level.id+'/'+unit.id+' has a non-empty answer');
    cases.push({level:level.id,unit:unit.id,exercise});
   }
  }
 }
 assert.ok(cases.length>0,'the real curriculum must supply written-response cases');
 for(const {level,unit,exercise} of cases){
  const result=api.compare(exercise.answer,exercise);
  assert.equal(result.status,'correct',level+'/'+unit+'/'+(exercise.id||exercise.vocabId||exercise.prompt));
  for(const alternative of exercise.acceptedAnswers||[]){
   const text=typeof alternative==='string'?alternative:alternative?.text;
   if(typeof text!=='string'||!text.trim())continue;
   const status=typeof alternative==='string'?undefined:alternative.status;
   const accepted=!status||status==='approved';
   const alternativeResult=api.compare(text,exercise);
   if(accepted)assert.equal(alternativeResult.status,'correct',level+'/'+unit+' approved alternative: '+text);
   else assert.notEqual(alternativeResult.status,'correct',level+'/'+unit+' unapproved alternative: '+text);
  }
 }
 assert.equal(cases.length, 900, 'baseline: active A1/A2 written-response exercises after A1 U1-U32 and A2 spaced-retrieval lessons');
});

test('wrong text-answer feedback never reuses unrelated curriculum explanations',()=>{
 const start=html.indexOf('checkTranslate() {');
 const end=html.indexOf('checkWriting() {',start);
 const handler=html.slice(start,end);
 assert.match(handler,/result\.status === 'correct'\s*\?\s*ex\.explanation/);
 assert.match(handler,/result\.difference/);
 assert.match(handler,/this\.showFeedback\(result\.status === 'correct', explanation\)/);
});
