import {parseHTML} from 'linkedom';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const {window}=parseHTML('<html><body><section id="sky"></section></body></html>');
let data={};
Object.assign(globalThis,{window,document:window.document,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},location:{pathname:'/city/'},history:{replaceState(){}}});
const ctx=new Proxy({measureText:t=>({width:t.length*16})},{get:(obj,k)=>obj[k]||(()=>{})});
window.HTMLCanvasElement.prototype.getContext=()=>ctx;
vm.runInThisContext(readFileSync('dist/city/three.min.js','utf8'));
const {race}=await import('./dist/city/race.js');
const {makeAvatar}=await import('./dist/city/city-world.js?v=arcade1');
const group=new THREE.Group(),camera=new THREE.PerspectiveCamera(50,1.6,.1,600);
const w={group,ply:{},player:makeAvatar({gender:'girl'}),refreshCrew(){}};
const $=s=>document.querySelector(s), items=s=>[...document.querySelectorAll(s)];
const run=race(w,{sayEn(){},chime(){},stopSound(){},toast(){}});
let t=0;
const tick=()=>run.update(.05,t+=.05,camera);
function pass(){
 $('#start').click();
 for(let i=0;i<3;i++){
  const read=()=>items('.sample strong').map(n=>n.textContent);
  let target=read();
  $('#memorized').click();
  const pick=()=>items('[data-pick]:not([disabled])');
  if(i===0){
   pick().find(b=>b.querySelector('strong').textContent!==target[0]).click();
   assert.ok($('#memorized'));assert.ok(!$('#go-race'));$('#memorized').click();
  }
  if(i===1)target=target.filter(x=>!read().includes(x));
  for(const v of target)pick().find(b=>b.querySelector('strong').textContent===v).click();
 }
 $('#go-race').click();
}
for(let i=0;i<12;i++){
 assert.equal(items('[data-level]:not([disabled])').length,i+1);
 assert.equal(run.key(' '),false);
 pass();
 for(let frame=0;frame<2400&&!$('#next');frame++){
  tick();
  const cue=$('#cue')?.textContent||'';
  if(!cue.includes('Đến lượt'))continue;
  const type=$('#drive').dataset.action;
  if(type==='jump')run.key(' ');
  else if(type==='duck')run.key('arrowdown');
  else{
   const n=Number($('#places').textContent.split('|')[1].split('/')[0]);
   const lane=cue.includes('trái')?0:cue.includes('giữa')?1:cue.includes('phải')?2:(n*2+i)%3;
   run.key(['leftLane','middleLane','rightLane'][lane]);
  }
 }
 assert.ok($('#next'),'Finish '+i+' '+$('#cue').textContent);
 assert.match($('.racecard').textContent,/· 0 lần thử lại/);
 $('#again').click();assert.ok($('#start'));assert.ok(!$('#go-race'));
 if(i<11)items('[data-level]')[i+1].click();
}
run.exit();
assert.equal(group.children.length,0);
console.log('12 gated races passed with one-tap jumps, assisted steering, retries and unlocks');
