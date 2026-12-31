import {addSkyFill} from '../scene-finish.js?v=land1';
import {makeAvatar,releaseAvatar,animateAvatar} from './city-world.js?v=land1';
import {outfit,crew,followers,available} from './crew.js?v=joy1';
import {lands} from './dream-routes.js';
const furnishing=['🪴','🛏️','🪑','💡','🛋️','📺','🧸','🎹','🖼️','🛁','🪞','💐'];
const terrain=['🌳','🌷','🏡','🌊','🏝️','🌉','🎡','⛲','🏰','🚂','🛝','🏪'];
const rides=['🚲','🚗','🐴','⛵','🪄'];
const verbs=['J','W','L','C','R','D','P'],glyphs=['⬆ Nhảy','🧱 Leo','⬅ Trái','⏺ Giữa','➡ Phải','⬇ Cúi','🎨 Màu'];
const themes=[['Dã ngoại',3,1],['Dạ hội',4,3],['Sân bóng',7,2],['Thủy cung',6,4]];
export function studio(ctx){
 const {s,save,earn,world,state,refresh,closet,show,q,b,on,row,pic,esc,menu,wire,sync,race,lessons,say,toast,shuffle,home,school}=ctx;
 function hero(){
  return `<div class="cottage"><div class="roof">🌼 ${esc(s.house||'Nhà của con')} 🌼</div>${s.rooms.map((room,i)=>`<div class="floor">${b('room'+i,'Tầng '+(i+1)+' ›')}${Object.values(room).map(n=>furnishing[n]).join('')||'🪟　🚪　🪟'}</div>`).reverse().join('')}${s.guest?pic(s.guest):''}</div>`;
 }
 function house(){
  const list=[
   ['🐣','Vườn thú',s.care<3?'Ấp trứng':'Chăm bạn nhỏ',pet],
   ['🌷','Vườn hoa',s.flowers+' bó hoa',garden],
   ['🧁','Tiệm bánh','Bán hàng, trả tiền thừa',shop],
   ['🧱','Thêm tầng',s.rooms.length>=4?'Đã đủ bốn tầng':'10 xu',()=>{
    if(s.rooms.length===4)return toast('Nhà đã có bốn tầng.');
    if(!spend(10))return;s.rooms.push({});sync();house();
   }],
   ['🪧','Đặt tên nhà','Đổi bảng hiệu',()=>name('house','Tên nhà',house)],
   ['🧺','Dã ngoại','Mời bạn trong Hội bạn',picnic]
  ];
  show('Nhà & vườn',hero()+'<small>Chạm số tầng để mua và xếp nội thất.</small>'+menu(list));wire(list);
  s.rooms.forEach((_,i)=>on('room'+i,()=>design(i)));
 }
 function spend(price){if(s.wallet<price){toast('Thiếu xu. Con thử bán hoa nhé.');return false}s.wallet-=price;return true}
 function name(key,title,back){
  show(title,'<input id="brand" maxlength="24" aria-label="Tên mới">'+b('save','Lưu tên',true));
  q('#brand').value=s[key]||'';
  on('save',()=>{s[key]=q('#brand').value.trim().slice(0,24);sync();back()});
 }
 function design(room=-1,selected=0){
  const isle=room<0,items=isle?terrain:furnishing,data=isle?s.tiles:s.rooms[room];
  show(isle?'Đảo tự thiết kế':'Tầng '+(room+1),'<p>Chọn món bên dưới rồi chạm một ô. Con có thể dùng lại món đã mua.</p>'+
   `<div class="plots ${isle?'isle':''}">${Array.from({length:isle?24:12},(_,i)=>b('spot'+i,items[data[i]]||'＋')).join('')}</div>`+
   row(items.map((v,i)=>b('item'+i,v+(!isle&&!s.owned.includes(i)?' 3 xu':''),selected===i)).join('')+b('erase','Tẩy',selected===-1))+b('done',isle?'Khám phá đảo 3D →':'Hoàn thành',true));
  items.forEach((_,i)=>on('item'+i,()=>{
   if(!isle&&!s.owned.includes(i)){if(!spend(3))return;s.owned.push(i);save()}
   design(room,i);
  }));
  on('erase',()=>design(room,-1));
  for(let j=0;j<(isle?24:12);j++)on('spot'+j,e=>{
   if(selected===-1)delete data[j];else data[j]=selected;
   e.currentTarget.textContent=items[selected]||'＋';save();
  });
  on('done',()=>{
   if(Object.keys(data).length>=3&&!s['built'+room]){s['built'+room]=true;earn(3,'Kiến trúc sư')}
   sync();
   if(isle){lessons.close();world.seasons.plot.visit(s);toast('Chạm nhà, cửa tiệm hoặc lâu đài để khám phá!')}else house();
  });
 }
 function garden(){
  const icons=['🟫','🌱','🌿','🌻'];
  show('Vườn hoa',`<p>Gieo hạt → Tưới → Bắt sâu → Hái hoa. Con đang có ${s.flowers} bó.</p><div class="labgrid">${s.garden.map((v,i)=>b('plot'+i,'<span>'+icons[v]+'</span>'+['Gieo','Tưới','Bắt sâu','Thu hoạch'][v])).join('')}</div>`+row(b('sell','Bán hoa · 4 xu/bó')+b('house','Về nhà')));
  s.garden.forEach((v,i)=>on('plot'+i,()=>{if(v===3)s.flowers++;s.garden[i]=(v+1)%4;save();garden()}));
  on('sell',()=>{if(!s.flowers)return toast('Con cần hái hoa trước.');const cash=s.flowers*4;s.flowers=0;earn(0,'Bán hoa',cash);garden()});
  on('house',house);
 }
 function pet(){
  const stages=['🥚','🥚✨','🐣',s.egg==='pet_fox'?'🦊':'🐼'];
  show('Vườn thú',`<div class="bigpic">${stages[Math.min(3,s.care)]}</div><p>${s.care<3?'Chọn trứng và ủ ấm ba lần.':esc(state.look.petName||'Bạn nhỏ')+' · '+(s.care<6?'Thú con':'Đã trưởng thành 🌟')}</p>`+
   row(s.care<3?b('fox','Cáo',s.egg==='pet_fox')+b('panda','Gấu trúc',s.egg==='pet_panda')+b('warm','Ủ ấm '+s.care+'/3',true):b('warm',['🍲 Cho ăn','🛁 Tắm','🎾 Cùng chơi'][s.care%3],true)+b('team','Đặt tên và chọn thú'))+b('back','Về nhà'));
  if(s.care<3)for(const id of ['fox','panda'])on(id,()=>{s.egg='pet_'+id;save();pet()});
  else on('team',school.team);
  on('warm',()=>{
   if(!s.egg)return toast('Chọn trứng cáo hoặc gấu trúc nhé.');
   s.care++;
   if(s.care===3){state.look.pet=s.egg;refresh();earn(1,'Đón thú nhỏ')}
   if(s.care===6)earn(1,'Chăm thú trưởng thành');
   sync();pet();
  });on('back',house);
 }
 function shop(){
  const goods=s.time===2?[['🍡','mochi',6],['🍜','noodles',8],['🍵','tea',4]]:[['🥐','croissant',5],['🧁','cupcake',7],['🥖','bread',4]];
  const [icon,food,price]=shuffle(goods)[0],count=Math.random()<.5?1:2,total=price*count;
  const unit={bread:'loaf',tea:'cup',mochi:'piece',noodles:'bowl'}[food];
  const item=unit?((count===1?unit:unit==='loaf'?'loaves':unit+'s')+' of '+food):food+(count===2?'s':'');
  const line='May I have '+count+' '+item+'?';
  show(s.time===2?'Chợ đêm':'Honey Bakery',pic(s.guest||'grandpa')+b('order','🔊 '+line)+row(goods.map(([v,,p],i)=>b('food'+i,v+' '+p+' xu')).join(''))+'<p role="status">Chọn đúng món khách muốn mua nhé.</p>');
  on('order',()=>say(line));
  goods.forEach(([v],i)=>on('food'+i,()=>{
   if(v!==icon){q('[role=status]').textContent='Khách muốn '+food+'. Con thử lại nhé.';return}
   const change=20-total,options=shuffle([change,change+2,change-1]);
   show('Quầy thu ngân',`<h3>${icon} × ${count} · ${price} xu mỗi món</h3>Khách đưa 20 xu. Trả lại bao nhiêu?`+row(options.map(n=>b('pay'+n,n+' xu')).join(''))+'<p role="status"></p>');
   options.forEach(n=>on('pay'+n,()=>{
    if(n!==change){q('[role=status]').textContent='20 − '+total+' = ?';return}
    earn(0,'Tính tiền đúng',4);say('Thank you!');
    show('Cảm ơn con!',`<p>20 − ${total} = ${change}. Con nhận 4 xu tiền công.</p>`+b('next','Khách tiếp theo')+b('back','Đóng cửa hàng'));
    on('next',shop);on('back',house);
   }));
  }));
 }
 function picnic(){
  const things=shuffle(['🥪','🥛','🍎','🧴','🍪']),wanted=things.slice(0,3);
  show('Picnic dưới tán cây',pic(s.guest||'sua')+'<h3>Nhớ giỏ đồ '+wanted.join(' ')+'</h3>'+b('pack','Xếp giỏ'));
  on('pack',()=>{
   let n=0;show('Chọn ba món đã thấy',row(shuffle(things).map(v=>b(v,v)).join(''))+'<p role="status"></p>'+b('retry','Giỏ khác'));
   on('retry',picnic);
   things.forEach(v=>on(v,e=>{
    if(!wanted.includes(v)){q('[role=status]').textContent='Gợi ý · '+wanted.join(' ');return}
    e.currentTarget.disabled=true;if(++n===3){earn(2,'Giỏ picnic');show('Dọn sạch bãi cỏ',b('clean','🗑️ Nhặt rác rồi về nhà'));on('clean',house)}
   }));
  });
 }
 function sport(){
  let points=0,round=0;
  function kick(){
   const goalie=shuffle([0,1,2])[0];
   show('Đá bóng · '+points+' bàn',pic(s.guest||'sua')+'<h3>Thủ môn đứng ở đâu? Chọn ô trống để sút!</h3>'+row([0,1,2].map(i=>b('shot'+i,i===goalie?'🧤':'🥅')).join('')));
   for(let i=0;i<3;i++)on('shot'+i,()=>{if(i!==goalie)points++;if(++round<3)return kick();if(points)earn(4,'Đá bóng cùng bạn');show('Ghi '+points+'/3 bàn',b('again','Chơi lại'));on('again',sport)});
  }kick();
 }
 function mall(){
  const [theme,color,pose]=themes[s.challenge||0];
  const pass=state.look.shirt===color&&state.look.pose===pose;
  show('Fashion Mall',`<h3>${esc(s.brand||'Bộ sưu tập của con')}</h3>${row(b('brand','Đặt tên')+b('closet','Phối đồ 3D',true)+b('photo','📷 Studio'))}
   <h3>Sàn diễn · ${theme}</h3>Chọn màu áo thứ ${color+1} và dáng “${['','Vẫy tay','Ăn mừng','Nhảy múa','Ôm bạn'][pose]}” trong tủ đồ.
   ${row(b('apply','Thử gợi ý')+b('enter','Dự thi')+b('keep','Lưu bộ đang mặc'))}
   <div class="labgrid">${s.collection.map((v,i)=>b('wear'+i,'👗 Mẫu '+(i+1))).join('')}</div>`);
  on('brand',()=>name('brand','Tên bộ sưu tập',mall));on('closet',()=>closet(mall));on('photo',()=>studioPhoto(false));
  on('apply',()=>{Object.assign(state.look,{shirt:color,pose});refresh();mall()});
  on('keep',()=>{s.collection.unshift({...state.look});s.collection.length=Math.min(8,s.collection.length);save();mall()});
  s.collection.forEach((v,i)=>on('wear'+i,()=>{const {pet,petName,hat,...clothes}=v;Object.assign(state.look,clothes);refresh();mall()}));
  on('enter',()=>{if(!pass)return toast('Xem lại màu áo và dáng đứng nhé.');s.challenge=((s.challenge||0)+1)%themes.length;earn(3,'Trình diễn '+theme);studioPhoto(false)});
 }
 function studioPhoto(party){
  show(party?'Mừng sinh nhật Mẹ Hiền!':'Studio của con',`<canvas class="group-photo" width="820" height="500"></canvas>${row(b('snap','📷 Lưu vào album',true)+b('back','Xem album')+(party?b('letter','💌 Mở thư mẹ'):''))}`);
  if(party)on('letter',()=>ctx.letter());
  const canvas=q('canvas'),g=canvas.getContext('2d'),T=THREE;
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-8.2,8.2,5,-5,.1,60),key=new T.DirectionalLight(0xffead4,1);
  key.position.set(3,8,6);scene.add(key,new T.HemisphereLight(0xffffff,0xffddff,.67));
  const ids=party?['dad','mom','bong','sua','nana']:['bong',...followers().map(v=>v[0])];
  const models=ids.map((id,i)=>{
   const model=makeAvatar(id==='bong'?{...state.look,gender:ctx.gender()} :outfit(id),{shadow:false});
   model.position.x=(i-(ids.length-1)/2)*Math.min(3,14/ids.length);
   model.scale.setScalar(id==='nana'?.63:id==='sua'?.85:1);
   model.rotation.y=-model.position.x*.046;scene.add(model);animateAvatar(model,1,false);return model;
  });
  addSkyFill(T, scene, .44);
  cam.position.set(0,4,14);cam.lookAt(0,2.7,0);
  const renderer=world.renderer,source=renderer.domElement,ratio=source.width/source.height;
  cam.top=8.2/ratio;cam.bottom=-cam.top;if(cam.top<5){cam.top=5;cam.bottom=-5;cam.right=5*ratio;cam.left=-cam.right}cam.updateProjectionMatrix();
  scene.background=new T.Color(party?0xffceb3:0xbaddff).convertSRGBToLinear();
  renderer.render(scene,cam);
  const width=Math.min(source.width,source.height*1.64),height=width/1.64;
  g.drawImage(source,(source.width-width)/2,(source.height-height)/2,width,height,0,0,820,500);
  models.forEach(releaseAvatar);
  if(party){
   g.font='38px sans-serif';for(let k=0;k<9;k++)g.fillText(k%2?'🎈':s.party?'⭐':'🌸',20+k*90,90+(k%3)*16);
   g.fillText('🎂',390,408);
  }
  g.fillStyle='#393557';g.font='bold 31px sans-serif';g.textAlign='center';
  g.fillText(party?(s.party?'⭐':'🌸')+' Happy birthday, Mom! 🎂':s.brand||'Bông Fashion Show',410,65,785);
  g.fillText(new Date().toLocaleDateString('vi-VN'),410,463);
  on('snap',()=>{s.album.unshift(canvas.toDataURL('image/jpeg',.85));s.album.length=Math.min(8,s.album.length);save();album()});on('back',album);
 }
 function album(){
  show('Album gia đình',row(b('photo','Chụp cùng đội')+(s.partyPhoto?b('party','Tiệc sinh nhật'):''))+'<p>Lưu tối đa 8 ảnh gần nhất trên máy. Chạm ảnh để tải về.</p>'+s.album.map((src,i)=>/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(src)?`<a download="bong-${i}.jpg" href="${src}"><img class="group-photo" alt="Kỷ niệm ${i+1}" src="${src}"></a>`:'').join(''));
  on('photo',()=>studioPhoto(false));if(s.partyPhoto)on('party',()=>studioPhoto(true));
 }
 function workshop(){
  const list=[['🏝️','Đảo của con','Xếp cảnh quan',()=>design()],['🏁','Đường đua','Mời đội của con đua',track],['🎭','Bạn tưởng tượng','Tạo và đặt tên',character],['📖','Truyện tiếng Anh','Viết và kể chuyện',comic],['🛠️','Xưởng xe','Ghép xe mới',vehicle],['🧩','Đố mẹ','Con làm cô giáo',quiz]];
  show('Xưởng sáng tạo',menu(list));wire(list);
 }
 function track(){
  show('Thiết kế Wallhop','<p>Xếp 3–20 vật cản. Sau phần con tạo là cổng trí nhớ, ghép chữ và leo tường. Mời Ba và Sữa bằng nút Chọn đội.</p>'+
   '<div class="strip">'+[...s.road].map(v=>glyphs[verbs.indexOf(v)]).join(' › ')+'</div>'+row(glyphs.map((v,i)=>b('v'+i,v)).join('')+b('del','↶ Bớt một')+b('team','Chọn đội'))+
   '<select aria-label="Chọn đảo">'+lands.map(([,v],i)=>`<option value="${i}" ${s.land===i?'selected':''}>${v}</option>`).join('')+'</select>'+b('run','Chạy thử',true));
  q('select').onchange=e=>{s.land=+e.target.value;save()};
  verbs.forEach((v,i)=>on('v'+i,()=>{if(s.road.length>=20)return toast('Đã đủ 20 vật cản');s.road+=v;save();track()}));
  on('del',()=>{s.road=s.road.slice(0,-1);save();track()});on('team',school.team);
  on('run',()=>{
   if(!/^[JWLCRDP]{3,20}$/.test(s.road))return toast('Thêm đủ 3 vật cản nhé!');
   race(s.land||0,()=>{earn(3,'Chạy đường đua tự tạo');track()},track,s.road);
  });
 }
 const shades=['#53332a','#ffcd95','#f09c73','#b46c50','#00bdc3','#c2446c','#864cd9','#244c94'];
 function doll([hair,skin,shirt,face]){
  return `<span class="brick-face" style="--hair:${shades[hair]};--skin:${shades[skin]};--shirt:${shades[shirt]}">${['•‿•','^ᴗ^','•ᴗ<','•o•'][face]}</span>`;
 }
 function character(){
  const cast=crew.filter(([id])=>available(id));
  const draft=s.doll?.slice()||[0,1,4,0];
  show('Bạn trong truyện','<p>Đặt tên và tạo bạn mới, hoặc chọn một diễn viên bên dưới.</p><input maxlength="18" placeholder="Tên bạn" aria-label="Tên bạn"><div id="doll">'+doll(draft)+'</div>'+row(['Tóc','Da','Áo','Khuôn mặt'].map((v,i)=>b('swap'+i,v+' ↻')).join('')+b('create','Tạo bạn',true))+row(cast.map(([id,label])=>b(id,pic(id)+label,s.actor===id)).join('')));
  q('input').value=s.alias||'';
  for(let k=0;k<4;k++)on('swap'+k,()=>{
   draft[k]=k===1?draft[k]%3+1:(draft[k]+1)%(k===3?4:8);q('#doll').innerHTML=doll(draft);
  });
  on('create',()=>{s.actor='doll';s.alias=q('input').value.trim().slice(0,18)||'Mây';s.doll=draft;save();comic()});
  cast.forEach(([id])=>on(id,()=>{s.actor=id;s.alias=q('input').value.trim().slice(0,18);save();comic()}));
 }
 function comic(){
  const actor=s.actor||'sua',alias=esc(s.alias||crew.find(([id])=>id===actor)?.[1]||'Sữa');
  show('My comic',`<h3>${actor==='doll'?doll(s.doll):pic(actor)} ${alias}</h3><div class="labgrid comic-grid">${s.comic.map(([id,line,v,bg,look],i)=>b('line'+i,esc(bg)+(look?doll(look):pic(id))+'<b>'+esc(v)+'</b><small>'+esc(line)+'</small>')).join('')}</div>
   <select aria-label="Bối cảnh"><option>🏝️</option><option>🏡</option><option>🌌</option><option>🏫</option></select>
   <input maxlength="90" placeholder="Hello! I love my island." aria-label="Lời thoại">
   ${row(b('add','Thêm tranh',true)+b('person','Đổi bạn')+b('undo','Bỏ tranh cuối'))}<small>Chạm tranh để nghe đọc tiếng Anh. Tối đa 12 tranh.</small>`);
  on('person',character);
  on('add',()=>{
   const line=q('input').value.trim();if(!line||s.comic.length>=12)return toast('Viết lời thoại và kiểm tra số tranh nhé.');
   s.comic.push([actor,line,s.alias||crew.find(([id])=>id===actor)[1],q('select').value,actor==='doll'?s.doll:null]);earn(3,'Viết truyện');comic();
  });
  s.comic.forEach(([,line],i)=>on('line'+i,()=>say(line)));on('undo',()=>{s.comic.pop();save();comic()});
 }
 function vehicle(){
  show('Xưởng phương tiện','<p>Ghép phần thân với bộ phận giúp xe chuyển động. Hãy thử chạy chiếc xe con lắp!</p>'+
   '<select aria-label="Thân xe"><option>Khung nhỏ</option><option>Cabin</option><option>Thân thuyền</option><option>Tấm thảm</option></select>'+
   '<select aria-label="Chuyển động"><option>Gió và buồm</option><option>Hai bánh</option><option>Phép bay</option><option>Bốn bánh</option></select>'+b('build','Lắp thử')+'<p role="status"></p>');
  on('build',()=>{
   const [a,c]=[...ctx.panel.querySelectorAll('select')].map(el=>el.selectedIndex);
   if([1,3,0,2][a]!==c){q('[role=status]').textContent=['Khung nhỏ cần hai bánh.','Cabin cần bốn bánh.','Gió đẩy buồm.','Thảm này có thể bay.'][a];return}
   const id=[1,2,4,5][a];if(!s.vehicles.includes(id)){s.vehicles.push(id);earn(3,'Lắp '+rides[id-1])}
   s.vehicle=id;sync();lessons.close();toast('Xe mới đã sẵn sàng!');
  });
 }
 function quiz(){
  show('Con là cô giáo',`<p>Con gõ câu hỏi, đáp án đúng và một đáp án khác. Mời mẹ trả lời, rồi giải thích cho mẹ nhé.</p>
   ${['Câu hỏi bằng tiếng Anh','Đáp án đúng','Đáp án khác'].map((v,i)=>`<input id="f${i}" maxlength="90" placeholder="${v}" aria-label="${v}">`).join('')}${b('teach','Mời mẹ chơi',true)}`);
  s.quiz?.forEach((v,i)=>q('#f'+i).value=v);
  on('teach',()=>{
   const vals=[0,1,2].map(i=>q('#f'+i).value.trim());
   if(vals.some(v=>!v)||vals[1].toLowerCase()===vals[2].toLowerCase())return toast('Điền đủ và chọn hai đáp án khác nhau.');
   s.quiz=vals;save();
   show('Đến lượt mẹ',b('say','🔊 '+esc(vals[0]))+row(shuffle([1,2]).map(i=>b('ans'+i,esc(vals[i]))).join(''))+'<p role="status"></p>');
   on('say',()=>say(vals[0]));on('ans2',()=>q('[role=status]').textContent='Mẹ thử lại nhé!');
   on('ans1',()=>{earn(0,'Dạy lại cho mẹ');show('Mẹ trả lời đúng rồi!','<p>Con giải thích vì sao nhé.</p>'+b('again','Đố tiếp'));on('again',quiz)});
  });
 }
 return {workshop,mall,album,party:()=>studioPhoto(true),house,shop,sport,picnic};
}
