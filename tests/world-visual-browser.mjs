import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
const root=process.cwd();
const server=createServer(async(req,res)=>{try{const p=resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+sep))throw Error('bad path');res.setHeader('Content-Type',{'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.glb':'model/gltf-binary'}[extname(p)]||'application/octet-stream');res.end(await readFile(p))}catch(e){res.statusCode=404;res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>{window.__visualQA={samples:[],shader:'',draws:0};const P=WebGLRenderingContext.prototype;const old=P.shaderSource;P.shaderSource=function(shader,src){if(src.includes('gl_Position'))window.__visualQA.shader=src;return old.call(this,shader,src)};const draw=P.drawElements;P.drawElements=function(...args){window.__visualQA.draws++;return draw.apply(this,args)};});
await page.goto('http://127.0.0.1:'+server.address().port+'/web.html?lifeEngine=1&threeCharacters=0');
await page.waitForFunction(()=>window.__lifeVisualBridge?.getSnapshot&&window.__visualQA.draws>1000,{timeout:30000});
const qa=await page.evaluate(()=>({shader:window.__visualQA.shader,draws:window.__visualQA.draws,snapshot:window.__lifeVisualBridge.getSnapshot(),error:getComputedStyle(document.getElementById('error')).display,labels:[...document.querySelectorAll('.label')].map(e=>e.textContent)}));
assert.ok(qa.shader.includes('gl_Position=uMVP*vec4(aPos,1.0)'));
assert.ok(!qa.shader.includes('gl_Position=uMVP*w'));
assert.equal(qa.error,'none');assert.ok(qa.labels.includes('Minh · Bạn'));
assert.ok(qa.snapshot.viewProjection.every(Number.isFinite));
await mkdir('artifacts',{recursive:true});await page.screenshot({path:'artifacts/world-visual.png'});
await page.keyboard.press('e');await page.waitForSelector('#modal .choice',{state:'visible',timeout:10000});await page.locator('#modal .choice').first().click();await page.waitForFunction(()=>getComputedStyle(document.getElementById('modal')).display==='none');
await page.locator('#save').click();await page.locator('#load').click();await page.locator('#hour').click();
await page.locator('#journalButton').click();await page.waitForSelector('#journalRows>div',{state:'visible'});assert.ok((await page.locator('#journalRows').innerText()).includes('Số dư'));const before=await page.locator('#clock').innerText();await page.keyboard.press('n');assert.equal(await page.locator('#clock').innerText(),before);await page.locator('#journalClose').click();
await page.evaluate(()=>localStorage.setItem('mot-doi-nguoi-life-probability-v1',JSON.stringify({state:{day:99}})));await page.locator('#load').click();assert.equal(await page.locator('#clock').innerText(),before);
assert.equal(errors.length,0,errors.join('\n'));
console.log('WORLD VISUAL QA PASS: shader, draw calls, camera, labels, interaction, save/load, time; screenshot artifacts/world-visual.png');
}finally{await browser?.close();server.close()}
