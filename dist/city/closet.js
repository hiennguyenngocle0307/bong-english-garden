import {addSkyFill} from '../scene-finish.js?v=land1';
import {cuts,moods,styles} from './fashion.js';
import {crew,outfit,dress,available} from './crew.js?v=joy1';
import {faceTex,makeAvatar, animateAvatar, releaseAvatar, HAIRS, SHIRTS, canvasTex, std} from './city-world.js?v=land1';

const groups={
 top:['Áo','Áo tim','Hoodie','Áo khoác','Cổ nơ','Ghi lê quả trám','Số 10','Số 7','Vest cà vạt','Đầm ngọc trai','Hán phục','Áo hiệp khách','Áo phi hành gia',...cuts],
 shirt:['Màu áo',...SHIRTS],
 trim:['Viền áo và váy',...SHIRTS],
 bottom:['Quần và váy','Theo hồ sơ','Váy xòe','Jeans rộng','Quần đen','Váy xếp ly'],
 kicks:['Giày','Cơ bản','Hồng đào','Chàm','Bạc hà','Cam','Bốt sọc'],
 extra:['Phụ kiện','Bỏ ra','Kính tròn','Tai nghe'],
 headwear:['Cài tóc','Bỏ ra','Nơ lớn','Tai mèo','Cúc trắng'],
 bag:['Ba lô','Bỏ ra','Nơ xinh','Thỏ bông'],
 style:['Kiểu tóc','Theo hồ sơ','Hai búi','Tóc ngắn','Sóng dài','Đuôi đôi'],
 hair:['Màu tóc',...HAIRS],
 face:['Biểu cảm','Mỉm cười','Nháy mắt','Cười tít mắt','Ngạc nhiên',...moods],
 pose:['Khi đứng yên','Thả lỏng','Vẫy tay','Ăn mừng','Nhảy múa','Ôm bạn','Bẽn lẽn']
};
export const sets=[
 ['Thiên thần',{top:8,bottom:4,shirt:11,trim:9,headwear:3,style:3,hair:4,pose:4}],
 ['Nàng biển',{top:9,bottom:4,shirt:6,trim:10,style:4,hair:7,pose:5}],
 ['Preppy',{top:4,bottom:4,shirt:8,trim:11,style:1,hair:2,bag:1,pose:1}],
 ['Đào hoa',{top:9,shirt:8,trim:7,bottom:4,kicks:1,style:1,hair:1,extra:0,pose:1}],
 ['Ngọc bích',{top:9,shirt:10,trim:6,bottom:4,kicks:3,style:3,hair:0,extra:0,pose:0}],
 ['Vân tím',{top:9,shirt:9,trim:4,bottom:4,kicks:2,style:4,hair:1,extra:0,pose:3}],
 ['Hiệp khách',{top:10,shirt:12,trim:6,bottom:3,kicks:2,style:2,extra:0,pose:2}],
 ['Lửa rồng',{top:10,shirt:7,trim:12,bottom:3,kicks:4,style:3,extra:0,pose:1}],
 ['Du hành sao',{top:11,shirt:11,trim:1,bottom:2,kicks:5,style:2,extra:1,pose:2}],
 ['Đội trưởng 10',{top:5,shirt:1,trim:11,bottom:3,kicks:5,style:2,extra:0,pose:2}],
 ['Tiền đạo 7',{top:6,shirt:7,trim:3,bottom:2,kicks:4,style:2,extra:0,pose:2}],
 ['Đại sứ',{top:7,shirt:12,trim:7,bottom:3,kicks:2,extra:1,pose:1}],
 ['Kiến trúc sư',{top:7,shirt:13,trim:3,bottom:2,kicks:3,extra:0,pose:0}],
 ['Giám đốc',{top:8,shirt:12,trim:9,bottom:4,kicks:2,extra:1,style:3,pose:1}],
 ['Dạ hội',{top:8,shirt:0,trim:8,bottom:4,kicks:1,extra:0,style:1,pose:3}],
 ['Nơ anh đào',{top:3,shirt:8,trim:0,bottom:4,kicks:5,extra:0,headwear:1,bag:2,style:3,hair:8,face:1,pose:1}],
 ['Trường sao',{top:4,shirt:12,trim:9,bottom:4,kicks:5,extra:1,headwear:3,bag:1,style:4,hair:11,face:0,pose:0}],
 ['Mèo bạc hà',{top:1,shirt:10,trim:9,bottom:2,kicks:3,extra:2,headwear:2,bag:0,style:4,hair:10,face:2,pose:3}],
 ['Dâu sữa',{top:0,shirt:0,trim:4,bottom:1,kicks:1,extra:1,style:1,hair:2,face:1,pose:1}],
 ['Phố đêm',{top:1,shirt:4,trim:6,bottom:3,kicks:2,extra:2,style:2,hair:1,face:2,pose:3}],
 ['Dã ngoại',{top:2,shirt:6,trim:3,bottom:2,kicks:4,extra:0,bag:1,style:0,hair:0,face:0,pose:2}]
,...styles];

export function openCloset(world,look,commit,person="bong",back){
 let draft=person==="bong"?{...look}:outfit(person); const dialog=document.createElement('dialog');
 if(draft.extra===3){draft.extra=0;draft.bag=1}
 dialog.className='closet';
 dialog.setAttribute('aria-label','Phòng thử đồ 3D');
 dialog.innerHTML=`<header><strong>Phối đồ 3D</strong><button id="discard">Hủy</button><button id="dress">Mặc bộ này ✓</button></header>
 <nav class="choose-crew">${[['bong','Bông'],...crew].map(([id,name])=>`<button data-person="${id}" ${!available(id)?'disabled':''}>${name}${!available(id)?' 🔒':''}</button>`).join('')}</nav>
 <main><aside><canvas width="560" height="560" aria-label="Nhân vật đang mặc thử"></canvas>
 <input type="range" min="-180" max="180" value="0" aria-label="Xoay nhân vật"><small>Kéo để xoay</small><small>Gặp Kai ở Công viên diều, Linh ở Rừng măng non, Mai ở Làng đèn lồng, San Hô và Ngọc Trai ở Vịnh san hô.</small></aside>
 <section><button id="mix">✦ Phối ngẫu nhiên</button> <b>${sets.length} bộ đồ</b>
 <div class="fashion-tabs"><button data-filter="all" aria-pressed="true">Tất cả</button><button data-filter="culture">Các nước</button><button data-filter="street">Hiện đại</button><button data-filter="faces">Biểu cảm</button></div>
 <div class="presets">${sets.map(([name,options],i)=>`<button data-set="${i}" data-kind="${options.top>=12&&options.top<=18||options.top===9||options.top===10?'culture':'street'}"><i style="background:linear-gradient(120deg,#${SHIRTS[options.shirt].toString(16).padStart(6,'0')} 54%,#${SHIRTS[options.trim].toString(16).padStart(6,'0')} 54%)"></i>${name}</button>`).join('')}</div>
 ${Object.entries(groups).map(([key,[title,...choices]])=>`<b>${title}</b><div>${choices.map((name,i)=>`<button data-slot="${key}" data-index="${i}" ${typeof name==='number'?`class="pigment" style="background:#${name.toString(16).padStart(6,'0')}" aria-label="${title} ${i+1}"`:' '}>${typeof name==='number'?'':name}</button>`).join('')}</div>`).join('')}</section></main>`;
 for(const btn of dialog.querySelectorAll('[data-slot=face]')){
   const img=document.createElement('img');
   img.width=48;img.height=48;img.alt='';
   img.src=faceTex('girl',Number(btn.dataset.index)).image.toDataURL();
   btn.prepend(img);
 }
 const storage='bong-city-favourites-v1';
 let saved=[];
 try{
   const items=JSON.parse(localStorage.getItem(storage)||'[]');
   if(Array.isArray(items))saved=items.filter(item=>Object.entries(groups).every(([k,g])=>Number.isInteger(item?.[k])&&item[k]>=0&&item[k]<g.length-1)).slice(0,6);
 }catch{}
 const shelf=document.createElement('div');
 function display(){
   shelf.innerHTML='<button id="keep">♡ Lưu mẫu</button>'+saved.map((_,i)=>`<button data-fav="${i}">♥ ${i+1}</button><button aria-label="Xóa mẫu ${i+1}" data-remove="${i}">×</button>`).join('')+'<small role="status">Mẫu của con · '+saved.length+'/6</small>';
 }
 display();
 dialog.querySelector('section').prepend(shelf);
 document.body.append(dialog);
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-2.8,2.8,2.8,-2.8,.1,30);
 const light=new THREE.DirectionalLight(0xfff3ea,1.6);
 light.position.set(4,6,5);
 scene.add(light,new THREE.HemisphereLight(0xffffff,0xffddee,.9));
 addSkyFill(THREE, scene, .48);
 const backdrop=canvasTex(512,512,(g,w,h)=>{
   const glow=g.createRadialGradient(w*.46,h*.36,4,w*.46,h*.36,w*.74);
   glow.addColorStop(0,'#fff3f8');glow.addColorStop(.38,'#d5c0fc');glow.addColorStop(1,'#9780ee');
   g.fillStyle=glow;g.fillRect(0,0,w,h);
 });
 scene.background=backdrop;
 const stage=new THREE.Group();
 const addStage=(geometry,color,x,y,z,finish)=>{
   const ornament=new THREE.Mesh(geometry,std(color,finish));
   ornament.position.set(x,y,z);stage.add(ornament);return ornament;
 };
 addStage(new THREE.CylinderGeometry(1.72,1.82,.21,64),0xfff1ec,0,.12,0);
 addStage(new THREE.CylinderGeometry(1.83,1.87,.12,64),0x8e77c7,0,-.045,0);
 addStage(new THREE.CylinderGeometry(1.8,1.8,.032,64),0xe6b976,0,.029,0,{roughness:.28,metalness:.22});
 addStage(new THREE.TorusGeometry(2.08,.048,12,64,Math.PI),0xffdf9f,0,2.5,-1.55,{roughness:.37});
 for(const side of [-1,1]){
   addStage(new THREE.SphereGeometry(.31,22,16),0xc2e9fa,side*2.04,2.53,-1.54,{roughness:.18});
   addStage(new THREE.OctahedronGeometry(.22),0xffd99b,side*1.89,3.38,-1.56).rotation.z=side*.23;
 }
 scene.add(stage);
 const slider=dialog.querySelector('input'), ctx=dialog.querySelector('canvas').getContext('2d');
 const renderer=world.renderer,source=renderer.domElement;
 let model;
 function refresh(){
   if(model){scene.remove(model);releaseAvatar(model)}
   dialog.querySelectorAll('[data-person]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.person===person));
   dialog.querySelector('[data-person=bong]').textContent=world.playerName||'Bông';
   dialog.querySelector('#dress').textContent='Mặc bộ này ✓';
   const active=dialog.querySelector('[data-person][aria-pressed=true]');
   if(active)active.parentElement.scrollLeft=active.offsetLeft-active.parentElement.offsetLeft-(active.parentElement.clientWidth-active.offsetWidth)/2;
   model=makeAvatar(draft);scene.add(model);
   for(const btn of dialog.querySelectorAll('[data-slot]')){
     btn.setAttribute('aria-pressed',draft[btn.dataset.slot]===Number(btn.dataset.index));
   }
 }
 dialog.onclick=e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.dataset.filter){
     const filter=btn.dataset.filter;
     for(const tab of dialog.querySelectorAll('[data-filter]'))tab.setAttribute('aria-pressed',tab===btn);
     for(const item of dialog.querySelectorAll('[data-set]'))item.hidden=filter!=='all'&&item.dataset.kind!==filter;
     if(filter==='faces')dialog.querySelector('[data-slot=face]').scrollIntoView({block:'center'});
     else dialog.querySelector('section').scrollTop=0;
     return;
   }
   if(btn.dataset.person||btn.id==='mix'||btn.dataset.fav!==undefined||btn.dataset.slot){
     dialog.querySelectorAll('[data-set]').forEach(el=>el.removeAttribute('aria-pressed'));
   }
   if(btn.dataset.person){
     if(!available(btn.dataset.person))return;
     person=btn.dataset.person;draft=person==='bong'?{...look}:outfit(person);
     slider.value=0;refresh();return;
   }
   if(btn.id==='dress'){
     if(person==='bong')commit(draft);
     else{
       const ok=dress(person,draft);
       if(world.hop)world.hop.refreshCrew?.();else world.refreshCrew();
       if(!ok){btn.textContent='Chỉ lưu tạm';return}
     }
     dialog.close();return;
   }
   if(btn.id==='discard'){dialog.close();return}
   const {slot,index,set}=btn.dataset;
   if(btn.id==='keep'||btn.dataset.remove!==undefined){
     if(btn.id==='keep'&&saved.length===6){shelf.querySelector('small').textContent='Con xóa một mẫu để thêm bộ mới nhé.';return}
     const next=saved.slice();
     if(btn.id==='keep')next.push(Object.fromEntries(Object.keys(groups).map(k=>[k,draft[k]])));
     else next.splice(Number(btn.dataset.remove),1);
     try{localStorage.setItem(storage,JSON.stringify(next));saved=next;display()}
     catch{shelf.querySelector('small').textContent='Chưa lưu được trên máy này.'}
     return;
   }
   if(btn.dataset.fav!==undefined){
     for(const key of Object.keys(groups))draft[key]=saved[btn.dataset.fav][key];
   }else if(btn.id==='mix'){
     for(const [key,options] of Object.entries(groups))draft[key]=Math.floor(Math.random()*(options.length-1));
   }else if(set!==undefined){
     Object.assign(draft,{headwear:0,bag:0,extra:0,face:0,kicks:0},sets[set][1]);
     dialog.querySelectorAll('[data-set]').forEach(el=>el.setAttribute('aria-pressed',el===btn));
   }
   else draft[slot]=Number(index);
   slider.value=slot==='bag'&&draft.bag?150:0;
   refresh();
 };
 world.keys={};world.joy.x=world.joy.y=0;
 refresh();
 world.preview=t=>{
   camera.zoom=draft.hat==='hat_wizard'||draft.relative===1?1:1.15;
   const size=Math.min(source.width,source.height);
   camera.left=-2.8*source.width/size;camera.right=-camera.left;
   camera.top=2.8*source.height/size;camera.bottom=-camera.top;
   camera.updateProjectionMatrix();camera.position.set(0,3.55,10);camera.lookAt(0,2.25,0);
   model.rotation.y=slider.value*Math.PI/180;
   animateAvatar(model,t,false);renderer.render(scene,camera);
   ctx.drawImage(source,(source.width-size)/2,(source.height-size)/2,size,size,0,0,560,560);
 };
 dialog.onclose=()=>{
   world.preview=null;releaseAvatar(model);backdrop.dispose();
   for(const part of stage.children){part.geometry.dispose();part.material.dispose()}
   dialog.remove();back?.();
 };
 dialog.showModal();
}
