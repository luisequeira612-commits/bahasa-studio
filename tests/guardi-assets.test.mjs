import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();
const assets=['guardi-normal.svg','guardi-feliz.svg','guardi-triste.svg','guardi-celebrando.svg','guardi-pensando.svg','guardi-mark.svg','guardi-icon.svg'];
test('Guardi SVG assets retain valid boundaries and approved viewBoxes',()=>{
 for(const name of assets){
  const source=fs.readFileSync(path.join(root,'assets/guardi',name),'utf8');
  assert.ok(source.startsWith('<svg'),name+' must start with <svg');
  assert.ok(source.endsWith('</svg>'),name+' must end with </svg>');
  assert.match(source,/<svg[^>]*viewBox=/,name+' viewBox missing');
 }
 for(const name of assets.slice(0,5)) assert.match(fs.readFileSync(path.join(root,'assets/guardi',name),'utf8'),/viewBox="-90 -80 180 180"/);
 assert.match(fs.readFileSync(path.join(root,'assets/guardi/guardi-mark.svg'),'utf8'),/viewBox="-54 -58 108 116"/);
 assert.match(fs.readFileSync(path.join(root,'assets/guardi/guardi-icon.svg'),'utf8'),/viewBox="0 0 120 120"/);
});
test('PWA icon purposes are separated and mascot assets remain available without precache',()=>{
 const m=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
 for(const [src,size,purpose] of [['icon-192.png','192x192','any'],['icon-512-any.png','512x512','any'],['icon-512-maskable.png','512x512','maskable']]) assert.ok(m.icons.some(i=>i.src==='./'+src&&i.sizes===size&&i.purpose===purpose));
 const dimensions={'icon-192.png':[192,192],'icon-512-any.png':[512,512],'icon-512-maskable.png':[512,512],'apple-touch-icon.png':[180,180]};
 for(const [name,[width,height]] of Object.entries(dimensions)){
  const png=fs.readFileSync(path.join(root,name));
  assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a',name+' must be a PNG');
  assert.equal(png.readUInt32BE(16),width,name+' width');
  assert.equal(png.readUInt32BE(20),height,name+' height');
 }
 assert.equal(fs.readFileSync(path.join(root,'icon.svg'),'utf8'),fs.readFileSync(path.join(root,'assets/guardi/guardi-icon.svg'),'utf8'));
 const sw=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
 assert.match(sw,/const ASSETS = \[\]/,'install-time shell precache must remain empty');
 for(const name of assets) assert.ok(fs.existsSync(path.join(root,'assets/guardi',name)),name+' must remain available for on-demand loading');
});
test('study help points to course resources; Repasar uses zero-due state',()=>{
 const h=fs.readFileSync(path.join(root,'index.html'),'utf8');
 const lessonEngine=fs.readFileSync(path.join(root,'lesson-engine.js'),'utf8');
 const recommendationView=fs.readFileSync(path.join(root,'adaptive-recommendation-view.js'),'utf8');
 assert.match(h,/<h1>Ayuda de estudio<\/h1>/);
 assert.match(h,/No hay un chat automático/);
 assert.match(h,/Ver mis unidades/);
 assert.match(h,/Abrir diccionario/);
 assert.match(recommendationView,/Todo al día. Guardi está orgulloso./);
 assert.match(recommendationView,/guardi-normal.svg/);
 assert.match(lessonEngine,/guardi-triste\.svg/);
});
