import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash, webcrypto } from 'node:crypto';
const data=JSON.parse(fs.readFileSync('dist/challenges.json','utf8'));
assert.equal(data.length,18);assert.equal(new Set(data.map(q=>q.id)).size,18);
for(const q of data){assert.equal(q.title.length,2);assert.equal(q.hint.length,2);assert.equal(q.explanation.length,2);assert.ok(fs.existsSync('dist/files/'+q.file));assert.match(q.answer,/^[a-f0-9]{64}$/)}
for(const c of new Set(data.map(q=>q.category)))assert.deepEqual(data.filter(q=>q.category===c).map(q=>q.level),[1,2,3]);
const hash=s=>createHash('sha256').update(s).digest('hex');
const answers=['flag{jun_lab}','flag{hex_bytes}','flag{layers}','flag{http_headers}','flag{httponly}','flag{R104}','flag{log_trace}','flag{udp_capture}','flag{png_metadata}','flag{caesar}','flag{lab}','flag{2}','flag{19}','flag{42}','flag{12345678}','flag{7}','flag{7000}','flag{5000}'];
for(let i=0;i<data.length;i++){assert.equal(data[i].answer,hash(answers[i]),data[i].id)}
assert.equal(Buffer.from(data[0].data,'base64').toString(),answers[0]);assert.ok(fs.readFileSync('dist/files/toy-udp.pcap').includes(Buffer.from(answers[7])));assert.ok(fs.readFileSync('dist/files/mystery.png').includes(Buffer.from(answers[8])));
const els={},handlers={};globalThis.document={documentElement:{},getElementById:id=>els[id]??(els[id]={innerHTML:'',textContent:'',value:''}),addEventListener:(k,v)=>handlers[k]=v};globalThis.window={scrollTo(){}};let storage={};globalThis.localStorage={getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v};globalThis.fetch=async()=>({ok:true,json:async()=>data});if(!globalThis.crypto)globalThis.crypto=webcrypto;
await import('./dist/app.js');
assert.match(els.main.innerHTML,/解析して/);
const click=async dataset=>handlers.click({target:{closest:()=>({dataset})}});
await click({action:'start'});assert.match(els.main.innerHTML,/Base64の秘密/);
await click({action:'hint'});assert.match(els.main.innerHTML,/パディング/);
const submit=async flag=>{document.getElementById('flag').value=flag;await handlers.submit({target:{id:'flagForm',querySelector:()=>({disabled:false})},preventDefault(){}})};
await submit('wrong');assert.match(els.main.innerHTML,/不正解/);await submit(answers[0]);assert.match(els.main.innerHTML,/\+100 pts/);await submit(answers[0]);assert.match(els.main.innerHTML,/追加ポイントなし/);
const state=JSON.parse(Object.values(storage)[0]);assert.equal(state.history.length,3);assert.equal(state.history.reduce((n,h)=>n+h.points,0),100);
await click({nav:'progress'});assert.match(els.main.innerHTML,/スキルマップ/);els.lang.onclick();assert.match(els.main.innerHTML,/Skill map/);
await click({nav:'challenges'});handlers.change({target:{id:'filter',value:'Forensics'}});assert.match(els.main.innerHTML,/UDP packet analysis/);assert.doesNotMatch(els.main.innerHTML,/Base64 secret/);
console.log('18 challenge records, 18 answer hashes, artifacts, navigation, filter, locale, hint, wrong/correct/repeat submission, history and points verified');
