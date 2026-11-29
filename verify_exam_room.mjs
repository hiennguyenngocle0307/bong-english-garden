// Full-window room integration in LinkeDOM; audio, fullscreen and layout measurements are simulated.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {createExamController} from './dist/exam.js';
const read=async name=>JSON.parse(await fs.readFile(new URL(`./dist/${name}.json`,import.meta.url)));
const [content,fields,matching,colours,sections,maps,manifest]=await Promise.all(['content','inline-exam-fields','listening-matching','listening-colours','audio-sections','exam-maps','audio-manifest'].map(read));
const {window}=parseHTML('<html><body><main id="main"></main><dialog id="modal"></dialog></body></html>');
Object.assign(globalThis,{window,document:window.document,location:{hash:'#exam-run'}});
window.scrollTo=()=>{};
const $=selector=>document.querySelector(selector),all=selector=>[...document.querySelectorAll(selector)];
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.HTMLElement.prototype.pause=function(){this.paused=true};
window.HTMLElement.prototype.play=async function(){this.paused=false;this.onplaying?.()};
window.HTMLElement.prototype.scrollIntoView=function(){this.didScroll=true};
Object.defineProperty(window.HTMLElement.prototype,'currentTime',{configurable:true,get(){return this._time||0},set(v){this._time=v}});
Object.defineProperty(window.HTMLElement.prototype,'duration',{configurable:true,get(){return 300}});
Object.defineProperty(window.HTMLElement.prototype,'src',{configurable:true,get(){return this.getAttribute('src')},set(v){this.setAttribute('src',v)}});
window.HTMLElement.prototype.getBoundingClientRect=()=>({left:0,top:0,width:1000,height:1000});
const realInterval=globalThis.setInterval,realClear=globalThis.clearInterval;
let next=0,active=new Set(),draft;
globalThis.setInterval=()=>{active.add(++next);return next};globalThis.clearInterval=id=>active.delete(id);
$('#modal').close=function(){this.open=false};
const app=createExamController({content:()=>content,fields:()=>fields,matching:()=>matching,colours:()=>colours,sections:()=>sections,maps:()=>maps,manifest:()=>manifest,escapeHTML,toast(){},modal(html){$('#modal').innerHTML=html;$('#modal').open=true},saveDraft:d=>draft=d,getDraft:()=>draft,finish(){}});
const act=(action,dataset={})=>app.action(action,{dataset});
const visibleSheets=()=>all('[data-room-sheet]').filter(sheet=>!sheet.hidden);
function start(level,mode,paper,strict=false){location.hash='#exam-run';act('exam-start',{level,mode,paper,strict:String(strict)})}
function checkSourcePages(config,mode){
 const pages=Object.values(config.partPages[mode]).flat();
 assert.equal(all('[data-room-sheet]').length,pages.length);
 for(const [i,page] of pages.entries()){
  const sheet=$(`[data-room-sheet="${i}"]`);
  assert.ok(sheet.querySelector(`[data-room-image="${i}"][src*="page-${page}."]`));
  const ff=fields[config.sourcePaper][draft.level][mode][page]||[];
  for(const field of ff)assert.ok(sheet.querySelector(`[data-answer="${field.key}"],[data-key="${field.key}"]`),`direct field ${field.key} on page ${page}`);
 }
}
for(const paper of ['v1','v2'])for(const level of ['starters','movers','flyers'])for(const mode of ['listening','reading']){
 start(level,mode,paper,true);
 assert.equal($('#exam-room').dataset.view,'test');
 assert.ok(document.body.classList.contains('exam-room-active'));
 const config={...content.examSets[paper][level],sourcePaper:paper};
 checkSourcePages(config,mode);
 assert.equal(visibleSheets().length,all('[data-room-sheet]').length,'whole test visible by default');
 assert.equal($('.answer-panel'),null);assert.equal($('.exam-reference-pane'),null);
 assert.equal($('#exam-room-help').hidden,true);
 const audio=$('#exam-audio'),deadline=draft.deadline;assert.equal($('#exam-room').classList.contains('room-focused'),mode==='listening');act('exam-focus');assert.equal($('#exam-room').classList.contains('room-focused'),mode!=='listening');act('exam-focus');
 if(audio){audio.currentTime=47;await audio.play();assert.ok($('.room-chrome #exam-audio'));assert.equal(audio.hasAttribute('controls'),false)}
 act('exam-help');assert.equal($('#exam-room-help').hidden,false);assert.equal($('[data-action="exam-help"]').getAttribute('aria-expanded'),'true');
 for(const part of Object.keys(config.partPages[mode]).map(Number)){
  act('exam-part',{part:String(part)});
  assert.equal(draft.focusPart,part);assert.equal(all('#room-question-nav button').length,config[mode].find(g=>g.part===part).answers.length);assert.ok($('#room-part-instruction').textContent.includes('Part '+part));assert.equal($('#room-help-content').dataset.part,String(part),'help follows selected Part');
  assert.ok($(`[data-room-sheet="${draft.pageIndex}"]`).didScroll);
  assert.equal($('#exam-page-image').dataset.roomImage,String(draft.pageIndex));
  act('exam-view',{view:'part'});assert.equal(visibleSheets().length,config.partPages[mode][part].length);
  assert.ok(visibleSheets().every(sheet=>Number(sheet.dataset.roomPart)===part));
  act('exam-view',{view:'page'});assert.equal(visibleSheets().length,1);assert.equal(visibleSheets()[0].style.width,'','single page keeps width-based reading rather than shrinking to viewport height');
  act('exam-zoom');assert.ok($('#exam-reader').classList.contains('room-zoomed'));
  act('exam-view',{view:'test'});assert.equal($('[data-action="exam-zoom"]').textContent,'Phóng to');
  if(audio){assert.equal($('#exam-audio'),audio);assert.equal(audio.currentTime,47);assert.equal(audio.paused,false)}
  assert.equal(draft.deadline,deadline,'browsing cannot extend exam deadline');
 }
 if(mode==='listening'){const m=matching[paper][level],name=m.names[0],person=m.expected.find(x=>x.key===name.key);$(`[data-name-id="${name.id}"]`).onclick();$(`[data-person-id="${person.personId}"]`).onclick();assert.match($('#room-answer-progress').textContent,/Đã làm 1\//);act('exam-question',{part:'1',question:'0'});assert.equal(draft.focusPart,1);assert.equal($('#exam-audio'),audio);assert.equal(audio.currentTime,47)}
 // Choosing an answer on any mounted page updates page navigation without interrupting audio.
 const final=all('[data-room-sheet]').at(-1);
 $('#exam-reader').onfocusin({target:final.querySelector('input,button')});
 assert.equal(draft.pageIndex,Number(final.dataset.roomSheet));assert.equal(draft.focusPart,Number(final.dataset.roomPart));
 if(audio)assert.equal($('#exam-audio'),audio);
 act('exam-help-close');assert.equal($('#exam-room-help').hidden,true);
 app.leave();assert.equal(document.body.classList.contains('exam-room-active'),false);if(audio)assert.equal(audio.paused,true);
}
// Listening practice keeps every page of the selected Part together, including multi-page questions.
for(const paper of ['v1','v2'])for(const level of ['starters','movers','flyers']){
 app.openPractice(`${level}~3~${paper}`);
 const config=content.examSets[paper][level];
 assert.equal($('#exam-room').dataset.view,'part');assert.ok($('#exam-room').classList.contains('listening-room'));
 assert.equal(visibleSheets().length,config.partPages.listening[3].length);
 assert.ok(visibleSheets().every(s=>s.dataset.roomPart==='3'));
 let audio=$('#exam-audio');audio.currentTime=17;await audio.play();
 const first=draft.pageIndex;
 if(visibleSheets().length>1){act('paper-next');assert.equal(draft.pageIndex,first+1);assert.equal($('#exam-audio'),audio);assert.equal(audio.currentTime,17)}
 act('exam-view',{view:'test'});assert.equal(visibleSheets().length,all('[data-room-sheet]').length);assert.equal($('#exam-audio'),audio);
 act('exam-view',{view:'part'});act('exam-script');assert.equal($('#exam-room-help').hidden,false);assert.ok($('.chapter-script').hasAttribute('open'));
 act('exam-part',{part:'2'});assert.notEqual($('#exam-audio'),audio);assert.equal(audio.paused,true);assert.equal($('#exam-audio').src,sections[paper][level].parts[2].src);
 assert.equal($('#room-help-content').dataset.part,'2');assert.equal($('#exam-room-help').hidden,false);assert.equal($('[data-action="exam-help"]').getAttribute('aria-expanded'),'true');
 assert.ok($('#exam-room-help a').getAttribute('href').includes(`~2~${paper}`));
 audio=$('#exam-audio');audio.currentTime=12;act('exam-audio-replay');assert.equal(audio.currentTime,0);
 const input=$('[data-room-part="2"] [data-answer]');
 assert.ok(input);input.value='test answer';input.oninput();assert.equal(draft.answers[input.dataset.answer],'test answer');
 act('exam-pause');assert.ok(all('[data-answer],[data-action="exam-choice"]').every(el=>el.disabled));input.value='paused edit';input.oninput();assert.equal(draft.answers[input.dataset.answer],'test answer');
 act('exam-pause');assert.ok(all('[data-answer],[data-action="exam-choice"]').every(el=>!el.disabled));
 act('exam-check-part');assert.equal(draft.checkedParts[2],true);assert.equal($('[data-action="exam-check-part"]').textContent,'Chấm Part 2');
 app.leave();
}
// Native fullscreen uses the document so submission dialogs remain descendants of the fullscreen surface.
start('starters','reading','v2');let entered=0,exited=0;
document.documentElement.requestFullscreen=async()=>{entered++;document.fullscreenElement=document.documentElement};
document.exitFullscreen=async()=>{exited++;document.fullscreenElement=null};
act('exam-fullscreen');await Promise.resolve();assert.equal(entered,1);assert.equal(document.fullscreenElement,document.documentElement);
act('exam-finish');assert.ok($('#modal').open);assert.ok(document.fullscreenElement.contains($('#modal')));
act('exam-confirm-finish');assert.equal(exited,1);assert.equal(document.body.classList.contains('exam-room-active'),false);
app.leave();draft={...draft,finished:false,roomLayoutVersion:1,paperView:'page',mode:'listening',level:'starters',paperId:'v2',practiceHub:true,pageIndex:0};location.hash='#exam-run';act('exam-resume');assert.equal(draft.paperView,'part');assert.equal(draft.roomLayoutVersion,2);assert.equal(draft.focusDesk,true);app.leave();assert.equal(active.size,0);
globalThis.setInterval=realInterval;globalThis.clearInterval=realClear;
console.log('PASS: full-window room for all 12 source exams and six listening practice routes; all source pages/inline answers, Part/page/whole views, matching/colour metadata, same-audio browsing, unchanged strict deadlines, help/scripts, pause locks, marking, fullscreen/modal and cleanup. DOM/media/layout measurements simulated.');
