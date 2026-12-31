import {numberLab} from './mnemonics.js';
import {people,eras} from './past.js';
import {sum,labs,challenges} from './lessons-lab.js';
import {crew,followers,available,chooseParty,invite,friend} from './crew.js?v=joy1';
import {cleanName,saveProfile} from './city-data.js?v=land1';

const avatar=id=>`<img class="block-person" src="cards/block-${id}.webp" alt="">`;
const store='city-academy-v1';
function restore(){
 let p;
 try{p=JSON.parse(localStorage.getItem(store))}catch{}
 const nums=a=>Array.isArray(a)?[...new Set(a.filter(n=>Number.isInteger(n)&&n>=0&&n<100))]:[];
 const deck=nums(p?.deck);
 return {deck:deck.length===100?deck:Array.from({length:100},(_,i)=>i),known:nums(p?.known),missed:nums(p?.missed),past:nums(p?.past).filter(n=>n<eras.length),scores:p?.scores&&typeof p.scores==='object'?p.scores:{}};
}
export function academy({world,panel,profile,state,lessons,say,chime,toast,refresh,launch}){
 const progress=restore();
 function save(){try{localStorage.setItem(store,JSON.stringify(progress))}catch{toast('Máy chỉ lưu trong lượt chơi này.')}}
 const shuffle=a=>{
   const b=[...a];for(let n=b.length-1;n>0;n--){const i=Math.floor(Math.random()*(n+1));[b[n],b[i]]=[b[i],b[n]]}return b;
 };
 const button=(k,text,active=false)=>`<button data-a="${k}" ${active?'class="selected"':''}>${text}</button>`;
 const q=s=>panel.querySelector(s);
 const on=(k,f)=>q('[data-a="'+k+'"]').onclick=f;
 function show(title,html,main=false){
   lessons.open(`<div class="labtitle">${main?'':button('homeLab','‹ Học viện')}<h2>${title}</h2></div>${html}`,'lab');
   if(!main)on('homeLab',home);
 }
 function home(){
   const list=[
    ['🪪','Đội của con','Đặt tên, chọn bạn và thú cưng',team],
    ['🧜‍♀️','Vương quốc biển','Gặp San Hô và Ngọc Trai',sea],
    ['🧠','Siêu trí nhớ',progress.known.length+'/100 cặp ảnh và số',()=>numberLab({show,button,say,panel,shuffle,save,progress})],
    ['🧮','Math in English','Lớp 1 – 5',math],
    ['🌿','Sinh học','Cơ thể và thế giới sống',()=>round('bio')],
    ['🔬','Khoa học','Ánh sáng, âm thanh và Trái Đất',()=>round('science')],
    ['🖼️','Gặp danh nhân','Chân dung và hội thoại',gallery],
    ['💡','Phát minh','Đồ vật hoạt động thế nào?',()=>round('invent')],
    ['🎨','Xưởng sáng tạo','Thiết kế, thử và vẽ ý tưởng',()=>create(0)]
   ];
   show('Học viện thời gian',`<button class="timetravel" data-a="past"><b>⏳ Wallhop về quá khứ</b><small>Ai Cập cổ đại đến chuyến bay năm 1903 · ${progress.past.length}/8</small></button><div class="labrow"><button class="soft-btn" data-act="island">🏝️ Đảo của con</button><button class="soft-btn" data-act="book">🔢 Vui học bộ số</button></div><div class="labgrid">${list.map(([ico,name,detail],i)=>button('topic'+i,`<span>${ico}</span><b>${name}</b><small>${detail}</small>`)).join('')}</div>`,true);
   on('past',past);list.forEach((v,i)=>on('topic'+i,v[3]));
 }
 function team(){
   const group=followers().map(v=>v[0]);
   const pets=[['none','Không mang'],['pet_fox','🦊 Cáo'],['pet_panda','🐼 Gấu trúc'],...['dog','cat','bunny','dragon'].filter(n=>state.owned['pet_'+n]||state.look.pet==='pet_'+n).map(n=>['pet_'+n,({dog:'🐶 Cún',cat:'🐈 Mèo',bunny:'🐰 Thỏ',dragon:'🐲 Rồng'})[n]])];
   show('Đội của con',`<label>Tên nhân vật <input id="nick" maxlength="16" autocomplete="off"></label>
   <p>Chọn tối đa 6 người. Bỏ chọn tất cả để đi một mình.</p><div class="squad">${crew.map(([id,name])=>`<label><input type="checkbox" value="${id}" ${available(id)?'':'disabled'} ${group.includes(id)?'checked':''}>${avatar(id)}${name}${available(id)?'':' 🔒'}</label>`).join('')}</div>
   <small>Gặp Mai ở Làng đèn lồng, Kai ở Công viên diều, Linh ở Rừng măng non và hai nàng tiên cá ở Vịnh san hô.</small>
   <p class="petfields"><label>Thú cưng <select id="pet">${pets.map(([id,v])=>`<option value="${id}" ${id===state.look.pet?'selected':''}>${v}</option>`).join('')}</select></label>
   <label>Tên thú cưng <input maxlength="16" id="petname"></label></p>
   <small>Mua thêm thú bằng xu học tập ở Cửa hàng. Chọn “Không mang” để tắt thú đồng hành.</small>
   <p role="status"></p>${button('saveParty','Lưu đội và đi chơi →',true)}`);
   q('#nick').value=profile.name;q('#petname').value=state.look.petName||'';
   on('saveParty',()=>{
     const ids=[...panel.querySelectorAll('.squad input:checked')].map(b=>b.value);
     if(ids.length>6){q('[role=status]').textContent='Đội có '+ids.length+' người. Con chọn tối đa 6 nhé.';return}
     profile.name=cleanName(q('#nick').value)||profile.name;saveProfile(profile);
     state.look.pet=q('#pet').value;state.look.petName=cleanName(q('#petname').value);
     const ok=chooseParty(ids);
     try{localStorage.setItem('wall-pet','4')}catch{}
     refresh();lessons.close();toast(ok?'Đội của '+profile.name+' đã sẵn sàng!':'Máy chỉ lưu tạm đội của con.');
   });
 }
 function sea(){
   show('Vương quốc biển',`<div class="seacard">${avatar('coral')} 🐬 ${avatar('pearl')}</div><h3>San Hô và Ngọc Trai</h3><p>Ghé Vịnh san hô. Chạm vào từng nàng tiên cá để học một câu tiếng Anh, trả lời câu hỏi rồi mời bạn đi cùng.</p>${button('bay','Đến Vịnh san hô →',true)}`);
   on('bay',()=>{lessons.close();world.districts.visit(4);toast('Chạm nàng tiên cá bên trái hoặc bên phải.')});
 }
 function meet(id){
   const coral=id==='coral',name=coral?'San Hô':'Ngọc Trai',item=labs.bio[coral?4:3];
   const line=coral?'I live near a coral reef.':'I swim with dolphins.';
   show('🧜‍♀️ '+name,`${avatar(id)}<h3>${line}</h3><p>${coral?'Mình sống gần rạn san hô.':'Mình bơi cùng cá heo.'}</p>${button('say','🔊 Nghe bạn nói')}<p>${item[1]}<br>${item[2]}</p>${shuffle(item.slice(3,6)).map((v,i)=>button('sea'+i,v)).join(' ')}<p role="status"></p>`);
   on('say',()=>say(line));
   for(let i=0;i<3;i++)on('sea'+i,e=>{
     const b=e.currentTarget;say(b.textContent);
     if(b.textContent!==item[3]){b.disabled=true;q('[role=status]').textContent=item[6];return}
     show('🫧 '+name,`<h3>${item[6]}</h3><p>Shall we explore together?</p>${button('join',friend(id)?'Chọn đội':'Kết bạn với '+name,true)}`);
     on('join',()=>{if(!friend(id)){const ok=invite(id);if(!ok)toast('Máy chỉ lưu tạm tình bạn này.');world.refreshCrew()}team()});
   });
 }
 function math(){
   show('Math in English',`<p>Mỗi lượt có 5 bài. Con nghe câu hỏi rồi thử tính nhé.</p><div class="labgrid">${['Cộng trừ đến 20','Cộng trừ đến 100','Nhân và chia','Chu vi, diện tích','Tỉ số phần trăm'].map((s,i)=>button('g'+i,`<b>Lớp ${i+1}</b><small>${s}</small>`)).join('')}</div>`);
   for(let i=0;i<5;i++)on('g'+i,()=>round('math',i+1));
 }
 function round(subject,grade=0){
   const items=grade?Array.from({length:5},(_,n)=>sum(grade,n)):shuffle(labs[subject]);
   const label=grade?'Math · Lớp '+grade:{bio:'Sinh học',science:'Khoa học',invent:'Phát minh'}[subject];
   let n=0,score=0;
   function ask(){
     if(n===items.length){
       const id=subject+grade;
       progress.scores[id]=Math.max(progress.scores[id]||0,score);save();
       show(label,`<h3>Đúng lần đầu · ${score}/${n}</h3><p>Kỷ lục của con · ${progress.scores[id]}/${n}</p>${button('again','Luyện tiếp',true)}`);
       on('again',()=>round(subject,grade));return;
     }
     const [ico,en,vi,answer,a,b,reason]=items[n];let first=true;
     show(label+' · '+(n+1)+'/'+items.length,`<h3>${ico} ${en}</h3>${button('say','🔊 Nghe câu hỏi')}<details><summary>Xem tiếng Việt</summary>${vi}</details><div class="labrow">${shuffle([answer,a,b]).map((v,j)=>button('opt'+j,v)).join('')}</div><p role="status"></p>`);
     on('say',()=>say(en));
     for(let j=0;j<3;j++)on('opt'+j,e=>{
       const target=e.currentTarget;say(target.textContent);
       if(target.textContent!==answer){target.disabled=true;first=false;q('[role=status]').textContent=vi;return}
       if(first)score++;chime();n++;
       show(label,`<h3>✓ ${answer}</h3><p>${reason}</p>${button('next',n===items.length?'Xem kết quả':'Câu tiếp →',true)}`);on('next',ask);
     });
   }
   ask();
 }
 const photo=p=>avatar(p[0].split('.')[0]);
 const original=p=>`<img class="portrait" src="cards/${p[0]}" alt="${p[1]}">`;
 function gallery(){
   show('Gặp danh nhân',`${button('who','🧩 Ai là ai?',true)}<div class="labgrid">${people.map((p,i)=>button('person'+i,photo(p)+`<b>${p[1]}</b><small>${p[2]}</small>`)).join('')}</div>`);
   people.forEach((p,i)=>on('person'+i,()=>talk(i)));on('who',who);
 }
 function talk(i,back=gallery){
   const p=people[i];
   show(p[1],`${photo(p)}<b>${p[2]}</b><p>${p[3]}</p><small>Hội thoại mô phỏng do Học viện biên soạn</small>
   <div class="labrow">${button('intro','Who are you?')+button('ask',p[4])}</div><p role="status">Chọn câu để hỏi nhân vật.</p>${button('back',back===gallery?'Các nhân vật':'Dòng thời gian')} ${button('hear','🔊 Nghe lời đáp')}<details><summary>Xem chân dung gốc</summary>${original(p)}<small><a href="https://commons.wikimedia.org/wiki/File:${p[8]}" target="_blank" rel="noopener">Nguồn ảnh · Wikimedia Commons</a></small></details>`);
   let reply='My name is '+p[1]+'.';
   on('intro',()=>{say('Who are you?');reply='My name is '+p[1]+'.';q('[role=status]').textContent=reply});
   on('ask',()=>{say(p[4]);reply=p[5];q('[role=status]').textContent=reply+' · '+p[6]});
   on('hear',()=>say(reply));on('back',back);
 }
 function who(){
   const [v,a,b]=shuffle(people);
   show('Ai là ai?',`<h3>Manh mối · ${v[7]}</h3><div class="labgrid">${shuffle([v,a,b]).map((p,i)=>button('who'+i,photo(p)+p[1])).join('')}</div><p role="status"></p>`);
   for(let n=0;n<3;n++)on('who'+n,e=>{
     const btn=e.currentTarget;
     if(btn.textContent!==v[1]){btn.disabled=true;q('[role=status]').textContent='Gợi ý · '+v[2];return}
     chime();talk(people.indexOf(v));
   });
 }
 function past(){
   show('Cỗ máy thời gian',`<p>Con chọn thời kỳ, giải câu đố lịch sử rồi chạy qua những cánh cổng trí nhớ.</p><div class="timeline">${eras.map(([date,title],i)=>button('era'+i,`<small>${date}</small><b>${title} ${progress.past.includes(i)?'✓':''}</b>`)).join('')}</div>`);
   eras.forEach((v,i)=>on('era'+i,()=>era(i)));
 }
 function era(i){
   const [date,title,prompt,answer,other,word,theme]=eras[i];
   show(title,`<b>${date}</b><h3>${prompt}</h3><div class="labrow">${shuffle([answer,other]).map((v,n)=>button('pick'+n,v)).join('')}</div><p role="status"></p>${button('back','Dòng thời gian')}`);
   on('back',past);
   for(let n=0;n<2;n++)on('pick'+n,e=>{
     if(e.currentTarget.textContent!==answer){e.currentTarget.disabled=true;q('[role=status]').textContent='Con đọc lại manh mối và thử nhé.';return}
     lessons.close();let earned=false;
     launch({index:i,title,word,theme,past:true,win(){
       earned=true;if(!progress.past.includes(i))progress.past.push(i);save();
     },back(){
       if(!earned)return past();
       const person=[0,3,4][i-5];
       show('🕰️ '+date,`<h3>${title} · ${answer}</h3><p>Con đã khám phá ${progress.past.length}/8 mốc. Hãy kể cho mẹ nghe điều con nhớ nhất.</p>${person===undefined?'':button('interview','Gặp '+people[person][1])} ${button('more','Dòng thời gian',true)}`);
       if(person!==undefined)on('interview',()=>talk(person,past));
       on('more',past);
     }});
   });
 }
 function create(i){
   const [icon,title,a,l,r,b,x,y,tip]=challenges[i];
   show(icon+' '+title,`<p>Thử một thiết kế rồi vẽ mẫu của riêng con.</p><b>${a}</b><div class="labrow">${button('a0',l)+button('a1',r)}</div><b>${b}</b><div class="labrow">${button('b0',x)+button('b1',y)}</div>${button('try','Thử thiết kế',true)}<p role="status"></p>
   <canvas id="sketch" width="640" height="300" aria-label="Bảng vẽ ý tưởng"></canvas><input type="color" value="#23476b" aria-label="Màu bút"> ${button('clear','Xóa nét vẽ')} <a id="picture" download="y-tuong.png">Lưu tranh</a> ${button('change','Đề bài khác →')}`);
   const choices={};
   for(const k of ['a','b'])for(const n of [0,1])on(k+n,e=>{
     choices[k]=n;for(const v of e.currentTarget.parentElement.children)v.classList.toggle('selected',v===e.currentTarget);
   });
   on('try',()=>{
     const ok=choices.a===1&&choices.b===0;
     q('[role=status]').textContent=Object.keys(choices).length<2?'Chọn một phương án ở mỗi hàng nhé.':(ok?'✓ Phù hợp! ':'Thử thay một chi tiết nhé. ')+tip;
     if(ok)chime();
   });
   const c=q('#sketch'),g=c.getContext('2d');
   function clear(){g.fillStyle='white';g.fillRect(0,0,c.width,c.height)}
   clear();on('clear',clear);on('change',()=>create((i+1)%challenges.length));
   q('#picture').onclick=e=>e.currentTarget.href=c.toDataURL();
   const point=e=>[e.offsetX*c.width/c.clientWidth,e.offsetY*c.height/c.clientHeight];
   c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);g.beginPath();g.lineWidth=6;g.lineCap='round';g.strokeStyle=q('input[type=color]').value;g.moveTo(...point(e))};
   c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId)){g.lineTo(...point(e));g.stroke()}};
 }
 return {home,past,team,meet};
}
