// Installed phone entry, app data, and retirement of legacy caches.
import assert from 'node:assert/strict';import fs from 'node:fs/promises';import vm from 'node:vm';import {parseHTML} from 'linkedom';import {createPhoneApp,retireInstalledShell} from './dist/phone-app.js';
const html=await fs.readFile('./dist/index.html','utf8'),source=await fs.readFile('./dist/service-worker.js','utf8');assert.match(html,/rel="manifest"/);assert.match(html,/apple-touch-icon/);
const manifest=JSON.parse(await fs.readFile('./dist/manifest.webmanifest','utf8'));
assert.equal(manifest.display,'standalone');assert.equal(manifest.scope,'./');
const items=JSON.parse(await fs.readFile('./dist/offline-index.json','utf8'));
const {createHash}=await import('node:crypto');
for(const [name,size,sha] of items){
 const data=await fs.readFile('./dist/'+name);
 assert.equal(data.length,size,name);
 assert.ok(createHash('sha256').update(data).digest('hex').startsWith(sha),name);
}
assert.ok(items.some(([name])=>name==='city/three.min.js'));
const {window}=parseHTML('<html><body><main id="main"></main></body></html>');const origin='https://example.test/';let reloads=0,registrations=0,ownUnregistered=0,otherUnregistered=0;Object.assign(globalThis,{window,document:window.document,location:{href:origin,reload(){reloads++}}});const localProgress=new Map([['bong-garden-v1','saved answers'],['bong-parent-reports-v1','saved reports']]),blobStore=new Map([['clip','saved audio']]);globalThis.localStorage={getItem:k=>localProgress.get(k)};let stored=new Map([['bong-pwa-version18',1],['bong-pwa-version19',2],['bong-audio-cache',3],['other-app-cache',4]]),deleted=[];const cacheStore={keys:async()=>[...stored.keys()],delete:async k=>{deleted.push(k);return stored.delete(k)}};const own={scope:origin,active:{scriptURL:origin+'service-worker.js'},unregister:async()=>ownUnregistered++},other={scope:origin+'another/',active:{scriptURL:origin+'another/service-worker.js'},unregister:async()=>otherUnregistered++},different={scope:origin,active:{scriptURL:origin+'other-worker.js'},unregister:async()=>otherUnregistered++};const nav={serviceWorker:{getRegistrations:async()=>[own,other,different],register(){registrations++;throw Error('must never install')}}};await retireInstalledShell(nav,cacheStore,origin);assert.equal(ownUnregistered,1);assert.equal(otherUnregistered,0);assert.equal(registrations,0);assert.deepEqual([...stored.keys()],['bong-audio-cache','other-app-cache']);assert.equal(localProgress.get('bong-garden-v1'),'saved answers');assert.equal(localProgress.get('bong-parent-reports-v1'),'saved reports');assert.equal(blobStore.get('clip'),'saved audio');assert.equal(reloads,0);
Object.defineProperty(globalThis,'navigator',{value:nav,configurable:true});globalThis.caches=cacheStore;const notices=[],app=createPhoneApp({toast:t=>notices.push(t)});app.boot();for(let i=0;i<5;i++)await Promise.resolve();
assert.match(app.installCardHTML(),/#phone-app/);
document.querySelector('#main').innerHTML=app.pageHTML();
assert.match(document.body.textContent,/Vườn Bông/);
assert.ok(document.querySelector('a[href="#home"]'));
assert.ok(document.querySelector('a[href="#parent-reports"]'));
assert.match(document.body.textContent,/Thêm vào Màn hình chính/);
assert.ok(document.querySelector('#phone-all'));
assert.equal(registrations,0);assert.equal(reloads,0);
const events={},remaining=new Set(['bong-pwa-old','bong-audio-cache','other-app-cache']);let claimed=0,unregistered=0,skipped=0;const self={addEventListener:(n,f)=>events[n]=f,skipWaiting:async()=>skipped++,clients:{claim:async()=>claimed++},registration:{unregister:async()=>unregistered++}};vm.runInNewContext(source,{self,caches:{keys:async()=>[...remaining],delete:async k=>remaining.delete(k)}});let pending;events.install({waitUntil:p=>pending=p});await pending;assert.equal(skipped,1,'old shell must not stay waiting and continue serving cached install UI');events.activate({waitUntil:p=>pending=p});await pending;assert.equal(claimed,1);assert.equal(unregistered,1);assert.deepEqual([...remaining],['bong-audio-cache','other-app-cache']);assert.equal(events.fetch,undefined,'retired worker never intercepts web requests');assert.ok(!/addAll|new Request|location\.reload/.test(source));console.log('PASS: installable app and offline inventory, no background bulk downloads, narrowly scoped old-shell retirement, no request interception or forced reload, preserved answers/reports/audio and unrelated workers/caches. DOM/SW simulated.');

const restrictedEvents={},restrictedSelf={...self,addEventListener:(n,f)=>restrictedEvents[n]=f,registration:{unregister:async()=>unregistered++}};vm.runInNewContext(source,{self:restrictedSelf,caches:{keys:async()=>{throw Error('restricted storage')}}});restrictedEvents.activate({waitUntil:p=>pending=p});await pending;assert.equal(unregistered,2,'restricted cache cleanup cannot prevent retiring the old worker');

// A manual refresh never restarts a task. Only an explicit second click applies it.
const phoneDOM=parseHTML('<html><body><main></main></body></html>');
let checks=0,restarts=0;
Object.assign(globalThis,{window:phoneDOM.window,document:phoneDOM.document,location:{hostname:'appassets.androidplatform.net'}});
window.bongUpdate=()=>checks++;
window.bongApply=()=>restarts++;
const android=createPhoneApp({});
android.boot();
document.querySelector('main').innerHTML=android.updateHTML();
const refresh=document.querySelector('#phone-update');
assert.equal(refresh.textContent,'Cập nhật');
await android.action('phone-update');
assert.equal(checks,1);
window.bongUpdateStatus('current');
assert.match(document.querySelector('#phone-update-info').textContent,/mới nhất/);
await android.action('phone-update');
window.bongUpdateStatus('ready');
assert.equal(restarts,0);
assert.equal(refresh.textContent,'Mở lại');
await android.action('phone-update');
assert.equal(restarts,1);
const release=JSON.parse(await fs.readFile('./dist/android-release.json','utf8'));
assert.equal(release.sha256,createHash('sha256').update(await fs.readFile('./dist/offline-index.json')).digest('hex'));
console.log('PASS: signed index matches web, manual update and explicit restart (mock Android bridge).');
