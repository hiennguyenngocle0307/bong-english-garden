import {labelSprite} from './city-world.js?v=world-tour1';

const words=[['SUN','mặt trời'],['PLAY','chơi'],['JUICE','nước ép'],['READER','người đọc'],['BASKETS','những chiếc giỏ']];
const colours=[['Red',0xff424c],['Blue',0x296eff],['Yellow',0xffc61a],['Green',0x09bd76]];
const names={slime:'Slime World',keys:'Keyboard World',bricks:'Brick World',city:'Đường phố'};

export function islands({box,group,root,sayEn,toast}){
 const ball=new THREE.SphereGeometry(1,16,10),stud=new THREE.CylinderGeometry(1,1,1,16);
 const signs=new Map();
 let mode=new URLSearchParams(location.search).get('island');
 if(!Object.hasOwn(names,mode))mode='slime';
 let level,word,meaning,rows,active,buttons;
 function shape(geometry,...args){
   const object=box(...args);object.geometry=geometry;return object;
 }
 function label(text,x,y,z,size){
   const id=[text,x,y,z,size].join('/');
   if(!signs.has(id))signs.set(id,labelSprite([text],{size,border:'#ffffff',color:'#302265'}));
   const sprite=signs.get(id);sprite.position.set(x,y,z);group.add(sprite);
 }
 function begin(i){
   level=i;[word,meaning]=words[i];rows=[];active=null;
 }
 function pad({x,y,z,width},i){
   if(mode==='city')return false;
   const side=i%2?1:-1;
   if(mode==='slime'){
     const colour=[0x31e5b7,0xe299ff,0x82ec4b,0xff86bc][i%4];
     const blob=shape(ball,x,y-2,z,width*.66,2.1,4.25,colour);
     shape(ball,x,y-.17,z,width*.56,.23,3.97,colour);
     rows.push({blob});
     for(const s of [-1,1]){
       shape(ball,x+s*1.23,y-1.8,z-4.08,.26,.38,.19,0x332558);
       shape(ball,x+s*1.23+.07,y-1.67,z-4.24,.08,.1,.05,0xffffff);
       shape(ball,x+s*1.9,y-2.2,z-3.86,.35,.16,.13,0xff839a);
       shape(ball,x+s*width*.43,y-1.35,z,.93,1.38,1.75,colour);
     }
     shape(ball,x,y-2.34,z-4.16,.34,.18,.12,0x652746);
     for(let b=0;b<4;b++)shape(ball,x+side*(7+b),y+b*1.35,z-2,.6,.6,.6,b%2?colour:0xfcffe5);
   }else if(mode==='keys'){
     const cap=box(x,y-.42,z,width,.84,6.95,0xfff3fc);
     box(x,y-2.35,z,width-.3,3,6.7,0x53469c);
     box(x,y-3.6,z,width+.28,.27,7.1,0x27d7ee);
     label(i?word[i-1]:'START',x,y-2,z-3.42,2.45);
     rows.push({cap});
     for(const s of [-1,1]){
       const px=x+s*(width+1);
       box(px,y-2,z,width,3.5,6.8,i%2?0x9882e8:0x6bb9fb);
       label('QWERTYUIOPASDFGH'[i*2+(s+1)/2],px,y-1.4,z-3.54,1.7);
     }
   }else{
     const colour=colours[(i+level)%4][1];
     box(x,y-2,z,width,3.95,7,colour);
     for(const s of [-1,1])for(const dz of [-2,0,2])
       shape(stud,x+s*width*.32,y+.09,z+dz,.64,.25,.64,colour);
     const tile=box(x,y-1.9,z-3.54,3.6,1.45,.26,0x323254);
     rows.push({tile,colour});
     for(let b=0;b<3;b++){
       const c=colours[(i+b)%4][1];
       box(x+side*9,y-4+b*2,z,4,1.94,4,c);
       if(b===2)for(const dx of [-1,1])shape(stud,x+side*9+dx,y+1,z,.61,.43,.61,c);
     }
   }
   return true;
 }
 function mount(change){
   root.insertAdjacentHTML('beforeend',`<select class="island-select" aria-label="Thế giới">${Object.entries(names).map(([id,name])=>`<option value="${id}" ${mode===id?'selected':''}>${name}</option>`).join('')}</select><div id="hop-choice" hidden></div>`);
   root.querySelector('select').onchange=e=>{
     mode=e.target.value;e.target.blur();
     const url=new URL(location.href);url.searchParams.set('island',mode);url.searchParams.delete('closet');
     history.replaceState(null,'',url);change();
   };
   buttons=root.querySelector('#hop-choice');
 }
 function submit(value){
   if(!active)return;
   if(value!==active.expected){
     toast('Thử lại nhé! '+active.expected);sayEn(active.expected);return;
   }
   const {row,go,n}=active;
   active=null;buttons.hidden=true;
   if(mode==='keys'){
     row.cap.position.y-=.2;row.press=.24;
     sayEn(n===word.length-1?word:value);
   }else{
     const {x,y,z}=row.tile.position;
     if(row.built){sayEn(value);go();return}
     row.built=true;row.tile.visible=false;
     box(x,y,z-.28,3.64,1.5,1.1,row.colour);
     for(const dx of [-1,0,1])shape(stud,x+dx,y+.84,z-.35,.32,.22,.32,row.colour);
     sayEn(value);
   }
   go();
 }
 function contact(n,go){
   const row=rows[n+1];
   if(mode==='city')return;
   if(mode==='slime'){row.squish=.35;go();return}
   const keys=mode==='keys',expected=keys?word[n]:colours[(level+n+1)%4][0];
   active={expected,row,go,n};
   const choices=keys?[expected,...[...'AEIOUBCD'].filter(l=>l!==expected).slice(n%4,n%4+2)]:colours.map(c=>c[0]);
   if(keys)choices.unshift(...choices.splice(0,(n+1)%3));
   buttons.hidden=false;
   buttons.innerHTML=`<b>${keys?word.slice(0,n)+'_'.repeat(word.length-n)+' · '+meaning:'Build with '+expected+'!'}</b><div>${choices.map((v,i)=>`<button style="border-bottom:6px solid ${keys?'#8ca6ef':'#'+colours[i][1].toString(16).padStart(6,'0')}">${v}</button>`).join('')}</div>`;
   buttons.querySelectorAll('button').forEach(b=>b.onclick=()=>submit(b.textContent));
   sayEn(keys?expected:'Build with '+expected);
 }
 function tick(dt,cling){
   if(!cling && active){active=null;buttons.hidden=true}
   for(const r of rows)if(r.press){
     const amount=Math.min(r.press,dt);
     r.cap.position.y+=.2*amount/.24;r.press-=amount;
   }
   for(const r of rows)if(r.squish){
     r.squish=Math.max(0,r.squish-dt);
     r.blob.scale.y=2.1-.55*Math.sin(r.squish/.35*Math.PI);
   }
 }
 function dispose(){
   ball.dispose();stud.dispose();
   signs.forEach(o=>{o.material.map.dispose();o.material.dispose()});
 }
 return {begin,pad,mount,contact,tick,dispose,
   get slime(){return mode==='slime'},
   get waiting(){return !!active},
   get hint(){return active?(mode==='keys'?'Chọn chữ tiếp theo · '+word:'Chọn gạch đúng màu để xây bậc') : ''},
   key(k){if(active&&mode==='keys'&&/^[a-z]$/i.test(k)){submit(k.toUpperCase());return true}return false}
 };
}
