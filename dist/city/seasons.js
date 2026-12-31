import {miniature} from './miniature.js';
// A single reusable stage attached to the active city.
export function seasons(w,{G,mesh,std,sky,sun,hemi,labelSprite}){
 const T=THREE,stage=new T.Group(),ride=new T.Group(),shop=new T.Group(),bus=new T.Group();
 stage.add(ride,shop,bus);w.group.add(stage);
 const paint=new Map(),cream=0xfff0c8,rose=0xfa5074,mint=0x34c9ae,dark=0x302b55,gold=0xffbf32;
 function put(g,c,x,y,z,a,b,d,k='wall'){
  if(!paint.has(c))paint.set(c,std(c));
  const o=mesh(G[k],paint.get(c),x,y,z,a,b,d,false);g.add(o);return o;
 }
 const plot=miniature(stage,w,put,labelSprite);
 function car(g,c,len){
  put(g,c,0,.72,0,2.9,.95,len);put(g,c,0,1.58,-.4,2.7,.99,len-1.1);
  put(g,dark,0,1.64,-.4,2.74,.63,len-1.03);
  for(const d of [-1,1]){
   put(g,cream,d*.9,.84,len/2,.25,.23,.12,'sphere');
   for(const z of [-1,1])put(g,dark,d*1.39,.48,z*len*.32,.43,.39,.39,'sphere');
   for(let z=1;z<len-1;z+=1.5)put(g,c,d*1.37,1.58,z-len/2,.1,1,.12);
  }
 }
 car(bus,gold,6);put(bus,cream,0,2.14,-.4,2.95,.22,5.1);
 const tag=labelSprite(['School bus'],{size:.8});tag.position.y=3.1;bus.add(tag);
 const flags=new T.Group();stage.add(flags);
 for(let j=0;j<18;j++){
  const a=j*Math.PI/9,x=Math.cos(a)*15,z=Math.sin(a)*15;
  put(flags,dark,x,2,z,.08,4,.08);
  put(flags,[rose,mint,gold][j%3],x,4,z,.44,.55,.44,'sphere');
  put(flags,gold,x,4.54,z,.16,.15,.16,'sphere');
 }
 shop.position.set(-11,0,18);shop.rotation.y=1.2;
 const market=labelSprite(['Bông Café'],{size:.94});market.position.y=4.6;shop.add(market);
 put(shop,cream,0,1,0,4,2,2);
 for(const x of [-1.7,1.7])put(shop,dark,x,2,0,.12,4,.12);
 for(let j=0;j<9;j++){
  put(shop,j%2?cream:rose,(j-4)*.5,3.8,0,.5,.5,2.8).rotation.x=.18;
  put(shop,[gold,rose,mint][j%3],(j%3-1)*1,2.2,Math.floor(j/3)*.55-.5,.35,.28,.26,'sphere');
 }
 function target(g,mode){
  g.traverse(o=>o.userData.district={kind:'district',mode});w.pickables.push(g);
 }
 target(shop,'cafe');target(bus,'schoolbus');
 const portal=new T.Group();stage.add(portal);portal.position.set(18,0,-12);portal.rotation.y=-1;
 for(const x of [-1.5,1.5])put(portal,gold,x,2,0,.35,4,.45);
 put(portal,0x7141bb,0,2,0,2.8,4,.24);
 put(portal,gold,0,4,0,3.6,.4,.48);put(portal,gold,.88,2,.22,.2,.2,.2,'sphere');
 target(portal,'secret');
 const rainbow=new T.Group();stage.add(rainbow);rainbow.position.set(0,8,70);
 for(let j=0;j<6;j++)rainbow.add(new T.Mesh(new T.TorusGeometry(28-j*1.3,.7,6,38,Math.PI),new T.MeshBasicMaterial({color:[0xff4260,0xff9534,0xffd93c,0x52ef95,0x52e3ff,0xaf62ff][j]})));
 const points=new T.BufferGeometry(),xyz=new Float32Array(320*3);
 const material=new T.PointsMaterial({color:0xffffff,size:.14});
 points.setAttribute('position',new T.BufferAttribute(xyz,3));
 const particles=new T.Points(points,material);particles.frustumCulled=false;stage.add(particles);
 const palettes=[['#54b3ee','#c7effb','#fff2d7'],['#5e8fdc','#f5bfd8','#ffca9a'],['#2a255f','#7766b3','#f4a4ad']];
 let time=-1,weather,vehicle,season,growth;
 const tree=new T.Group();stage.add(tree);tree.position.set(11,0,18);
 put(tree,0x985530,0,1.9,0,.65,4,.66);
 const flowers=[];
 for(let j=0;j<10;j++)flowers.push(put(tree,0xffffff,1.4*Math.sin(j*2.4),3.5+j*.24,Math.cos(j*2.4),1.4,1.3,1.4,'sphere'));
 function set(s){
  plot.build(s);
  if(time!==s.time){
   time=s.time;const old=w.sky;w.group.remove(old);old.geometry.dispose();old.material.map.dispose();old.material.dispose();
   w.sky=sky(palettes[time]);w.group.add(w.sky);
   sun.intensity=[1.4,1.25,.83][time];hemi.intensity=time===2?.64:.6;
   w.scene.fog.color.set([0xd4efff,0xffd2bd,0x645e9a][time]).convertSRGBToLinear();
   w.renderer.toneMappingExposure=time===2?.92:.95;
   flags.visible=time===2;bus.visible=time===0;
   market.material.map.dispose();market.material.dispose();
   market.material=labelSprite([['Honey Bakery','Picnic Café','Night Market'][time]],{size:.9}).material;
  }
  season=s.season;
  for(const f of flowers)f.material.color.set([0xff98c7,0x55cd65,0xf89127,0xe1f7ff][season]).convertSRGBToLinear();
  weather=s.weather;rainbow.visible=weather===3;
  particles.visible=!!weather&&weather!==3||time===2;
  material.size=weather===1?.085:.19;material.color.set(weather===1?0x8ae6ff:weather===2?0xffffff:0xffe651);
  if(vehicle!==s.vehicle){
   vehicle=s.vehicle;ride.clear();ride.visible=!!vehicle;
   if(vehicle===1){
    for(const z of [1.1,-1.1])put(ride,dark,0,.64,z,.19,.65,.65,'sphere');
    put(ride,rose,0,1,0,.25,.28,2.3);
    put(ride,rose,0,1.16,-1,1.7,.23,.74);
    for(const d of [-1,1])put(ride,gold,d*.8,1.36,-1,.12,.16,.12,'sphere');put(ride,rose,0,1.45,.95,.14,1,.14);put(ride,dark,0,1.9,.95,1.55,.15,.17);
   }else if(vehicle===2)car(ride,rose,4);
   else if(vehicle===3){
    put(ride,0xb66a34,0,1,0,.81,.76,1.65,'sphere');
    put(ride,0xb66a34,0,1.93,1.24,.47,.68,.63,'sphere');
    for(const d of [-1,1]){
     put(ride,dark,d*.35,2.12,1.61,.09,.1,.08,'sphere');
     put(ride,0xb66a34,d*.26,2.65,1.18,.17,.41,.17,'cone');
     for(const z of [-1,1])put(ride,dark,d*.49,.5,z,.26,1,.29);
    }
   }else if(vehicle===4){
    put(ride,0x996333,0,.41,0,1.43,.55,2.6,'sphere');
    for(const x of [-1,1])put(ride,cream,x*1.15,.8,0,.17,.31,3.2);
    put(ride,dark,-1,2,-.5,.1,4,.1);put(ride,rose,-1.6,3,-.5,1.22,1.75,.1);
   }else if(vehicle===5){
    put(ride,0x7650e7,0,.1,0,3.7,.16,4.2);put(ride,rose,0,.2,0,3,.1,3.6);
    for(const x of [-1,1])for(let j=-2;j<=2;j++)put(ride,gold,x*1.84,.12,j,.56,.14,.14);
   }
  }
  growth=s.care;
 }
 function update(dt,t,moving){
  plot.update(t);
  const p=w.ply;
  if(bus.visible){const a=t*.115;bus.position.set(28*Math.sin(a),0,28*Math.cos(a));bus.rotation.y=a+Math.PI/2}
  portal.position.y=.22+.2*Math.sin(t*2);
  if(ride.visible){
   ride.position.copy(w.player.position);ride.rotation.y=p.ry;
   if(vehicle===5)ride.position.y+=.7+.2*Math.sin(t*2);
   w.player.position.y=ride.position.y+[0,.82,1.55,1.24,.54,.27][vehicle];
   if(vehicle===3)ride.children.forEach(o=>{if(o.position.y===.5)o.rotation.x=moving?.44*Math.sin(t*10+o.position.z+o.position.x*3):0});
  }
  const pet=w.player.userData.pet;if(pet)pet.scale.setScalar(.84+Math.min(6,growth)*.075);
  if(!particles.visible)return;
  particles.position.copy(w.player.position);
  const fire=time===2&&weather!==1&&weather!==2;
  for(let i=0;i<320;i++){
   const a=i*3;
   if(fire&&i<180){
    const phase=t*.63%1,angle=i*2.4,r=(i%15+1)*phase;
    xyz[a]=Math.cos(angle)*r;xyz[a+1]=14+Math.sin(angle)*r-6*phase*phase;xyz[a+2]=28;
   }else{
    xyz[a]=i*37.7%55-27+Math.sin(t+i);xyz[a+2]=i*i*13.87%56-28;
    xyz[a+1]=fire?2+Math.sin(i+t):25-(t*(weather===1?16:3)+i*2.38)%25;
   }
  }
  points.attributes.position.needsUpdate=true;
 }
 return {set,update,plot,speed:()=>vehicle?1.45:1};
}
