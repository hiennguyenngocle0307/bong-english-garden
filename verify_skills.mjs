// Exercise actual source data and state transitions with a DOM model (not browser QA).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {parseHTML} from 'linkedom';
import {createPractice} from './dist/practice.js';
import {createCoach} from './dist/coach.js';
import {pageImage,uprightPages} from './dist/paper-images.js';
const read=async n=>JSON.parse(await fs.readFile(new URL('./dist/'+n,import.meta.url)));
const [data,guide,content,manifest,books]=await Promise.all(['interactive-practice.json','skills-guide.json','content.json','audio-manifest.json','movers-book-lessons.json'].map(read));
const {window}=parseHTML('<html><body><main id="main"></main><dialog id="modal"><div id="modal-content"></div></dialog></body></html>');
Object.assign(globalThis,{window,document:window.document,location:{hash:''},Event:window.Event});
window.HTMLElement.prototype.pause=function(){this.paused=true};window.HTMLElement.prototype.play=async function(){this.paused=false};
const $=s=>document.querySelector(s),e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('#modal').close=()=>{$('#modal').open=false};const modal=html=>{$('#modal-content').innerHTML=html;$('#modal').open=true};
const progress={};const practice=createPractice({data:()=>data,guide:()=>guide,content:()=>content,manifest:()=>manifest,progress:()=>progress,save:(key,v)=>progress[key]=structuredClone(v),escapeHTML:e,toast(){},modal});
let questions=0;
for(const [paper,levels] of Object.entries(data))for(const [level,skills] of Object.entries(levels))for(const [skill,activity] of Object.entries(skills)){
 const route=`${level}~${skill}~${paper}`,key=`${paper}-${level}-${skill}`;practice.render(route);assert.equal(document.querySelectorAll('.skill-link').length,4);assert.equal(document.querySelectorAll('.practice-dot').length,activity.questions.length);
 if(skill==='listening'){const audio=paper==='v1'?manifest.v1[level][0]:manifest[level][activity.part-1];assert.equal($('#practice-audio').getAttribute('src'),audio.src)}
 assert.equal($('#practice-result').textContent,'');
 for(let i=0;i<activity.questions.length;i++){
  const q=activity.questions[i];questions++;assert.deepEqual(q.answers,content.examSets[paper][level][skill][activity.part-1].answers[Number(q.id)-1]);
  if(q.image)assert.ok((await fs.stat(new URL('./dist/'+q.image,import.meta.url))).size>1000);
  practice.action(q.kind==='bank'?'practice-word':'practice-answer',{dataset:{value:q.answers[0]}});
  if(i===0){practice.action('practice-flag',{});assert.ok(progress[key].flags.includes(q.id))}
  if(i<activity.questions.length-1)practice.action('practice-next',{});
 }
 practice.action('practice-submit',{});assert.ok($('#modal').open);assert.equal($('#practice-result').textContent,'');practice.action('practice-confirm',{});assert.match($('#practice-result').textContent,new RegExp(`${activity.questions.length}/${activity.questions.length}`));
 practice.render(route);assert.equal(progress[key].finished,true);assert.match($('#practice-result').textContent,new RegExp(`${activity.questions.length}/${activity.questions.length}`));
 practice.action('practice-go',{dataset:{index:'0'}});assert.match($('#practice-feedback').textContent,/đúng/);
 // Editing after feedback invalidates the previous score and persists a new attempt.
 const q=activity.questions[0],wrong=(q.options||activity.bank).find(a=>!q.answers.includes(a));practice.action(q.kind==='bank'?'practice-word':'practice-answer',{dataset:{value:wrong}});assert.equal($('#practice-result').textContent,'');practice.action('practice-submit',{});practice.action('practice-confirm',{});assert.match($('#practice-result').textContent,new RegExp(`${activity.questions.length-1}/${activity.questions.length}`));assert.match($('#practice-feedback').textContent,/Đáp án/);
 if(q.kind==='bank'){
  const input=$('#practice-answer');let prevented=0;input.ondrop({preventDefault(){prevented++},dataTransfer:{getData:()=>q.answers[0]}});assert.equal(input.value,q.answers[0]);assert.ok(prevented);assert.equal(progress[key].finished,false);
  input.value=q.answers[0].toUpperCase()+' ';input.oninput();practice.action('practice-submit',{});practice.action('practice-confirm',{});assert.match($('#practice-result').textContent,new RegExp(`${activity.questions.length}/${activity.questions.length}`));
 }
 practice.action('practice-retry',{});assert.equal(Object.keys(progress[key].answers).length,0);assert.equal(progress[key].index,0);practice.leave();
}
assert.equal(questions,70);assert.equal(Object.keys(progress).length,12);
const history=[];const coach=createCoach({content:()=>content,books:()=>books.units,guide:()=>guide,history:()=>history,draft:()=>null,escapeHTML:e,toast(){},modal,save:r=>{const at=history.findIndex(h=>h.level===r.level&&h.paper===r.paper&&h.mode===r.mode&&h.task===r.task);if(at>=0)history.splice(at,1);history.unshift(structuredClone(r))}});
let tasks=0,modelLines=0,audios=new Set();
for(const [paper,levels] of Object.entries(guide))for(const [level,g] of Object.entries(levels))for(const [mode,task] of [...g.speaking.map(t=>['speaking',t]),['writing',g.writing]]){
 tasks++;modelLines+=task.model.length;const route=`${level}~${mode}~${paper}~${task.id}`;coach.render(route);
 assert.ok($('#coach-guide'));assert.equal(document.querySelectorAll('.coach-model-lines article').length,task.model.length);assert.equal(document.querySelectorAll('.coach-frames>div').length,task.frames.length);assert.equal($('#coach-question-audio').getAttribute('src'),task.questionAudio);
 if(mode==='speaking')assert.equal(document.querySelectorAll('.coach-task').length,4);
 const folder=content.examSets[paper][level].pageFolder;
 const shown=[...document.querySelectorAll('.coach-picture-grid .coach-source')].map(img=>img.getAttribute('src'));assert.deepEqual(shown,task.sourcePages.map(p=>pageImage(folder,p)));
 for(const src of shown)assert.ok((await fs.stat(new URL('./dist/'+src,import.meta.url))).size>1000);
 for(const m of task.model){assert.ok(m.en&&m.vi);audios.add(m.audio)}audios.add(task.questionAudio);
 $('#coach-answer').value='My own answer.';$('#coach-answer').oninput();coach.action('coach-mode',{dataset:{mode:'try'}});assert.equal($('.coach-workspace').dataset.mode,'try');assert.equal($('#coach-answer').value,'My own answer.');coach.action('coach-mode',{dataset:{mode:'learn'}});
 coach.action('coach-model-clip',{dataset:{index:String(task.model.length-1)}});assert.equal($('#coach-model-audio').src,task.model.at(-1).audio);
 if(mode==='writing'){
  const ids=[...document.querySelectorAll('#coach-builder-bank button')].map(b=>Number(b.dataset.id)).sort((a,b)=>a-b);
  for(const id of ids)coach.action('coach-builder-add',{dataset:{id:String(id)}});coach.action('coach-builder-check',{});assert.match($('#coach-builder-result').textContent,/đã ghép được/);
  if(level==='flyers')assert.ok(task.model.map(m=>m.en).join(' ').split(/\s+/).length>=20);
 }
 coach.leave();coach.render(route);assert.equal($('#coach-answer').value,'My own answer.');coach.leave();
}
for(const file of audios)assert.ok((await fs.stat(new URL('./dist/'+file,import.meta.url))).size>1000,file);
assert.equal(tasks,30);assert.equal(modelLines,112);assert.equal(audios.size,142);
assert.equal(guide.v1.starters.speaking[0].sourcePages[0],26);assert.equal(guide.v2.starters.speaking[0].sourcePages[0],27);
for(const paper of ['v1','v2']){assert.equal(guide[paper].flyers.writing.sourcePages[0],88);assert.equal(guide[paper].flyers.speaking.find(t=>t.id==='story').sourcePages[0],97);assert.ok(!content.examSets[paper].flyers.speakingPages.includes(98));assert.equal(uprightPages[paper].length,9)}
console.log('PASS: 70 source-key-verified interactive questions across 12 paper/skill sessions; answer, flag, submit, retry, drag/tap/type, resume and paper isolation; 30 guided tasks, 112 model lines/142 MP3 assets; correct page mapping, example playback, independent answers, builder and immediate draft save.');
