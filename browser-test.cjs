const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const fs = require('node:fs/promises');
const crypto = require('node:crypto');
const hash = s => crypto.createHash('sha256').update(s).digest('hex');
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 try{
 const page=await browser.newPage({acceptDownloads:true,viewport:{width:1200,height:850}});
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href);
 const file=(name,contents)=>({name,mimeType:'text/plain',buffer:Buffer.from(contents)});
 const select=async(id,name,contents)=>page.locator('#'+id).setInputFiles(file(name,contents));
 const mode=async(m)=>page.locator('input[value="'+m+'"]').check();
 const run=async(title)=>{await page.locator('#run').click();await page.locator('#status-title').filter({hasText:title}).waitFor();assert.equal(await page.locator('#status-title').innerText(),title);};
 await select('file','abc.txt','abc'); await run('Checksum generated');assert.equal(await page.locator('#result-hash').innerText(),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'); 
 await select('file','empty.txt','');await run('Checksum generated');assert.equal(await page.locator('#result-hash').innerText(),hash(''));
 await select('file','abc.txt','abc');await mode('verify');await page.locator('#expected').fill(hash('abc').toUpperCase());await run('Match');
 await page.locator('#expected').fill(hash('abc'));await run('Match');
 await page.locator('#expected').fill(hash('changed'));await run('Mismatch');
 await page.locator('#expected').fill('not a hash');await run('Unable to complete');
 await mode('compare');await select('reference','same.txt','abc');await run('Match');
 await select('reference','different.txt','abcd');await run('Mismatch');
 const event=page.waitForEvent('download');await page.locator('#download').click();const dl=await event;const report=JSON.parse(await fs.readFile(await dl.path(),'utf8'));assert.equal(report.outcome,'MISMATCH');assert.equal(report.file.sha256,hash('abc'));assert.equal(report.reference.sha256,hash('abcd'));
 await page.locator('#reset').click();assert.equal(await page.locator('#status-title').innerText(),'Ready to check');assert.equal(await page.locator('#details').isVisible(),false);
 await run('Unable to complete');assert.deepEqual(errors,[]);
 await page.screenshot({path:path.join(__dirname,'..','..','verifier-preview.png')});
 console.log('PASS: known vector, empty file, reference checks, mismatch, two-file comparison, invalid inputs, report export and reset.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
