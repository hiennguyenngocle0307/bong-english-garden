// Integration checks with a DOM and mocked API/media devices; no paid AI calls.
import {parseHTML} from 'linkedom';
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {buildPresentationIndex,createPresentations} from './dist/presentations.js';
import {createListening} from './dist/listening.js';
import {createCoach} from './dist/coach.js';
const read=async name=>JSON.parse(await fs.readFile(new URL('./dist/'+name,import.meta.url),'utf8'));
const [content,catalog,manifest,generated,scripts,books,guide,scenes]=await Promise.all(['content.json','catalog.json','audio-manifest.json','generated-presentations.json','listening-content.json','movers-book-lessons.json','skills-guide.json','speaking-scene.json'].map(read));
const {window}=parseHTML('<html><body><main id="main"></main><dialog id="modal"><div id="modal-content"></div></dialog></body></html>');
Object.assign(globalThis,{window,document:window.document,location:{hash:''},Event:window.Event});
window.HTMLElement.prototype.pause=function(){this.paused=true};window.HTMLElement.prototype.play=async function(){this.paused=false};
const $=s=>document.querySelector(s),e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const modal=html=>{$('#modal-content').innerHTML=html;$('#modal').open=true};$('#modal').close=()=>{$('#modal').open=false};
const toast=()=>{};const asset=async p=>assert.ok((await fs.stat(new URL('./dist/'+p,import.meta.url))).size>0,p);
assert.equal(generated.length,20);assert.equal(books.units.length,20);
assert.equal(buildPresentationIndex(catalog,generated).filter(d=>d.level==='movers').length,21);
for(const d of generated){assert.equal(d.slides.length,10);await asset(d.pptx);await asset(d.sourcePdf);for(const s of d.slides){await asset(s.image);for(const a of s.audio)await asset(a.src)}}
let opened=[];const ppt=createPresentations({catalog:()=>catalog,generated:()=>generated,escapeHTML:e,toast,completed:()=>[],recent:()=>[],complete(){},opened:id=>opened.push(id)});
$('#main').innerHTML=ppt.reader(generated[0].id);assert.ok($('.ppt-generated img'));assert.ok($('a[download][href$=".pptx"]'));assert.ok($('a[href*="book-movers-book-picture-words"]'));ppt.action('ppt-slide-next',{});ppt.action('ppt-slide-next',{});assert.equal($('#ppt-slide-audio').getAttribute('src'),books.units[0].words[0].audio);ppt.action('ppt-audio',{dataset:{clip:'1'}});assert.equal($('#ppt-slide-audio').src,books.units[0].words[1].audio);
const listening=createListening({content:()=>content,scripts:()=>scripts,manifest:()=>manifest,escapeHTML:e,toast});let partCount=0,gapCount=0;
for(const [paper,levels] of Object.entries(scripts))for(const [level,data] of Object.entries(levels))for(const [part,d] of Object.entries(data.parts)){
 partCount++;assert.equal(d.gaps.length,5);assert.equal(d.pairs.length,5);
 for(const g of d.gaps){gapCount++;assert.equal(g.before+g.answer+g.after,d.messages[g.message].text)}
 listening.render(`${level}~${part}~${paper}`);const expected=paper==='v1'?manifest.v1[level][0]:manifest[level][Number(part)-1];assert.equal($('#section-audio').getAttribute('src'),expected.src);assert.ok($('#listening-script-body').hidden);
 const toggle=$('[data-action="listening-script"]');listening.action('listening-script',toggle);assert.equal($('#listening-script-body').hidden,false);
 for(const g of d.gaps)$(`[data-listening-gap="${g.id}"]`).value=g.answer.toUpperCase()+' ';
 listening.action('listening-check-gaps',{});assert.match($('#gaps-result').textContent,/5\/5/);
 for(const p of d.pairs){listening.action('listening-match-left',{dataset:{id:p.id}});listening.action('listening-match-right',{dataset:{id:p.id}})}listening.action('listening-check-match',{});assert.match($('#matching-result').textContent,/5\/5/);
 const old=$('#section-audio');listening.leave();assert.equal(old.paused,true);
}
assert.equal(partCount,28);assert.equal(gapCount,140);
const history=[];let calls=[],requestMic=0,stops=0;
Object.defineProperty(globalThis,'navigator',{value:{mediaDevices:{getUserMedia:async()=>{requestMic++;return {getTracks:()=>[{stop(){stops++}}]}}}},configurable:true});
class Recorder{constructor(){this.state='inactive';this.mimeType='audio/webm'}start(){this.state='recording'}stop(){this.state='inactive';this.ondataavailable?.({data:new Blob(['mock recording'],{type:this.mimeType})});this.onstop?.()}}
window.MediaRecorder=globalThis.MediaRecorder=Recorder;
globalThis.FileReader=class {async readAsDataURL(blob){this.result='data:image/jpeg;base64,'+Buffer.from(await blob.arrayBuffer()).toString('base64');this.onload()}};
globalThis.fetch=async(url,options={})=>{if(String(url).startsWith('https://api.openai.com/')){calls.push({url,options});if(url.endsWith('audio/transcriptions'))return Response.json({text:'Here there are two fish.'});return Response.json({choices:[{message:{content:JSON.stringify({summary_vi:'<img src=x onerror=alert(1)> Con đã thử rất tốt.',strengths_vi:['Clear meaning'],improvements_vi:['Add a full stop.'],corrected_english:'I see a boy.',criteria:[{name_vi:'Nội dung',score:4,max:5,reason_vi:'Đúng tranh'}],next_step_vi:'Try one more sentence.'})}}]})}return new Response(await fs.readFile(new URL('./dist/'+url,import.meta.url)),{headers:{'Content-Type':'image/jpeg'}})};
const coach=createCoach({content:()=>content,books:()=>books.units,guide:()=>guide,scenes:()=>scenes,history:()=>history,draft:()=>null,escapeHTML:e,toast,modal,save:r=>history.unshift(r)});
const sleep=ms=>new Promise(ok=>setTimeout(ok,ms));
async function settle(){for(let i=0;i<80&&$('[data-action="coach-grade"]')?.disabled;i++)await sleep(5)}
coach.render('movers~writing~v2');assert.equal(calls.length,0);assert.equal(requestMic,0);$('#coach-answer').value='I see a boy.';coach.action('coach-save',{});coach.render('movers~writing~v2');assert.equal($('#coach-answer').value,'I see a boy.');
coach.action('coach-grade',{});assert.ok($('#coach-key'));assert.equal(calls.length,0);$('#coach-key').value='mock-key-for-tests';coach.action('coach-save-key',{});coach.action('coach-grade',{});await settle();assert.equal(calls.length,1);
const payload=JSON.parse(calls[0].options.body);assert.equal(payload.messages[1].content.filter(x=>x.type==='image_url').length,2);assert.equal(JSON.parse(payload.messages[1].content[0].text).learner_answer,'I see a boy.');assert.match($('.coach-numeric-score').textContent,/8\.0\/10/);assert.ok(!$('#coach-feedback img'));assert.match($('#coach-feedback').textContent,/<img src=x/);assert.ok(!JSON.stringify(history).includes('mock-key-for-tests'));
coach.render('movers~writing~v2');assert.ok($('#coach-feedback .coach-feedback'));coach.render('movers~writing~v2~book-movers-book-jungle-rain');assert.equal(document.querySelectorAll('.coach-source').length,3);
coach.render('movers~speaking~v2~story');coach.action('coach-record',{});await sleep(5);assert.equal(requestMic,1);coach.action('coach-stop-record',{});assert.ok(stops);assert.ok($('#coach-record-output audio'));assert.ok($('#coach-record-output a[download]'));const apiBefore=calls.length;coach.action('coach-transcribe',{});await settle();assert.equal(calls.length,apiBefore+1);assert.equal(calls.at(-1).options.body.get('model'),'gpt-transcribe');assert.equal(calls.at(-1).options.body.get('languages[]'),'en');assert.equal($('#coach-answer').value,'Here there are two fish.');
const unverifiedCalls=calls.length;coach.action('coach-grade',{});assert.equal(calls.length,unverifiedCalls);$('#coach-confirm-transcript').checked=true;coach.action('coach-grade',{});await settle();assert.equal(JSON.parse(calls.at(-1).options.body).messages[1].content[0].type,'text');
// The microphone test is a separate explicit action and cannot become the submitted answer.
const priorCalls=calls.length;coach.action('coach-mic-test',{});await sleep(5);coach.action('coach-stop-record',{});assert.match($('#coach-record-status').textContent,/Thử micro xong/);assert.equal($('[data-action="coach-transcribe"]').disabled,true);coach.action('coach-transcribe',{});assert.equal(calls.length,priorCalls);
// Source-scene commands, selected card/position and the varied question reach the grounded AI payload.
coach.render('starters~speaking~v2~scene');assert.ok($('.scene-trainer'));$('[data-scene-action="next"]').onclick();const changed=$('#scene-command-en').textContent;$('#coach-answer').value='Here.';$('#coach-confirm-transcript').checked=true;coach.action('coach-grade',{});await settle();const scenePayload=JSON.parse(JSON.parse(calls.at(-1).options.body).messages[1].content[0].text);assert.equal(scenePayload.examiner_question,changed);assert.equal(scenePayload.interaction.instruction,changed);assert.ok(scenePayload.interaction.id);
coach.action('coach-clear-key',{});coach.action('coach-grade',{});assert.ok($('#coach-key'));const before=calls.length;coach.leave();assert.equal(calls.length,before);
console.log(`PASS: 20 editable PPT assets and 200 previews; ${partCount} listening sections/${gapCount} source-exact blanks and matching; correct paper audio; writing restore; recording, transcription and grounded AI payloads; escaped feedback; no key persistence or API calls before explicit action (all AI/media mocked).`);
