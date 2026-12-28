'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const languageManagerSource=fs.readFileSync(path.join(__dirname,'..','language-manager.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'..','tap-translation.js'),'utf8');
const lessonEngine=fs.readFileSync(path.join(__dirname,'..','lesson-engine.js'),'utf8');
const writtenResponseSource=fs.readFileSync(path.join(__dirname,'..','written-response.js'),'utf8');
assert.match(html,/script src=[\"']\.\/written-response\.js[\"']/,'written-response module must be loaded before the app');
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
 vm.runInNewContext(languageManagerSource,sandbox);
 sandbox.LanguageManager=sandbox.window.LanguageManager;
 vm.runInNewContext(writtenResponseSource,sandbox);
 return sandbox.window.WrittenResponse;
}
test('normalization handles case, spaces, punctuation and opening Spanish signs',()=>{
 const api=load();
 assert.equal(api.normalize('  Quanto   custa?!  ','pt-BR'),'quanto custa');
 assert.equal(api.normalize('¿ ¡HOLA,   MUNDO! .','es'),'hola mundo');
 assert.equal(api.normalize('“Olá”','pt-BR'),'ola');
 assert.equal(api.normalize('’Olá‘','pt-BR'),'ola');
});
test('Spanish answers accept omitted accents',()=>{
 const api=load();
 assert.equal(api.compare('arbol',{type:'translate_pt_es',answer:'árbol'}).status,'correct');
});
test('Portuguese written answers ignore diacritics, case, punctuation and repeated spaces',()=>{
 const api=load();
 const exercise={type:'listen',answer:'Eu sou do Peru.'};
 assert.equal(api.normalize('  EU   sou do Perú?! ;:  ','pt-BR'),'eu sou do peru');
 assert.equal(api.compare('Eu sou do Perú',exercise).status,'correct');
 assert.equal(api.compare('eu sou do peru',exercise).status,'correct');
 assert.equal(api.compare('  EU   SOU   DO   PERU!!!  ',exercise).status,'correct');
});

test('incorrect written answers report a single real word difference when determinable',()=>{
 const api=load();
 const result=api.compare('Eu sou do Chile.',{type:'listen',answer:'Eu sou do Peru.'});
 assert.equal(result.status,'incorrect');
 assert.deepEqual(JSON.parse(JSON.stringify(result.difference)),{input:'Chile',expected:'Peru'});
 const multiple=api.compare('Eu moro en Chile',{type:'listen',answer:'Eu sou do Peru.'});
 assert.equal(multiple.difference,undefined);
});

test('approved accepted answers work but pending-review alternatives do not',()=>{
 const api=load();
 const ex={type:'translate_es_pt',answer:'Obrigado',acceptedAnswers:[
  {text:'Valeu',status:'pending-review'},{text:'Obrigado',status:'approved'}]};
 assert.equal(api.compare('Valeu',ex).status,'incorrect');
 assert.equal(api.compare('Obrigado',ex).status,'correct');
});
test('one extra, missing or changed character is tolerated only in long words',()=>{
 const api=load(),ex={type:'translate_es_pt',answer:'Quanto custa?'};
 assert.equal(api.compare('Quanto custaa',ex).status,'typo');
 assert.equal(api.compare('Quanto custa',ex).status,'correct');
 assert.equal(api.compare('Quanto custxa',ex).status,'typo');
 assert.equal(api.compare('Voc',{type:'translate_es_pt',answer:'Você'}).status,'incorrect');
});
test('only exercise-declared optional words may be omitted',()=>{
 const api=load(),ex={type:'translate_es_pt',answer:'Eu como arroz',optionalWords:['Eu']};
 assert.equal(api.compare('como arroz',ex).status,'correct');
 assert.equal(api.compare('beber',ex).status,'incorrect');
});
test('missing required words, changed order and different vocabulary remain incorrect',()=>{
 const api=load(),ex={type:'translate_es_pt',answer:'Saya tidak como arroz'};
 assert.equal(api.compare('Eu não como',ex).status,'incorrect');
 assert.equal(api.compare('Eu como não arroz',ex).status,'incorrect');
 assert.equal(api.compare('Eu não bebo arroz',ex).status,'incorrect');
});
test('correct results are not logged; rejected and typo-accepted results are',()=>{
 const api=load(makeStorage());
 const base={exerciseId:'a1_u1:l1:e2',unit:'a1_u1',unitTitle:'Saludos',lesson:'Lección 1',
  direction:'es→pt-BR',expectedAnswer:'Quanto custa?',originalText:'Quanto custaa',normalizedText:'quanto custaa'};
 api.recordResult({status:'correct'},{...base,type:'rejected'});
 api.recordResult({status:'incorrect'},base);
 api.recordResult({status:'typo'},base);
 const entries=api.read();
 assert.equal(entries.length,2);
 assert.equal(entries[0].type,'rejected');
 assert.equal(entries[1].type,'accepted-typo');
 assert.equal(entries[0].unitTitle,'Saludos');
 assert.equal(entries[0].direction,'es→pt-BR');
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
 const item={exerciseId:'e1',unit:'a1_u1',lesson:'Lección 1',direction:'es→pt-BR',
  expectedAnswer:'Olá',originalText:'Hlao',normalizedText:'hlao',type:'rejected'};
 api.record(item);api.record({...item,originalText:' hlao '});
 assert.equal(api.read().length,1);
 assert.equal(api.read()[0].count,2);
 assert.equal(api.read()[0].originalText,' hlao ');
 assert.ok(api.read()[0].date);
});
test('local log keeps only the latest 300 entries',()=>{
 const api=load(makeStorage());
 for(let i=0;i<305;i++)api.record({exerciseId:'e'+i,unit:'a1_u1',lesson:'Lección 1',
  direction:'es→pt-BR',expectedAnswer:'x',originalText:'y',normalizedText:'y'+i,type:'rejected'});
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
 assert.match(lessonEngine,/window\.WrittenResponse\.compare\(originalText, ex/);
 assert.match(lessonEngine,/window\.WrittenResponse\.recordResult\(result, logEntry\)/);
 assert.match(lessonEngine,/window\.WrittenResponse\.recordIssue\(/);
 assert.match(lessonEngine,/exercise-report-btn/);
 assert.match(html,/WrittenResponse\.exportLog\(\)/);
 assert.match(html,/WrittenResponse\.clearWithConfirmation\(\)/);
 assert.doesNotMatch(html,/putSetting\(['"]writtenAnswerReviewLog/);
 assert.doesNotMatch(html,/writtenAnswerReviewLog\s*:/);
 assert.match(html,/renderTapTranslationSentence/);
 assert.match(lessonEngine,/getLessonSrsEngine\(\)\.recordAttempt/);
});

test('guided writing copy makes clear that the model answer is an example, not an exact-match target', () => {
 assert.match(lessonEngine, /Antes de revisar tu escritura, comprueba:/);
 assert.match(lessonEngine, />Revisar mi escritura<\/button>/);
 assert.match(lessonEngine, /Un ejemplo posible:/);
 assert.match(lessonEngine, /auto-evaluación|autoevaluación/i);
 assert.doesNotMatch(lessonEngine, />Comparar con el ejemplo<\/button>/);
});

test('only approved or explicitly unreviewed legacy alternatives can be accepted',()=>{
 const api=load();
 const ex={type:'translate_es_pt',answer:'Obrigado',acceptedAnswers:[
  {text:'Valeu',status:'approved'},
  {text:'Thanks',status:'rejected'},
  {text:'Thx',status:'needs-review'},
  {text:'Obrigado banyak'}
 ]};
 assert.equal(api.compare('Valeu',ex).status,'correct');
 assert.equal(api.compare('Thanks',ex).status,'incorrect');
 assert.equal(api.compare('Thx',ex).status,'incorrect');
 assert.equal(api.compare('Obrigado banyak',ex).status,'correct');
});


test('the active Portuguese course remains registered for language-aware written responses',()=>{
 const sandbox={window:{}};
 vm.runInNewContext(languageManagerSource,sandbox);
 const manager=sandbox.window.LanguageManager;
 const course=manager.getLanguage('pt-BR');
 assert.equal(course.available,true);
 assert.deepEqual(Object.keys(course.curriculum).sort(),['A1','A2','B1','B2']);
 for(const relativePath of Object.values(course.curriculum)){
  assert.ok(fs.existsSync(path.join(__dirname,'..',relativePath.replace(/^\.\//,''))),relativePath);
 }
 const api=load();
 assert.equal(api.compare('Eu sou do Peru.',{type:'listen',answer:'Eu sou do Peru.'}).status,'correct');
});

test('wrong text-answer feedback never reuses unrelated curriculum explanations',()=>{
 const start=lessonEngine.indexOf('checkTranslate() {');
 const end=lessonEngine.indexOf('checkWriting() {',start);
 const handler=lessonEngine.slice(start,end);
 assert.match(handler,/result\.status === 'correct'\s*\?\s*ex\.explanation/);
 assert.match(handler,/result\.difference/);
 assert.match(handler,/this\.showFeedback\(result\.status === 'correct', explanation\)/);
});
