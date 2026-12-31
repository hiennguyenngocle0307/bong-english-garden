import {islands} from './islands.js?v=lantern1';
import {school} from './seam-school.js?v=lantern1';
import {makeAvatar, animateAvatar, labelSprite} from './city-world.js?v=lantern1';

// Each stop has a second encounter for another trip around town.
const stops = [
 ['Cổng trường','Tom',0x7864ed,'bong',[
  ['Can I play with you?','Bạn mới muốn chơi cùng. Con mời bạn vào đội nhé.','Sure! Join our team.','Được chứ! Vào đội mình nhé.','My bag is blue.','What time is it?','Thanks! Let’s play!'],
  ['Hi, I’m Tom. What’s your name?','Con chào và giới thiệu mình nhé.','Hi! I’m Bông.','Chào bạn! Mình là Bông.','It’s sunny.','I’m seven.','Nice to meet you!']]],
 ['Công viên','Luna',0x00afa5,'sua',[
  ['I’m still using the swing.','Con muốn xin lượt tiếp theo.','Can I go next, please?','Cho mình chơi lượt sau nhé?','Get off now!','It’s my birthday.','Of course! You’re next.'],
  ['Can I borrow your ball?','Con đồng ý và hẹn bạn trả bóng sau giờ chơi.','Sure! Please bring it back after playtime.','Được! Hết giờ chơi nhớ trả mình nhé.','I love music.','It’s over there.','I will. Thank you!']]],
 ['Tiệm bánh Mật Ong','Chú Nam',0xff8149,'dad',[
  ['What would you like?','Con muốn gọi nước cam ở tiệm bánh.','Orange juice, please.','Cho cháu nước cam ạ.','It’s orange.','How old are you?','Here you are!'],
  ['Would you like a bag?','Con mang theo túi rồi. Hãy từ chối nhẹ nhàng.','No, thanks. I have one.','Dạ thôi, cháu có túi rồi. Cảm ơn chú.','Yes, two bags.','It’s a cake.','Great! Have a nice day.']]],
 ['Thư viện','Cô Mai',0x3876e8,'mom',[
  ['Can I help you?','Con cần tìm sách về khủng long.','Where are the dinosaur books, please?','Cô ơi, sách khủng long ở đâu ạ?','No, thank you.','I have a pencil.','On the top shelf. Let me help you.'],
  ['Please keep your voice down.','Con vừa nói hơi to trong thư viện.','Sorry. I’ll whisper.','Con xin lỗi. Con sẽ nói khẽ ạ.','Let’s sing!','I can run fast.','Thank you for being so thoughtful.']]],
 ['Chợ Cầu Vồng','Bà An',0xe75594,'all',[
  ['Oh! My apples!','Con vô tình va vào giỏ táo của bà.','I’m sorry. Can I help pick them up?','Cháu xin lỗi. Để cháu nhặt giúp bà nhé?','I want a banana.','Move over!','Thank you! That’s very kind.'],
  ['Did you drop this hat?','Bà nhặt được chiếc mũ của con.','Yes, it’s mine. Thank you!','Dạ mũ của cháu. Cháu cảm ơn bà!','No, it’s yours.','It’s a cold day.','You’re welcome!']]]
];

export function startHop(w,{sayEn,stopSound,toast,chime}){
 const root=document.querySelector('#sky'), p=w.ply, before={...p};
 const key='bong-garden-v1';
 function garden(){return JSON.parse(localStorage.getItem(key)||'{}')}
 let cleared=0;
 try{cleared=garden().world?.adventure?.wallHop?.cleared||0}catch{}
 if(!Number.isInteger(cleared)||cleared<0||cleared>5)cleared=0;
 let level=cleared>=5?0:cleared, alternate=cleared===5, running=true, talking=false;
 let buffered=false, beacons=[], sparkle=0;
 let pads, checkpoint, grounded, cling, boosting, goal, friend, question, hint, cameraY;
 const group=new THREE.Group();
 w.group.add(group);
 const hidden=[w.arrow,w.beacon,...w.familyFollowers].filter(o=>o.visible);
 hidden.forEach(o=>o.visible=false);
 document.body.classList.add('hopping');
 root.hidden=false;
 const cube=new THREE.BoxGeometry(), materials=new Map();
 function box(x,y,z,width,height,depth,color){
   if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color:new THREE.Color(color).convertSRGBToLinear()}));
   const obj=new THREE.Mesh(cube,materials.get(color));
   obj.position.set(x,y,z);obj.scale.set(width,height,depth);
   obj.castShadow=obj.receiveShadow=true;group.add(obj);
   return obj;
 }
 const worlds=islands({box,group,root,sayEn,toast});
 const actors=new Map();
 let training=null,roadLevel=level;
 function practice(){
   roadLevel=level;stopSound();w.keys={};
   training=school({w,root,box,group,exit,chime,sayEn,toast,
     leave(){training=null;level=roadLevel;root.classList.remove('on-seam');build()},
     meet(i){level=i;meet()}
   });
 }
 function reset(){
   const pad=pads[checkpoint];
   Object.assign(p,{x:pad.x,y:pad.y,z:pad.z,vy:0,ry:0});
   buffered=false;cameraY=p.y; grounded=true;cling=false;boosting=false;
 }
 function build(){
   stopSound();talking=false;checkpoint=0;
   group.clear();
   const [place,name,color]=stops[level];
   pads=[];worlds.begin(level);
   for(let i=0;i<4+level;i++){
     const last=i===3+level, x=i===0||last?0:(i%2?1:-1)*level*.55;
     const y=15+i*3.6,z=-31+i*9,width=last?12:9-level*.6;
     pads.push({x,y,z,width});
     if(worlds.pad(pads[i],i))continue;
     box(x,y-2,z,width,3.8,7,color);
     box(x,y-.12,z,width+.1,.24,7.1,last?0xffc431:0xf8fcff);
     for(const side of [-1,1]){
       box(x+side*(width/2-.18),y+.05,z,.27,.12,7,color);
       for(let j=0;j<2;j++){
         const stripe=box(x+side*.53,y-1.25-j*1.2,z-3.54,1.45,.35,.12,0xffee80);
         stripe.rotation.z=-side*.52;
       }
     }
   }
   // The lights sit below the deck and never affect landing or collision.
   for(const {x,y,z,width} of pads) {
     const rim = Math.min(width * .39, 3.6);
     for(const side of [-1,1]) {
       box(x+side*rim,y-.45,z-3.48,.48,.35,.12,0xfff0ad);
       box(x+side*rim,y-.45,z+3.48,.48,.35,.12,0xfff0ad);
     }
   }
   beacons=pads.slice(1).map(({x,y,z,width},n)=>{
     const b=box(x,y+1.65,z,.9,.9,.9,0xffd633);
     b.rotation.z=Math.PI/4;
     for(const side of [-1,1]){
       const post=x+side*(width/2+.2);
       box(post,y+.8,z-2.9,.17,1.65,.17,0xfff6d8);
       box(post,y+1.7,z-2.9,.57,.57,.57,n%2?0x21edcf:0xff63b4);
     }
     return b;
   });
   sparkle=0;
   goal=pads.at(-1);
   const {y,z}=goal;
   for(const side of [-1,1])box(side*4,y+3,z,.55,6,.55,color);
   box(0,y+6,z,8.6,.65,.6,color);
   if(!actors.has(level)){
     const av=makeAvatar({gender:level===1||level>=3?'girl':'boy',hair:level},{shirtHex:color});
     av.rotation.y=Math.PI;
     const sign=labelSprite([place,name],{size:1.3});
     sign.position.y=6.9;av.add(sign);actors.set(level,av);
   }
   friend=actors.get(level);friend.position.set(0,y,z+1);group.add(friend);
   reset();
   root.innerHTML=`<div class="sky-head"><button id="sky-back">‹ Thành phố</button><b>Wall Hop 3D · ${level+1}/5<br>${place}</b><button id="sky-auto">Tự chạy</button></div>
    <a class="to-race" href="?wallhop">🏁 Đua gia đình</a><button id="practice">⚡ Sân tập</button><button class="sky-style" data-act="closet">Phối đồ 3D</button><div id="sky-tip" role="status"></div><button id="sky-jump">↑ Nhảy</button>`;
   worlds.mount(build);
   root.querySelector('#practice').onclick=practice;
   hint=root.querySelector('#sky-tip');
   root.querySelector('#sky-back').onclick=exit;
   const auto=root.querySelector('#sky-auto');
   function mode(){auto.textContent=running?'Tự chạy ✓':'Tự chạy';auto.setAttribute('aria-pressed',running)}
   auto.onclick=()=>{buffered=false;running=!running;mode();auto.blur()};mode();
   const btn=root.querySelector('#sky-jump');
   btn.onpointerdown=e=>{e.preventDefault();jump()};
   btn.onclick=e=>{if(!e.detail)jump()};
 }
 function jump(){
   if(training)return training.jump();
   if(talking||worlds.waiting)return;
   if(cling){p.vy=worlds.slime?20:17;cling=false;boosting=true}
   else if(grounded){
     if(running&&p.z<pads[checkpoint].z+2.8){buffered=true;return}
     buffered=false;p.vy=11;grounded=false;boosting=false}
 }
 function update(dt,t,camera){
   if(training)return training.update(dt,t,camera);
   if(!talking)worlds.tick(dt,cling);
   sparkle=Math.max(0,sparkle-dt);
   beacons.forEach((b,n)=>{
     b.visible=n>=checkpoint||n===checkpoint-1&&sparkle>0;
     b.position.y=pads[n+1].y+1.65+Math.sin(t*4+n)*.28+(n<checkpoint?(1-sparkle)*4:0);
     b.rotation.y=t*3;
   });
   const k=worlds.waiting?{}:w.keys;
   const side=Number(!!(k.a||k.arrowleft))-Number(!!(k.d||k.arrowright))-w.joy.x;
   const forward=Number(!!(k.w||k.arrowup))-Number(!!(k.s||k.arrowdown))-w.joy.y;
   const speed=running?1:Math.max(-1,Math.min(1,forward));
   const next=pads[checkpoint+1],here=pads[checkpoint];
   if(!talking && next){
     if(running&&buffered&&grounded&&p.z>=here.z+2.8)jump();
     if(running&&cling&&!worlds.waiting)jump();
     const edge=next.z-4.15;
     if(!worlds.waiting)p.x+=Math.max(-1,Math.min(1,side))*dt*7;
     if(running && !side && !grounded) p.x+=(next.x-p.x)*Math.min(1,dt*6);
     const aligned=Math.abs(p.x-next.x)<next.width/2;
     if(!aligned)cling=false;
     if(!cling){
       const oldY=p.y;
       p.vy-=30*dt;p.y+=p.vy*dt;
       p.z=Math.min(next.z,p.z+speed*dt*9);
       if(running && grounded)p.z=Math.min(here.z+3.25,p.z);
       if(p.z>=edge && oldY<next.y && aligned){
         p.z=edge;
         if(!boosting && p.y>here.y+.1 && p.vy>-11){
           cling=true;p.vy=0;worlds.contact(checkpoint,jump);
         }
       }
       grounded=false;
       for(const pad of [next,here]){
         if(Math.abs(p.z-pad.z)<=3.55 && Math.abs(p.x-pad.x)<pad.width/2 && oldY>=pad.y && p.y<=pad.y){
           p.y=pad.y;p.vy=0;grounded=true;
           if(pad===next){
             checkpoint++;sparkle=1;chime();
             if(pad===goal)meet();
           }
           break;
         }
       }
       if(p.y<here.y-3){reset();toast('Thử lại từ bệ này nhé!')}
     }
     const message=worlds.hint||(sparkle>.4?'★ '+checkpoint+'/'+beacons.length+' · Đã lưu bệ!':buffered&&running?'✓ Đã nhận · Sắp nhảy!':grounded&&running?'Bệ '+(checkpoint+1)+'/'+pads.length+' · Nhấn Nhảy hoặc Space':!aligned?'Lái sang '+(p.x>next.x?'phải →':'trái ←')+' để tới tường':cling?'Bám được rồi! Nhảy lần nữa ↑':!running?'Dùng cần hoặc WASD để chạy · Space để nhảy':grounded?'Nhảy sát mép bệ · Space hoặc ↑ Nhảy':'Hướng tới bệ tiếp theo');
     if(hint.textContent!==message)hint.textContent=message;
   }
   w.player.position.set(p.x,p.y,p.z);w.player.rotation.y=0;
   const waiting=grounded && running && p.z>=here.z+3.24;
   animateAvatar(w.player,t,grounded&&!waiting&&!talking&&(speed!==0||!!side),.85,!grounded);
   if(!grounded){
     const body=w.player.userData;
     body.body.rotation.z=0;
     for(const arm of [body.armL,body.armR]){
       arm.rotation.z=0;
       arm.rotation.x=cling?-2.7:-1.65;
     }
   }
   animateAvatar(friend,t,false);
   cameraY+=(p.y-cameraY)*Math.min(1,dt*6);
   const distance=camera.aspect<.85?15:10;
   camera.position.set(p.x*.83,cameraY+7,p.z-distance);
   camera.lookAt(p.x*.65,cameraY+2,p.z+3);
 }
 function meet(){
   talking=true;
   const [,name,,,lines]=stops[level];
   question=lines[Number(alternate)];
   const [prompt,context,reply,,a,b]=question;
   const options=[a,b];options.splice(Math.floor(Math.random()*3),0,reply);
   root.innerHTML=`<section class="panel sky-talk"><button id="leave-hop">‹ Thành phố</button><h2>${name} · <span lang="en">${prompt}</span></h2><p>${context}</p>
    <button id="listen">🔊 Nghe ${name}</button>
    <div id="responses">${options.map(line=>`<button lang="en">${line}</button>`).join('')}</div>
    <p role="status" id="help">Con thử nói trước, rồi chọn câu đáp nhé.</p></section>`;
   root.querySelector('#leave-hop').onclick=exit;
   root.querySelector('#listen').onclick=()=>sayEn(prompt);
   root.querySelectorAll('#responses button').forEach(btn=>btn.onclick=()=>{
     if(btn.textContent===reply)return reward();
     btn.disabled=true;
     root.querySelector('#help').textContent='Thử câu bắt đầu bằng “'+reply.split(' ').slice(0,2).join(' ')+'…” nhé!';
   });
   sayEn(prompt);
 }
 function reward(){
   const [,,reply,meaning,,,response]=question;
   const medals=training?.award();
   if(!training && level>=cleared){
     cleared=level+1;
     try{
       const data=garden();
       data.world??={};data.world.adventure??={};
       const n=Math.max(cleared,data.world.adventure.wallHop?.cleared||0);
       data.world.adventure.wallHop={cleared:n,stickers:n};
       localStorage.setItem(key,JSON.stringify(data));
     }catch{toast('Chưa lưu được sticker trên máy này.')}
   }
   const person=stops[level][3];
   const family=person==='all'?['mom','dad','bong','sua']:[person];
   const final=level===stops.length-1;
   root.innerHTML=`<section class="panel sky-talk">
    <b>★ ${training?medals+'/5 huy hiệu sân tập':cleared+'/5 sticker'} · ${final?'Bông đã về đích!':'Bông nói rất khéo!'}</b>
    <div>${family.map(id=>`<img src="../assets/family-stickers/${id}.webp" alt="${id}">`).join('')}</div>
    <h2 lang="en">${reply}</h2><p>${meaning}</p><button id="repeat">🔊 Nghe và nói theo</button>
    <p>${stops[level][1]} · <b lang="en">${response}</b></p>
    <button id="continue">${final?'Chơi lại với hội thoại khác':'Tới '+stops[level+1][0]} →</button>
    <button id="leave-hop">Về thành phố</button></section>`;
   chime();sayEn(response);
   root.querySelector('#repeat').onclick=()=>sayEn(reply);
   root.querySelector('#leave-hop').onclick=exit;
   root.querySelector('#continue').onclick=()=>{
     if(final)alternate=!alternate;
     level=final?0:level+1;
     if(training){stopSound();talking=false;training.start(level)}else build();
   };
 }
 function exit(){
   stopSound();w.hop=null;w.keys={};Object.assign(p,before);
   hidden.forEach(o=>o.visible=true);w.refreshCrew();
   worlds.dispose();w.group.remove(group);cube.dispose();materials.forEach(m=>m.dispose());
   actors.forEach(actor=>actor.traverse(o=>{
     o.material?.map?.dispose();o.material?.dispose();
   }));
   root.classList.remove('on-seam');root.replaceChildren();root.hidden=true;document.body.classList.remove('hopping');
   if(location.search.includes('wallhop'))history.replaceState(null,'',location.pathname);
 }
 build();
 if(new URLSearchParams(location.search).has('practice'))practice();
 return {jump,update,exit,key:k=>training?training.key(k):!talking&&worlds.key(k),swipe:side=>training?.flick(side),get training(){return !!training}};
}
