// Six columns facing the visitor approaching from the plaza.
export function miniature(stage,w,put,labelSprite){
 const root=new THREE.Group(),wheels=[],trains=[],tags=[];
 stage.add(root);root.position.set(43,0,96);
 const blue=0x42bcf7,red=0xec5269,gold=0xffbe35,cream=0xffefc4,leaf=0x3abb74,dark=0x422e61;
 let last;
 const solid=[];
 function build(s){
  const hash=JSON.stringify([s.tiles,s.rooms.length,s.house]);if(hash===last)return;last=hash;
  for(const t of tags){t.material.map.dispose();t.material.dispose()}
  tags.length=wheels.length=trains.length=solid.length=0;
  root.clear();w.pickables=w.pickables.filter(v=>v.parent!==null||!v.userData.plot);
  put(root,blue,0,.045,0,48,.08,35);
  put(root,0xf8e5a8,0,.1,0,41,.06,29);
  for(let i=0;i<24;i++){
   const x=15-6*(i%6),z=Math.floor(i/6)*6-9,type=s.tiles[i];
   const g=new THREE.Group();g.position.set(x,0,z);root.add(g);
   const box=(c,y,a,b,d,k='box',dx=0,dz=0)=>put(g,c,dx,y,dz,a,b,d,k);
   box([3,4,5].includes(type)?blue:i%2?0x82d987:0x95df8a,.15,5.95,.07,5.95);
   if(type==null)continue;
   if([2,8,11].includes(type)){
    const floors=type===2?s.rooms.length:type===8?2:1;
    for(let j=0;j<floors;j++){
     box(j%2?0xfebfd3:cream,1.55+j*3,4.2,3,4.2);
     for(const d of [-1,1])box(blue,1.9+j*3,.84,1,.14,'box',d*1.25,-2.12);
     box(gold,3+j*3,4.5,.23,4.5);
    }
    box(dark,1.2,1,2,.22,'box',0,-2.14);
    if(type===11){
     for(let j=-3;j<=3;j++)box(j%2?red:cream,2.92,.61,.4,1.42,'box',j*.61,-2.3).rotation.x=-.18;
    }else box(type===8?0xac7bff:red,floors*3+1,3.75,2,3.75,'roof');
    if(type===8)for(const d of [-1,1]){
     box(cream,4,.64,8,.64,'cyl',d*1.96,-2);
     box(0x774bc2,8.9,.94,2,.94,'cone',d*1.96,-2);
    }
    const tag=labelSprite([type===2?s.house||'Nhà của con':type===8?'Castle':'Shop'],{size:1});
    tag.position.set(0,floors*3+2.8,-2);tags.push(tag);g.add(tag);
    g.userData.plot=true;g.traverse(o=>o.userData.district={kind:'district',mode:type===2?'house':type===8?'secret':'cafe'});w.pickables.push(g);
    solid.push([x+43,z+96]);
   }
   if(type===4)box(cream,.2,2.85,.29,2.85,'cyl');
   if(type===0||type===4){
    box(0x924532,2,.38,4,.38,'cyl');
    for(let j=0;j<3;j++)box(leaf,3+j,2-j*.36,1.45,2-j*.36,'sphere');
   }
   if(type===1)for(let j=-1;j<=1;j++){
    box(leaf,1,.18,2,.18,'box',j*1.4);
    box([red,gold,0xc376ec][j+1],2,.76,.74,.5,'sphere',j*1.4);
    box(cream,2,.32,.32,.32,'sphere',j*1.4,-.42);
   }
   if(type===5)for(let j=-3;j<=3;j++)box(0xc57946,.29,3,.3,.75,'box',0,j*.86);
   if(type===6){
    box(dark,2,.27,4,.28);
    const wheel=new THREE.Group();wheel.position.set(0,4,-.3);g.add(wheel);wheels.push(wheel);
    put(wheel,cream,0,0,0,2.5,2.5,1,'torus');
    for(let j=0;j<8;j++){
     const a=j*Math.PI/4;
     put(wheel,j%2?red:gold,2.5*Math.sin(a),2.5*Math.cos(a),0,.81,.81,.83);
     put(wheel,cream,0,0,0,.13,5,.13).rotation.z=a;
    }
   }
   if(type===7){box(cream,.41,2,.62,2,'cyl');box(blue,.81,1.82,.22,1.82,'cyl');box(blue,1.98,.23,2.5,.23,'cyl');box(blue,3,.78,.48,.78,'sphere')}
   if(type===9){
    for(const d of [-1,1])box(dark,.21,6,.09,.14,'box',0,d*.7);
    const train=new THREE.Group();g.add(train);trains.push(train);
    put(train,red,0,1,0,2.6,1.2,1.8);put(train,gold,.6,2,0,1.2,1,1.8);
    for(const d of [-1,1])put(train,dark,d*.82,.5,-.9,.37,.37,.15,'sphere');
   }
   if(type===10){box(red,1.7,2,.24,5).rotation.x=-.6;box(gold,1.5,2,3,.5,'box',0,2)}
  }
 }
 function visit(s){
  build(s);Object.assign(w.ply,{x:43,z:77,y:0,vy:0,ry:0});w.cam.yaw=0;w.cam.pitch=.48;
  w.keys={};w.joy={x:0,y:0};
  w.familyFollowers.forEach(av=>av.position.set(43,0,73));
 }
 return {build,visit,update(t){
  root.visible=Math.hypot(w.ply.x-43,w.ply.z-96)<75;
  if(root.visible){for(const o of wheels)o.rotation.z=t*.62;for(const o of trains)o.position.x=Math.sin(t)*1.48}
 },blocked:(x,z)=>solid.some(([a,b])=>Math.abs(x-a)<2.47&&Math.abs(z-b)<2.47)};
}
