// DOM/media simulation for selected Everybody Up lessons and timed reflex playback.
import fs from 'node:fs/promises';import assert from 'node:assert/strict';import {parseHTML} from 'linkedom';import {createEverybody} from './dist/everybody.js';
const data=JSON.parse(await fs.readFile(new URL('./dist/everybody-lessons.json',import.meta.url)));
assert.equal(data.lessons.length,96);assert.deepEqual([...new Set(data.lessons.map(l=>l.level))],['starter','1','3','4','5','6']);
for(const level of ['starter','1','3','4','5','6'])assert.deepEqual(data.lessons.filter(l=>l.level===level).map(l=>[l.unit,l.lesson]),Array.from({length:8},(_,i)=>[[i+1,1],[i+1,2]]).flat());
const {window}=parseHTML('<html><body><main id="main"></main></body></html>');Object.assign(globalThis,{window,document:window.document});const $=s=>document.querySelector(s),e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
Object.defineProperty(window.HTMLElement.prototype,'src',{configurable:true,get(){return this.getAttribute('src')},set(value){this.setAttribute('src',value)}});
let plays=[];window.HTMLElement.prototype.play=async function(){this.paused=false;plays.push(this.src)};window.HTMLElement.prototype.pause=function(){this.paused=true};
const realTimeout=globalThis.setTimeout,realClear=globalThis.clearTimeout,realInterval=globalThis.setInterval,realClearInterval=globalThis.clearInterval;let id=100000,queued=new Map();globalThis.setTimeout=(fn,ms,...args)=>[3000,5000,8000].includes(ms)?(queued.set(++id,()=>fn(...args)),id):realTimeout(fn,ms,...args);globalThis.clearTimeout=n=>{queued.delete(n);realClear(n)};globalThis.setInterval=(fn,ms)=>ms===1000?++id:realInterval(fn,ms);globalThis.clearInterval=n=>realClearInterval(n);
const progress={};let recorded;const app=createEverybody({data:()=>data,escapeHTML:e,toast(){},progress:()=>progress,save:(id,r)=>progress[id]=structuredClone(r),record:id=>recorded=id});
let audioPaths=new Set(),reflexes=0;
for(const l of data.lessons){
 assert.equal(l.words.length,4);assert.ok(l.pattern.sourceExact);assert.ok(l.pattern.en&&l.pattern.vi&&l.pattern.explain_vi);assert.ok(l.sourceUrl.startsWith('https://www.oup.es/'));
 app.render(l.id);assert.equal(document.querySelectorAll('.eu-word-cards .word-card').length,4);assert.equal($('.eu-book-pattern h2').textContent,l.pattern.en);assert.equal($('#eu-audio').getAttribute('src'),l.words[0].audio);
 for(let i=0;i<4;i++){const w=l.words[i];audioPaths.add(w.audio);app.action('eu-word',{dataset:{index:String(i)}});assert.equal($('#eu-audio').src,w.audio)}
 for(let i=0;i<l.models.length;i++){audioPaths.add(l.models[i].audio);app.action('eu-model',{dataset:{index:String(i)}});assert.equal($('#eu-audio').src,l.models[i].audio)}
 app.action('eu-stage',{dataset:{stage:'patterns'}});assert.equal($('[data-eu-stage="words"]').hidden,true);assert.equal($('[data-eu-stage="patterns"]').hidden,false);
 for(let i=0;i<l.reflex.length;i++){
  const r=l.reflex[i];reflexes++;assert.ok(l.pattern.en.includes(r.sourceCue_en||r.sourceCuePattern||r.cue_en));if(r.kind==='repeat')assert.equal(r.answer_en,r.cue_en);audioPaths.add(r.cue_audio);audioPaths.add(r.answer_audio);
  Object.defineProperty($('#eu-reflex-choice'),'value',{configurable:true,value:String(i)});Object.defineProperty($('#eu-reflex-gap'),'value',{configurable:true,value:'5'});$('#eu-reflex-choice').onchange();
  app.action('eu-reflex-start',{});assert.equal($('#eu-audio').src,r.cue_audio);assert.equal($('#eu-reflex-response').hidden,true);$('#eu-audio').onended();assert.match($('#eu-reflex-status').textContent,/Đến lượt Bông/);assert.equal(queued.size,1);const [timer,fn]=[...queued][0];queued.delete(timer);fn();assert.equal($('#eu-audio').src,r.answer_audio);assert.equal($('#eu-reflex-response').hidden,false);assert.ok($('#eu-reflex-response').textContent.includes(r.answer_en));assert.equal($('#eu-audio').onended,null);
 }
 app.action('eu-stage',{dataset:{stage:'play'}});const ids=[...document.querySelectorAll('#eu-builder-bank button')].map(b=>Number(b.dataset.id)).sort((a,b)=>a-b);for(const id of ids)app.action('eu-builder-add',{dataset:{id:String(id)}});app.action('eu-builder-check',{});assert.match($('#eu-builder-result').textContent,/đúng mẫu câu/);
 for(let i=0;i<4;i++){app.action('eu-quiz-listen',{});assert.equal($('#eu-audio').src,l.words[i].audio);app.action('eu-quiz-choose',{dataset:{index:String(i)}});app.action('eu-quiz-check',{});app.action('eu-quiz-next',{})}assert.equal(progress[l.id].quizScore,4);assert.equal(progress[l.id].quizTotal,4);
 $('#eu-own-sentence').value='My own sentence.';$('#eu-own-sentence').oninput();app.action('eu-record',{});assert.equal(recorded,l.id);app.action('eu-complete',$('[data-action="eu-complete"]'));app.leave();assert.equal(progress[l.id].sentence,'My own sentence.');assert.equal(progress[l.id].completed,true);app.render(l.id);assert.equal($('#eu-own-sentence').value,'My own sentence.');app.leave();
}
assert.equal(reflexes,151);assert.equal(audioPaths.size,880);for(const path of audioPaths)assert.ok((await fs.stat(new URL('./dist/'+path,import.meta.url))).size>1000,path);
// Pending spoken-response timers are cancelled on leave, including already queued callbacks.
app.render(data.lessons[0].id);Object.defineProperty($('#eu-reflex-gap'),'value',{configurable:true,value:'5'});app.action('eu-reflex-start',{});$('#eu-audio').onended();const pending=[...queued.values()][0];app.leave();assert.equal(queued.size,0);const before=plays.length;pending();assert.equal(plays.length,before);
$('#main').innerHTML=app.hub('starter');assert.equal(document.querySelectorAll('.eu-lesson-card').length,16);assert.match($('#main').textContent,/16\/16/);assert.ok(!$('#main').textContent.includes('Level 2'));
Object.assign(globalThis,{setTimeout:realTimeout,clearTimeout:realClear,setInterval:realInterval,clearInterval:realClearInterval});
console.log('PASS: 96 selected Starter/Levels1,3–6 lessons, 384 words, preserved patterns, all 880 audio assets; 151 question/response or echo sequences including wait/stop/leave; 96 sentence builders and 4-word games; local writing, completion and recording handoff. Media and timers simulated.');
