import {makeAvatar, animateAvatar, releaseAvatar, HAIRS, SHIRTS} from './city-world.js?v=closet1';

const groups={
 top:['Áo','Áo tim','Hoodie','Áo khoác'],
 shirt:['Màu áo',...SHIRTS],
 trim:['Viền áo và váy',...SHIRTS],
 bottom:['Quần và váy','Theo hồ sơ','Váy xòe','Jeans rộng','Quần đen'],
 kicks:['Giày','Cơ bản','Hồng đào','Chàm','Bạc hà','Cam'],
 extra:['Phụ kiện','Bỏ ra','Kính tròn','Tai nghe','Ba lô'],
 style:['Kiểu tóc','Theo hồ sơ','Hai búi','Tóc ngắn'],
 hair:['Màu tóc',...HAIRS],
 face:['Biểu cảm','Mỉm cười','Nháy mắt','Cười tít mắt','Ngạc nhiên'],
 pose:['Khi đứng yên','Thả lỏng','Vẫy tay','Ăn mừng','Nhảy múa']
};
const sets=[
 ['Dâu sữa',{top:0,shirt:0,trim:4,bottom:1,kicks:1,extra:1,style:1,hair:2,face:1,pose:1}],
 ['Phố đêm',{top:1,shirt:4,trim:6,bottom:3,kicks:2,extra:2,style:2,hair:1,face:2,pose:3}],
 ['Dã ngoại',{top:2,shirt:6,trim:3,bottom:2,kicks:4,extra:3,style:0,hair:0,face:0,pose:2}]
];

export function openCloset(world,look,commit){
 const draft={...look}, dialog=document.createElement('dialog');
 dialog.className='closet';
 dialog.setAttribute('aria-label','Phòng thử đồ 3D');
 dialog.innerHTML=`<header><strong>Phối đồ 3D</strong><button id="discard">Hủy</button><button id="dress">Mặc bộ này ✓</button></header>
 <main><aside><canvas width="560" height="560" aria-label="Nhân vật đang mặc thử"></canvas>
 <input type="range" min="-180" max="180" value="0" aria-label="Xoay nhân vật"><small>Kéo để xoay nhân vật</small></aside>
 <section><b>Thử một bộ</b><div>${sets.map(([name],i)=>`<button data-set="${i}">${name}</button>`).join('')}</div>
 ${Object.entries(groups).map(([key,[title,...choices]])=>`<b>${title}</b><div>${choices.map((name,i)=>`<button data-slot="${key}" data-index="${i}" ${typeof name==='number'?`class="pigment" style="background:#${name.toString(16).padStart(6,'0')}" aria-label="${title} ${i+1}"`:' '}>${typeof name==='number'?'':name}</button>`).join('')}</div>`).join('')}</section></main>`;
 document.body.append(dialog);
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-2.8,2.8,2.8,-2.8,.1,30);
 const light=new THREE.DirectionalLight(0xfff3ea,1.6);
 light.position.set(4,6,5);
 scene.add(light,new THREE.HemisphereLight(0xffffff,0xffddee,.9));
 scene.background=new THREE.Color(0xdcd8ff).convertSRGBToLinear();
 const podium=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.8,.21,48),new THREE.MeshStandardMaterial({color:0xfffaff}));
 podium.position.y=.12;scene.add(podium);
 const slider=dialog.querySelector('input'), ctx=dialog.querySelector('canvas').getContext('2d');
 const renderer=world.renderer,source=renderer.domElement;
 let model;
 function refresh(){
   if(model){scene.remove(model);releaseAvatar(model)}
   model=makeAvatar(draft);scene.add(model);
   for(const btn of dialog.querySelectorAll('[data-slot]')){
     btn.setAttribute('aria-pressed',draft[btn.dataset.slot]===Number(btn.dataset.index));
   }
 }
 dialog.onclick=e=>{
   const btn=e.target.closest('button');if(!btn)return;
   if(btn.id==='dress'){commit(draft);dialog.close();return}
   if(btn.id==='discard'){dialog.close();return}
   const {slot,index,set}=btn.dataset;
   if(set!==undefined)Object.assign(draft,sets[set][1]);
   else draft[slot]=Number(index);
   slider.value=slot==='extra'&&draft.extra===3?150:0;
   refresh();
 };
 world.keys={};world.joy.x=world.joy.y=0;
 refresh();
 world.preview=t=>{
   const size=Math.min(source.width,source.height);
   camera.left=-2.8*source.width/size;camera.right=-camera.left;
   camera.top=2.8*source.height/size;camera.bottom=-camera.top;
   camera.updateProjectionMatrix();camera.position.set(0,3.55,10);camera.lookAt(0,2.25,0);
   model.rotation.y=slider.value*Math.PI/180;
   animateAvatar(model,t,false);renderer.render(scene,camera);
   ctx.drawImage(source,(source.width-size)/2,(source.height-size)/2,size,size,0,0,560,560);
 };
 dialog.onclose=()=>{
   world.preview=null;releaseAvatar(model);podium.geometry.dispose();podium.material.dispose();dialog.remove();
 };
 dialog.showModal();
}
