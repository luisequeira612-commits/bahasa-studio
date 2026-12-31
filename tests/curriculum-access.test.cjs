'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
function load() {
 const calls=[];
 const window={CourseLevelPolicy:{
  isLevelComplete:(levels,id,completed)=>{calls.push(['complete',id,completed]);return id==='A1';},
  isPublishedB2Unit:(unit,level)=>{calls.push(['published',unit,level]);return true;},
  getLearningLevels:(levels,enabled)=>{calls.push(['levels',enabled]);return levels.filter(Boolean);}
 },SrsVocabularyUtils:{adaptSrsVocabulary:(word,language,adapt)=>({word,language,value:adapt(word)})}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','curriculum-access.js'),'utf8'),{window,Object,Array});
 return {api:window.CurriculumAccess,calls};
}
test('delegates course-level policy operations without changing their decisions',()=>{
 const {api,calls}=load(), levels=[{id:'A1'},{id:'A2'}];
 assert.equal(api.getLevels(levels).length,2);
 assert.equal(api.isA1Complete(levels,['u1']),true);
 assert.equal(api.isB1Complete(levels,[]),false);
 assert.equal(api.isPublishedB2Unit({id:'b2'},'B2'),true);
 assert.equal(calls.length,3);
});
test('delegates learning-level and SRS adaptation with unchanged arguments',()=>{
 const {api,calls}=load(), levels=[{id:'A1'},{id:'A2'}], adapt=x=>'adapted:'+x;
 assert.equal(api.getLearningLevels(levels,true).length,2);
 const adapted=api.adaptSrsVocabulary('hola','pt-BR',adapt); assert.equal(adapted.word,'hola'); assert.equal(adapted.language,'pt-BR'); assert.equal(adapted.value,'adapted:hola');
 assert.equal(api.getUniqueLearningVocabulary(levels,'pt-BR',adapt,(items,language)=>language),'pt-BR');
 assert.deepEqual(calls,[['levels',true]]);
});
test('handles malformed course data and freezes the public API',()=>{
 const {api}=load(); assert.equal(api.getLevels(null).length,0); assert.equal(Object.isFrozen(api),true);
});
test('App-facing wrappers delegate to CurriculumAccess',()=>{
 const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
 assert.match(html,/window\.CurriculumAccess\.isA1Complete/);
 assert.match(html,/window\.CurriculumAccess\.getUniqueLearningVocabulary/);
});
