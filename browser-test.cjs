const {chromium}=require(process.env.PLAYWRIGHT||'playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.hostname!=='glossip.local')return route.abort();let file=u.pathname==='/'?'index.html':u.pathname==='/app'?'app.html':u.pathname.slice(1);const full=path.join(__dirname,file);if(!fs.existsSync(full))return route.fulfill({status:404,body:''});return route.fulfill({path:full,contentType:file.endsWith('.html')?'text/html':file.endsWith('.css')?'text/css':file.endsWith('.js')?'application/javascript':undefined});});
await page.addInitScript(()=>{const original=window.setTimeout;window.setTimeout=(f,t,...args)=>original(f,Math.max(1,t/12),...args);});await page.goto('http://glossip.local/');await page.waitForTimeout(500);
const frame=page.frameLocator('#demo'), state=()=>page.frames()[1].evaluate(()=>JSON.parse(sessionStorage.getItem('glossip-autoplay-v4')||'null'));
const journeys=require('./demo-journey.js').journeys;
for(const j of journeys){
 await page.locator('#journey-select').selectOption(j.id);await page.waitForTimeout(500);
 const box=await page.locator('.device').boundingBox(), outer=await page.evaluate(()=>scrollY);
 for(let i=0;i<j.steps.length;i++){
   await page.locator('#next').click();
   await page.waitForTimeout(900);
   const status=await page.locator('#status').textContent();
   assert.match(status,/Step complete|Journey complete/,j.id+': '+j.steps[i].title+': '+status);
   assert.deepEqual(await page.locator('.device').boundingBox(),box,j.id+' viewport movement');
   assert.equal(await page.evaluate(()=>scrollY),outer);
 }
 const stored=await state();
 if(j.id==='shop'){
   assert.equal(stored.testerReceipts.length,1);assert.equal(stored.testerReceipts[0].productId,'gold');assert.equal(stored.shelf.includes('gold'),false);assert.equal(await frame.locator('#mock-receipt').count(),1);
   await page.screenshot({path:'shop-browser.png'});
 }else assert.equal(stored.testerReceipts.length,0,j.id);
 console.log(j.id+': '+j.steps.length+' real-control steps passed');
}
// On a narrow viewport, exercise the real controls manually after takeover.
await page.setViewportSize({width:390,height:844});
await page.locator('#journey-select').selectOption('shop');await page.waitForTimeout(500);
const mobileBox=await page.locator('.device').boundingBox();
for(let i=0;i<4;i++){await page.locator('#next').click();await page.waitForTimeout(900);assert.match(await page.locator('#status').textContent(),/Step complete/);assert.deepEqual(await page.locator('.device').boundingBox(),mobileBox);}
const before=await state();await page.locator('#show-manual').click();
assert.equal(await frame.locator('h1').first().textContent(),'Shop Smart');assert.deepEqual(await state(),before);
const click=(a,id)=>frame.locator('[data-action="'+a+'"]'+(id?'[data-id="'+id+'"]':'')).click();
await click('v2-shop-opt');await click('v2-shop-budget','5');await click('v2-shop-select','gold');await click('v2-shop-review');await click('v2-shop-cancel');
assert.equal((await state()).testerReceipts.length,0);assert.equal(await frame.locator('#mock-confirm').count(),0);
await click('v2-shop-opt');await click('v2-shop-select','gold');await click('v2-shop-review');await click('v2-shop-confirm');
assert.equal((await state()).testerReceipts.length,1);assert.equal((await state()).shelf.includes('gold'),false);
await page.locator('#show-demo').click();assert.match(await page.locator('#status').textContent(),/changes are preserved/);assert.equal((await state()).testerReceipts.length,1);
console.log('Mobile viewport, shared phone, manual takeover, cancel and manual mock confirmation passed.');
assert.deepEqual(errors,[]);
console.log('All guided journeys, receipts and outer viewport checks passed.');
}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
