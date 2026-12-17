// Content, DOM, recording and SVG viewport checks; real browser layout/ASR remain separate QA.
import assert from 'node:assert/strict';import fs from 'node:fs/promises';import {createHash} from 'node:crypto';import{parseHTML}from'linkedom';
import{readerEditions,readingSentences,wordMeaning}from'./dist/story-reader.js';
import{readerLevelContent,questLevelContent}from'./dist/story-level-content.js';
import{storyLevelAudio}from'./dist/story-level-audio.js';
import{readerForLevel,missionForLevel,storyLevel,storyLevels}from'./dist/story-levels.js';
import{storyBooks,storyMissions,storyWork,sanitizeStoryState,storyTotals,storyMinimumSeconds}from'./dist/story-state.js';
import{createStoryWorld}from'./dist/story-world.js';
import{castPortrait}from'./dist/story-cast-art.js';
const partial=process.argv.includes('--partial'),words=s=>s.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)||[],tokens=s=>s.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:[’'-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu)||[];
assert.equal(storyLevels.length,3);assert.equal(storyLevel({}),'a1');
const audioJobs=new Map();
for(const level of ['a1','b1']){
 assert.deepEqual(Object.keys(readerLevelContent[level]).sort(),Object.keys(readerEditions).sort());
 for(const[id,base]of Object.entries(readerEditions)){
  const d=readerForLevel(id,base,level);assert.equal(d.pages.length,base.pages.length);assert.equal(d.questions.length,3);assert(d.managedLevels&&d.level===level);if(base.credits){assert.equal(d.credits.license,base.credits.license);assert.equal(d.credits.url,base.credits.url);assert(d.credits.changes.includes(level.toUpperCase()))}
  for(const[i,p]of d.pages.entries()){
   const lines=readingSentences(p.en);if(level==='a1'){assert(lines.length>=2&&lines.length<=3,id);assert(words(p.en).length<=23,id);for(const line of lines)assert(words(line).length<=8,id+' sentence '+line)}else assert(words(p.en).length>=30&&words(p.en).length<=45,id);
   assert(p.en.toLowerCase().includes(p.key[0].toLowerCase()));assert(p.vi&&p.character);for(const token of tokens(p.en))assert(wordMeaning(token),id+' missing meaning '+token);
   for(const[n,line]of lines.entries())audioJobs.set(`${id}-${level}-p${i}-s${n}`,line);
   audioJobs.set(`${id}-${level}-p${i}-vi`,p.vi);
  }
  for(const[i,q]of d.questions.entries()){assert.equal(q.correct,base.questions[i].correct);assert.equal(q.options.length,3);assert(q.q.every(Boolean)&&q.explanation.every(Boolean));}
 }
 if(!partial||Object.keys(questLevelContent[level]||{}).length){
  assert.deepEqual(Object.keys(questLevelContent[level]).sort(),storyMissions.map(m=>m.id).sort());
  for(const base of storyMissions){
   const m=missionForLevel(base,level);assert.equal(m.id,base.id);assert.equal(m.quiz.correct,base.quiz.correct);assert.equal(m.turns.length,3);assert.equal(m.person,base.person);assert.deepEqual(m.sources,base.sources);
   assert(m.story.every(Boolean)&&m.fact.every(Boolean));
   if(level==='a1'){
    assert(words(m.story[0]).length<=(m.person?65:24),m.id);
    for(const t of m.turns){assert(words(t.model[0]).length<=12,m.id+' model');assert(t.prompt.every(Boolean)&&t.model.every(Boolean));}
   }
   const study=[...m.story.slice(0,1),...m.fact.slice(0,1),...m.turns.flatMap(t=>[t.prompt[0],t.model[0],t.reply?.[0]||'']),m.quiz.q[0],...m.quiz.options.map(o=>o[0]),...(m.reading||[]).flatMap(q=>[q.q[0],...q.options.map(o=>o[0]),q.why[0]]),...Object.values(m.virtue||{}).map(pair=>pair[0])];
   if(!partial)for(const text of study)for(const token of tokens(text))assert(wordMeaning(token)||/^\d+$/.test(token),m.id+' missing study-word meaning '+token);
   if(base.reading){assert.equal(m.reading.length,3);for(const[i,q]of m.reading.entries())assert.equal(q.correct,base.reading[i].correct);assert(m.virtue.meaning.every(Boolean))}
   for(const[i,lang]of ['en','vi'].entries()){
    const parts=[m.story[i],...(m.openingDialogue||[]).map(line=>line.line[i]),m.fact[i]];if(m.virtue)parts.push(m.virtue.name[i],m.virtue.meaning[i],m.virtue.example[i]);
    audioJobs.set(`${m.id}-${level}-${lang}`,parts.join('\n\n'));
   }
  }
 }
}
let matchingAudio=0,browserVoiceFallback=0;if(!partial)for(const[key,text]of audioJobs){const a=storyLevelAudio[key];if(!a||a.hash!==createHash('sha256').update(text).digest('hex')){browserVoiceFallback++;continue}matchingAudio++;assert(a.seconds>.2&&a.seconds<180);const data=await fs.readFile('dist/'+a.src);assert(data.length>500);assert(data.subarray(0,3).toString()==='ID3'||data[0]===255)}
// All crop instances use unique clip IDs, including repeated characters in one document.
const portraits=parseHTML(['doraemon','nobita','shizuka','gian','suneo','doraemon'].map(castPortrait).join('')).document;
const ids=[...portraits.querySelectorAll('clipPath')].map(n=>n.id);assert.equal(ids.length,6);assert.equal(new Set(ids).size,6);
for(const svg of portraits.querySelectorAll('svg.story-painted-portrait')){assert.equal(svg.getAttribute('overflow'),'hidden');assert.equal(svg.querySelectorAll('svg').length,0,'nested SVG must not inherit the strip sizing rules');const image=svg.querySelector('image');assert(image.getAttribute('clip-path')?.startsWith('url(#story-portrait-'));assert(svg.querySelector('clipPath path'));}
const css=await fs.readFile('dist/story-levels.css','utf8');assert(css.includes('.story-painted-portrait{border-radius:0;overflow:hidden!important'));assert(css.includes('.story-map .story-followers>div>svg{width:100%'));assert(css.includes('.story-actors.companions-right'));assert(css.includes('overflow-x:auto'));
const{window}=parseHTML('<html><body><main id="main"></main></body></html>');Object.assign(globalThis,{window,document:window.document,Event:window.Event,location:{hash:'#story-world'}});const $=s=>document.querySelector(s),e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.HTMLElement.prototype.focus=function(){};window.HTMLElement.prototype.pause=function(){this.paused=true};let audio=[];window.HTMLElement.prototype.play=async function(){audio.push(this);this.paused=false};window.HTMLElement.prototype.getBoundingClientRect=()=>({left:0,top:0,width:1000,height:680});
let now=1800000000000,recorded,stops=0;const original=Date.now;Date.now=()=>now;Object.defineProperty(globalThis,'navigator',{configurable:true,value:{mediaDevices:{async getUserMedia(){return{getTracks:()=>[{stop(){stops++}}]}}}}});window.MediaRecorder=class{constructor(){this.state='inactive';this.mimeType='audio/webm';recorded=this}start(){this.state='recording'}stop(){if(this.state!=='recording')return;this.state='inactive';this.ondataavailable?.({data:new Blob([new Uint8Array(1800)],{type:this.mimeType})});this.finished=this.onstop?.()}};
const clips=new Map(),store={async get(k){return clips.get(k)},async put(k,b){clips.set(k,b);return true},async removeAttempt(prefix){for(const k of clips.keys())if(k.startsWith(prefix+'/'))clips.delete(k)}};
let saved={completed:['rose-gate'],learning:{readers:{cinderella:{page:2,seen:[0,1,2],mode:'echo',own:'My older A2 story.',takes:{}}}}};const notices=[],game=createStoryWorld({escapeHTML:e,progress:()=>saved,save:s=>saved=structuredClone(s),toast:m=>notices.push(m),recordings:store,music:{controlsHTML:()=>'',bind(){},hold(){}}}),act=(n,dataset={})=>game.action(n,{dataset});
game.render('cinderella~read');assert.equal(saved.learning.storyLevel,'a1');assert.equal($('[data-reader-line="0"] .reader-word-context').dataset.sentence,readingSentences(readerLevelContent.a1.cinderella.pages[0].en)[0]);assert.equal($('.story-level-picker [aria-pressed="true"]').dataset.level,'a1');await act('reader-listen');assert(audio.at(-1).src.includes('cinderella-a1-p0-s0.mp3'));assert($('[data-reader-line="0"]').classList.contains('is-reading'));audio.at(-1).onended();await Promise.resolve();assert(audio.at(-1).src.includes('cinderella-a1-p0-s1.mp3'));
await act('reader-mode',{mode:'quiz'});await act('reader-answer',{index:String(readerLevelContent.a1.cinderella.questions[0].correct)});assert.equal(saved.learning.readers['cinderella~a1'].answers[0],readerLevelContent.a1.cinderella.questions[0].correct);assert.equal(saved.learning.readers.cinderella.own,'My older A2 story.');await act('reader-level',{level:'a2'});assert.equal(saved.learning.storyLevel,'a2');assert.equal($('#reader-own-text').value,'My older A2 story.');await act('reader-level',{level:'b1'});assert.equal(saved.learning.readers['cinderella~b1'].page,0);assert.equal($('[data-reader-line="0"] .reader-word-context').dataset.sentence,readingSentences(readerLevelContent.b1.cinderella.pages[0].en)[0]);await act('reader-level',{level:'a1'});assert($('.reader-quiz-options .is-correct'));
await act('reader-mode',{mode:'echo'});$('#reader-own-text').value='Cinderella has a blue dress.';$('#reader-own-text').oninput();await act('reader-record');await act('reader-level',{level:'b1'});assert.equal(saved.learning.storyLevel,'a1','level cannot change while recording');now+=2000;await act('reader-stop');await recorded.finished;assert(saved.learning.readers['cinderella~a1'].takes.p0);await act('reader-level',{level:'b1'});await act('reader-mode',{mode:'echo'});assert.equal($('#reader-own-text').value,'');await act('reader-level',{level:'a1'});assert.equal($('#reader-own-text').value,'Cinderella has a blue dress.');game.leave();
let restored=sanitizeStoryState(saved);assert(restored.learning.readers['cinderella~a1'].takes.p0);assert.equal(restored.learning.readers.cinderella.own,'My older A2 story.');assert.equal(storyTotals(restored).coins,60);
const m=storyMissions.find(m=>m.id==='rose-walls');game.render('rose-castle~rose-walls');assert($('#story-narration').getAttribute('src').includes('rose-walls-a1-en.mp3'));assert($('.story-narrative').textContent.includes(questLevelContent.a1[m.id].story[0].split('.')[0]));await act('story-read');await act('story-quiz',{index:String(m.quiz.correct)});assert.equal($('#story-script').value,questLevelContent.a1[m.id].turns[0].model[0]);await act('story-level',{level:'a2'});assert.equal($('#story-script').value,m.turns[0].model[0]);assert.equal(saved.work[m.id].quiz,m.quiz.correct);await act('story-level',{level:'a1'});
for(let i=0;i<3;i++){await act('story-record');now+=2000;await act('story-stop');await recorded.finished;const take=saved.work[m.id].turns[i];assert.equal(take.level,'a1');assert.equal(take.seconds,2);assert(!take.confirmed);assert.equal(storyMinimumSeconds(take),1.5);await act('story-use-clip');$('#story-playback').onended();}
await act('story-claim');assert.deepEqual(saved.completed,['rose-gate','rose-walls']);assert.equal(storyTotals(saved).coins,120);assert.equal(saved.learning.readers.cinderella.own,'My older A2 story.');game.leave();
game.render('dino-world');const strip=$('.story-scene>.story-cast-strip');assert.equal(strip.querySelectorAll('button').length,5);assert.equal(strip.querySelectorAll('svg.story-painted-portrait').length,5);for(let i=0;i<4;i++)await act('story-walk',{x:'-5',y:'0'});assert($('#story-actors').classList.contains('companions-right'));for(let i=0;i<4;i++)await act('story-walk',{x:'5',y:'0'});assert(!$('#story-actors').classList.contains('companions-right'));game.leave();Date.now=original;
assert.equal(sanitizeStoryState({learning:{storyLevel:'c2'}}).learning.storyLevel,'a1');assert(stops>=4);
// A wrong answer can open the supporting page and return to the same question.
for (const id of ['secret-garden','goldilocks-garden','snow-white']) {
 game.render(id+'~read');
 for (const level of ['a1','a2','b1']) {
  assert($('[data-action="reader-level"][data-level="'+level+'"]'));
  await act('reader-level',{level});
  await act('reader-mode',{mode:'quiz'});
  const book=readerForLevel(id,readerEditions[id],level);
  for(const [i,q] of book.questions.entries()){
   await act('reader-question',{index:String(i)});
   await act('reader-answer',{index:String((q.correct+1)%3)});
   const page=$('.reader-clue [data-page]').dataset.page;
   assert.equal($('.reader-clue [lang=en]').textContent,book.pages[page].en);
   await act('reader-page',{page});
   assert.equal($('[data-reader-line="0"] .reader-word-context').dataset.sentence,readingSentences(book.pages[page].en)[0]);
   await act('reader-mode',{mode:'quiz'});
   assert.equal($('.reader-question-nav [aria-pressed=true]').dataset.index,String(i));
   await act('reader-answer',{index:String(q.correct)});
   assert($('.reader-quiz-options .is-correct'));
   assert(!$('.reader-clue'));
  }
 }
 game.leave();
}
console.log(`PASS: kids A1/A2/B1 editions and stable answer mappings, ${matchingAudio} text-matched MP3s and ${browserVoiceFallback} built-in voice fallbacks of ${audioJobs.size} reading/narration clips${partial?' (audio validation deferred)':''}, simple A1 default, separate reading/quiz/draft/clip progress with legacy A2 preservation, 3 genuine short A1 speaking turns/rewards, and isolated Doraemon/friend crop IDs, fitted portrait CSS and edge-aware companion placement. DOM/media/layout rules simulated.`);
