import {stories,looks} from './lanterns.js';

// Outer promenade. Repeated windows, stars and strings of bulbs share batches.
export function boulevard(W,{G,std,mesh,labelSprite,makeAvatar,animateAvatar}){
 const sites=[],ring=new THREE.Group();W.group.add(ring);
 const night=document.createElement('canvas');night.width=4;night.height=256;
 const ctx=night.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,256);
 ['#0c164b','#302071','#7748a7','#fa8793','#ffc389'].forEach((c,i)=>grad.addColorStop([0,.24,.42,.53,1][i],c));
 ctx.fillStyle=grad;ctx.fillRect(0,0,4,256);
 const skyMap=new THREE.CanvasTexture(night);skyMap.encoding=THREE.sRGBEncoding;
 const dayMap=W.sky.material.map,dayFog=W.scene.fog.color.clone();
 const golden=0xffd168,ice=0x7ff6ff,pink=0xff80c8,ivory=0xfff3cb,navy=0x252653;
 const colors={rose:0xe24c99,aqua:0x009fae,sun:0xf38a29};
 const mats=new Map();
 function mat(c,light=false){
   const k=String(c)+light;
   if(!mats.has(k))mats.set(k,light?new THREE.MeshBasicMaterial({color:new THREE.Color(c).convertSRGBToLinear()}):std(c));
   return mats.get(k);
 }
 function put(g,shape,c,x,y,z,w,h,d,glow=false){
   const o=mesh(G[shape],mat(c,glow),x,y,z,w,h,d,false);g.add(o);return o;
 }
 function batch(g,shape,c,values){
   const inst=new THREE.InstancedMesh(G[shape],mat(c,true),values.length),m=new THREE.Matrix4();
   values.forEach(([x,y,z,s,h=s,d=s],i)=>inst.setMatrixAt(i,m.makeScale(s,h,d).setPosition(x,y,z)));
   g.add(inst);return inst;
 }
 function road(r,w,col,height=.04){
   const m=mesh(new THREE.RingGeometry(r-w,r+w,160),mat(col),0,height,0,1,1,1,false);
   m.rotation.x=-Math.PI/2;ring.add(m);
 }
 road(192,36,0x393772);road(169,5,0x925990,.065);
 for(const r of [164,174])road(r,.15,golden,.08);
 const stars=[],bulbs=[],windows=[];
 for(let j=0;j<480;j++){
   const a=j*2.4,r=170+j%55;
   stars.push([r*Math.sin(a),16+(j*31%51),r*Math.cos(a),.11+j%5*.043]);
 }
 for(let n=0;n<144;n++){
   const a=n*Math.PI/72,r=219+n%5,h=6+(n*17%29);
   const x=r*Math.sin(a),z=r*Math.cos(a);
   put(ring,'box',[navy,0x5f469a,0x394e9c][n%3],x,h/2,z,8,h,8).rotation.y=a;
   for(let j=2;j<h;j+=3)for(const s of [-2,0,2])if((n+j+s)%4)windows.push([x-4.1*Math.sin(a)+s*Math.cos(a),j,z-4.1*Math.cos(a)-s*Math.sin(a),.48,.78,.48]);
   for(const r of [164,174])bulbs.push([r*Math.sin(a),.3,r*Math.cos(a),.25]);
 }
 batch(ring,'box',0xffdc87,windows);
 batch(ring,'head',golden,bulbs);
 const twinkle=batch(ring,'sphere',ivory,stars);
 // Soft, additive lamp halos. Single texture and a shared material per colour.
 const glow=document.createElement('canvas');glow.width=glow.height=64;
 const brush=glow.getContext('2d'),fade=brush.createRadialGradient(32,32,0,32,32,32);
 fade.addColorStop(0,'rgba(255,255,255,0.95)');fade.addColorStop(.28,'rgba(255,255,255,.36)');fade.addColorStop(1,'rgba(255,255,255,0)');
 brush.fillStyle=fade;brush.fillRect(0,0,64,64);
 const halo=new THREE.CanvasTexture(glow);
 const shines=[golden,pink,ice].map(color=>new THREE.SpriteMaterial({map:halo,color,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
 function shine(g,x,y,z,k,width){
   const m=new THREE.Sprite(shines[k]);m.position.set(x,y,z);m.scale.set(width,width,1);g.add(m);return m;
 }
 const arc=(g,x,y,z,r,color)=>put(g,'torus',color,x,y,z,r,r,1.7,true);
 function build(g,i,c){
   const gold=golden;
   function tower(x,z,h,w){
     put(g,'cyl',0xffe2ce,x,h/2,z,w,h,w);
     put(g,'cone',c,x,h+w,z,w*1.25,w*2.3,w*1.25);
     for(const y of [.35,h*.56,h])put(g,'cyl',gold,x,y,z,w*1.07,.22,w*1.07,true);
     for(let y=2;y<h;y+=3)put(g,'wall',gold,x,y,z+w,.65,1.35,.12,true);
     put(g,'sphere',ivory,x,h+w*2.2,z,.45,.45,.45,true);
   }
   let spinner;
   if(i===0){
     for(const d of [-1,1])tower(d*6,0,8,1.9);
     for(let n=0;n<3;n++)arc(g,0,4,-.3*n,5+n*.5,[gold,c,ice][n]);
     for(let n=-2;n<=2;n++){
       put(g,'cyl',gold,n*1.6,8,1,.04,3,.04,true);
       put(g,'sphere',n%2?gold:pink,n*1.6,6.6,1,.63,.84,.63,true);
     }
   }else if(i===1){
     tower(0,0,9,3);
     spinner=new THREE.Group();spinner.position.set(0,8,3.5);g.add(spinner);
     for(let n=0;n<4;n++){
       const arm=new THREE.Group();arm.rotation.z=n*Math.PI/2;spinner.add(arm);
       put(arm,'wall',gold,0,3,0,.26,6,.32,true);
       put(arm,'wall',n%2?c:ivory,.76,4,0,1.4,4,.25);
     }
     put(spinner,'sphere',gold,0,0,.33,.85,.85,.6,true);
   }else if(i===2||i===6){
     for(let n=-3;n<=3;n++){
       const h=4+(3-Math.abs(n))*2,z=-Math.abs(n)%2*3,x=n*2.6;
       put(g,'cone',n%2?c:i===2?pink:ice,x,h/2,z,2,h,2).rotation.z=-n*.12;
       put(g,'sphere',gold,x+n*.06*h,h,z,.4,.4,.4,true);
       if(i===2)for(let k=0;k<6;k++)put(g,'sphere',k%2?c:pink,x+n*.06*h+Math.sin(k*1.047),h+Math.cos(k*1.047),z-.2,.65,.66,.36);
     }
     if(i===6)arc(g,0,7,-3,7,ivory);
   }else if(i===3){
     for(let n=-2;n<=2;n++){
       put(g,'cyl',0x703759,n*3,3,0,.6,6,.6);
       put(g,'sphere',0x2ea880,n*3,8-Math.abs(n),-1,4,3.5,3.5);
     }
     put(g,'wall',c,0,5,3,7,4,4);put(g,'roof',gold,0,8,3,6,3,4);
     for(const x of [-2,2])put(g,'wall',ivory,x,5,5,1.5,2,.2,true);
     for(let k=0;k<7;k++)put(g,'box',gold,0,k*.48,6-k*.45,2,.22,.55);
   }else if(i===4){
     tower(0,0,11,2.65);
     spinner=new THREE.Group();spinner.position.y=11;g.add(spinner);
     for(const d of [-1,1])put(spinner,'cone',gold,d*5,0,0,1,10,1,true).rotation.z=d*Math.PI/2;
     for(const y of [3,7])put(g,'cyl',c,0,y,0,2.7,1.8,2.7);
   }else if(i===5){
     for(let n=0;n<4;n++){
       const w=6-n;
       put(g,'box',c,0,1.5+3*n,0,w,3,w);
       put(g,'roof',0x3c3985,0,3+3*n,0,w,2,w);
       for(let k=-2;k<=2;k++)put(g,'sphere',gold,k*w*.3,2.1+3*n,w*.64,.34,.54,.34,true);
     }
   }else{
     for(let n=-2;n<=2;n++)tower(n*3.6,-Math.abs(n),13-Math.abs(n)*3,2.1);
     arc(g,0,10,-4,9,ivory);
     for(let j=0;j<5;j++)put(g,'wall',gold,0,17.4,0,.48,4,.3,true).rotation.z=j*Math.PI/5;
   }
   return spinner;
 }
 for(let i=0;i<8;i++){
   const a=(i+.5)*Math.PI/4,g=new THREE.Group();
   g.position.set(188*Math.sin(a),0,188*Math.cos(a));g.rotation.y=a+Math.PI;ring.add(g);
   put(g,'cyl',0x62549c,0,.05,0,13,.2,13);
   put(g,'box',0x966ba1,0,.09,43,6,.12,64);
   const lights=[];
   for(const d of [-1,1]){
     for(let n=0;n<12;n++){
       const x=d*(9+Math.sin(n)),z=n*2;
       lights.push([x,1,z,.22]);
       if(n%3===0){
         put(g,'cyl',navy,x,2,z,.13,4,.13);
         put(g,'sphere',n%2?pink:golden,x,4,z,.65,.88,.65,true);
         put(g,'cone',navy,x,5,z,.92,.7,.92);
         shine(g,x,4,z+.59,n%2,5.8);
       }
     }
   }
   for(let n=-10;n<=10;n++)lights.push([n,13+n*n*.04,-6,.22]);
   batch(g,'head',ice,lights);
   // Pairs of illuminated arches frame the promenade.
   for(const d of [-1,1]){
     for(let j=0;j<3;j++){
       const x=d*(15+j*4);
       put(g,'cyl',navy,x,6,-4,1.5,12,1.5);
       put(g,'cone',j%2?ice:pink,x,14,-4,2,4,2,true);
       shine(g,x,16,-4,j%2,7);
     }
   }
   const b=new THREE.Group();g.add(b);
   const tag=labelSprite([stories[i][1]],{size:1.2});tag.position.set(0,i===7?5.5:2,8);g.add(tag);
   g.updateMatrixWorld(true);
   sites.push({g,a,b,tag});
 }
 const rays=new THREE.BufferGeometry(),dots=new Float32Array(180*3);
 rays.setAttribute('position',new THREE.BufferAttribute(dots,3));
 const fireworks=new THREE.Points(rays,new THREE.PointsMaterial({color:golden,size:.52,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
 fireworks.frustumCulled=false;ring.add(fireworks);
 function sparkle(s,time){
   fireworks.visible=true;fireworks.position.copy(s.g.position);fireworks.rotation.copy(s.g.rotation);
   for(let n=0;n<180;n++){
     const a=n*2.4,u=(time*.43+n%3/3)%1,r=(1-(1-u)**3)*(4+n%7*.6);
     dots[n*3]=(n%3-1)*11+Math.sin(a)*r;
     dots[n*3+1]=13+Math.cos(a)*r-7*u*u;
     dots[n*3+2]=-5+Math.sin(n)*2;
   }
   rays.attributes.position.needsUpdate=true;
 }
 function reunion(site){
   site.family=looks.map((look,j)=>{
     const av=makeAvatar(look,{shadow:false,hairHex:j>=3?[0x878796,0xffffff,0x574244,0xb2b1ac][j-3]:undefined});
     if(j===1){av.scale.setScalar(.56);av.userData.headG.scale.setScalar(1.38)}
     if(j===5)av.userData.body.scale.set(1.32,1,1.25);
     if(j===6)av.userData.body.scale.set(.83,1.06,.85);
     av.position.set((j-3)*2.3,.2,j<3?5.3:6.6);
     site.g.add(av);return av;
   });
 }
 let dusk=false;
 function showSite(i,party=false){
   const site=sites[i],p=site.g.localToWorld(new THREE.Vector3(0,0,18));
   Object.assign(W.ply,{x:p.x,z:p.z,y:0,vy:0,ry:site.a});
   W.cam.yaw=site.a;W.cam.pitch=.32;W.keys={};W.joy={x:0,y:0};
   W.familyFollowers.forEach(av=>av.position.copy(p));site.party=party;
 }
 function near(){
   return sites.findIndex(({g})=>Math.hypot(g.position.x-W.ply.x,g.position.z-W.ply.z)<27);
 }
 function update(t){
   const r=Math.hypot(W.ply.x,W.ply.z);
   ring.visible=r>71;
   if(dusk!==(r>151)){
     dusk=!dusk;W.sky.material.map=dusk?skyMap:dayMap;
     W.scene.fog.color.copy(dusk?new THREE.Color(0x543471).convertSRGBToLinear():dayFog);
   }
   if(!ring.visible)return;
   fireworks.visible=false;
   twinkle.rotation.y=t*.014;
   sites.forEach((s,i)=>{
     const {g,b,tag}=s;
     g.visible=Math.hypot(g.position.x-W.ply.x,g.position.z-W.ply.z)<118;
     if(!g.visible)return;
     const paint=W.festival?.builds[i];
     tag.visible=!!paint;
     if(!paint)return;
     if(!s.done){
       s.done=true;s.rotor=build(b,i,colors[paint]);
       g.traverse(o=>o.userData.district={kind:'district',mode:'site',index:i});W.pickables.push(g);
     }
     if(i===7){
       if(!s.family)reunion(s);
       s.family.forEach((av,k)=>{
         animateAvatar(av,t,false);
         av.userData.armR.rotation.z=2.2+.36*Math.cos(t*4+k);
       });
     }
     if(dusk&&Math.hypot(g.position.x-W.ply.x,g.position.z-W.ply.z)<31)sparkle(s,t);
     if(s.party){s.party=false;s.start=t;W.cheer()}
     b.scale.y=s.start===undefined?1:Math.max(.02,Math.min(1,(t-s.start)/1.25));
     if(s.rotor)s.rotor.rotation[i===1?'z':'y']=t*(i===1?.7:1.2);
     tag.position.y=(i===7?5.5:2)+.2*Math.sin(t*2);
   });
 }
 return {showSite,near,update};
}
