import {parseHTML} from 'linkedom';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {academy} from './dist/city/academy.js';
import {people,eras} from './dist/city/past.js';
import {pictures,asset,association,two} from './dist/city/mnemonics.js';
import {sum,labs} from './dist/city/lessons-lab.js';
import {chooseParty,followers,available,crew} from './dist/city/crew.js?v=chronos1';
import {loadState,saveState} from './dist/city/city-data.js?v=chronos1';
const saved={};
globalThis.localStorage={getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v};
assert.equal(new Set(pictures.map((_,i)=>asset(i))).size,100);
for(const [i] of pictures.entries()){
 assert.match(readFileSync('dist/city/'+asset(i),'utf8'),/<svg/);
 assert.doesNotMatch(association(i,i),/undefined/);
}
for(const [file] of people)assert.ok(readFileSync('dist/city/cards/'+file).length>10000);
for(let grade=1;grade<=5;grade++)for(let step=0;step<100;step++){
 const [,en,,answer,b,c]=sum(grade,step);
 const [x,y]=en.match(/\d+/g).map(Number);
 const value=grade<3?(step%2?x-y:x+y):grade===3?(step%2?x/y:x*y):grade===4?(step%2?2*(x+y):x*y):x*y/100;
 assert.equal(answer,String(value));assert.equal(new Set([answer,b,c]).size,3);
}
const {document}=parseHTML('<html><body><section></section></body></html>');
const panel=document.querySelector('section');
const lessons={open:html=>panel.innerHTML=html,close:()=>panel.innerHTML=''};
const all=sel=>[...panel.querySelectorAll(sel)],one=sel=>panel.querySelector(sel);
const click=k=>one('[data-a="'+k+'"]').click();
const pick=s=>all('[data-a]').find(b=>b.textContent===s).click();
let mission;
const state=loadState();
const open=()=>academy({world:{refreshCrew(){}},panel,lessons,profile:{name:'Bông'},state,say(){},chime(){},launch:m=>mission=m});
let app=open();
app.team();app.home();click('topic6');
assert.equal(all('.block-person').length,people.length);
for(const name of [...crew.map(c=>c[0]),...people.map(p=>p[0].split('.')[0])]){
 assert.equal(readFileSync('dist/city/cards/block-'+name+'.webp').toString('ascii',8,12),'WEBP');
}
click('person0');assert.ok(one('details .portrait'));

const progress=()=>JSON.parse(saved['city-academy-v1']);
app.home();click('topic2');
for(let i=0;i<10;i++){
 click('set'+i);
 assert.deepEqual(all('.numbercards img').map(img=>img.getAttribute('src')),Array.from({length:10},(_,k)=>asset(i*10+k)));
}
click('chain');
const sequence=all('.pick button').map(b=>b.textContent);
click('recall');for(const label of sequence)pick(label);
assert.ok(one('[data-a=next]'));click('cards');
click('match');
for(let i=0;i<10;i++){
 const num=Number(one('.bigpic').textContent);
 if(!i)all('.pick button').find(b=>b.dataset.a!=='p'+num).click();
 click('p'+num);
}
assert.equal(progress().missed.length,1);
click('cards');click('retry');click('p'+progress().missed[0]);
assert.equal(progress().known.length,10);
click('cards');click('reverse');
for(let i=0;i<10;i++)pick(two(pictures.findIndex(([,v])=>v===one('.bigpic img').getAttribute('alt'))));
assert.equal(progress().known.length,10);
for(const [topic,items] of [[4,labs.bio],[5,labs.science],[7,labs.invent]]){
 app.home();click('topic'+topic);
 for(let i=0;i<items.length;i++){
  const [,en,,answer,,,reason]=items.find(([,en])=>one('h3').textContent.endsWith(en));
  pick(answer);assert.ok(panel.textContent.includes(reason),en);click('next');
 }
 assert.ok(panel.textContent.includes(items.length+'/'+items.length));
}
for(const [i,[,title,,answer,wrong]] of eras.entries()){
 app.past();click('era'+i);mission=null;pick(wrong);assert.equal(mission,null);
 pick(answer);assert.equal(mission.title,title);mission.back();
 assert.equal(progress().past.length,i);
 click('era'+i);pick(answer);mission.win();mission.back();
 if(i>=5){click('interview');click('ask');assert.ok(panel.textContent.includes(people[[0,3,4][i-5]][5]));click('back')}
}
app=open();app.past();assert.equal(all('.timeline b').filter(n=>n.textContent.includes('✓')).length,8);
chooseParty([]);assert.equal(followers().length,0);
chooseParty(['coral','pearl','nana']);assert.deepEqual(followers().map(c=>c[0]),['nana']);
for(const [id,answer] of [['coral','Animals'],['pearl','Dolphin']]){
 assert.ok(!available(id));app.meet(id);pick(answer);click('join');assert.ok(available(id));
}
assert.equal(followers().length,3);
chooseParty(crew.map(v=>v[0]));assert.equal(followers().length,6);
state.look.pet='pet_fox';state.look.petName='Mít';saveState(state);
assert.equal(loadState().look.petName,'Mít');
console.log('100 images, recall and retries, 500 maths problems, science rounds, history, interviews and companion permissions passed');
