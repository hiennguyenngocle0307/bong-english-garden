import {crew,outfit,friend,classmates} from './crew.js?v=chronos1';
import {stories,looks} from './lanterns.js';
import {boulevard} from './boulevard.js';
// Each neighbourhood has a play venue and a second, independent safety stop.
export const districts=[
 ['🛍️','Phố mua sắm','Hello Kitty','Siêu thị','Quầy hỗ trợ',0xf75a8d],
 ['🎡','Công viên diều','Bé Mít','Vòng quay','Nhà bóng',0x8765ed],
 ['🏰','Đồi hoa đào','Công chúa Mai','Lâu đài','Tháp hoa',0xf488bc],
 ['🐾','Rừng măng non','Bà Lan','Nhà thú nhỏ','Trạm thú y',0x129b83],
 ['🌊','Vịnh san hô','Công chúa Lam','Nhà vỏ sò','Trạm cứu hộ',0x158acd],
 ['🏮','Làng đèn lồng','Ông An','Chợ trái cây','Nhà ông bà',0xef6843],
 ['🚡','Đỉnh tuyết','Thỏ Sao','Ga cáp treo','Nhà trú tuyết',0x558cef],
 ['🚀','Thung lũng sao','Robot Bo','Đài thiên văn','Nhà sáng tạo',0x704dd6]
];
export function buildDistricts(W,{G,mesh,std,tree,makeAvatar,animateAvatar,labelSprite}){
 const avenue=boulevard(W,{G,std,mesh,labelSprite,makeAvatar,animateAvatar});
 const mats=new Map(),areas=[];
 let ride=null;
 const paint=c=>{if(!mats.has(c))mats.set(c,std(c));return mats.get(c)};
 const white=0xfff9ed,gold=0xffca39,dark=0x35264c;
 function part(g,shape,c,...dims){
   const m=mesh(G[shape],paint(c),...dims,false);g.add(m);return m;
 }
 function label(g,text,x,y,z){
   const tag=labelSprite([text],{size:1.14,border:'#efd9ff'});tag.position.set(x,y,z);g.add(tag);
 }
 function target(g,index,mode){
   g.traverse(m=>m.userData.district={kind:'district',index,mode});W.pickables.push(g);
 }
 function group(parent,x,y,z){
   const obj=new THREE.Group();obj.position.set(x,y,z);parent.add(obj);return obj;
 }
 function animal(g,x,z,type){
   const kitty=type===0,bunny=type===1,bot=type===2;
   const c=[white,0xf5c8ee,0x51dfcf,0xffb674,0xfee8b0][type];
   const p=group(g,x,0,z);
   part(p,'wall',kitty?0xe54765:c,0,1,0,1.55,1.55,1);
   part(p,bot?'head':'sphere',c,0,2.37,0,bot?2.5:1.48,bot?1.7:1.16,1.02);
   if(bot)part(p,'wall',dark,0,2.44,.53,1.98,1.04,.15);
   for(const d of [-1,1]){
     part(p,'sphere',c,d*.49,.34,.18,.44,.32,.52);
     part(p,'sphere',c,d*.84,1.14,.09,.34,.53,.37);
     part(p,'sphere',bot?gold:dark,d*.59,2.31,bot?.63:.94,.116,.17,.073);
     if(!bot)part(p,bunny||type===4?'sphere':'cone',type===4?0xb5693d:c,d*.88,type===4?2.88:3.24,0,.54,bunny?1.42:1.16,.56).rotation.z=-d*.32;
     if(kitty)for(let j=-1;j<=1;j++)part(p,'box',dark,d*1.3,2.22+j*.24,.64,.58,.043,.045).rotation.z=j*d*.23;
   }
   if(bot)part(p,'sphere',gold,0,3.39,0,.21,.21,.21);
   else part(p,'sphere',kitty?gold:dark,0,2.08,1,.17,.11,.09);
   if(kitty){
     for(const d of [-1,1])part(p,'sphere',0xf02c49,-.87+.33*d,3.21+.12*d,.72,.41,.39,.22);
     part(p,'sphere',0xc41442,-.87,3.21,.93,.21,.21,.15);
   }
   return p;
 }
 const ring=mesh(new THREE.RingGeometry(109,117,128),paint(0xf2d3a0),0,.05,0,1,1,1,false);
 ring.rotation.x=-Math.PI/2;W.group.add(ring);
 districts.forEach(([,name,person,venue,stop,c],i)=>{
   const a=i*Math.PI/4,x=Math.sin(a)*132,z=Math.cos(a)*132;
   const g=group(W.group,x,0,z);g.rotation.y=a+Math.PI;
   part(g,'cyl',[0xffdac8,0xcbe893,0xffdaeb,0x84d5a3,0xffdf91,0xf6c9a7,0xe2f6ff,0xcac0ff][i],0,.025,0,28,.14,28);
   part(g,'box',0xffefd6,0,.06,34,5,.12,64);
   part(g,'cyl',white,0,.1,7,9,.07,8);
   for(let j=-3;j<=3;j++){
     const snow=i===6;
     part(g,'cone',snow?0x92acda:i===4?0x42c7d9:i===7?0x7558bd:0x76c098,j*10,5,-25,10,20+6*(j%2),10);
     if(snow)part(g,'cone',white,j*10,13+j%2*3,-25,3.6,7,3.6);
     if(i===4)part(g,'sphere',0x4ed6f3,j*8,.12,-14,9,.4,8);
     else g.add(tree(j*6,-11,1.55,[0x74c68b,0xa6d864,0xff9ec1,0x46be9f,0x77ce8e,0xffa456,white,0xb899fa][i]));
   }
   for(const side of [-1,1]){
     const b=group(g,side*9,0,0),accent=side===1?c:0x3665a1;
     part(b,'wall',white,0,3,0,10,6,7);
     part(b,'wall',accent,0,6,0,10.8,.6,7.7);
     part(b,'wall',accent,0,1.95,3.52,2.5,3.9,.18);
     part(b,'sphere',gold,.75,1.86,3.68,.17,.17,.17);
     for(const d of [-1,1]){
       part(b,'wall',0x91e4fa,d*3.06,2.6,3.54,2.22,2.48,.15);
       part(b,'box',white,d*3.06,2.6,3.65,.14,2.48,.15);
       part(b,'wall',accent,d*3.06,1.4,3.7,2.55,.37,.52);
       if(i===2||i===5){
         part(b,'cyl',0xffd4ad,d*4,6,0,1.45,6,1.45);
         part(b,'cone',accent,d*4,10.6,0,1.98,3.6,1.98);
         part(b,'sphere',gold,d*4,12.5,0,.35,.35,.35);
       }
     }
     if(i===0||i===5)for(let k=-4;k<=4;k++)part(b,'wall',k%2?accent:white,k*1.1,4.79,4,1.12,1,1.7).rotation.x=.32;
     else if(i===7||i===4)part(b,'sphere',accent,0,6,0,4.3,3.8,3.5);
     else part(b,'roof',i===6?white:accent,0,7.65,0,6.4,3.3,5.2);
     label(b,side===1?venue:stop,0,6.45,4.15);
     target(b,i,side===1?'play':'safety');
   }
   if(i===4){
     for(const d of [-1,1]){
       const palm=group(g,d*15,0,8);
       part(palm,'cyl',0xa15230,0,4,0,.45,8,.45).rotation.z=.08*d;
       for(let j=0;j<6;j++){
         const leaf=group(palm,-.32*d,8,0);leaf.rotation.y=j*Math.PI/3;
         part(leaf,'sphere',j%2?0x12a476:0x7aca54,1.7,0,0,2.3,.4,.8).rotation.z=-.23;
       }
       part(g,'sphere',0x56d4f4,d*20,.15,4,4,.24,14);
     }
   }
   if(i===5||i===2){
     for(let j=-3;j<=3;j++){
       part(g,'sphere',j%2?gold:0xf04343,j*2,10+j*j*.16,2,.54,.78,.54);
       part(g,'cyl',gold,j*2,9+j*j*.16,2,.09,.61,.09);
       if(j<3)part(g,'box',dark,j*2+1,10.8+(j+.5)**2*.16,2,2.4,.06,.08).rotation.z=Math.atan(.16*(j+.5));
     }
   }
   if(i===7){
     for(const d of [-1,1]){
       part(g,'sphere',d===1?gold:c,d*11,14,-8,2.4,2.4,2.4);
       part(g,'torus',d===1?c:gold,d*11,14,-8,4.5,4.5,1.8).rotation.set(1.26,0,d*.38);
     }
   }
   if(i===6){
     part(g,'box',dark,0,11,0,40,.13,.13);
     for(const d of [-1,1]){
       part(g,'cyl',dark,d*3,10,0,.07,2,.07);
       part(g,'wall',0xee445a,d*3,8.9,0,2.5,2.2,1.8);
       part(g,'wall',0xbdf5fd,d*3,9.2,1,2,.98,.12);
     }
   }
   // Flower beds, lamp posts and a flagstone walk between the two doors.
   for(const d of [-1,1]){
     g.add(tree(d*17,2,1.5,i===6?white:i===2?0xff9cc4:0x51be97));
     for(let k=0;k<5;k++){
       part(g,'wall',k%2?0xffefd8:0xfffcf5,d*9,.13,4.5+k*1.65,3,.14,1.45);
       part(g,'sphere',0x3aa970,d*(11+k*1.1),.55,6,1,.8,.85);
       part(g,'sphere',[0xff82a7,gold,white][k%3],d*(11+k*1.1),1.34,6,.38,.38,.38);
     }
     part(g,'cyl',dark,d*5,.95,8,.13,2,.13);
     part(g,'sphere',gold,d*5,2.52,8,.56,.68,.56);
     part(g,'cone',c,d*5,3.24,8,.79,.55,.79);
   }
   if(i===0||i===3){
     for(const d of [-1,1])for(let k=0;k<3;k++){
       part(g,'wall',0xc47647,d*(5.4+k*1.1),.61,5,1.14,1.2,1.23);
       part(g,'sphere',[0xf84b6e,gold,0x6ab42d][k],d*(5.4+k*1.1),1.51,5,.52,.5,.52);
     }
   }
   let wheel;
   if(i===1){
     wheel=group(g,0,8,-4);
     part(wheel,'torus',c,0,0,0,6,6,1.4);
     for(let k=0;k<8;k++){
       const r=k*Math.PI/4;
       part(wheel,'box',gold,0,0,0,.12,14,.17).rotation.z=r;
       part(wheel,'head',[0xfd576f,gold,0x28c2cc,white][k%4],6*Math.sin(r),6*Math.cos(r),.25,2,1.8,1.8);
     }
     target(wheel,i,'play');
   }
   let host;
   if([0,6,7].includes(i))host=animal(g,0,6,i===0?0:i===6?1:2);
   else{
     const royal=i===2||i===4,elder=i===3||i===5;
     host=makeAvatar({gender:i===5?'boy':'girl',style:i===5?2:1,top:royal?9:i===5?7:1,shirt:[0,3,8,4,1,12][i],trim:i===4?10:7,bottom:i===5?3:4,extra:elder?1:0,hair:i===4?6:0},{hairHex:elder?0xc8c1bf:undefined,shadow:false});
     host.position.set(0,0,6);g.add(host);
     if(i===1){host.scale.setScalar(.62);host.userData.headG.scale.setScalar(1.3)}
     if(royal){
       const head=host.userData.headG;
       part(head,'cyl',gold,0,.72,0,.51,.18,.46);
       for(let k=-1;k<=1;k++)part(head,'cone',gold,k*.31,.93,.22,.2,.54,.2);
     }
   }
   label(g,person,0,i===1?3.4:5,6);target(host,i,'story');
   const merfolk=[];
   if(i===4)for(const [n,id] of ['coral','pearl'].entries()){
     const av=makeAvatar(outfit(id),{shadow:false});
     av.position.set(n?6:-6,.45,9);g.add(av);target(av,i,id);merfolk.push(av);
     label(g,n?'Ngọc Trai':'San Hô',av.position.x,5.6,9);
     part(g,'cyl',0x54d5f2,av.position.x,.14,9,1.88,.22,1.88);
   }
   const mateId=classmates[i];
   let mate;
   if(mateId){
     mate=group(g,3.1,.11,4.7);
     const child=makeAvatar(outfit(mateId),{shadow:false});child.scale.setScalar(.83);mate.add(child);
     label(mate,crew.find(([id])=>id===mateId)[1]+' +',0,4,0);
     target(mate,i,'invite');
   }
   const relative=i===7?1:i,senior=relative>=3;
   const family=makeAvatar(looks[relative],{shadow:false,hairHex:senior?[0x878796,0xffffff,0x574244,0xb2b1ac][relative-3]:undefined});
   family.position.set(-3.6,.12,5.4);g.add(family);
   if(relative===1){
     family.scale.setScalar(.56);
     family.userData.headG.scale.setScalar(1.38);
   }
   if(relative===5)family.userData.body.scale.set(1.32,1,1.25);
   if(relative===6)family.userData.body.scale.set(.83,1.06,.85);
   label(g,stories[i][0],-3.9,relative===1?3.5:5,5.4);
   target(family,i,'story');
   const heart=labelSprite(['♥ Bạn của Bông'],{size:.74,bg:'#ffecf0',color:'#aa2363'});
   heart.position.set(0,i===1?4.5:6.1,6);g.add(heart);
   const lanterns=[];
   for(let k=-6;k<=6;k++){
     const light=part(g,'sphere',k%2?gold:0xff6688,k*2,11+k*k*.1,-6,.32,.51,.32);
     lanterns.push(light);
   }
   const balloon=group(g,-15,10,-6);
   part(balloon,'sphere',c,0,2,0,2.5,3,2.5);
   part(balloon,'cyl',gold,0,1.9,0,2.54,.65,2.54);
   part(balloon,'wall',0x9e5536,0,-2,0,1.5,1,1.5);
   for(const d of [-1,1])part(balloon,'box',dark,.7*d,-1,0,.07,1.8,.07);
   const pets=[];
   if(i===3||i===1)for(const d of [-1,1]){
     const pet=animal(g,d*3.2,7,d===1?3:4);pet.scale.setScalar(.46);pets.push(pet);target(pet,i,'play');
   }
   g.updateMatrixWorld(true);
   areas.push({g,a,x,z,host,wheel,pets,family,heart,lanterns,balloon,mate,mateId,merfolk});
 });
 return {
   showSite:avenue.showSite,
   get riding(){return !!ride},
   celebrate(i){areas[i].party=8},
   ride(){
     this.visit(1);
     const {x,z}=W.ply;
     ride={x,z,start:null};
   },
   visit(i){
     ride=null;
     const {a,g}=areas[i],p=g.localToWorld(new THREE.Vector3(2.8,0,14));
     Object.assign(W.ply,{x:p.x,z:p.z,y:0,vy:0,ry:a});W.cam.yaw=a;W.cam.pitch=.35;
     W.keys={};W.joy={x:0,y:0};
     W.familyFollowers.forEach(av=>av.position.copy(p));
   },
   nearest(){
     const site=avenue.near();
     if(site>=0)return {kind:'district',index:site,mode:'site'};
     for(const [index,{g}] of areas.entries()){
       const p=g.worldToLocal(new THREE.Vector3(W.ply.x,0,W.ply.z));
       if(Math.abs(p.x)<15&&p.z>=-5&&p.z<17)return {kind:'district',index,mode:p.x< -4?'safety':'play'};
     }
   },
   collide(nx,nz){
     for(const {g,x,z} of areas){
       if(Math.hypot(nx-x,nz-z)>17)continue;
       const p=g.worldToLocal(new THREE.Vector3(nx,0,nz));
       if(Math.abs(Math.abs(p.x)-9)<5.6&&Math.abs(p.z)<4.3){
         p.z=p.z<0?-4.3:4.3;g.localToWorld(p);return [p.x,p.z];
       }
     }
     return [nx,nz];
   },
   update(t){
     avenue.update(t);
     if(ride&&Math.hypot(ride.x-W.ply.x,ride.z-W.ply.z)>.1)ride=null;
     for(const [index,area] of areas.entries()){
       const {g,x,z,host,wheel,pets}=area;
       g.visible=Math.hypot(x-W.ply.x,z-W.ply.z)<102;
       if(!g.visible)continue;
       area.merfolk.forEach((av,k)=>{
         animateAvatar(av,t,false);av.position.y=.6+.25*Math.sin(t*2+k);av.rotation.y=(k?-.4:.4)+Math.sin(t)*.2;
       });
       if(area.mate){
         area.mate.visible=!friend(area.mateId);
         animateAvatar(area.mate.children[0],t,false);
       }
       area.heart.visible=!!W.festival?.friends[index];
       const f=area.family;
       animateAvatar(f,t,false);
       f.rotation.y=.38+Math.sin(t*.7)*.2;
       f.userData.armR.rotation.z=2.2+Math.sin(t*4)*.36;
       area.balloon.position.y=12+Math.sin(t*.72+index)*1.8;
       area.balloon.position.x=-14+Math.cos(t*.31)*4;
       area.lanterns.forEach((m,n)=>m.scale.y=.5+.2*Math.sin(n+t*2));
       if(area.party){area.until=t+area.party;area.party=0}
       const happy=t<area.until;
       if(wheel){
         if(ride&&(W.frozen||W.hop||Math.hypot(ride.x-W.ply.x,ride.z-W.ply.z)>.1||W.ply.y>0))ride=null;
         if(ride){
           ride.start??=t;
           const progress=Math.min(1,(t-ride.start)/10);
           wheel.rotation.z=Math.PI+Math.PI*2*progress;
           wheel.updateMatrixWorld(true);
           const seat=wheel.localToWorld(new THREE.Vector3(0,6,1.67));
           seat.y-=.42; W.player.position.copy(seat);
           W.player.rotation.y=g.rotation.y;
           if(progress>=1)ride=null;
         }else wheel.rotation.z=t*.26;
       }
       host.rotation.y=happy?Math.sin(t*5)*.7:0;
       if(host.userData.headG)animateAvatar(host,t,false);
       else host.position.y=.24+Math.sin(t*3)*.2;
       pets.forEach((p,i)=>{p.position.x=(i?1:-1)*(3+Math.sin(t));p.position.y=.15+Math.abs(Math.sin(t*4))*.32});
     }
   }
 };
}
