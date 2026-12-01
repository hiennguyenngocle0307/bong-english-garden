import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {spaceStops,spaceQuestions} from './dist/world-space-data.js';
import {answerSpaceQuestion,currentSpaceQuestion,sanitizeSpaceTrip,spaceLessonTotal} from './dist/world-space-state.js';
import {sanitizeJourney,journeyQuests,journeyDiscoveries} from './dist/world-journey.js';
import {sanitizeAdventure,adventureTotals,teamMembers,worldGoods,buddySVG,editTeamProfile,buyWorldGood,equipTeamGood} from './dist/world-adventure-state.js';
import {placeDialogues} from './dist/world-dialogues.js';
import {createWorldSpace} from './dist/world-space.js';
import {createWorldAdventure} from './dist/world-adventure.js';

assert.equal(spaceStops.length,9);
assert.equal(spaceLessonTotal,36);
assert.equal(spaceQuestions.length,36);
assert.ok(spaceStops.every(s=>s.questions.length===4&&s.story.length===2&&s.fact.length===2&&s.badge.length===2));
assert.equal(new Set(spaceQuestions.map(q=>q.id)).size,36);
assert.equal(new Set(spaceQuestions.map(q=>q.question[0])).size,36,'astronomy questions are not repeated');
assert.ok(spaceStops.some(s=>/Sun|Mặt Trời/.test(s.name.join(' '))));
assert.ok(spaceStops.some(s=>/Stars|ngôi sao/.test(s.name.join(' '))));
assert.ok(spaceStops.some(s=>/Milky Way|Ngân Hà/.test(s.name.join(' '))));
const positions=[0,0,0];
for(const [i,q] of spaceQuestions.entries()){
  assert.equal(q.lesson,i+1);
  assert.ok(q.question.every(v=>v.length>10));
  assert.equal(q.options.length,3);
  assert.ok(q.options.every(o=>o[0]&&o[1]));
  assert.equal(new Set(q.options.map(o=>o[0])).size,3);
  assert.equal(q.correct.length,1);
  assert.deepEqual(q.say,q.options[q.correct[0]]);
  positions[q.correct[0]]++;
}
assert.deepEqual(positions,[12,12,12]);
assert.deepEqual(sanitizeSpaceTrip({completedLessons:-1}),{completedLessons:0});
assert.deepEqual(sanitizeSpaceTrip({completedLessons:100}),{completedLessons:36});
assert.equal(sanitizeJourney({spaceTrip:{completedLessons:17}}).spaceTrip.completedLessons,17);
assert.equal(sanitizeJourney({spaceTrip:{completedLessons:100}}).spaceTrip.completedLessons,36);
let trip={completedLessons:0},q=currentSpaceQuestion(trip),wrong=(q.correct[0]+1)%3,result=answerSpaceQuestion(trip,wrong);
assert.equal(result.correct,false);assert.equal(result.trip.completedLessons,0);assert.ok(result.hint);
for(let lesson=1;lesson<=36;lesson++){
  q=currentSpaceQuestion(trip);assert.equal(q.lesson,lesson);
  result=answerSpaceQuestion(trip,q.correct[0]);assert.equal(result.correct,true);trip=result.trip;
  if(lesson%4===0)assert.ok(result.badge);else assert.equal(result.badge,null);
}
assert.equal(currentSpaceQuestion(trip),null);
assert.equal(answerSpaceQuestion(trip,0).trip.completedLessons,36);

const {window}=parseHTML('<html><body><div id="world-panel" hidden></div><div id="world-adventure-bar"></div></body></html>');
const speech=[];window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}};window.speechSynthesis={cancel(){},getVoices:()=>[],speak:u=>speech.push(u.text)};
Object.assign(globalThis,{window,document:window.document});
const savedSpace=[];let uiTrip={completedLessons:0};
const space=createWorldSpace({progress:()=>uiTrip,journey:()=>({forestCamp:{completedNights:5}}),save:x=>{uiTrip=x;savedSpace.push(x)},music:{hold(){}}});
const $=selector=>document.querySelector(selector);space.render();
assert.equal(document.querySelectorAll('.space-stop').length,9);
assert.equal(document.querySelectorAll('.space-options button').length,3);
space.action('world-space-listen');assert.equal(speech[0],spaceQuestions[0].question[0]);
space.action('world-space-answer',{dataset:{index:String(wrong)}});assert.equal(uiTrip.completedLessons,0);assert.match($('.space-feedback').textContent,/thử lại/);
space.action('world-space-answer',{dataset:{index:String(spaceQuestions[0].correct[0])}});assert.equal(uiTrip.completedLessons,1);assert.match($('#world-panel').textContent,/BÀI 2 \/ 36/);
uiTrip={completedLessons:35};space.render();q=currentSpaceQuestion(uiTrip);space.action('world-space-answer',{dataset:{index:String(q.correct[0])}});assert.equal(uiTrip.completedLessons,36);assert.match($('.space-finished').textContent,/đủ 9 huy hiệu/);
space.leave();

// Squad profile, role and per-companion equipment retain the current coin/level rules.
assert.equal(teamMembers.length,5);
assert.ok(worldGoods.filter(g=>g.slot==='team-gear').length>=5);
const missions=Object.fromEntries(Object.keys(placeDialogues).map(id=>[id,{round:0,count:1}]));
let crew=sanitizeAdventure({missions,teamProfiles:{luna:{name:'Luna Star',role:'Map captain',skill:'guide'}}});
assert.equal(crew.teamProfiles.luna.name,'Luna Star');
const rawEdit=editTeamProfile(crew,'luna',{name:'  Nova  ',role:'Star finder',skill:'nature'});assert.equal(rawEdit.teamProfiles.luna.name,'Nova');assert.equal(rawEdit.teamProfiles.luna.skill,'nature');
crew=editTeamProfile(rawEdit,'luna',{name:'x'.repeat(40),role:'y'.repeat(60),skill:'invalid'});assert.equal(crew.teamProfiles.luna.name.length,18);assert.equal(crew.teamProfiles.luna.role.length,34);assert.equal(crew.teamProfiles.luna.skill,'nature');
assert.equal(equipTeamGood(crew,'luna','team-telescope').teamProfiles.luna.gear,null,'unbought gear cannot be equipped');
const purchased=buyWorldGood(sanitizeAdventure({missions}),'team-telescope');assert.equal(purchased.bought,true);assert.ok(adventureTotals(purchased.state).coins>=0);
crew=equipTeamGood(purchased.state,'luna','team-telescope');assert.equal(crew.teamProfiles.luna.gear,'team-telescope');assert.match(buddySVG('luna',crew.teamProfiles.luna),/🔭/);
const restored=sanitizeAdventure(JSON.parse(JSON.stringify(crew)));assert.deepEqual(restored.teamProfiles,crew.teamProfiles);

// Render and save the editable squad; Bông is always introduced as the group leader.
const allFriends=teamMembers.map(t=>t.id),fullJourney={friends:allFriends,supplies:journeyDiscoveries.filter(d=>d.kind==='supply').map(d=>d.id),completed:journeyQuests.map(q=>q.id),forestCamp:{completedNights:0},spaceTrip:{completedLessons:0}};
let adventureState=crew;
const adventure=createWorldAdventure({escapeHTML:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),state:()=>adventureState,save:next=>{adventureState=next},journey:()=>fullJourney,biome:()=> 'city',talks:()=>({}),music:{hold(){}},toast(){},open(){}});
adventure.show('team');assert.match($('#world-panel').textContent,/Bông dẫn dắt tiểu đội/);assert.equal(document.querySelectorAll('.world-team-card').length,5);
$('#world-panel [data-team-name="luna"]').setAttribute('value','Luna Nova');$('#world-panel [data-team-role="luna"]').setAttribute('value','Star guide');$('#world-panel [data-team-skill="luna"] option[value="guide"]').setAttribute('selected','');
adventure.action('world-team-save',$('#world-panel [data-action="world-team-save"][data-buddy="luna"]'));
assert.equal(adventureState.teamProfiles.luna.name,'Luna Nova');assert.equal(adventureState.teamProfiles.luna.role,'Star guide');
adventureState=purchased.state;adventure.show('team');$('#world-panel [data-team-gear="luna"] option[value="team-telescope"]').setAttribute('selected','');
adventure.action('world-team-equip',$('#world-panel [data-action="world-team-equip"][data-buddy="luna"]'));
assert.equal(adventureState.teamProfiles.luna.gear,'team-telescope');assert.match($('#world-panel .world-team-card').innerHTML,/🔭/);
assert.match(adventure.barHTML(),/VŨ TRỤ & CÁC VÌ SAO/);assert.match(adventure.barHTML(),/Tiểu đội · 5\/5/);

console.log('PASS: nine bilingual astronomy destinations, 36 distinct A1/A2 questions, balanced keys, retry-safe progress and nine badges; Bông-led five-friend roster with editable names, roles, team skills, coin-bought personal gear, saved inventory and visible companion equipment. DOM/TTS simulated.');
