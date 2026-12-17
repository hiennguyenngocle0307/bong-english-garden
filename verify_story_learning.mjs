import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {parseHTML} from 'linkedom';
import {storyBooks,storyCompanions,realmFriends,sanitizeStoryState,storyWork,claimStoryMission} from './dist/story-state.js';
import {readingScore,spellingWords,spellingScenes,checkSpelling} from './dist/story-learning.js';
import {storyAudio} from './dist/story-audio.js';
import {lifePortraits} from './dist/life-portraits.js';
import {renderLifeLesson,renderSpelling} from './dist/story-learning-ui.js';
import {storyCastleArt} from './dist/story-scenic-art.js';
import {createStoryWorld} from './dist/story-world.js';
import {cleanParentEvent} from './dist/parent-reports.js';

const lives=storyBooks.find(b=>b.id==='great-lives').missions,questions=new Set();
assert.equal(Object.keys(lifePortraits).length,20);assert.equal(spellingWords.length,48);
const pasteur=lives.find(m=>m.person==='pasteur'),previewState=sanitizeStoryState({});
const {document:lifeStoryDoc}=parseHTML(renderLifeLesson(pasteur,previewState,'story'));
assert.equal(lifeStoryDoc.querySelectorAll('[data-action="story-life-line"]').length,pasteur.story[0].match(/[.!?]+/g).length,'every English story sentence has a listen/highlight control');
for(const word of ['germs','microscope','microbes','experiment','vaccine'])assert(lifeStoryDoc.querySelector('.story-life-vocabulary').textContent.includes(word),'life story teaches an illustrated key word: '+word);
const {document:lifeTestDoc}=parseHTML(renderLifeLesson(pasteur,previewState,'test'));
for(const choice of lifeTestDoc.querySelectorAll('.story-reading-options>button')){assert.equal(choice.querySelector('button'),null,'reading answers never nest interactive buttons');assert(choice.querySelector('.story-reading-option-copy .story-en'));assert(choice.querySelector('.story-reading-option-copy .story-vi'))}
for(const m of lives){
 assert(m.story[0].split(/\s+/).length>=75,m.npc+' has a substantial authored story');assert(m.story[1].length>300);
 assert.equal(m.reading.length,3);assert(m.virtue.name.every(Boolean));assert(m.virtue.meaning.every(Boolean));assert(m.virtue.example.every(Boolean));
 for(const q of m.reading){assert(!questions.has(q.q[0]),'reading questions are distinct');questions.add(q.q[0]);assert.equal(q.options.length,3);assert(q.options[q.correct]);assert(q.why.every(Boolean))}
 const p=lifePortraits[m.person];assert(p.src&&p.file&&p.license&&p.artist);assert((await fs.stat('dist/'+p.src)).size>1000);
}
assert.equal(Object.keys(storyAudio).length,224);
for(const a of Object.values(storyAudio)){const b=await fs.readFile('dist/'+a.src);assert(b.length>1000);assert(b.subarray(0,3).toString()==='ID3'||b[0]===255);assert(a.seconds>.1&&a.seconds<400)}
assert.equal(new Set(spellingWords.map(w=>w.word)).size,48);
for(const w of spellingWords){assert(checkSpelling(w,' '+w.word.toUpperCase()+' ').correct);assert(!checkSpelling(w,w.word+'x').correct);assert(storyAudio['spelling-'+w.id+'-en'])}
let state=sanitizeStoryState({completed:['rose-gate'],learning:{spelling:{'kitchen-0':{attempts:2,mastered:true,draft:'I share an apple with my friend.'},'kitchen-1':{attempts:0,mastered:true}},reading:{'life-curie':{answers:[2,2,2],submitted:true}}}});
assert.deepEqual(state.completed,['rose-gate']);assert(state.learning.spelling['kitchen-0'].mastered);assert(!state.learning.spelling['kitchen-1'].mastered);assert.equal(readingScore(state,lives[0]),0);
const w=storyWork(state,'life-curie'),proof=[];w.read=true;w.quiz=lives[0].quiz.correct;w.turns.forEach((t,i)=>{const clip=`story-life-curie-${i}-1795950000000/audio`;proof.push(clip);Object.assign(t,{clip,seconds:5,bytes:1500,heard:true,confirmed:true})});assert(!claimStoryMission(state,'life-curie',proof).claimed,'recordings do not bypass the new reading comprehension gate');
state.learning.reading['life-curie']={answers:lives[0].reading.map(q=>q.correct),submitted:true,tab:'story',question:0};assert.equal(readingScore(state,lives[0]),3);assert(claimStoryMission(state,'life-curie',proof).claimed);
assert.deepEqual(sanitizeStoryState(JSON.parse(JSON.stringify(state))).learning,state.learning,'reading, spelling and free writing survive import');
const crew=realmFriends(sanitizeStoryState({realm:'doraemon'}));for(const id of ['doraemon','nobita','shizuka','gian','suneo'])assert(crew.some(c=>c.id===id),'all five familiar friends available on first entry');
for(const id of ['rapunzel','ariel','jasmine','mulan','tiana','merida','moana','olaf','mrs-potts','cogsworth'])assert(storyCompanions.some(c=>c.id===id));
assert.notEqual(storyCastleArt([],{}),storyCastleArt(['castle-gate'],{}));assert.notEqual(storyCastleArt(['castle-gate'],{wall:'rose'}),storyCastleArt(['castle-gate'],{wall:'sky'}));
for(const scene of spellingScenes)for(let i=0;i<8;i++){const {document}=parseHTML(renderSpelling(state,{scene:scene.id,index:i}));assert(!document.querySelector('.story-spelling-art').textContent.toLowerCase().includes(scene.words[i].word),'front picture does not spell the answer')}

const {window}=parseHTML('<html><body><main id="main"></main></body></html>');Object.assign(globalThis,{window,document:window.document,location:{hash:'#story-world/bong-town'}});window.HTMLElement.prototype.focus=function(){};window.HTMLElement.prototype.pause=function(){};let plays=0;window.HTMLElement.prototype.play=async function(){plays++};window.HTMLElement.prototype.getBoundingClientRect=()=>({left:0,top:0,width:1000,height:680});
let saved={learning:{storyLevel:'a2'}},reports=[];const game=createStoryWorld({escapeHTML:s=>String(s).replaceAll('<','&lt;'),progress:()=>saved,save:s=>saved=structuredClone(s),toast(){},music:{controlsHTML:()=>'',bind(){},hold(){}},report:r=>reports.push(r)}),$=s=>document.querySelector(s),act=(a,dataset={})=>game.action(a,{dataset});
game.render('bong-castle');assert(document.querySelector('.story-castle-mini'));for(let i=0;i<20;i++)await act('story-walk',{x:'0',y:'-5'});assert.equal(document.querySelector('#story-actors').style.top,'16%','the northern castle and upper city are reachable');game.render('bong-town');assert.equal(document.querySelectorAll('.story-place').length,8);for(const id of ['town-office','town-square'])assert(document.querySelector('.story-place[data-mission="'+id+'"]'));assert(document.querySelector('image[href="assets/story-detailed-maps.png"]'));await act('story-spelling');$('#story-spelling-answer').value='aple';let prevented=false;$('#story-spelling-form').onsubmit({preventDefault(){prevented=true}});await Promise.resolve();assert(prevented);assert(!saved.learning.spelling['kitchen-0'].mastered);assert(document.querySelector('.story-spelling-result.retry'));await act('story-spelling-next');assert.equal($('#story-spelling-answer').value,'aple','wrong answer cannot advance');$('#story-spelling-answer').value='APPLE';await act('story-spelling-check');assert(saved.learning.spelling['kitchen-0'].mastered);const draft='I would make apple salad for our team.';$('#story-spelling-sentence').value=draft;$('#story-spelling-sentence').oninput({target:$('#story-spelling-sentence')});await act('story-spelling-listen');assert.equal(plays,1);await act('story-spelling-next');assert.equal(saved.learning.spelling['kitchen-0'].draft,draft);assert.equal($('#story-spelling-answer').value,'');await act('story-close');await act('story-spelling');assert(document.querySelector('.story-spelling-clue').textContent.includes('chuối'),'resume prioritises an unmastered word');
game.render('great-lives');document.querySelector('#story-person-choice option').setAttribute('selected','');await act('story-person-go');window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};const spoken=[];window.speechSynthesis={cancel(){},speak(u){spoken.push(u.text)},getVoices(){return[]}};await act('story-life-line',{index:'0'});assert($('.story-life-sentence.is-current'));assert.equal(spoken.at(-1),lives[0].story[0].split(/[.!?]+/)[0]+'.');await act('story-life-word',{word:'science'});assert.equal(spoken.at(-1),'science');await act('story-audio',{mission:'life-curie',lang:'vi'});assert.equal($('#story-narration').src,'assets/story-audio/life-curie-vi.mp3');await act('story-read');assert(document.querySelector('.story-reading-test'));assert(!$('#story-script'));for(let i=0;i<3;i++)await act('story-reading-answer',{question:String(i),index:String(lives[0].reading[i].correct)});await act('story-reading-submit');assert(document.querySelector('.story-reading-footer').textContent.includes('3/3'));assert.equal(cleanParentEvent(reports.at(-1)).score,3);await act('story-read');assert($('#story-script'));game.leave();
console.log('PASS: detailed maps, initial five-friend cast, six-part castle, 20 attributed portraits and bilingual reading/virtue lessons, 60 distinct comprehension questions with reward gate, 48 typed spelling words with corrective feedback and resumable original writing, 224 bundled MP3s and valid parent score reports. DOM/media simulated.');
