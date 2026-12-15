import {parseHTML} from 'linkedom';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createMomLessons} from './dist/mom-lessons.js';
import {MOM_PROGRAMS} from './dist/mom-lessons-data.js?v=mom-20261207-r1';
import {reviewCards,reviewGroups} from './dist/mom-review.js';
import {observe,planned,skills,equivalent} from './dist/mastery.js';
import {places} from './dist/learning-worlds.js';
const {window}=parseHTML('<html><body><main id="main"></main></body></html>');
Object.assign(globalThis,{window,document:window.document,location:{hash:''}});
window.scrollTo=()=>{};
const load=file=>JSON.parse(readFileSync('dist/'+file+'.json','utf8'));
const state={},mom=createMomLessons({state,save(){},toast(){},escapeHTML:String});
mom.configure(load('content').units,load('everybody-lessons').lessons,load('movers-book-lessons').units);
const f=mom.family, go=(id)=>f.render(id);
const get=k=>document.querySelector('[data-cp="'+k+'"]');
function click(k){assert.ok(get(k),k+' not found');get(k).click()}
const units=MOM_PROGRAMS.flatMap(p=>p.units);
for(const u of units){
 const deck=reviewCards(u);
 assert.ok(deck.some(x=>x.kind==='word'),u.id+' missing word');
 assert.ok(deck.some(x=>x.kind==='sentence'),u.id+' missing sentence');
 go('guide~'+u.id);assert.ok(get('next'));
 assert.ok(!document.querySelector('#main').textContent.includes('undefined'),u.id);
}
for(const g of MOM_PROGRAMS.flatMap(reviewGroups)){
 go('plan~'+g.id);assert.ok(get('time2'));click('time2');
 assert.ok(state.cpSession.tasks.length===6);
}
for(const k of Object.keys(skills)){
 go('plan~mom-starters-u1-l3');click(k);assert.equal(state.cpSession.tasks[0].skill,k);
 click('hint');go('resume');click('model');assert.ok(!get('rate2'));click('rate0');
 assert.equal(state.masteryLog[0].skill,k);assert.equal(state.masteryLog[0].mark,0);
 click('skip');assert.equal(state.cpSession.tasks.length,3);
}
go('plan');click('say');click('hint');click('reveal');assert.ok(!get('rate2'));click('rate1');
for(const [i,place] of places.entries()){
 go('place~'+i);click('pick'+(place[8]+1)%3);assert.ok(!get('reveal'));
 click('pick'+place[8]);click('reveal');click('rate3');
 assert.ok(state.cpTrips[state.cpCurrent].includes(i));
}
go('report');assert.ok(document.querySelector('#cp-items').textContent.includes('Nhập vai'));
const s={},c={key:'word-cat',en:'cat'};
const mark=(k,n,d,place='home')=>observe(s,'u',c,k,n,place,'mom',d);
const row=mark('recall',2,1);mark('recall',2,1);assert.equal(row.track.recall.due,2);
mark('spell',1,1);mark('recall',2,2);assert.deepEqual(planned(s,2).map(x=>x.skill),['spell']);
mark('quick',3,2);assert.equal(row.best,7);mark('role',3,3,'town');assert.equal(row.best,8);
assert.equal(row.track.recall.due,5);mark('recall',1,5);assert.equal(row.track.recall.due,6);
assert.ok(equivalent('It’s on the TABLE!', 'It is on the table.'));
assert.ok(!equivalent('I want milk','I want juice'));
console.log('Family campus passed',units.length,'lessons,',MOM_PROGRAMS.flatMap(reviewGroups).length,'groups,',Object.keys(skills).length,'skills and 8 locations');


function play(i){go('place~'+i);click('extra')}
const text=()=>document.querySelector('.cp-sheet').textContent;
const lang=()=>document.querySelector('.cp-sheet [lang]').textContent;
function repeat(k,n){for(let j=0;j<n;j++)click(k)}
for(let i=0;i<8;i++){
 play(i);
 if(i===0){
   const qty=lang().match(/\d+/g).map(Number);qty.forEach((x,k)=>repeat('item'+k,x));click('ok');
   const [,cash,price]=text().match(/Ông đưa (\d+) xu. Hóa đơn (\d+)/);
   repeat('item0',cash-price);click('ok');
 }else if(i===1){
   const cost=Number(text().match(/vừa đủ (\d+)/)[1]);
   let left=cost-9;
   if(left%2){click('item1');left-=3}
   repeat('item0',1+left/2);click('item1');click('item2');click('ok');
 }else if(i===2){
   const line=lang();click('s'+['bow','flower','star'].findIndex(v=>line.includes(v)));
   click('c'+['red','blue','green'].findIndex(v=>line.includes(v)));click('check');
 }else if(i===3||i===4){
   const colors=lang().replace('.','').split(', ');click('ready');
   colors.forEach(c=>click('x'+(i===3?['Straw','Sticks','Bricks']:['Red','Yellow','Purple','Pink']).indexOf(c)));
 }else if(i===5){
   for(const k of ['charge','drive','drive','charge','drive','drive','charge','drive'])click(k);
 }else if(i===6){
   const capital=document.querySelector('.cp-clue').textContent.split(' · ')[1];click('hide');
   click('capital'+Array.from({length:6},(_,i)=>i).find(i=>get('capital'+i).textContent===capital));
 }else{
   const line=lang();click('hide');
   for(let j=0;j<3;j++)click('opt'+[0,1,2].find(k=>line.includes(get('opt'+k).textContent)));
 }
 assert.equal(state.cpGames[i],1);
}
console.log('All eight playable workshops passed.');
