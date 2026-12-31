// Orthographic sphere. Only the longitude changes while a child turns the globe.
const TAU=Math.PI*2;
const longitude=i=>((i>>1)*60+(i%2?15:-15))*TAU/360;
const lat=[.46,-.27,.32,-.49,.50,-.24,.34,-.45,.48,-.4,.41,-.39];
const closeAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
const stops=[[19,27,445],[50,20,407],[21,67,410],[81,26,445],[76,65,390],[36,95,645],[95,11,880],[4,52,880]];
const stored='bong-bay-port';
export function arrived(i){try{localStorage.setItem(stored,String(i))}catch{}}
function surface(canvas){
 const n=504,size=1536,h=size/2;
 const ink=canvas.getContext('2d'),out=ink.createImageData(n,n);
 const shading=ink.createRadialGradient(n*.31,n*.24,n*.06,n*.43,n*.39,n*.71);
 shading.addColorStop(0,'#fff0cb65');
 shading.addColorStop(.48,'#ffffff00');
 shading.addColorStop(.8,'#16387b36');
 shading.addColorStop(1,'#1f266a9c');
 const tiles=document.createElement('canvas');tiles.width=size;tiles.height=h;
 const ctx=tiles.getContext('2d');
 const blue=ctx.createLinearGradient(0,0,0,h);
 blue.addColorStop(0,'#c5faff');blue.addColorStop(.35,'#6de9f7');blue.addColorStop(1,'#48ace9');
 ctx.fillStyle=blue;ctx.fillRect(0,0,size,h);
 ctx.strokeStyle='#eefbff5c';ctx.lineWidth=2;
 for(let x=0;x<size;x+=size/16){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke()}
 for(let y=0;y<h;y+=h/8){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(size,y);ctx.stroke()}
 const dx=[],base=[],pixel=[];
 for(let j=0;j<n;j++){
  const y=2*(j+.5)/n-1,width=Math.sqrt(1-y*y);
  for(let i=0;i<n;i++){
   const x=2*(i+.5)/n-1;if(Math.abs(x)>width)continue;
   pixel.push(j*n+i);base.push(Math.floor((.5+Math.asin(y)/Math.PI)*h)*size);
   dx.push(Math.floor((.5+Math.asin(x/width)/TAU)*size));
  }
 }
 const columns=Uint16Array.from(dx),rows=Uint32Array.from(base),dest=Uint32Array.from(pixel),pixels=new Uint32Array(out.data.buffer);
 let tex,prev=-1;
 function refresh(){tex=new Uint32Array(ctx.getImageData(0,0,size,h).data.buffer);prev=-1}
 refresh();
 return {
  paint(angle){
   const start=Math.round(angle*size/TAU+size*2)%size;
   if(start===prev)return;
   prev=start;
   for(let j=0;j<dest.length;j++)pixels[dest[j]]=tex[rows[j]+(columns[j]+start)%size];
   ink.putImageData(out,0,0);
   ink.save();
   ink.globalCompositeOperation='source-atop';
   ink.fillStyle=shading;
   ink.fillRect(0,0,n,n);
   ink.restore();
  },
  land(map){
   const path=new Path2D();
   for(const {geometry:g} of map.features){
    for(const poly of g.type==='Polygon'?[g.coordinates]:g.coordinates){
     for(const ring of poly){
      ring.forEach(([x,y],i)=>path[i?'lineTo':'moveTo']((x+180)*size/360,(90-y)*h/180));
      path.closePath();
     }
    }
   }
   const green=ctx.createLinearGradient(0,0,0,h);
   green.addColorStop(0,'#e8ffe0');green.addColorStop(.36,'#a5e373');green.addColorStop(.7,'#7bd68d');green.addColorStop(1,'#ddffed');
   ctx.lineJoin='round';ctx.strokeStyle='#fff6b9';ctx.lineWidth=5;ctx.stroke(path);ctx.fillStyle=green;ctx.fill(path);
   ctx.strokeStyle='#fffce457';ctx.lineWidth=1;ctx.stroke(path);
   for(let j=0;j<155;j++){
    const x=(j*711)%size,y=(j*227)%h;
    if(ctx.isPointInPath(path,x,y))continue;
    ctx.strokeStyle='#fff9';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+5,y+7,x+12,y);ctx.quadraticCurveTo(x+18,y+7,x+24,y);ctx.stroke();
   }
   refresh();
  }
 };
}
export function globe(root,rooms,progress,album,total){
 let from=0;
 try{from=Number(localStorage.getItem(stored))}catch{}
 if(!rooms[from])from=0;
 let to=rooms.findIndex((_,i)=>i!==from&&!progress[i]?.won);
 if(to<0)to=(from+1)%12;
 const options=rooms.map(([name],i)=>`<option value="${i}">${name}</option>`).join('');
 root.innerHTML=`<section class="orbit">
  <header><a href="#bay">‹ Về phố</a><strong>Vịnh Bí Mật</strong><b>★ ${total} / 12</b></header>
  <div class="o-stage">
   <div class="o-stars" aria-hidden="true">✦</div>
   <div class="o-planet" tabindex="0" aria-label="Kéo quả địa cầu hoặc dùng phím trái phải để xoay">
    <canvas width="504" height="504"></canvas>
    <div class="o-ring"></div>
    ${rooms.map(([name],i)=>{
     const [x,y,z]=stops[i]||[i%2*100,i>=10?100:0,200];
     return `<button class="o-pin" data-pin="${i}" aria-label="Đến ${name}"><i style="${i>=8?'background-image:url(assets/bong-bay/field.webp);':''}background-position:${x}% ${y}%;background-size:${z}% auto"></i><span>${progress[i]?.won?'★ ':''}${name}</span></button>`
    }).join('')}
   </div>
   <button class="o-left" aria-label="Xoay trái">‹</button><button class="o-right" aria-label="Xoay phải">›</button>
  </div>
  <div class="o-route">
   <p aria-live="polite">Xoay quả cầu rồi chạm nơi con muốn đến.</p>
   <div class="o-ticket"><label>ĐI TỪ<select id="o-from">${options}</select></label><button aria-label="Đổi chiều" id="o-swap">⇄</button><label>ĐẾN<select id="o-to">${options}</select></label></div>
   <button class="bm-main" id="o-go"></button>
  </div>
  <div class="o-actions">${album?'<a href="#bay/album">Túi ảnh</a>':''}<a href="#bay/map">Bản đồ phẳng</a><a href="#play">Thế giới khác</a></div>
 </section>`;
 const get=s=>root.querySelector(s),world=get('.o-planet'),pins=[...world.querySelectorAll('.o-pin')];
 const tex=surface(get('canvas')),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let angle=longitude(to)-1.1,target=angle,drag=null,moved=false,busy=false,last=0;
 const at=get('#o-from'),end=get('#o-to'),go=get('#o-go');
 function draw(){
  angle=closeAngle(angle);tex.paint(angle);
  pins.forEach((pin,i)=>{
   const x=longitude(i)-angle,cy=Math.cos(lat[i]),depth=cy*Math.cos(x);
   pin.hidden=depth<.32;
   if(pin.hidden)return;
   pin.style.left=(50+Math.sin(x)*cy*44)+'%';
   pin.style.top=(50-Math.sin(lat[i])*54)+'%';
   pin.style.transform='translate(-50%,-50%) scale('+(.61+depth*.42)+')';
   pin.style.zIndex=Math.round(depth*10)+2;
  });
 }
 function sync(){
  at.value=from;end.value=to;
  pins.forEach((p,i)=>{p.setAttribute('aria-pressed',String(i===to));p.classList.toggle('o-origin',i===from)});
  go.textContent='Đến '+rooms[to][0]+' →';
 }
 function turn(v){target=closeAngle(v);if(reduce){angle=target;draw()}}
 function choose(i){
  if(busy)return;
  if(i===from)from=to;
  to=i;turn(longitude(i));sync();
  get('.o-route p').textContent='Từ '+rooms[from][0]+' đến '+rooms[to][0]+'. Sẵn sàng chưa?';
 }
 at.onchange=()=>{if(+at.value===to)to=from;from=+at.value;choose(to)};
 end.onchange=()=>choose(+end.value);
 get('#o-swap').onclick=()=>choose(from);
 get('.o-left').onclick=()=>turn(target-Math.PI/3);
 get('.o-right').onclick=()=>turn(target+Math.PI/3);
 world.onkeydown=ev=>{if(['ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();turn(target+(ev.key==='ArrowLeft'?-1:1)*Math.PI/2)}};
 world.onpointerdown=ev=>{
  if(drag||busy)return;
  drag={id:ev.pointerId,x:ev.clientX,start:angle};moved=false;
 };
 world.onpointermove=ev=>{
  if(drag?.id!==ev.pointerId)return;
  const diff=ev.clientX-drag.x;
  if(Math.abs(diff)<6&&!moved)return;
  world.setPointerCapture(ev.pointerId);moved=true;
  target=angle=drag.start-diff/world.clientWidth*3.4;draw();
 };
 world.onpointerup=world.onpointercancel=world.onpointerleave=ev=>{if(drag?.id===ev.pointerId)drag=null};
 pins.forEach((p,i)=>p.onclick=ev=>{if(!moved||!ev.detail)choose(i)});
 go.onclick=()=>{
  if(busy)return;
  busy=true;turn(longitude(to));go.disabled=true;
  go.textContent='Đang bay đến '+rooms[to][0]+'…';
  world.classList.add('o-flying');
  setTimeout(()=>{if(world.isConnected)location.hash='bay/'+to},reduce?0:680);
 };
 function frame(time){
  if(!world.isConnected)return;
  if(!drag&&time-last>=30){
   const d=closeAngle(target-angle);
   if(Math.abs(d)>.001){angle+=d*.21;draw();last=time}
  }
  requestAnimationFrame(frame);
 }
 sync();draw();turn(longitude(to)-.33);
 fetch('assets/world-culture-map.json').then(r=>r.json()).then(map=>{if(world.isConnected){tex.land(map);draw()}}).catch(()=>{});
 requestAnimationFrame(frame);
}
