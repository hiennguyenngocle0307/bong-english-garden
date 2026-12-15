// Studded toy islands, with little articulated runners in the race lanes.
export function islandStage(track,block,sign,z,index){
 const side=index%2?1:-1, x=side>0?14:-17;
 const mint=[0x36d9ac,0xff8a97,0xffcc54,0x9a83ff][index%4];
 block(x,-2.1,z,12,3,13,0x4554ad);
 block(x,-.45,z,13,.9,14,mint);
 for(let i=-2;i<=2;i++)for(const j of [-1,1])block(x+i*2,.14,z+5*j,.56,.4,.56,mint,2);
 for(const dx of [-4,4]){
   block(x+dx,1.7,z+3,1,4,1,0xad674a);
   block(x+dx,4,z+3,3,2.2,3,0x36bc88);
   block(x+dx,5.55,z+3,2,1,2,0x9aea72);
 }
 const pet=makePet(track,block,index,x,z);
 sign(pet.name,x,6,z);
 return pet;
}
export function makePet(track,block,index,x=0,z=0){
 const animal=new THREE.Group();track.add(animal);
 const piece=(...args)=>{const m=block(...args);animal.add(m);return m};
 const [name,coat]=[['Bunny',0xffeff9],['Fox',0xff9443],['Panda',0xffffff],['Cat',0xffd971]][index%4];
 const dark=0x312853;
 piece(0,1.32,0,2,1.7,1.55,coat);
 piece(0,2.65,0,2.45,1.95,1.95,coat);
 piece(0,1.3,-.79,1.1,1,.12,0xfff3d5);
 const legs=[];
 for(const d of [-1,1]){
   const tall=name==='Bunny',panda=name==='Panda';
   piece(d*.79,tall?4.1:3.7,0,.65,tall?1.82:.85,.66,panda?dark:coat);
   piece(d*.79,tall?4.1:3.7,-.35,.35,tall?1.3:.45,.07,0xff829c);
   piece(d*.55,2.69,-1,.37,panda?.67:.47,.18,dark);
   piece(d*.58,2.78,-1.12,.12,.12,.05,0xffffff);
   piece(d*.8,2.34,-1,.34,.14,.13,0xff8e94);
   legs.push(piece(d*.6,.4,0,.56,.76,.9,panda?dark:coat));
   piece(d*1.16,1.45,0,.41,1.1,.7,panda?dark:coat).rotation.z=d*.42;
 }
 const tail=piece(0,1.13,.96,.76,.78,.85,name==='Panda'?dark:0xfff6f1);
 if(name==='Fox'||name==='Cat'){
   tail.position.set(.83,1.27,1.1);tail.scale.set(.6,1.75,.65);tail.rotation.z=-.57;
 }
 piece(0,2.38,-1.12,.7,.41,.24,0xfffbee);
 piece(0,2.54,-1.3,.23,.2,.14,dark);

 return {animal,z,name,update(t){
   animal.position.set(x+Math.sin(t*1.55)*2,Math.abs(Math.sin(t*5))*.38,z);
   animal.rotation.y=-Math.cos(t*1.55)*.58;
   legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*Math.sin(t*5)*.65);
 }};
}

export function driveControls(root,key){
 const stick=root.querySelector('#race-stick'),knob=stick.querySelector('i');
 let pointer=null,last='';
 function steer(e){
   const r=stick.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1;
   const scale=32/Math.max(1,Math.hypot(x,y));
   knob.style.transform='translate('+x*scale+'px,'+y*scale+'px)';
   const k=Math.abs(y)>.56&&Math.abs(y)>Math.abs(x)?(y>0?'arrowdown':' '):x<-.32?'leftLane':x>.32?'rightLane':'middleLane';
   if(last!==k)key(k);last=k;
 }
 stick.onpointerdown=e=>{pointer=e.pointerId;stick.setPointerCapture(pointer);steer(e)};
 stick.onpointermove=e=>{if(pointer===e.pointerId)steer(e)};
 stick.onlostpointercapture=()=>{pointer=null;last='';knob.style.transform=''};
 stick.onclick=e=>{if(!e.detail)key('middleLane')};
 root.querySelectorAll('[data-move]').forEach(b=>{
   b.onpointerdown=e=>{e.preventDefault();key(b.dataset.move)};
   b.onclick=e=>{if(!e.detail)key(b.dataset.move)};
 });
}
