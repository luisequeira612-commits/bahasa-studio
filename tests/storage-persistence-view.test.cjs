'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),test=require('node:test');
function load(){const context={window:{},Object};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','storage-persistence-view.js'),'utf8'),context);return context.window.StoragePersistenceView;}
function fixture(){const status={dataset:{},textContent:''};return{status,document:{getElementById:id=>id==='storagePersistenceStatus'?status:null}};}
test('renders each storage persistence state with its established message',()=>{const api=load(),f=fixture();const cases=[['unsupported','Este navegador no permite consultar el estado de persistencia.'],['persisted','Almacenamiento persistente concedido por el navegador.'],['not-persisted','El navegador no ha concedido persistencia. Exporta tu copia JSON con regularidad.'],['unknown','No se pudo consultar la persistencia. Exporta tu copia JSON con regularidad.']];for(const [state,message] of cases){api.render(f.document,state);assert.equal(f.status.dataset.persisted,state);assert.equal(f.status.textContent,message);}});
test('missing status element is a safe no-op',()=>assert.doesNotThrow(()=>load().render({getElementById:()=>null},'unknown')));
test('public namespace is frozen',()=>assert.equal(Object.isFrozen(load()),true));
