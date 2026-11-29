// Native playback and Cache Storage are simulated; bundled files are inspected.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {parseHTML} from 'linkedom';
import {createAppMusic,musicTracks,sanitizeAppMusic} from './dist/app-music.js';
assert.equal(musicTracks.length,6);
for(const t of musicTracks){assert.match(t.src,/^assets\/music\/[a-z]+\.mp3$/);assert.equal(t.license,'CC BY 4.0');const data=await fs.readFile('dist/'+t.src);assert(data.length>100000);assert(data.subarray(0,3).toString()==='ID3'||data[0]===255)}
assert.equal(sanitizeAppMusic({track:'tacos'}).track,'carefree');assert.equal(sanitizeAppMusic({track:'alone'}).track,'riley');assert.equal(sanitizeAppMusic({track:'yt:abcdefghijk',custom:[{video:'abcdefghijk'}]}).custom.length,0);assert.equal(sanitizeAppMusic({volume:900}).volume,.45);
const {window}=parseHTML('<html><head></head><body><main id="main"><button data-action="lab-record">Record</button><audio id="lesson-audio"></audio></main></body></html>');
Object.assign(globalThis,{window,document:window.document,location:{href:'https://example.test/bong-english-garden/'}});
let plays=0,pauses=0,prefs={},notices=[],gate=null,delayed=false;const data=new Uint8Array(150000);data.set([73,68,51]);
const records=new Map();globalThis.caches={async open(name){assert.equal(name,'bong-music-mp3-v1');return {match:async url=>{if(delayed){delayed=false;await new Promise(resolve=>gate=resolve)}return records.get(url)?.clone()},put:async(url,r)=>records.set(url,r.clone())}}};
globalThis.fetch=async url=>{assert.match(url,/^https:\/\/example.test\/bong-english-garden\/assets\/music\//);return new Response(data,{headers:{'Content-Type':'audio/mpeg'}})};
window.HTMLElement.prototype.play=async function(){plays++;this.paused=false};window.HTMLElement.prototype.pause=function(){pauses++;this.paused=true};
window.open=()=>assert.fail('MP3 library must not open external playback');Object.defineProperty(window,'YT',{get(){assert.fail('YouTube must never be loaded')}});
const app=createAppMusic({progress:()=>prefs,save:r=>prefs=r,toast:t=>notices.push(t)}),$=s=>document.querySelector(s),flush=async()=>{for(let i=0;i<20;i++)await Promise.resolve()};
app.boot();assert.equal(plays,0,'no autoplay before a user gesture');assert.equal(document.querySelectorAll('iframe,script[src]').length,0);assert.equal(document.querySelectorAll('[data-action="music-track"]').length,6);assert(!document.body.textContent.includes('YouTube'));assert($('#app-music-panel').hidden);
await app.action('music-toggle');assert.equal(plays,1,'the first explicit tap starts an MP3');assert.equal($('#app-music-audio').src,'assets/music/carefree.mp3');$('#app-music-audio').onended();await flush();assert.equal(prefs.track,'fluffing','playlist advances at the end of MP3');
app.action('music-minimize');assert($('#app-music-panel').hidden);app.action('music-open');assert(!$('#app-music-panel').hidden);$('#app-music-query').value='monkeys';$('#app-music-query').oninput();assert.equal([...document.querySelectorAll('.app-music-tracks button')].filter(b=>!b.hidden).length,1);$('#app-music-query').value='';$('#app-music-query').oninput();
$('[data-app-volume]').value='20';$('[data-app-volume]').oninput();assert.equal(prefs.volume,.2);app.duck(true);assert.equal($('#app-music-audio').volume,.024);app.duck(false);assert.equal($('#app-music-audio').volume,.2);
$('[data-action="lab-record"]').dispatchEvent(new window.Event('click',{bubbles:true}));assert.match($('#app-music-status').textContent,/ghi đúng giọng/);const before=plays;$('#app-music-audio').onended();await flush();assert.equal(plays,before,'recording hold prevents auto-advance');await app.action('music-toggle');assert(plays>before);app.setRoute('reading');assert($('#app-music-panel').hidden);assert.match($('#app-music-status').textContent,/bài thi/);
await app.action('music-download');assert.equal(records.size,6);assert.match($('#app-music-status').textContent,/Đã lưu sẵn 6/);await app.choose('monkeys');assert.match($('#app-music-audio').src,/^blob:/);assert.equal($('#app-music-file').getAttribute('href'),'assets/music/monkeys.mp3');
delayed=true;const choosing=app.choose('carefree');await flush();const count=plays;app.hold('Recording');gate();await choosing;assert.equal(plays,count,'late cache results cannot restart music over recording');
app.action('music-close');assert.equal(prefs.enabled,false);assert($('#app-music-panel').hidden);window.dispatchEvent(new window.Event('pagehide'));assert(pauses>0);assert.equal($('#app-music-audio').src,'');
console.log('PASS: six bundled MP3s with author/licence credits; no YouTube/embed/search playback; user gesture, local search, volume, auto-advance, download/cache reuse, recording/exam priority, legacy preference migration and stale-playback cleanup. Playback/cache simulated.');
