import {animateAvatar} from './city-world.js?v=world-tour1';

// Heights are relative to the last seam. A new impulse is earned only once per seam.
const drills=[
  ['Chạm vạch','Jump!', 'Nhảy lên rồi chạm ↗ khi chân đến vạch xanh.',[1]],
  ['Bật liên tiếp','Keep going!', 'Nhấn Shift hoặc xoay mỗi khi vạch xanh sáng.',[0,0]],
  ['Đổi hướng','Left, then right!', 'Nhìn mũi tên. Bật trái, phải rồi trái.',[-1,1,-1]],
  ['Tường di động','Follow the light!', 'Vệt sáng trượt sang bên nào, bật về bên đó.',[0,0,0,0]],
  ['Thử thách Shift','Unlock, turn, lock!', 'Khi đang bay, mở khóa, xoay theo mũi tên rồi khóa lại lúc xanh.',[1,-1,-1,1]]
];
const step=2.8, floor=16, peak=3.05;
const storage='bong-seam-school-v1';

export function school({w,root,box,group,meet,leave,exit,sayEn,chime,toast}){
  const p=w.ply;
  let medals=0;
  try{medals=Number(localStorage.getItem(storage))&31}catch{}
  let level,course,bars,markers,segments,offset,threshold,chain,elapsed,phase,locked,turn,opening,camY,yaw,aim,
      direction,slow,notice,tip,angle,count,lockBtn,clock,wasReady;
  const get=id=>root.querySelector('#'+id);
  const wins=()=>drills.filter((_,i)=>medals&(1<<i)).length;
  function start(i){
    level=i;course=drills[i][3];slow=i===0;
    group.clear();
    bars=[];markers=[];segments=[];
    threshold=step-[.6,.45,.26,.2,.34][i];
    root.style.setProperty('--start',(50-50*Math.sqrt(1-threshold/peak))+'%');
    box(0,floor-.5,-5,13,1,8,0x343476);
    box(0,floor,-5,13,.12,8,0x92e4ff);
    course.forEach((_,n)=>{
      const h=floor+n*step;
      const segment=new THREE.Group();group.add(segment);segments.push(segment);
      segment.add(box(0,h+step/2,0,12,step-.12,3,[0x5847c7,0x3764c7,0x853cc7,0x295bb8][n]));
      bars.push(box(0,h+step,-1.56,12,.14,.22,0xffcb39+n));
      const pair=[];
      for(const side of [-1,1]){
        segment.add(box(side*5.85,h+step/2,-1.53,.18,step-.42,.15,0x93bcff));
        pair.push(box(0,h+step+side*.2,-1.73,.72,.17,.15,0xffed83));
      }
      segment.add(bars[n],...pair);
      markers.push(pair);
    });
    const top=floor+course.length*step;
    for(const side of [-1,1])box(side*5,top+1.6,0,.22,3.2,.22,0xffffff);
    for(let j=0;j<10;j++)box(j-4.5,top+3,0,1,.7,.22,j%2?0xff8cc4:0xffdc52);
    root.innerHTML=`<div class="drill">
      <header><button id="road">‹ Đường phố</button><select id="drills" aria-label="Chọn bài tập">${drills.map(([name],n)=>`<option value="${n}" ${n===i?'selected':''}>${medals&(1<<n)?'★ ':''}${n+1}. ${name}</option>`).join('')}</select><button id="town">Thành phố</button></header>
      <div class="coach"><button id="hear" lang="en">🔊 ${drills[i][1]}</button> <b id="chain"></b>
      <div id="tip" role="status"></div><div class="timing"><i></i></div></div>
      <footer><div><button id="slow">Chậm</button><button id="lock"></button><button id="retry">↻ Tập lại</button></div>
      <div><button id="left">↖ 45°</button><button id="launch">↑ Nhảy</button><button id="right">45° ↗</button></div>
      <small>Space · Phẩy / chấm hoặc vuốt ngang · Shift</small></footer></div>`;
    get('road').onclick=leave;get('town').onclick=exit;
    get('drills').onchange=e=>{w.keys={};start(+e.target.value)};
    get('hear').onclick=()=>sayEn(drills[i][1]);
    get('slow').onclick=()=>{slow=!slow;get('slow').setAttribute('aria-pressed',slow)};
    get('slow').setAttribute('aria-pressed',slow);
    get('retry').onclick=()=>reset();
    tip=get('tip');angle=get('launch');count=get('chain');lockBtn=get('lock');
    for(const [id,fn] of [['left',()=>flick(-1)],['right',()=>flick(1)],['launch',jump],['lock',toggle]]){
      get(id).onpointerdown=e=>{e.preventDefault();fn()};
      get(id).onclick=e=>{if(!e.detail)fn()};
    }
    reset();
  }
  function reset(message=''){
    phase='idle';chain=elapsed=turn=yaw=aim=clock=offset=0;locked=true;wasReady=false;
    camY=p.y=floor;p.z=-2.3;p.x=0;p.vy=0;
    notice=message||drills[level][2];opening=false;
    show();
  }
  function show(){
    const dir=direction===1?'↗ Phải':direction===-1?'↖ Trái':'↖ hoặc ↗';
    const text=phase==='idle'?notice:phase==='finish'?'Great job!':opening?
      (level===4&&turn?'Khóa lại ngay!':level===4&&locked?'Mở khóa rồi xoay '+dir:dir+' · Ngay bây giờ!'):
      notice||(level===4&&locked?'Mở khóa bằng Shift': 'Chờ vạch xanh…');
    if(tip.textContent!==text)tip.textContent=text;
    count.textContent='★ '+chain+'/'+course.length;
    lockBtn.hidden=level!==1&&level!==4;
    lockBtn.textContent=locked?'🔒 Shift':'🔓 Shift';
    angle.textContent=phase==='idle'?'↑ Nhảy':opening?dir:'↑ Đang bay';
    angle.disabled=phase!=='idle';
    root.classList.toggle('on-seam',opening);
  }
  function jump(){
    if(phase!=='idle')return;
    phase='air';elapsed=0;notice='';locked=true;turn=0;
    direction=course[chain];show();
  }
  function flick(side){
    if(phase!=='air')return;
    aim=side;
    if(level===4){
      if(locked){notice='Mở khóa trước khi xoay nhé';return}
      turn=side;notice='Đợi xanh rồi khóa lại';return;
    }
    if(!opening){notice='Hơi sớm! Đợi chân đến vạch.';show();return}
    bounce(side);
  }
  function toggle(){
    if(phase!=='air')return;
    locked=!locked;
    if(level===4){
      if(!locked){turn=0;notice='Xoay theo mũi tên';}
      else if(opening&&turn)bounce(turn);
      else notice='Mở khóa, xoay rồi khóa lúc xanh.';
    }else if(opening && level===1)bounce(locked?1:-1);
    show();
  }
  function bounce(side){
    if(direction && side!==direction){notice='Đổi bên theo mũi tên nhé!';aim=0;turn=0;tip.textContent=notice;return}
    chain++;offset=p.y-floor-chain*step;aim=side;opening=false;elapsed=0;turn=0;locked=true;wasReady=false;
    notice='';chime();
    if(chain===course.length)phase='finish';
    else direction=course[chain];
    show();
  }
  function update(dt,t,camera){
    if(phase==='talk')return;
    const delta=dt*(slow ? .53 : 1);
    clock+=delta;
    const duration=[1.75,1.45,1.3,1.25,1.55][level];
    if(phase==='air'){
      elapsed+=delta/duration;
      const height=4*peak*elapsed*(1-elapsed);
      p.y=floor+chain*step+height+offset*Math.max(0,1-4*elapsed);
      opening=height>=threshold;
      if(level===0&&opening)elapsed=Math.min(elapsed,.5);
      if(level===3)direction=Math.sin(clock*1.45+chain)>0?1:-1;
      if(opening)wasReady=true;
      if(elapsed>=1)reset(wasReady?'Muộn một nhịp. Nhảy lại và xoay lúc xanh nhé!':drills[level][2]);
    }else if(phase==='finish'){
      elapsed+=delta*1.6;
      const k=Math.min(elapsed,1);
      p.y=floor+chain*step+5*k*(1-k)+offset*(1-k);p.z=-2.3+2.3*k;
      if(k===1){phase='talk';root.classList.remove('on-seam');meet(level);return}
    }
    for(let n=0;n<bars.length;n++){
      const active=n===chain;
      bars[n].material.color.setHex(n<chain?0x36efb4:active&&opening?0x00ff75:active?0xffc400:0x45529f).convertSRGBToLinear();
      const side=level===3?Math.sign(Math.sin(clock*1.45+n))||1:course[n];
      segments[n].position.x=level===3?2*Math.sin(clock*1.45+n):0;
      const x=level===3?2.4*Math.sin(clock*1.45+n):side*3;
      markers[n].forEach((m,j)=>{
        m.visible=n>=chain;m.position.x=x;
        m.rotation.z=side?(j?-1:1)*side*.7:0;
      });
    }
    if(phase==='air'&&(opening!==root.classList.contains('on-seam')||level===3||level===4))show();
    root.querySelector('.timing i').style.width=Math.min(100,100*elapsed)+'%';
    yaw+=(aim*.785-yaw)*Math.min(1,dt*22);
    if(!turn && Math.abs(yaw-aim*.785)<.025)aim=0;
    const player=w.player;player.position.set(p.x,p.y,p.z);player.rotation.y=yaw;
    animateAvatar(player,t,false);
    if(phase==='air')for(const arm of [player.userData.armL,player.userData.armR])arm.rotation.set(-2.4,0,0);
    camY+=(p.y-camY)*Math.min(1,dt*9);
    const dist=Math.max(12,8/camera.aspect);
    camera.position.set(-Math.sin(yaw)*dist,camY+3,p.z-Math.cos(yaw)*dist);
    camera.lookAt(0,camY+2,p.z);
  }
  function key(k){
    if(k===','||k==='<')flick(-1);
    else if(k==='.'||k==='>')flick(1);
    else if(k==='shift')toggle();
  }
  function award(){
    medals|=1<<level;
    try{localStorage.setItem(storage,String(medals))}catch{toast('Chưa lưu được huy hiệu.')}
    return wins();
  }
  start(Math.max(0,drills.findIndex((_,i)=>!(medals&(1<<i)))));
  return {start,update,key,jump,award,flick};
}
