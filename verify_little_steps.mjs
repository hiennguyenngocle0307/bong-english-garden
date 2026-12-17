// DOM and saved-data regression for the guided route, independent of device audio.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parseHTML} from 'linkedom';
import {chooseUnit,tenMinutes} from './dist/ten-minutes.js';
import {day,ready,unlocked} from './dist/day-pass.js';
const {units}=JSON.parse(await readFile('dist/content.json','utf8'));
assert.equal(units.length,60);
const {window}=parseHTML('<main id="main"></main>');
const document=window.document;
window.scrollTo=()=>{};
const data=new Map();
Object.assign(globalThis,{window,document,localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}});
const get=s=>document.querySelector(s);
const click=s=>{const el=get(s);assert(el&&!el.hidden&&!el.disabled,s);el.onclick()};
assert.equal(chooseUnit(units,{},id=>id===units[0].id,units[0]),units[1]);
assert.equal(chooseUnit(units,{current:units[5].id},()=>false,units[0]),units[5]);
for(const u of units){
 data.clear();
 const old={completed:['previous'],notes:'kept'};
 const audio=[],results=[];
 const lesson=tenMinutes({units:()=>units,state:old,mom:{studied:()=>false},nextTopic:()=>u,escapeHTML:String,stopAudio:()=>{},play:src=>audio.push(src),toast:assert.fail,completeUnit:(...args)=>results.push(args)});
 for(let n=0;n<5;n++){
  lesson.paint();
  assert(get('#bm-next').hidden);
  click('#bm-say');click('#bm-next');
 }
 assert.equal(day().unit,u.id);
 assert.deepEqual(audio,[...u.words.map(w=>w.audio),u.exampleAudio]);
 for(let n=0;n<5;n++){
  lesson.paint();
  assert.equal(day().mini.q,n);
  if(n===0){
   click('[data-pick="1"]');
   lesson.paint();
   assert.equal(day().mini.q,0);
  }
  click(`[data-pick="${n===4?u.answer:n}"]`);
  click('#bm-next');
 }
 assert(ready(day())&&!unlocked());
 assert.deepEqual(results,[[u.id,4,5]]);
 assert.deepEqual(old,{completed:['previous'],notes:'kept'});
 assert.deepEqual(JSON.parse(data.get('bong-revisit-v1')),[{id:u.id,index:0}]);
}
console.log('PASS: 60 guided units, audio references, resume, retry, first-attempt score and memory gate.');
