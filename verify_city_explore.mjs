import {stories,journal} from './dist/city/lanterns.js';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {explorer} from './dist/city/explore.js';
const {document}=parseHTML('<html><body><section id="panel"></section></body></html>');
const panel=document.querySelector('#panel'),saved={};
Object.assign(globalThis,{document,localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v}});
let mission;
const world={refreshCrew(){},districts:{nearest(){return {index:world.at}},visit(i){world.at=i},showSite(i){world.built=i},celebrate(){}},cheer(){}};
const lessons={open(html){panel.innerHTML=html},close(){panel.innerHTML=''}};
const visit=()=>explorer(world,lessons,()=>{},()=>{},()=>{},m=>mission=m);
const trip=visit();
const all=sel=>[...panel.querySelectorAll(sel)];
const click=k=>panel.querySelector(`[data-trip="${k}"]`).click();
for(let i=0;i<8;i++){
 trip.map();click('go'+i);assert.equal(world.at,i);
 assert.equal(world.festival.friends[i],false);
 if([1,3,5].includes(i)){
   trip.enter(i,'invite');click('invite-ok');
   assert.equal(Object.keys(JSON.parse(saved['city-crew-v1'])).length,[1,3,5].indexOf(i)+1);
 }
 trip.enter(i,'story'); click('friend');assert.equal(world.festival.friends[i],true);
 click('play');
 if(i===0||i===5){
   click('pay');assert.ok(panel.textContent.includes('hai món'));
   const list=panel.querySelector('[data-trip=order]').textContent;
   for(const b of all('[data-item]')){
     const word=b.childNodes[1].textContent.split(' ')[0];
     if(list.split(/\W+/).includes(word))panel.querySelector(`[data-item="${b.dataset.item}"]`).click();
   }
   const price=Number(panel.querySelector('[data-trip=pay]').textContent.match(/\d+/)[0]);
   click('pay');click('coin'+(11-price));assert.ok(panel.textContent.includes('trừ'));
   click('coin'+(10-price));assert.ok(panel.textContent.includes('mua đủ'));
 }else{
   for(let n=0;n<4;n++){
     for(const b of all('.places button')){b.click();if(!b.disabled)break}
   }
   assert.ok(panel.textContent.includes('bốn hình'));
 }
 click('safety');
 for(let n=0;n<2;n++){
   const opts=all('.choices button');assert.equal(opts.length,2);
   opts[0].click();if(opts[0].disabled)opts[1].click();
   assert.ok(panel.textContent.includes('đúng rồi'));click('listen');
   if(n===0)click('second');
 }
 trip.resume();assert.equal(world.festival.step,3);
 const options=all('[data-trip=guess]');
 options.find(b=>b.textContent!==stories[i][2]).click();assert.equal(world.festival.step,3);
 options.find(b=>b.textContent===stories[i][2]).click();
 click('hop');mission.back();assert.equal(world.festival.step,4);
 click('hop');mission.win();mission.back();click('rose');
 assert.equal(world.built,i);
 assert.equal(journal(()=>{}).data.builds.length,i+1);
 trip.map();assert.ok(panel.textContent.includes((i+1)*3+'/24'));
}
assert.equal(JSON.parse(saved['bong-outer-city-v1']).length,24);
console.log('8 districts, 2 shopping and change rounds, 6 games, 16 safety decisions and 24 stamps passed');
