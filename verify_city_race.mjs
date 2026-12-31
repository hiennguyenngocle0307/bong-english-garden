import {parseHTML} from 'linkedom';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const {window}=parseHTML('<html><body><section id="sky"></section></body></html>');
let data={};
Object.assign(globalThis,{window,document:window.document,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},location:{pathname:'/city/'},history:{replaceState(){}}});
const ctx=new Proxy({measureText:t=>({width:t.length*16}),createLinearGradient:()=>({addColorStop(){}})},{get:(obj,k)=>obj[k]||(()=>{})});
window.HTMLCanvasElement.prototype.getContext=()=>ctx;
vm.runInThisContext(readFileSync('dist/city/three.min.js','utf8'));
const {race}=await import('./dist/city/race.js');
const {makeAvatar}=await import('./dist/city/city-world.js?v=passport1');
const group=new THREE.Group(),camera=new THREE.PerspectiveCamera(50,1.6,.1,600);
const scene=new THREE.Scene(), sky=new THREE.Group(), fog=new THREE.Fog(0xffffff,90,260);
scene.add(group,sky);scene.fog=fog;
const w={group,scene,sky,ply:{},player:makeAvatar({gender:'girl'}),refreshCrew(){}};
const $=s=>document.querySelector(s), items=s=>[...document.querySelectorAll(s)];
let run=race(w,{sayEn(){},chime(){},stopSound(){},toast(){}});
let t=0;
const tick=()=>run.update(.05,t+=.05,camera);
function pass(course){
 $('#start').click();
 if(course!==undefined)assert.ok($('.memory b').textContent.startsWith('VÒNG '+(course+1)+' ·'));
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
const {stories}=await import('./dist/city/lanterns.js');
for(let i=0;i<34;i++){
 assert.equal(items('[data-level]:not([disabled])').length,i+1);
 assert.equal(run.key(' '),false);
 pass(i);
 let gates=0;
 for(let frame=0;frame<2400&&!$('#next');frame++){
  tick();
  if($('#recall')){
    gates++;
    const words=items('[data-listen]').map(b=>b.dataset.listen);
    $('#recall').click();
    items('[data-answer]').find(b=>b.dataset.answer!==words[0]).click();
    $('#hint').click();assert.ok($('.gate'));
    for(const word of words)items('[data-answer]').find(b=>b.dataset.answer===word).click();
    assert.ok(!$('.gate'));continue;
  }
  const cue=$('#cue')?.textContent||'';
  if(!cue.includes('Đến lượt'))continue;
  const type=$('#drive').dataset.action;
  if(i===12&&cue.includes('bậc')&&!$('#lift').disabled&&$('#lift').textContent.includes('×2'))$('#lift').click();
  else if(type==='jump')run.key(' ');
  else if(type==='duck')run.key('arrowdown');
  else{
   const n=Number($('#places').textContent.split('|')[1].split('/')[0]);
   const lane=cue.includes('trái')?0:cue.includes('giữa')?1:cue.includes('phải')?2:(n*2+i)%3;
   run.key(['leftLane','middleLane','rightLane'][lane]);
  }
 }
 assert.ok($('#next'),'Finish '+i+' '+$('#cue').textContent);
 assert.equal(gates,i<12?1:i<18?2:3);
 assert.match($('.racecard').textContent,/· 0 lần thử lại/);
 $('#again').click();assert.ok($('#start'));assert.ok(!$('#go-race'));
 if(i<33)items('[data-level]')[i+1].click();
}
run.exit();
 assert.equal(sky.visible,true);
 assert.equal(scene.fog,fog);
assert.equal(sky.visible,true);
assert.equal(scene.fog,fog);
assert.equal(group.children.length,0);
console.log('34 gated races passed with one-tap jumps, assisted steering, retries and unlocks');

const {tiltControl}=await import('./dist/city/tilt.js');
const moves=[],button=document.createElement('button');
const sensor=tiltControl(k=>moves.push(k),()=>{});
window.DeviceOrientationEvent={requestPermission:async()=>'denied'};
await sensor.enable(button);
assert.notEqual(button.getAttribute('aria-pressed'),'true');
window.DeviceOrientationEvent.requestPermission=async()=>'granted';
await sensor.enable(button);
function motion(gamma,beta){
 window.dispatchEvent(Object.assign(new window.Event('deviceorientation'),{gamma,beta}));
}
motion(5,0);motion(18,0);motion(17,0);motion(5,0);motion(-10,0);
window.orientation=90;motion(0,2);motion(0,16);
sensor.stop();motion(0,-15);
assert.deepEqual(moves,['rightLane','middleLane','leftLane','rightLane']);
console.log('Tilt permission, calibration, rotation, hysteresis and cleanup passed');

const {eras}=await import('./dist/city/past.js?v=joy1');
const records=data['bong-family-race-v1'];
const {course,lands}=await import('./dist/city/dream-routes.js');
for(const past of [false,true,'dream'])
for(const [i,[,title,word,theme]] of (past==='dream'?lands:past?eras.map(([d,t,,,,w,th])=>[d,t,w,th]):stories).entries()){
 let won=false,returned=false;
 run=race(w,{sayEn(){},stopSound(){},chime(){},toast(){},mission:{past:past===true,index:i,title,word,theme,...(past==='dream'?course(i):{}),win(){won=true},back(){returned=true}}});
 assert.equal(items('[data-level]').length,0);
 if(past==='dream'){assert.equal(sky.visible,false);assert.notEqual(scene.fog,fog);}
 pass(i);
 let gates=0;
 for(let frame=0;frame<2400&&!$('#next');frame++){
  tick();
  if($('#recall')){
    gates++;
    const words=items('[data-listen]').map(b=>b.dataset.listen);
    $('#recall').click();
    items('[data-answer]').find(b=>b.dataset.answer!==words[0]).click();
    $('#hint').click();assert.ok($('.gate'));
    for(const word of words)items('[data-answer]').find(b=>b.dataset.answer===word).click();
    assert.ok(!$('.gate'));continue;
  }
  const cue=$('#cue')?.textContent||'';
  if(!cue.includes('Đến lượt'))continue;
  const type=$('#drive').dataset.action;
  if(i===12&&cue.includes('bậc')&&!$('#lift').disabled&&$('#lift').textContent.includes('×2'))$('#lift').click();
  else if(type==='jump')run.key(' ');
  else if(type==='duck')run.key('arrowdown');
  else{
   const n=Number($('#places').textContent.split('|')[1].split('/')[0]);
   const lane=cue.includes('trái')?0:cue.includes('giữa')?1:cue.includes('phải')?2:(n*2+i)%3;
   run.key(['leftLane','middleLane','rightLane'][lane]);
  }
 }
 assert.ok($('#next'),'Finish '+i+' '+$('#cue').textContent);
 assert.equal(gates,i<4?1:2);

 assert.ok(won);$('#next').click();assert.ok(returned);assert.equal(data['bong-family-race-v1'],records);
}
console.log('8 story routes, 8 historical routes, 10 island routes, return to city and preservation of race records passed');
