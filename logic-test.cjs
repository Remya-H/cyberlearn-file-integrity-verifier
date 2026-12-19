// Exercises the actual embedded application script with Node Web Crypto and a
// minimal DOM substitute. This is not a full browser or visual test.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {webcrypto,createHash} = require('node:crypto');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const elements=new Map();
function el(id){
 if(!elements.has(id)) elements.set(id,{textContent:'',value:'',files:[],hidden:false,disabled:false,addEventListener(){},className:''});
 return elements.get(id);
}
let selected='hash';
const ctx=vm.createContext({document:{getElementById:el,querySelector:()=>({value:selected}),querySelectorAll:()=>[]},crypto:webcrypto,Uint8Array,Date,Blob,URL});
vm.runInContext(code,ctx);
const call=expr=>vm.runInContext(expr,ctx);
const file=(name,bytes)=>{const buffer=Buffer.from(bytes);return{name,size:buffer.length,arrayBuffer:async()=>buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength)}};
const digest=s=>createHash('sha256').update(s).digest('hex');
async function test(){
 el('file').files=[file('abc.txt','abc')]; await call('run()');
 assert.equal(el('result-hash').textContent,'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');assert.equal(el('status-title').textContent,'Checksum generated');
 el('file').files=[file('empty.txt','')];await call('run()');assert.equal(el('result-hash').textContent,digest(''));
 selected='verify';call('configure()');el('file').files=[file('abc.txt','abc')];el('expected').value=digest('abc').toUpperCase();await call('run()');assert.equal(el('status-title').textContent,'Match');
 el('expected').value=digest('abc');await call('run()');assert.equal(el('status-title').textContent,'Match');
 el('expected').value=digest('abcd');await call('run()');assert.equal(el('status-title').textContent,'Mismatch');
 el('expected').value='invalid';await call('run()');assert.equal(el('status-title').textContent,'Unable to complete');
 selected='compare';call('configure()');el('reference').files=[file('same.txt','abc')];await call('run()');assert.equal(el('status-title').textContent,'Match');
 el('reference').files=[file('different.txt','abcd')];await call('run()');assert.equal(el('status-title').textContent,'Mismatch');
 assert.equal(call('result.outcome'),'MISMATCH');assert.equal(call('result.reference.sha256'),digest('abcd'));
 el('file').files=[{name:'large',size:104857601}];await call('run()');assert.match(el('status-description').textContent,/100 MiB limit/);
 el('file').files=[];await call('run()');assert.match(el('status-description').textContent,/Select a file/);
 call('invalidate()');assert.equal(el('details').hidden,true);assert.equal(call('result'),null);
 console.log('PASS: known vector, empty file, matching checksums, mismatch, invalid hash, file comparison, report data, size restriction, missing file, reset state.');
}
test().catch(e=>{console.error(e);process.exitCode=1;});
