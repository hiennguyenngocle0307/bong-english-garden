import {makeAvatar,animateAvatar,releaseAvatar,labelSprite,familyStickerSprite} from './city-world.js?v=race2';

// J hurdle, D duck, W wall, L/R/C lane, K spelling, P colour.
const courses=[
 ['Đồi thạch','JJJJJ','HOP'],['Ngã rẽ','LJRJCL','RUN'],['Cầu vồng','PJPLJPR','RED'],
 ['Đường hầm','DJDLJDR','LOW'],['Phố bàn phím','KJKDKJL','CAT'],['Ga tàu','LKDKJRKDP','BUS'],
 ['Tháp gạch','JWJWLRW','UP'],['Cảng kẹo','PKWKLKJDK','BOAT'],['Vườn hoa','KDWKPKRKW','ROSE'],
 ['Đảo sao','WKDLKJPKRWK','STAR'],['Đồi gió','KLWKPDRKWKJDK','CLOUD'],['Cúp gia đình','JKWPKDLKWKRKWDK','FAMILY']
];
const colors=[0xff496a,0x338bff,0xffbb22], names=['Red','Blue','Yellow'];
const worlds=['Thung lũng Slime','Phố Phím Đàn','Xứ Gạch Màu','Đảo Cầu Vồng'];
const store='bong-family-race-v1';
const lane=i=>(1-i)*4;
export function race(w,{sayEn,stopSound,chime,toast}){
 const root=document.querySelector('#sky'),saved={...w.ply},track=new THREE.Group();
 const hidden=[w.arrow,w.beacon,...w.familyFollowers].filter(o=>o.visible);
 hidden.forEach(o=>o.visible=false);
 track.position.set(0,24,-75);w.group.add(track);
 const shapes=[new THREE.BoxGeometry(),new THREE.SphereGeometry(1,12,8),new THREE.CylinderGeometry(1,1,1,12)];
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
 const team=[['Sữa','sua',8,1],['Ba','dad',-8,5],['Mẹ','mom',-11,0]].map(([name,id,x,shirt],i)=>{
   const av=makeAvatar({gender:i===2?'girl':'boy',shirt,style:i===2?4:2,top:i===1?2:1,extra:i===2?1:0,hat:i===0?'hat_cap':'none'});
   av.scale.setScalar(i===0 ? .78 : 1);
   const sticker=familyStickerSprite(id,name,[2,1,0][i]);sticker.position.y=5.8;av.add(sticker);
   return {name,id,x,av,sticker};
 });
 let records=[];
 try{const a=JSON.parse(localStorage.getItem(store));if(Array.isArray(a))records=a.slice(0,courses.length).filter(r=>r&&r.time>0&&[1,2,3].includes(r.stars))}catch{}
 let coins,earned,level,phase,obstacles,finish,speed,time,passed,errors,combo,boost,position,target,height,vy,duck,second,hold,lastRank,rank,help,notice;
 const $=s=>root.querySelector(s);
 document.body.classList.add('hopping','racing');root.hidden=false;
 function load(i){
   stopSound();track.clear();level=i;phase='ready';
   const [title,layout,word]=courses[i],zone=Math.floor(i/3);
   speed=7+i*.32;finish=layout.length*20+18;
   time=passed=errors=combo=boost=position=height=vy=duck=hold=0;second=false;target=1;rank=1;lastRank='';
   Object.assign(w.ply,{x:0,z:-75,y:24,vy:0});
   team.forEach((r,n)=>{
     Object.assign(r,{z:0,time:null,pace:speed*(.77+((n+i)%3)*.075+Math.random()*.07),wait:0,step:0});
     track.add(r.av);
   });
   const base=[0x146d78,0x433188,0x305aa9,0x733896][zone];
   block(-1.5,-.85,finish/2,24,1.5,finish+20,base);
   for(const x of [-13,-9.5,-6,-2,2,6,10])block(x,0,finish/2,.13,.08,finish+20,0xfff6da);
   for(let z=-4;z<=finish;z+=10){
     for(const s of [-1,1]){
       const x=s>0?13:-16,c=colors[(z+4)/10%3];
       if(zone===0){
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
     if(kind==='K'||kind==='P'){
       dest=choice;
       const char=kind==='K'?word[letter++]:names[choice];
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
       [en,vi]=high?['Double jump','Nhảy hai lần']:low?['Duck','Cúi xuống']:['Jump','Nhảy qua rào'];
       block(-1.5,low?3.4:high?1.85:.75,z,23,low?2.6:high?3.7:1.5,1,low?0xb58aff:high?0x3997ff:0xff703a);
       block(-1.5,low?2.13:high?3.72:1.53,z,23,.14,1.08,0xffed84);
       if(high)block(-1.5,1.9,z,23,.14,1.08,0x77fcfb);
       block(0,.04,z-4.5,12,.07,3,0xffdc55);
     }
     return {kind,dest,z,en,vi};
   });
   earned=0;
   coins=obstacles.map((o,j)=>{
     const x=lane((j+i)%3),z=o.z-10;
     const gem=block(x,1.75,z,.91,.24,.91,0xffbf10,2);
     gem.rotation.x=Math.PI/2;
     return {gem,x,z};
   });
   for(let n=0;n<12;n++)for(let j=0;j<2;j++)block(9-n*2,.05,finish+j*2,2,.1,2,(n+j)%2?0xffffff:0x241d48);
   sign('FINISH',0,5,finish);
   root.innerHTML=`<div class="racetop"><button id="back">‹ Thành phố</button><b>${i+1}/12 · ${title}</b><button id="pause">Tạm dừng</button></div>
     <div id="raceinfo" hidden><div id="places"></div><progress max="${finish}" value="0"></progress><div id="cue"></div></div>
     <div id="drive" hidden><button data-move="arrowleft">◀</button><button data-move="arrowright">▶</button><button data-move="arrowdown">↓ Cúi</button><button data-move=" ">↑ Nhảy</button></div>
     <section class="racecard"><b>ĐẢO CỦA BÔNG · ★ ${records.reduce((s,r)=>s+r.stars,0)}/36</b>
     <h2>${worlds[zone]} · ${title}</h2>
     <div class="routemap">${courses.map(([label],n)=>`<button data-level="${n}" title="${label}" ${n>records.length?'disabled':''} aria-pressed="${n===i}">${n+1}${records[n]?'★'.repeat(records[n].stars):n>records.length?' 🔒':''}</button>`).join('')}</div>
     <div class="familyline">${team.map(r=>`<span><img src="../assets/family-stickers/${r.id}.webp" alt="">${r.name}</span>`).join('')}</div>
     <p>Đua với Sữa, Ba và Mẹ qua ${layout.length} cửa. ${layout.includes('K')?'Ghép từ '+word+'. ':''}Về đích để mở vòng mới.</p>
     <p>Nhặt đồng vàng để tăng tốc. Cứ 3 cửa liên tiếp không lỗi, Bông được tăng tốc thêm!</p>
     <p>← → đổi làn · ↓ cúi · Space nhảy khi tới vạch vàng</p>
     <button id="start">Đua ngay</button> <button data-act="closet">Phối đồ</button> <a href="?wallhop&island=slime">Chơi tự do</a></section>`;
   $('#back').onclick=exit;$('#pause').hidden=true;
   root.querySelectorAll('[data-level]').forEach(b=>b.onclick=()=>load(+b.dataset.level));
   $('#start').onclick=begin;
   root.querySelectorAll('[data-move]').forEach(b=>{
     b.onpointerdown=e=>{e.preventDefault();key(b.dataset.move)};
     b.onclick=e=>{if(!e.detail)key(b.dataset.move)};
   });
   $('#pause').onclick=pause;
 }
 function begin(){
   $('.racecard').remove();$('#raceinfo').hidden=false;$('#drive').hidden=false;$('#pause').hidden=false;
   phase='count';time=-3;help=$('#cue');notice='';
 }
 function pause(){
   if(phase==='play'){phase='paused';stopSound();help.textContent='Đã tạm dừng';$('#pause').textContent='Tiếp tục'}
   else if(phase==='paused'){phase='play';notice='';$('#pause').textContent='Tạm dừng'}
 }
 function key(k){
   if(phase!=='play'||hold)return false;
   if(['arrowleft','a'].includes(k))target=Math.max(0,target-1);
   else if(['arrowright','d'].includes(k))target=Math.min(2,target+1);
   else if(['arrowdown','s'].includes(k)&&height===0)duck=1.1;
   else if([' ','arrowup','w'].includes(k)){
     if(height===0){vy=14;duck=0;second=false}
     else if(!second&&height>1){vy=12;second=true}
   }else return false;
   return true;
 }
 function results(){
   phase='done';stopSound();chime();
   const stars=1+Number(rank===1)+Number(!errors),prev=records[level];
   records[level]={stars:Math.max(prev?.stars||0,stars),time:Math.min(prev?.time||Infinity,time)};
   let warning='';
   try{localStorage.setItem(store,JSON.stringify(records))}catch{warning='Máy chưa lưu được thành tích.'}
   $('#raceinfo').hidden=$('#drive').hidden=$('#pause').hidden=true;
   root.insertAdjacentHTML('beforeend',`<section class="racecard"><b>HẠNG ${rank}/4 · ${time.toFixed(1)} giây · 🪙 ${earned}/${coins.length}</b><h2>${'⭐'.repeat(stars)} · ${courses[level][0]}</h2>
     <p>${passed} cửa · ${errors} lần thử lại · Kỷ lục ${records[level].time.toFixed(1)} giây</p>
     <p>★ Về đích · ★ Về nhất · ★ Không mắc lỗi</p>
     <p>${level===11?'Bông đã chinh phục cả 12 vòng!':'Đã mở '+courses[level+1][0]} ${warning}</p>
     <button id="again">Đua lại</button> <button id="next">${level===11?'Bản đồ':'Vòng tiếp theo'} →</button></section>`);
   $('#again').onclick=()=>{load(level);begin()};
   $('#next').onclick=()=>load((level+1)%courses.length);
   sayEn(rank===1?'You won! Great race!':'You did it! High five!');
 }
 function update(dt,t,camera){
   if(phase==='count'){
     time+=dt;help.textContent=Math.ceil(-time)+' · Sẵn sàng!';
     if(time>=0){phase='play';time=0}
   }
   const run=phase==='play';
   if(run)time+=dt;
   for(const r of team){
     if(run&&!r.time){
       if(r.wait>0)r.wait-=dt;
       else r.z+=dt*r.pace*(1+.065*Math.sin(time+r.x));
       if(r.z>=finish){r.time=time;r.z=finish}
       if(r.z>obstacles[r.step]?.z+2){r.step++;if(Math.random()<.23)r.wait=.65}
     }
     const near=obstacles.find(o=>Math.abs(o.z-r.z)<5.6);
     const arch=near?1-((near.z-r.z)/5.6)**2:0;
     const lift=near?.kind==='W'?arch*4.6:near?.kind==='J'?arch*2.7:0;
     r.av.position.set(r.x,lift,r.z);
     r.av.scale.y=r.av.scale.x*(near?.kind==='D' ? .43 : 1);
     animateAvatar(r.av,t,run&&!r.time&&r.wait<=0);
   }
   if(run){
     const next=obstacles[passed];
     for(const coin of coins){
       if(!coin.gem.visible)continue;
       coin.gem.rotation.y=t*3;
       coin.gem.position.y=1.75+.28*Math.sin(t*4);
       if(!hold&&Math.abs(position-coin.z)<.8&&Math.abs(w.ply.x-coin.x)<1.7&&height<2){
         coin.gem.visible=false;earned++;boost=Math.max(boost,.95);
       }
     }
     if(hold>0){hold=Math.max(0,hold-dt);if(!hold)notice=''}
     else{
       duck=Math.max(0,duck-dt);boost=Math.max(0,boost-dt);
       w.ply.x+=Math.max(-dt*19,Math.min(dt*19,lane(target)-w.ply.x));
       vy-=28*dt;height=Math.max(0,height+vy*dt);if(!height)vy=0;
       position=Math.min(finish,position+speed*dt*(boost?1.18:1));
       if(next){
         const d=next.z-position;
         if(notice!==next.en){notice=next.en;sayEn(next.en)}
         help.textContent=next.en+' · '+next.vi+' · '+Math.max(0,Math.ceil(d))+' m';
         help.classList.toggle('now',d<=5.5);
         if(d<=0){
           const ok=next.dest>=0?Math.abs(w.ply.x-lane(next.dest))<1.95:next.kind==='D'?duck>0:height>=(next.kind==='W'?3.7:1.5);
           if(!ok){
             hold=1.05;errors++;position=next.z-13;combo=boost=height=vy=duck=0;
             help.textContent='Thử lại · '+next.vi;help.classList.remove('now');
           }else{
             passed++;combo++;notice='';chime();
             if(combo%3===0)boost=2.3;
           }
         }
       }else help.textContent='Go! · Về đích nào!';
     }
     const order=[{name:'Bông',z:position},...team].sort((a,b)=>b.z-a.z||(a.time||Infinity)-(b.time||Infinity));
     rank=order.findIndex(r=>r.name==='Bông')+1;
     const places=order.map((r,i)=>(i+1)+' '+r.name).join(' · ')+ '   |   '+passed+'/'+obstacles.length+' · 🪙 '+earned+(boost?' ⚡':'');
     if(places!==lastRank){$('#places').textContent=places;lastRank=places}
     $('progress').value=position;
     if(position>=finish)results();
   }
   const p=w.ply,av=w.player;
   p.z=position-75;p.y=24+height;
   av.position.set(p.x,p.y,p.z);av.rotation.y=phase==='done'?Math.PI:0;
   av.scale.y=duck ? .42 : 1;
   animateAvatar(av,t,run&&!hold&&!height);
   if(height)for(const arm of [av.userData.armL,av.userData.armR])arm.rotation.set(-1.65,0,0);
   const dist=Math.max(13,11/camera.aspect);
   camera.position.set(p.x*.42,24+dist*.61,p.z-dist);
   camera.lookAt(p.x*.3,25,p.z+6);
 }
 function blur(){if(phase==='play')pause()}
 function exit(){
   stopSound();window.removeEventListener('blur',blur);w.hop=null;w.keys={};w.player.scale.y=1;
   Object.assign(w.ply,saved);hidden.forEach(o=>o.visible=true);
   w.group.remove(track);shapes.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());
   signs.forEach(s=>{s.material.map.dispose();s.material.dispose()});
   team.forEach(r=>{r.sticker.material.map.dispose();releaseAvatar(r.av)});
   root.replaceChildren();root.hidden=true;document.body.classList.remove('hopping','racing');
   history.replaceState(null,'',location.pathname);
 }
 window.addEventListener('blur',blur);
 load(Math.min(records.length,courses.length-1));
 return {update,key,jump:()=>key(' '),exit};
}
