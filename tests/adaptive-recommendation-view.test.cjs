'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
class FakeElement {
  constructor(tagName) { Object.assign(this,{tagName,children:[],attributes:{},style:{},hidden:false,disabled:false,listeners:{},className:'',textContent:''}); }
  replaceChildren(...items) { this.children=[...items]; }
  append(...items) { this.children.push(...items); }
  setAttribute(name,value) { this.attributes[name]=value; }
  addEventListener(name,fn) { this.listeners[name]=fn; }
}
function setup(ids) {
  const hosts=ids.map(id=>Object.assign(new FakeElement('section'),{id}));
  const document={querySelectorAll:s=>(assert.equal(s,'[data-adaptive-recommendation]'),hosts),createElement:t=>new FakeElement(t)};
  const window={document,console:{error(){}}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','adaptive-recommendation-view.js'),'utf8'),{window,console:window.console});
  return {view:window.AdaptiveRecommendationView,hosts};
}
test('view renders regular and empty-state card with accessible action callback',async()=>{
  const {view,hosts}=setup(['adaptiveRecommendation']); let called;
  const rec={title:'Siguiente paso',description:'Continúa',label:'Aprender',action:'lesson'};
  view.render({cards:[{hostId:'adaptiveRecommendation',visible:true,variant:'recommendation',showEmptyState:true,recommendation:rec}],onAction:async(a,r)=>{called={a,r};}});
  const [mascot,message,heading,description,button]=hosts[0].children;
  assert.equal(mascot.tagName,'img'); assert.equal(mascot.alt,'');
  assert.equal(message.textContent,'Todo al día. Guardi está orgulloso.');
  assert.equal(heading.textContent,'Siguiente paso'); assert.equal(description.textContent,'Continúa');
  assert.equal(button.attributes['aria-describedby'],'adaptiveRecommendationDescription');
  await button.listeners.click(); assert.equal(called.a,'lesson'); assert.equal(called.r,rec);
});
test('review card preserves singular/plural, weakest skill focus and hidden state',()=>{
  const {view,hosts}=setup(['adaptiveRecommendationLearn']);
  view.render({cards:[{hostId:'adaptiveRecommendationLearn',visible:true,variant:'review',reviewCount:1,weakestSkill:{label:'escucha',accuracy:40},recommendation:{action:'review'}}]});
  const row=hosts[0].children[0];
  assert.equal(row.children[0].children[0].children[0].textContent,'1 palabra lista para repasar');
  assert.equal(row.children[0].children[1].textContent,'Punto débil: escucha (40%)');
  assert.equal(row.children[1].textContent,'Repasar');
  view.render({cards:[{hostId:'adaptiveRecommendationLearn',visible:false,variant:'review'}]});
  assert.equal(hosts[0].hidden,true); assert.equal(hosts[0].children.length,0);
});
test('none action is disabled and a failed callback restores the button for retry',async()=>{
  const {view,hosts}=setup(['adaptiveLearningRecommendationLearn']);
  view.render({cards:[{hostId:'adaptiveLearningRecommendationLearn',visible:true,variant:'recommendation',recommendation:{title:'Siguiente',description:'Texto',label:'No disponible',action:'none'}}]});
  assert.equal(hosts[0].children[2].disabled,true);
  view.render({cards:[{hostId:'adaptiveLearningRecommendationLearn',visible:true,variant:'recommendation',recommendation:{title:'Siguiente',description:'Texto',label:'Reintentar',action:'lesson'}}],onAction:async()=>{throw Error('retry');}});
  const button=hosts[0].children[2]; await button.listeners.click(); assert.equal(button.disabled,false);
});

test('review action stays pending until its async callback settles and receives the review recommendation', async () => {
  const {view,hosts}=setup(['adaptiveRecommendationLearn']);
  const recommendation={title:'Repaso pendiente',action:'lesson'};
  let release;
  let received;
  view.render({
    cards:[{hostId:'adaptiveRecommendationLearn',visible:true,variant:'review',reviewCount:2,recommendation}],
    onAction:(action,model)=>{received={action,model};return new Promise(resolve=>{release=resolve;});}
  });
  const button=hosts[0].children[0].children[1];
  const pending=button.listeners.click();
  assert.equal(button.disabled,true);
  assert.equal(received.action,'review');
  assert.equal(received.model,recommendation);
  release();
  await pending;
  assert.equal(button.disabled,true,'a completed one-shot action remains disabled until the card is rendered again');
});

test('recommendation view leaves unrelated hosts untouched when no card model matches',()=>{
  const {view,hosts}=setup(['adaptiveRecommendation','unrelatedHost']);
  const untouched=hosts[1];
  const child=new (class {constructor(){this.textContent='keep';}})();
  untouched.children.push(child);
  view.render({cards:[{hostId:'adaptiveRecommendation',visible:false}]});
  assert.equal(untouched.children[0],child);
  assert.equal(untouched.hidden,false);
});
