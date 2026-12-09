'use strict';
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const {test}=require('node:test');
const root=path.join(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'audio/de/manifest.json'),'utf8'));
const metadata=JSON.parse(fs.readFileSync(path.join(root,'audio/de/metadata.json'),'utf8'));
const normalize=text=>String(text).trim().replace(/\s+/g,' ').toLowerCase();
test('German A1-B2 Opus manifest covers the complete course with valid hashes',()=>{
 assert.ok(manifest.length>0,'German audio manifest must not be empty');
 assert.ok(manifest.every(entry=>entry.language==='de'));
 const coveredUnits=new Set(manifest.flatMap(entry=>(entry.sources||[]).map(source=>source.unit)));
 for(const unit of Array.from({length:20},(_,i)=>i+1)) assert.ok(coveredUnits.has('de_a1_u'+unit),'audio must cover German A1 unit '+unit);
 for(const unit of Array.from({length:50},(_,i)=>i+1)) assert.ok(coveredUnits.has('de_b2_u'+unit),'audio must cover German B2 unit '+unit);
 assert.equal(new Set(manifest.map(entry=>entry.id)).size,manifest.length,'audio IDs must be unique');
 assert.equal(new Set(manifest.map(entry=>normalize(entry.text))).size,manifest.length,'normalized text must not be duplicated');
 assert.equal(metadata.voice,'Piper / de_DE-thorsten_cc0-medium');
 assert.equal(metadata.revision,'9beb8542b91ec176ad58adbf9f6085f96b6caa17');
 assert.deepEqual(Array.from(metadata.formats),['opus']);
 assert.equal(Object.keys(metadata.audio_hashes).length,manifest.length);
 for(const entry of manifest){
  const id=crypto.createHash('sha1').update(normalize(entry.text),'utf8').digest('hex').slice(0,12);
  assert.equal(entry.id,id);
  assert.equal(entry.file,'./audio/de/'+id+'.opus');
  assert.ok(entry.sources.some(source=>/^de_(?:a1_u(?:[1-9]|1[0-9]|20)|a2_u(?:[1-9]|1[0-9]|2[0-4])|b1_u(?:[1-9]|1[0-9]|2[0-4])|b2_u(?:[1-9]|[1-4][0-9]|50))$/.test(source.unit)));
  const file=path.join(root,entry.file.replace(/^\.\//,''));
  assert.ok(fs.existsSync(file),'missing '+entry.file);
  assert.ok(fs.statSync(file).size>0,'empty '+entry.file);
  const hash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  assert.equal(metadata.audio_hashes[id],hash,'SHA-256 mismatch '+entry.file);
 }
});
