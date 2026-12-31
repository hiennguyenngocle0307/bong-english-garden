import {lands,decor,dreamSkies} from './dream-routes.js';
import {tiltControl} from './tilt.js';
import {pastScenery,eras} from './past.js?v=joy1';
import {checkpoint,quizGate} from './checkpoint.js?v=study-world1';
import {outfit,followers} from './crew.js?v=joy1';
import {islandStage,driveControls,makePet} from './race-islands.js?v=lantern1';
import {makeAvatar,animateAvatar,releaseAvatar,labelSprite,roundedBox,canvasTex} from './city-world.js?v=lantern1';

// J hurdle, D duck, W wall, L/R/C lane, K spelling, P colour.
export const courses=[
 ['Đồi thạch','JJJJJ','HOP'],['Ngã rẽ','LJRJCL','RUN'],['Cầu vồng','PJPLJPR','RED'],
 ['Đường hầm','DJDLJDR','LOW'],['Phố bàn phím','KJKDKJL','CAT'],['Ga tàu','LKDKJRKDP','BUS'],
 ['Tháp gạch','JWJWLRW','UP'],['Cảng kẹo','PKWKLKJDK','BOAT'],['Vườn hoa','KDWKPKRKW','ROSE'],
 ['Đảo sao','WKDLKJPKRWK','STAR'],['Đồi gió','KLWKPDRKWKJDK','CLOUD'],['Cúp gia đình','JKWPKDLKWKRKWDK','FAMILY'],
 ['Bếp bánh','WJKLKDWKPKJR','MILK'],['Rừng trúc','KWRKDLKJWPKK','PANDA'],
 ['Nhà đồng hồ','WLKJKRWKDKPKW','CLOCK'],['Vịnh san hô','KDWKJLPKWKRWKJ','WHALE'],
 ['Hội diều','WJKWPKLDKWKJWRW','KITE'],['Đèo băng','WKLKDWKPWRKJWKKW','GLOVES'],
 ['Phố đèn lồng','KWKDLKWPKJWRKWDKW','DRAGON'],['Ốc đảo','WPKWKLJKDWKRWKPWJW','CAMEL'],
 ['Trạm sao','KWWKLKDWPKWJKRWKWDW','PLANET'],['Đỉnh vinh quang','WKWKPDKWKLWWKJRKWPDW','SHIELD'],
 ...[
 ['Thành phố diều','WIND','WPLDCRJ'],['Suối đom đóm','GLOW','JRWCDLP'],
 ['Cổng hoa anh đào','BLOOM','LWCPDWR'],['Phố đèn giấy','PAPER','WDRWJCL'],
 ['Bến thuyền rồng','RIVER','PWLCRWD'],['Cầu băng pha lê','CRYSTAL','LDWPCRW'],
 ['Đài thiên văn','COMET','RWCWDLJ'],['Rừng nấm phát sáng','FOREST','WDPJWRL'],
 ['Trạm nghiên cứu','SCIENCE','CWLDPWR'],['Lễ hội gia đình','TOGETHER','WJPWCLDR']
 ].map(([title,word,path],i)=>[title,[...word].map((_,j)=>'K'+path.slice(j,j+2)+'W').join('')+path.slice(0,3+Math.floor(i/2)),word]),
 ['Suối đèn vàng','JKWLKDJWPWKRK','LAMP'],
 ['Đường rùa về hội','WKLJWKDRKWPKJKWK','TURTLE']
];
const colors=[0xff496a,0x338bff,0xffbb22], names=['Red','Blue','Yellow'];
const worlds=['Thung lũng Slime','Phố Phím Đàn','Xứ Gạch Màu','Đảo Cầu Vồng','Thung lũng Ngọc','Miền Mây','Thiên Cung','Tháp Sao','Vườn Nhật','Bến Ngọc','Đảo Ánh Sáng'];
const store='bong-family-race-v1';
const lane=i=>(1-i)*4;
export function race(w,{sayEn,stopSound,chime,toast,mission,festival,pastLab,dreams,onFinish}){
 const land=mission?.land, dream=land!=null;
 const root=document.querySelector('#sky'),saved={...w.ply},track=new THREE.Group();
 const citySky=w.sky, cityFog=w.scene.fog;
 const raceSky=dream ? new THREE.Mesh(new THREE.SphereGeometry(360,32,20),new THREE.MeshBasicMaterial({
   map:canvasTex(4,256,(g,width,height)=>{
     const gradient=g.createLinearGradient(0,0,0,height);
     dreamSkies[land].forEach((color,index)=>gradient.addColorStop([.28,.54,.77][index],color));
     g.fillStyle=gradient;g.fillRect(0,0,width,height);
   }),side:THREE.BackSide,fog:false,depthWrite:false
 })) : null;
 if(raceSky){
   citySky.visible=false;
   raceSky.position.set(0,25,-75);w.scene.add(raceSky);
   w.scene.fog=new THREE.Fog(new THREE.Color(dreamSkies[land][1]).convertSRGBToLinear(),63,151);
 }
 const hidden=w.group.children.filter(o=>o.visible&&o!==w.player&&o!==w.sky);
 hidden.forEach(o=>o.visible=false);
 track.position.set(0,24,-75);w.group.add(track);
 const shapes=[new THREE.BoxGeometry(),new THREE.SphereGeometry(1,24,16),new THREE.CylinderGeometry(1,1,1,24),roundedBox(1,1,1,.09,1)];
 const mats=new Map(), signs=new Map();
 function block(x,y,z,a,b,c,color,type=0){
   if(!mats.has(color))mats.set(color,new THREE.MeshStandardMaterial({color:new THREE.Color(color).convertSRGBToLinear()}));
   const mesh=new THREE.Mesh(shapes[type],mats.get(color));
   mesh.position.set(x,y,z);mesh.scale.set(a,b,c);mesh.receiveShadow=true;track.add(mesh);return mesh;
 }
 function sign(text,x,y,z){
   if(!signs.has(text))signs.set(text,labelSprite([text],{size:1.65}));
   const obj=signs.get(text).clone();obj.position.set(x,y,z);track.add(obj);
 }
 const tilt=tiltControl(key,toast);
 let petIndex=0,pet,climb,charges,auto,doors;
 try{petIndex=Number(localStorage.getItem('wall-pet'))||0}catch{}
 function choosePet(n){
   if(pet)track.remove(pet.animal);
   petIndex=n;
   pet=n>=0&&n<4?makePet(track,block,n):null;
   if(pet)pet.animal.scale.setScalar(.45);
 }
 let guide,stuck=0,rings=[],flares=[],ringsWon=0;
 let rescued=0,team=[],stages=[],queued='',arc=null,assist=true;
 function clearTeam(){
   for(const r of team){track.remove(r.av);r.tag.material.map.dispose();releaseAvatar(r.av)}
 }
 function refreshCrew(){
   clearTeam();
   team=followers().map(([id,name],i)=>{
     const av=makeAvatar(outfit(id),{shadow:false});
     av.scale.setScalar(id==='nana' ? .56 : id==='sua' ? .78 : i>=3 ? .87 : 1);
     const tag=labelSprite([name],{size:.91});tag.position.y=4.65;av.add(tag);
     return {id,name,av,tag,x:[8,-8,-11,8,-8,-11][i]};
   });
   load(mission?.index??level??Math.min(records.length,courses.length-1));
 }
 let records=[];
 try{const a=JSON.parse(localStorage.getItem(store));if(Array.isArray(a))records=a.slice(0,courses.length).filter(r=>r&&r.time>0&&[1,2,3].includes(r.stars))}catch{}
 let coins,earned,level,phase,obstacles,finish,speed,time,passed,errors,combo,boost,position,target,height,vy,duck,second,hold,lastRank,rank,help,notice;
 const $=s=>root.querySelector(s);
 document.body.classList.add('hopping','racing');root.hidden=false;
 function load(i){
   tilt.stop();climb=null;charges=2;auto=false;doors=0;stopSound();track.clear();choosePet(petIndex);level=i;phase='ready';queued='';arc=null;stages=[];rescued=0;
   const [title,path,word]=mission?[mission.title,'',mission.word]:courses[i],zone=mission?i%4:Math.min(worlds.length-1,Math.floor(i/3));
   const memoryLevel=mission?Math.min(21,i*3):level;
   const route=mission?((mission.road||'JW')+[...word].map((_,k)=>'K'+(k<i?['J','W','D','P'][k%4]:'')).join('')+'W'):path+(i===0?'JJW':i<3?'JLWJ':'JWDCW');
   const routeParts=[...route];
   const gates=mission?(i<4?1:2):i<12?1:i<18?2:3;
   for(let n=gates;n>0;n--)routeParts.splice(Math.floor(route.length*n/(gates+1)),0,'Q');
   const layout=routeParts.join('');
   speed=6.7+Math.min(i,21)*.28;finish=layout.length*20+18;
   time=passed=errors=combo=boost=position=height=vy=duck=hold=0;second=false;target=1;rank=1;lastRank='';
   Object.assign(w.ply,{x:0,z:-75,y:24,vy:0});
   team.forEach((r,n)=>{
     Object.assign(r,{z:n>=3?-5:0,time:null,pace:speed*(.77+((n+i)%3)*.075+Math.random()*.07),wait:0,step:0});
     track.add(r.av);
   });
   if(!mission && i>=32)for(let z=12;z<finish;z+=19){
     for(const side of [-1,1]){
       const x=-1.5+side*13.2;
       block(x,1.24,z,.19,2.52,.19,0x785063);
       block(x,2.85,z,.72,.61,.72,0xffc657,1);
       block(x,3.43,z,.28,.18,.28,0x9c576a,2);
     }
   }
   if(dream)decor(block,sign,land,finish);
   if(mission?.past)pastScenery(block,sign,i,finish);
   const base=dream?lands[land][6]:mission?.past?[0xa25c31,0x18665e,0x156e97,0x975448,0x785046,0x302579,0x713864,0x32779b][i]:[0x146d78,0x433188,0x305aa9,0x733896,0x087268,0x3772bc,0x783061,0x24255e,0xb44872,0x227694,0x503080][zone];
   for(let z=14,n=0;z<finish+60;z+=21,n++){
     const x=(n%2?1:-1)*(23+n%4*5),y=-6+(n%5)*3;
     block(x,y,z,7,2,4,0xfff8fe,1);
     block(x+1,y+1,z,3.5,3,3,0xfff8fe,1);
   }
   block(-1.5,-.85,finish/2,24,1.5,finish+20,base);
   for(const side of [-1,1]){
     const x=-1.5+side*11.82;
     block(x,-.42,finish/2,.34,.2,finish+20,0x664998);
     block(x,-.15,finish/2,.27,.12,finish+20,0xffecb2);
     for(let z=-7;z<finish+8;z+=12)block(x,.05,z,.6,.22,.8,0xffd875,1);
   }
   for(const x of [-13,-9.5,-6,-2,2,6,10])block(x,0,finish/2,.13,.08,finish+20,0xfff6da);
   if(!dream&&!mission?.past)for(let z=30,n=0;z<finish;z+=60,n++)stages.push(islandStage(track,block,sign,z,n+i));
   if(!dream&&!mission?.past)for(let z=-4,n=0;z<=finish;z+=10,n++){
     if(stages.some(s=>Math.abs(s.z-z)<9))continue;
     for(const s of [-1,1]){
       const x=s>0?13:-16,c=colors[(z+4)/10%3];
       if(i>=22&&n%2===0){
         if(zone===8){
           block(x,2,z,.64,7,.64,0x804b64);
           for(const dx of [-1,0,1])block(x+dx*1.6,5-Math.abs(dx),z,2.3,2,2.6,dx?0xff95bd:0xffcedd,1);
         }else if(zone===9){
           for(const dx of [-1,1])block(x+dx,2.5,z,1.4,dx<0?8:6,1.5,dx<0?0x8efbef:0x77c4fd).rotation.z=-dx*.23;
         }else{
           block(x,2,z,.4,6,.4,0xffeec1);
           block(x,5,z,1.9,2.1,1.9,c,1);sign('★',x,5,z-2);
         }
       }else if(zone===0){
         block(x,1,z,2.6,2.3,2.5,0x40efb4,1);
         for(const dx of [-.8,.8])block(x+dx,1.5,z-2.31,.21,.31,.16,0x242253,1);
       }else if(zone===1){
         block(x,1,z,5,2.5,5,0xcbbaff);
         sign(word[((z+4)/10)%word.length],x,1,z-2.6);
       }else{
         block(x,1,z,4,4,5,c);
         for(const d of [-1,1])block(x+d,3.2,z,.66,.5,.66,c,2);
       }
     }
   }
   let letter=0;
   obstacles=Array.from(layout,(kind,j)=>{
     const z=20*(j+1),choice=(j*2+i)%3;
     let dest='LCR'.indexOf(kind),en,vi;
     if(kind==='Q'){
       for(const x of [-6,6]){
         block(x,4,z,1,8,1.5,0x86315f);
         block(x,8,z,1.4,1.4,1.4,0xffcf3d,1);
       }
       block(0,7.7,z,13,.75,1,0xfe993c);
       sign('★ QUIZ ★',0,7.6,z-.65);
       const door=block(0,3.5,z,11.5,7,.6,0x7533b5);
       return {kind,dest,z,door,en:'Memory gate',vi:'Nhớ hình để mở cổng'};
     }else if(kind==='K'||kind==='P'){
       dest=choice;
       const char=kind==='K'?word[letter++]:names[choice];
       if(land===1)block(lane(dest),.04,z-3,3.6,.1,5,0xffdc48);
       const other=Array.from('AEIOUBCD').filter(l=>l!==char);
       for(let n=0;n<3;n++){
         block(lane(n),.12,z,3.85,.2,4,kind==='P'?colors[n]:0xb1a1ff);
         sign(kind==='P'?names[n]:n===dest?char:other.pop(),lane(n),3,z);
       }
       en=kind==='P'?char:char.toLowerCase();vi=kind==='P'?'Chọn màu '+['đỏ','xanh dương','vàng'][dest]:word+' · Chọn chữ '+char;
     }else if(dest>=0){
       en=['Left','Middle','Right'][dest];vi=['Sang trái','Vào giữa','Sang phải'][dest];
       for(let n=0;n<3;n++)if(n!==dest)block(lane(n),2,z,3.85,4,1.4,0xff5064);
       sign('★',lane(dest),2.6,z);
     }else{
       const high=kind==='W',low=kind==='D';
       if(high&&(mission||i>=12)){
         const steps=mission?2+Math.floor(i/3):2+Math.floor((i-12)/3);
         for(let h=1;h<=steps;h++){
           const depth=6/steps,front=z-6+h*depth,paint=[0x794be4,0xff5585,0x00afbb][h%3];
           block(-1.5,h,front,23,h*2,depth,paint);
           block(-1.5,h*2-.15,front-depth/2,23,.25,.1,0xffdc59);
           for(let x=-12;x<=9;x+=3)block(x,h*2+.08,front,.35,.16,.35,paint,2);
         }
         return {kind,z,dest,steps,en:'Climb up',vi:'Bấm Nhảy từng bậc'};
       }
       [en,vi]=high?['Wall jump','Bấm nhảy một lần để leo tường']:low?['Duck','Cúi xuống']:['Jump','Nhảy qua rào'];
       block(-1.5,low?3.4:high?1.85:.75,z,23,low?2.6:high?3.7:1.5,1,low?0xb58aff:high?0x3997ff:0xff703a);
       block(-1.5,low?2.13:high?3.72:1.53,z,23,.14,1.08,0xffed84);
       if(high){
         block(-1.5,1.9,z,23,.14,1.08,0x77fcfb);
         for(let x=-12;x<10;x+=2){
           block(x,3.93,z,.4,.45,.4,0x3997ff,2);
           block(x,1.8,z-.55,.08,3.6,.1,0x1463ce);
         }
       }
       block(0,.04,z-4.5,12,.07,3,0xffdc55);
     }
     return {kind,dest,z,en,vi};
   });
   stuck=0;guide=block(0,.12,0,1.25,.09,4,0xfff145);guide.visible=false;
   earned=0;
   coins=obstacles.map((o,j)=>{
     const x=lane((j+i)%3),z=o.z-10;
     const pet=stages.find(s=>s.z===z);
     if(pet)sign('♥ '+pet.name,x,3.3,z);
     const gem=block(x,1.75,z,.91,.24,.91,0xffbf10,2);
     gem.rotation.x=Math.PI/2;
     return {gem,x,z,pet};
   });
   for(let n=0;n<12;n++)for(let j=0;j<2;j++)block(9-n*2,.05,finish+j*2,2,.1,2,(n+j)%2?0xffffff:0x241d48);
   sign('FINISH',0,5,finish);
   // The ring sits above a legal jump, outside the collision mesh.
   ringsWon=0;flares=[];
   rings=obstacles.filter(o=>o.kind==='J'||o.kind==='W').map((o,n)=>{
     const x=lane((n+i+1)%3), y=o.steps?2*o.steps+2.4:o.kind==='W'?7:4.3;
     const parts=[];
     for(let k=0;k<10;k++){
       const a=k*Math.PI/5;
       const bead=block(x+Math.cos(a)*1.82,y+Math.sin(a)*1.82,o.z,.35,1.16,.35,k%2?0xffcc37:0xfffbd2);
       bead.rotation.z=a;parts.push(bead);
     }
     return {o,x,y,parts};
   });
   for(const side of [-1,1]){
     block(-1.5+side*11.9,.19,finish/2,.3,.38,finish+18,0x50faff);
     for(let z=12;z<finish;z+=40){
       block(-1.5+side*12,2,z,.35,4,.35,0xffe2a9);
       const pennant=block(-1.5+side*13.4,3.4,z,2.8,1.55,.18,side>0?0xff59a5:0x6f4cff);
       flares.push(pennant);
     }
   }
   for(const side of [-1,1])block(side*7,4,finish,1,8,1,0xffcc47);
   block(0,8,finish,15,1,1,0xff60a0);

   root.innerHTML=`<div class="racetop"><button id="back">‹ ${dream?'Trở về':mission?.past?'Dòng thời gian':'Thành phố'}</button><b>${i+1}/${dream?lands.length:mission?8:courses.length} · ${title}</b><button id="pause">Tạm dừng</button></div>
     <div id="raceinfo" hidden><div id="places"></div><progress max="${finish}" value="0"></progress><div id="cue"></div></div>
     <div id="powers" hidden><button id="tilt" aria-pressed="false">📱 Nghiêng</button> <button id="lift">🪽 Trợ lực ×2</button></div>
     <div id="drive" hidden><button id="race-stick" aria-label="Kéo trái, giữa, phải để chọn làn, lên để nhảy, xuống để cúi"><i></i><span>◀　　▶</span></button><button data-move="arrowdown">↓<small>Cúi</small></button><button data-move=" ">↑<small>Nhảy</small></button></div>
     <section class="racecard"><b>ĐẢO CỦA CON · ★ ${records.reduce((s,r)=>s+r.stars,0)}/${courses.length*3}</b>
     <h2>${worlds[zone]} · ${title}</h2>
     <div class="routemap">${courses.map(([label],n)=>`<button data-level="${n}" title="${label}" ${n>records.length?'disabled':''} aria-pressed="${n===i}">${n+1}${records[n]?'★'.repeat(records[n].stars):n>records.length?' 🔒':''}</button>`).join('')}</div>
     <div class="familyline">${team.map(r=>`<span>${r.name}</span>`).join('')}</div>
     <p class="route-intro">${team.length?'Cùng cả đội':'Con thử một mình'} qua ${layout.length} cửa. ${layout.includes('K')?'Ghép từ '+word+'. ':''}Về đích để mở vòng mới.</p>
     <p class="route-how">Nhớ hình, tìm hình thiếu và đánh vần để mở đường đua. Kéo nút tròn để chọn làn.</p>
     <label><input id="assist" type="checkbox" ${assist?'checked':''}> Chờ con trước chướng ngại vật</label>
     <p>Nhảy qua vòng vàng trong làn của con. Hai vòng tặng một trợ lực!</p><div class="race-actions"><button id="start">Thử trí nhớ →</button><button data-act="closet">Bạn &amp; tủ đồ</button>${!mission&&dreams?'<button id="dreams">🌈 10 đảo mới</button>':''}${!mission&&pastLab?'<button id="start-past">⏳ Về quá khứ</button>':''}${!mission&&festival?`<button id="start-festival">🏮 Đêm hội ${w.festival?.builds.length||0}/8</button>`:''}</div>
     <div class="pet-list">Đi cùng con ${['🐰 Thỏ','🦊 Cáo','🐼 Gấu','🐱 Mèo',w.player.userData.pet?'Thú của con':'Tắt'].map((name,n)=>`<button data-pet="${n}" aria-pressed="${n===petIndex}">${name}</button>`).join('')}</div>
     <div class="practice-links">Tập nhảy <a href="?wallhop&island=slime">Slime</a> <a href="?wallhop&island=keys">Phím chữ</a> <a href="?wallhop&island=bricks">Gạch màu</a></div></section>`;
   root.querySelectorAll('[data-pet]').forEach(b=>b.onclick=()=>{
     choosePet(+b.dataset.pet);
     try{localStorage.setItem('wall-pet',String(petIndex))}catch{}
     root.querySelectorAll('[data-pet]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
   });
   const map=$('.routemap');
   if(mission){
     const card=$('.racecard');
     card.querySelector('b').textContent=dream?mission.icon+' '+mission.tip:mission.past?'⏳ '+eras[i][0]:'🏮 ĐÊM HỘI · CHẶNG '+(i+1)+'/8';
     card.querySelector('h2').textContent='Ghép '+word+(dream||mission.past?' · ':' · Nhận đèn xây ')+title;
     map.outerHTML='<p>Chọn chữ theo thứ tự. Bấm Nhảy mỗi bậc. Chỉ cần về đích, con không cần về nhất.</p>';
     card.querySelector('.practice-links').remove();card.querySelector('.route-intro').remove();
   }else{
     const active=map.querySelector('[aria-pressed=true]');
     map.scrollTop=Math.max(0,active.offsetTop-map.offsetTop-40);
   }
   $('#tilt').onclick=()=>tilt.enable($('#tilt'));
   $('#lift').onclick=()=>{
     const o=obstacles[passed];
     if(phase!=='play'||!o||auto||!charges)return;
     if(o.door){toast('Con trả lời câu đố để mở cửa nhé!');return}
     auto=true;charges--;$('#lift').textContent='🪽 Trợ lực ×'+charges;
     $('#lift').disabled=true;
   };
   if($('#dreams'))$('#dreams').onclick=()=>{exit();dreams()};
   if($('#start-past'))$('#start-past').onclick=()=>{exit();pastLab()};
   if($('#start-festival'))$('#start-festival').onclick=()=>{exit();festival()};
   $('#back').onclick=exit;$('#pause').hidden=true;
   root.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>load(+b.dataset.level));
   $('#assist').onchange=e=>assist=e.target.checked;
   $('#start').onclick=()=>{
     phase='test';
     const card=$('.racecard');card.scrollTop=0;
     checkpoint(card,memoryLevel,word,sayEn,chime,()=>{stopSound();begin()},()=>load(level),mission?.theme,level,w.playerName);
   };
   driveControls(root,key);
   $('#pause').onclick=pause;
 }
 function begin(){
   if(phase!=='test')return;
   $('.racecard').remove();$('#powers').hidden=false;$('#raceinfo').hidden=false;$('#drive').hidden=false;$('#pause').hidden=false;
   phase='count';time=-3;help=$('#cue');notice='';
 }
 function pause(){
   if(phase==='play'){phase='paused';stopSound();help.textContent='Đã tạm dừng';$('#pause').textContent='Tiếp tục'}
   else if(phase==='paused'){phase='play';notice='';$('#pause').textContent='Tạm dừng'}
 }
 function key(k){
   if(phase!=='play')return false;
   const o=obstacles[passed];
   if(['leftLane','middleLane','rightLane'].includes(k))target=['leftLane','middleLane','rightLane'].indexOf(k);
   else if(['arrowleft','a'].includes(k))target=Math.max(0,target-1);
   else if(['arrowright','d'].includes(k))target=Math.min(2,target+1);
   else if(['arrowdown','s'].includes(k)){
     if(o?.kind==='D')queued='duck';
     else if(!height)duck=.8;
   }else if([' ','arrowup','w'].includes(k)){
     if(o&&['J','W'].includes(o.kind))queued='jump';
     else if(!arc&&!height){vy=13;duck=0}
   }else return false;
   return true;
 }
 function results(){
   tilt.stop();$('#powers').hidden=true;phase='done';stopSound();chime();
   onFinish?.(errors);
   if(mission){
     mission.win();
     for(const id of ['raceinfo','drive','pause'])$('#'+id).hidden=true;
     root.insertAdjacentHTML('beforeend',`<section class="racecard"><h2>${dream?mission.icon+' '+mission.title+' · Hoàn thành!':mission.past?'⏳ '+mission.title+' · Về đích!':'🏮 Con mang được đèn về rồi!'}</h2><p>${passed} cửa · ${mission.word} · ${doors} cổng trí nhớ</p><button id="next">${dream?'Tiếp tục':mission.past?'Ghi dấu hành trình':'Xây '+mission.title} →</button></section>`);
     $('#next').onclick=exit;return;
   }
   const stars=1+Number(rank===1)+Number(!errors),prev=records[level];
   records[level]={stars:Math.max(prev?.stars||0,stars),time:Math.min(prev?.time||Infinity,time)};
   let warning='';
   try{localStorage.setItem(store,JSON.stringify(records))}catch{warning='Máy chưa lưu được thành tích.'}
   $('#raceinfo').hidden=$('#drive').hidden=$('#pause').hidden=true;
   root.insertAdjacentHTML('beforeend',`<section class="racecard"><b>HẠNG ${rank}/${team.length+1} · ${time.toFixed(1)} giây · 🪙 ${earned}/${coins.length} · ♥ ${rescued}/${stages.length}</b><h2>${'⭐'.repeat(stars)} · ${courses[level][0]}</h2>
     <p>${passed} cửa · ${errors} lần thử lại · Kỷ lục ${records[level].time.toFixed(1)} giây</p>
     <p>★ Về đích · ★ Về nhất · ★ Không mắc lỗi</p>
     <p>${level===courses.length-1?'Con đã chinh phục cả '+courses.length+' vòng!':'Đã mở '+courses[level+1][0]} ${warning}</p>
     <button id="again">Đua lại</button> <button id="next">${level===courses.length-1?'Bản đồ':'Vòng tiếp theo'} →</button></section>`);
   $('#again').onclick=()=>load(level);
   $('#next').onclick=()=>load((level+1)%courses.length);
   sayEn(rank===1?'You won! Great race!':'You did it! High five!');
 }
 function openGate(o){
   phase='quiz';stopSound();
   for(const id of ['powers','raceinfo','drive','pause'])$('#'+id).hidden=true;
   root.insertAdjacentHTML('beforeend','<section class="racecard gate"></section>');
   quizGate($('.gate'),mission?level*3:level,++doors,sayEn,()=>{
     o.door.visible=false;$('.gate').remove();chime();
     for(const id of ['powers','raceinfo','drive','pause'])$('#'+id).hidden=false;
     phase='play';notice='';
   },mission?.theme);
 }
 function update(dt,t,camera){
   if(phase==='count'){
     time+=dt;help.textContent=Math.ceil(-time)+' · Sẵn sàng!';
     if(time>=0){phase='play';time=0}
   }
   const obstacle=obstacles[passed];
   if(phase==='play'&&obstacle?.door?.visible&&obstacle.z-position<=8)openGate(obstacle);
   const run=phase==='play';
   if(run&&obstacle&&!obstacle.door&&obstacle.misses>=2)auto=true;
   if(run&&auto&&obstacle){
     if(obstacle.dest>=0)target=obstacle.dest;
     else queued=obstacle.kind==='D'?'duck':'jump';
   }
   if(run&&obstacle?.steps&&!climb&&obstacle.z-position<=6)
     climb={step:0,progress:0};

   const waiting=run&&(climb?(!climb.progress&&!queued):assist&&obstacle&&!obstacle.door&&!hold&&obstacle.z-position<=5 &&
     (obstacle.dest>=0 ? target!==obstacle.dest :
      obstacle.kind==='D' ? !duck&&queued!=='duck' : !arc&&queued!=='jump'));
   if(run){
     stuck=waiting?stuck+dt:0;
     if(stuck>6&&!obstacle.door){auto=true;stuck=0;toast('Để mình làm mẫu một lần nhé!')}
     guide.visible=!!obstacle&&!obstacle.door&&(assist||auto||obstacle.misses>0);
     if(guide.visible){
       guide.position.set(obstacle.dest>=0?lane(obstacle.dest):w.ply.x,.19,obstacle.z-3.5);
       guide.scale.x=1.5+.5*Math.sin(t*6);
     }
   }
   if(run&&!waiting)time+=dt;
   for(const p of flares)p.rotation.y=.24*Math.sin(4*t+p.position.z);
   for(const ring of rings){
     const near=Math.abs(position-ring.o.z)<54;
     for(const part of ring.parts){
       part.visible=near&&!ring.hit;
       if(part.visible)part.position.z=ring.o.z+.14*Math.sin(4*t+part.position.x);
     }
   }
   stages.forEach(s=>{
     const delta=position-s.z;
     s.animal.visible=Math.abs(delta)<55;
     if(!s.animal.visible)return;
     s.update(t);
     if(s.joined&&delta<32){
       const a=s.animal;
       a.scale.setScalar(.52);
       a.position.set(w.ply.x+1.8,height+a.position.y,position-1.3);
       a.rotation.y=Math.PI;
     }
   });

   for(const r of team){
     if(run&&!waiting&&!r.time){
       if(r.wait>0)r.wait-=dt;
       else{
         const wall=obstacles[r.step];
         const climbing=wall?.steps&&wall.z-r.z<=6&&wall.z>r.z;
         const pace=climbing?6/(wall.steps*.35):r.pace;
         r.z+=dt*pace*(1+.065*Math.sin(time+r.x));
       }
       if(r.z>=finish){r.time=time;r.z=finish}
       if(r.z>obstacles[r.step]?.z+2){r.step++;if(Math.random()<.23)r.wait=.65}
     }
     const near=obstacles.find(o=>Math.abs(o.z-r.z)<5.6);
     const arch=near?1-((near.z-r.z)/5.6)**2:0;
     const lift=near?.steps?(r.z<near.z?(1+(r.z-near.z)/6):arch)*near.steps*2:near?.kind==='W'?arch*4.6:near?.kind==='J'?arch*2.7:0;
     r.av.position.set(r.x,lift,r.z);
     r.av.scale.y=r.av.scale.x*(near?.kind==='D' ? .43 : 1);
     animateAvatar(r.av,t,run&&!waiting&&!r.time&&r.wait<=0);
   }
   if(run){
     const next=obstacles[passed];
     for(const coin of coins){
       if(!coin.gem.visible)continue;
       coin.gem.rotation.y=t*3;
       coin.gem.position.y=1.75+.28*Math.sin(t*4);
       if(!hold&&Math.abs(position-coin.z)<.8&&Math.abs(w.ply.x-coin.x)<1.7&&height<2){
         coin.gem.visible=false;earned++;
         if(coin.pet){
           rescued++;coin.pet.joined=true;chime();
           toast('♥ '+coin.pet.name+' chạy cùng con!');
         }
         boost=Math.max(boost,.95);
       }
     }
     if(hold>0){hold=Math.max(0,hold-dt);if(!hold)notice=''}
     else{
       duck=Math.max(0,duck-dt);boost=Math.max(0,boost-dt);
       w.ply.x+=Math.max(-dt*27,Math.min(dt*(land===7?20:27),lane(target)-w.ply.x));
       vy-=(land===8?16:28)*dt;height=Math.max(0,height+vy*dt);if(!height)vy=0;
       const velocity=speed*(boost?1.18:1)*(next?.misses ? .72:1);
       if(climb){
         duck=0;vy=0;
         if(queued==='jump'||climb.progress){
           queued='';
           climb.progress=Math.min(1,climb.progress+dt*3);
           if(climb.progress>=1){climb.step++;climb.progress=0;chime()}
         }
         const at=climb.step+climb.progress;
         position=next.z-6+6*at/next.steps;
         height=2*at+1.2*Math.sin(Math.PI*climb.progress);
         if(climb.step===next.steps){
           arc={z:next.z,rise:6,peak:height};climb=null;queued='';
         }
       }else if(!waiting)position=Math.min(finish,position+velocity*dt);
       if(next&&!next.steps&&next.z-position<=5.8){
         if(queued==='jump'&&!arc){arc={z:next.z,rise:Math.max(.1,next.z-position+velocity*dt),high:next.kind==='W'};duck=0}
         if(queued==='duck')duck=1.4;
       }
       if(arc){
         const distance=position-arc.z;
         const u=Math.max(0,1-(distance/(distance<0?arc.rise:6.4))**2);
         height=arc.peak?arc.peak*u:arc.high ? 4.95*u*(1-.21*Math.exp(-((distance+3)**2))) : (land===8?5.6:land===0?4.4:3)*u;
         vy=0;
         if(distance>6.4)arc=null;
       }
       if(next){
         const d=next.z-position;
         if(notice!==next.en){notice=next.en;sayEn(next.en)}
         help.textContent=(waiting?'Đến lượt con! ':queued?'✓ Đã nhận · ':'')+next.vi+(waiting&&['P','K'].includes(next.kind)?' · '+['trái','giữa','phải'][next.dest]:'')+' · '+Math.max(0,Math.ceil(d))+' m';
         if(climb)help.textContent=(auto?'🪽 Tự leo · Bậc ':climb.progress?'Đang lên bậc ':'Đến lượt con! Nhảy lên bậc ')+(climb.step+1)+' / '+next.steps;
         if(next.door)help.textContent=next.door.visible?next.vi:'✓ Cửa đã mở!';
         $('#drive').dataset.action=next.door?'quiz':next.dest>=0?'steer':next.kind==='D'?'duck':'jump';
         help.classList.toggle('now',d<=5.5);
         if(d<=0){
           queued='';
           const ok=next.door?!next.door.visible:next.dest>=0?Math.abs(w.ply.x-lane(next.dest))<1.95:next.kind==='D'?duck>0:height>=(next.kind==='W'?3.7:1.5);
           if(!ok){
             next.misses=(next.misses||0)+1;if(next.misses===2)toast('🪽 Chậm lại, để mình giúp con qua cửa này!');hold=.6;arc=null;errors++;position=next.z-13;combo=boost=height=vy=duck=0;
             help.textContent='Thử lại · '+next.vi;help.classList.remove('now');
           }else{
             if(land===2&&w.note)w.note(passed);
             if(land===3&&passed===2){toast('🐬 Cá heo đã được tự do!');sign('🐬',0,5,next.z+9)}
             const bonus=rings.find(r=>r.o===next);
             if(bonus&&!bonus.hit&&Math.abs(w.ply.x-bonus.x)<1.86){
               bonus.hit=true;ringsWon++;boost=1.8;
               if(ringsWon%2===0){charges++;$('#lift').textContent='🪽 Trợ lực ×'+charges}
               toast(ringsWon%2===0?'★ Thêm một lượt trợ lực!':'★ Qua vòng vàng! Thêm một vòng để nhận trợ lực.');
             }
             auto=false;$('#lift').disabled=!charges;passed++;combo++;notice='';chime();
             if(combo%3===0)boost=2.3;
           }
         }
       }else help.textContent='Go! · Về đích nào!';
     }
     const playerEntry={name:w.playerName||'Bông',z:position};
     const order=[playerEntry,...team].sort((a,b)=>b.z-a.z||(a.time||Infinity)-(b.time||Infinity));
     rank=order.indexOf(playerEntry)+1;
     const places=order.map((r,i)=>(i+1)+' '+r.name).join(' · ')+ '   |   '+passed+'/'+obstacles.length+' · ◎ '+ringsWon+' · 🪙 '+earned+(boost?' ⚡':'');
     if(places!==lastRank){$('#places').textContent=places;lastRank=places}
     $('progress').value=position;
     if(position>=finish)results();
   }
   if(pet){
     pet.update(t);
     pet.animal.position.set(w.ply.x-1.65,height+pet.animal.position.y,position-1.1);
     pet.animal.rotation.y=Math.PI;
   }
   const p=w.ply,av=w.player;
   if(av.userData.pet)av.userData.pet.visible=!pet;
   p.z=position-75;p.y=24+height;
   av.position.set(p.x,p.y,p.z);av.rotation.y=phase==='done'?Math.PI:0;
   av.scale.y=duck ? .42 : 1;
   animateAvatar(av,t,run&&!waiting&&!hold&&!height,1.15,height>.08);
   if(height)for(const arm of [av.userData.armL,av.userData.armR])arm.rotation.set(-1.65,0,0);
   const portrait=camera.aspect<1,dist=Math.max(13,19.5/camera.aspect);
   const cameraLift=climb||arc?.peak?height*.92:height*.4;
   camera.position.set(portrait?-1.5:p.x*.42,24+cameraLift+dist*.61,p.z-dist);
   camera.lookAt(portrait?-1.5:p.x*.3,25+cameraLift,p.z+6);
   if(raceSky)raceSky.position.copy(camera.position);
 }
 function blur(){if(phase==='play')pause()}
 function exit(){
   tilt.stop();stopSound();window.removeEventListener('blur',blur);w.hop=null;w.keys={};w.player.scale.y=1;
   if(w.player.userData.pet)w.player.userData.pet.visible=true;
   Object.assign(w.ply,saved);hidden.forEach(o=>o.visible=true);
   if(raceSky){
     w.scene.remove(raceSky);raceSky.geometry.dispose();raceSky.material.map.dispose();raceSky.material.dispose();
     citySky.visible=true;w.scene.fog=cityFog;
   }
   w.group.remove(track);shapes.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
   signs.forEach(s=>{s.material.map.dispose();s.material.dispose()});
   clearTeam();w.refreshCrew();
   root.replaceChildren();root.hidden=true;document.body.classList.remove('hopping','racing');
   history.replaceState(null,'',location.pathname);mission?.back();
 }
 window.addEventListener('blur',blur);
 refreshCrew();
 return {refreshCrew,update,key,jump:()=>key(' '),exit};
}
