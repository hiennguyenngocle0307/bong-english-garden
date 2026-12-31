import {day} from '../day-pass.js?v=brush1';
import {book,scenes,chapters} from './island-lessons.js';
import {lands,course} from './dream-routes.js';
import {crew,available,followers} from './crew.js?v=joy1';
import {letters} from './letter.js';
import {studio} from './studio.js?v=land1';

const key='bong-island-v1',awards=['⭐ Kiến thức','💗 Tử tế','🧠 Trí nhớ','🎨 Sáng tạo','🦁 Can đảm'];
const seasons=['🌸 Xuân','🌻 Hạ','🍁 Thu','❄️ Đông'],times=['🌤 Sáng','🌇 Chiều','🌙 Tối'];
export const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const two=i=>String(i).padStart(2,'0');
const hubScenes=[
 'sky/isle_starters','wallhop-islands/island-1','world-tour/planet_trail',
 'world-tour/planet_town','world-tour/planet_fashion','world-tour/planet_salon',
 'world-tour/planet_bay','world-tour/planet_city','sky/isle_school',
 'sky/isle_mom','world-tour/planet_future','world-tour/planet_story'
];
function shuffle(values){
 const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
}
function restore(){
 const date=new Date(),hour=date.getHours();
 let saved;try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 return {chapter:0,stars:[0,0,0,0,0],visited:[],friends:{},trips:[],wallet:25,care:0,vehicle:0,vehicles:[0],sequence:3,learned:[],missed:[],runs:0,log:[],garden:[0,0,0],flowers:0,album:[],rooms:[{}],tiles:{},owned:[0,1,2],road:'JWLPJ',comic:[],collection:[],...saved,
 time:hour<6||hour>=18?2:hour<12?0:1,season:Math.floor((date.getMonth()+1)%12/3+3)%4,weather:date.getDate()%4};
}
export function island({due,review,gender,world,state,lessons,panel,say,chime,toast,launch,refresh,school,next,closet,study}){
 const s=restore(),q=sel=>panel.querySelector(sel);
 const earned=day().coins;
 if(earned>(s.schoolCoins||0)){
  s.wallet+=earned-(s.schoolCoins||0);
  s.schoolCoins=earned;save();
 }
 function save(){
  try{localStorage.setItem(key,JSON.stringify(s))}catch{toast('Bộ nhớ đầy. Thay đổi chỉ còn trong lượt này.')}
 }
 function earn(i,what,n=2){
  s.stars[i]++;s.wallet+=n;s.log.unshift([new Date().toLocaleDateString('vi-VN'),what,i]);s.log.length=Math.min(25,s.log.length);
  save();chime();toast(awards[i]+' +1 · '+n+' xu đảo');
 }
 const b=(k,v,active=false)=>`<button data-i="${k}" class="${active?'selected':''}">${v}</button>`;
 const on=(k,fn)=>{q('[data-i="'+k+'"]').onclick=fn};
 const row=html=>'<div class="labrow">'+html+'</div>';
 const pic=id=>`<img class="pal" src="cards/block-${esc(id)}.webp" alt="">`;
 function show(title,html,main=false){
  world.keys={};world.joy={x:0,y:0};
  lessons.open(`<div class="labtitle">${main?'':b('hub','‹ Đảo của con')}<h2>${title}</h2><b class="wallet">🪙 ${s.wallet}</b></div>${html}`,'lab island');
  if(!main)on('hub',home);
 }
 const letter=letters({show,q,b,on});
 function menu(list,css='labgrid',artwork){
  return `<div class="${css}">${list.map(([ico,text,sub],i)=>{
   if(!artwork)return b('tile'+i,`<span>${ico}</span><b>${text}</b><small>${sub}</small>`);
   const picture=`<div class="island-scene"><img src="../assets/${artwork[i]}.webp" alt="" loading="lazy" decoding="async"></div>`;
   return b('tile'+i,`${picture}<div class="scene-copy"><span aria-hidden="true">${ico}</span><b>${text}</b><small>${sub}</small></div>`);
  }).join('')}</div>`;
 }
 const wire=list=>list.forEach((item,i)=>on('tile'+i,item[3]));
 function sync(){world.almanac=s;world.seasons.set(s);save()}
 sync();
 let audio;
 world.note=i=>{
  try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume();
   const tone=audio.createOscillator(),gain=audio.createGain();tone.frequency.value=[262,294,330,349,392,440,494][i%7];
   gain.gain.value=state.sound?.09:0;gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.45);
   tone.connect(gain).connect(audio.destination);tone.start();tone.stop(audio.currentTime+.5);
  }catch{}
 };
 const ctx={due,review,letter,gender,panel,s,save,earn,world,state,refresh,closet,show,q,b,on,row,pic,esc,menu,wire,sync,launch,race,lessons,say,toast,shuffle,home,school};
 const art=studio(ctx);
 function home(){
  const list=[
   ['🏡','Nhà & vườn','Xây nhà, chăm thú, mở tiệm',art.house],
   ['🌈','Wallhop','10 thế giới · '+s.trips.length+'/10',races],
   ['🧠','Siêu trí nhớ',s.learned.length+'/100 · Vui học bộ số',memory],
   ['👭','Hội bạn','Trò chuyện và mời bạn',friends],
   ['👗','Fashion Mall','Phối đồ, trình diễn, chụp ảnh',art.mall],
   ['🎬','Xưởng của con','Đảo, đường đua, truyện và câu đố',art.workshop],
   ['💬','Nếu là con…',s.visited.length+'/9 tình huống',social],
   ['🌦️','Thành phố sống','Mùa và phương tiện',city],
   ['📚','Học viện','Khoa học, toán và lịch sử',school.home],
   ['💌','Thư của mẹ','Nghe lại lời nhắn',()=>letter()],
   ['🏆','Hành trình','Thành tích và gợi ý học',report],
   ['📷','Album','Xem kỷ niệm và mời bạn',art.album]
  ];
  show('Đảo của '+esc(world.playerName),`<button data-i="story" class="birthday">${pic(s.chapter<7?chapters[s.chapter][0]:'mom')}<small>🎂 SINH NHẬT MẸ HIỀN · ${Math.min(7,s.chapter+1)}/7</small><strong>${s.chapter===7?'Mở lại bữa tiệc':chapters[s.chapter][1]} →</strong><small>${times[s.time]} · ${seasons[s.season]} · Con nghỉ lúc nào cũng được</small></button>
   <div class="suggest">${b('suggest',suggest()[0])}</div>${menu(list,'labgrid illustrated-hub',hubScenes)}`,true);
  wire(list);on('story',story);on('suggest',suggest()[1]);
 }
 function suggest(){
  if(s.missed.length)return ['Ôn '+s.missed.length+' cặp số vừa nhầm →',()=>practice(s.missed)];
  const due=ctx.due();
  if(due)return ['Ôn '+due+' từ đến hẹn →',ctx.review];
  if(s.chapter<7&&s.stars[2]<2)return ['Thử nhớ '+s.sequence+' hình để mở rương →',()=>chain()];
  const unit=next();
  if(unit)return ['Bài tiếp theo · '+esc(unit.english)+' →',()=>study(unit)];
  return ['Thử một chuỗi '+s.sequence+' hình →',()=>chain()];
 }
 function report(){
  show('Sổ hành trình',`<div class="ribbons">${awards.map((v,i)=>`<b>${v} · ${s.stars[i]}</b>`).join('')}</div>
   <p>${s.chapter}/7 tập · ${s.trips.length}/10 đảo · ${s.visited.length}/9 tình huống · Chuỗi đang luyện ${s.sequence} hình</p>
   <p>Đã nhớ ${s.learned.length}/100 cặp. Cần ôn ${s.missed.map(two).join(', ')||'–'}.</p>
   ${b('next',suggest()[0],true)}<h3>Hoạt động gần đây</h3>${s.log.map(([date,label,i])=>`<p>${esc(date)} · ${esc(label)} · ${awards[i]}</p>`).join('')}
   <p>Mẹ hỏi con điều gì dễ nhất và điều gì con muốn thử lại. Con có thể nghỉ ngay sau mỗi lượt.</p>`);
  on('next',suggest()[1]);
 }
 function finish(title,detail,again=home,label='Về đảo'){
  show('🎉 '+title,`<p>${detail}</p>${row(b('again',label,true)+b('letter','💌 Mở thư mẹ')+b('rest','Nghỉ tại đây'))}`);
  on('again',again);on('letter',()=>letter());on('rest',()=>{lessons.close();toast('Hẹn gặp con lần sau!')});
 }
 function choices(title,body,options,right,ok,hint){
  const sorted=shuffle(options.map((text,i)=>[text,i]));
  show(title,body+row(sorted.map(([v,i])=>b('ans'+i,v)).join(''))+'<p role="status"></p>');
  let tried=false;
  sorted.forEach(([,i])=>on('ans'+i,e=>{
   if(right===null||i===right){if(tried)earn(4,'Kiên trì thử lại',1);ok(i);return}
   tried=true;e.currentTarget.disabled=true;q('[role=status]').textContent=hint;
  }));
 }
 function story(){
  const n=Math.min(6,s.chapter),[id,title,line,en,a,c]=chapters[n];
  const body=`<div class="dialogue">${pic(id)}<p>${line}</p>${b('hear','🔊 '+en)}</div>`;
  function markChapter(i){
   if(n===0)s.party=i;
   if(s.chapter===n){s.chapter++;remember(id,en);earn([3,0,0,0,2,4,1][n],title,4)}
  }
  function advance(i){
   markChapter(i);
   if(n===6){state.look.pose=i?3:4;refresh();s.partyPhoto=true;save();return art.party()}
   finish(title,['Ba giữ bí mật cho con.','Giỏ nguyên liệu đã đủ!','20 − (7 + 8) = 5.','Cậu Nam đã làm xong bánh.','Nana tìm thấy hộp quà!','Ngôi sao đã ở trên bánh!'][n],story,'Tập tiếp →');
  }
  if(n===4||n===5){
   show(title,body+b('play',n===4?'Mở rương':'Lên đường',true));
   on('play',()=>n===4?chain(advance,[8,13,19,22,86,92],3):race(8,()=>advance(0),story,undefined,()=>markChapter(0)));
  }else choices(title,body,[a,c],n&&n!==6?0:null,advance,['','Milk là sữa, không phải nước quả.','Thử cộng 7 và 8, rồi lấy 20 trừ đi số đó.','Kem sẽ chảy nếu bánh nóng.'][n]);
  on('hear',()=>say(en));
 }
 function race(i,won,back=races,road,saveWin){
  const m=course(i,road);let complete=false;
  lessons.close();
  launch({...m,win(){
   complete=true;saveWin?.();if(!road&&!s.trips.includes(i))s.trips.push(i);
   earn(4,road?'Đường đua tự tạo':m.title,5);
  },back(){if(!complete)return back();if(won)return won();finish(m.title,'Con đã ghép được '+m.word+'. Thử nói từ này với mẹ nhé!',races,'Chọn đảo khác')}});
 }
 function races(){
  const list=lands.map(([ico,title,word,,,tip],i)=>[ico,title+(s.trips.includes(i)?' ✓':''),tip+' · '+word,()=>{
   if(i!==9)return race(i);
   choices('Cổng ánh sáng','<h3>Vật nào phản chiếu ánh sáng để con nhìn thấy mặt mình?</h3>',['🪞 Mirror','📕 Book'],0,()=>race(i),'Thử nghĩ đến lúc con chải tóc.');
  }]);
  show('Mười đảo Wallhop','<p>Nhớ hình và ghép chữ để mở cửa. Mỗi đảo có một đường đua riêng.</p>'+menu(list,'labgrid illustrated-races',list.map((_,i)=>'wallhop-islands/island-'+(i+1))));wire(list);
 }
 function social(){
  const list=scenes.map(([id,title],i)=>[pic(id),title,s.visited.includes(i)?'✓ Xem lại':'Con sẽ làm gì?',()=>situation(i)]);
  show('Nếu là con…',menu(list));wire(list);
 }
 function situation(i){
  const [id,title,line,yes,no,good,bad]=scenes[i];
  choices(title,pic(id)+b('say','🔊 '+line),[yes,no],0,()=>{
   if(!s.visited.includes(i)){s.visited.push(i);earn(1,title)}
   remember(id,line);finish('Con đã giúp bạn',good+'<br>'+line,social,'Tình huống khác');
  },bad);
  on('say',()=>say(line));
 }
 function remember(id,line){
  const last=s.friends[id];s.friends[id]={count:(last?.count||0)+1,line};save();
 }
 function friends(){
  const list=crew.filter(([id])=>available(id)).map(([id,name])=>[pic(id),name,'♥ '+(s.friends[id]?.count||0)+' lần cùng chơi',()=>{
   const prev=s.friends[id];
   const events=[['Picnic','Let’s have a picnic!','Mang nước và dọn sạch rác nhé.'],['Đá bóng','Let’s play football!','Hai đứa mình thay phiên sút nhé!'],['Đến nhà','Come to my house!','Mình sẽ đến xem phòng của bạn.'],['Đi chợ','Let’s go shopping!','Cùng tính tiền ở cửa hàng nhé!']];
   show(name,`<div class="dialogue">${pic(id)}<p>${prev?'Mình còn nhớ lần trước con nói “'+esc(prev.line)+'”':'Hello! Hôm nay mình chơi gì?'}</p></div>`+row(events.map(([v],i)=>b('e'+i,v)).join('')));
   events.forEach(([v,en,reply],i)=>on('e'+i,()=>{
    say(en);remember(id,en);s.guest=id;save();
    finish(v,en+'<br>'+reply,[art.picnic,art.sport,art.house,art.shop][i],'Cùng chơi →');
   }));
  }]);
  show('Hội bạn',b('team','Chọn người và thú đi cùng')+menu(list));on('team',school.team);wire(list);
 }
 function city(){
  const vehicles=['🚶 Đi bộ','🚲 Xe đạp','🚗 Ô tô','🐴 Ngựa','⛵ Thuyền phép','🪄 Thảm bay'];
  const groups=[['time',times],['season',seasons],['weather',['☀️ Nắng','🌧 Mưa','❄️ Tuyết','🌈 Cầu vồng']],['vehicle',vehicles]];
  show('Bốn mùa',groups.map(([k,items])=>row(items.map((v,i)=>b(k+i,v+(k==='vehicle'&&!s.vehicles.includes(i)?' · '+i*3+' xu':''),i===s[k])).join(''))).join('')+
   '<p>Chạm xe buýt buổi sáng, quầy bánh bên quảng trường hoặc tìm cánh cửa tím cạnh cây đèn. Buổi tối có chợ đêm và pháo hoa.</p>'+b('walk','Đi dạo →',true));
  groups.forEach(([k,items])=>items.forEach((_,i)=>on(k+i,()=>{
   if(k==='vehicle'&&!s.vehicles.includes(i)){
    if(s.wallet<i*3)return toast('Hãy bán hoa hoặc hoàn thành một thử thách để kiếm thêm xu.');
    if(!confirm('Dùng '+i*3+' xu đảo để mua '+vehicles[i]+'?'))return;
    s.wallet-=i*3;s.vehicles.push(i);
   }
   s[k]=i;sync();city();
  })));
  on('walk',()=>{lessons.close();world.toPlaza()});
 }
 function memory(){
  const list=[['🔐','Rương bí mật','Nhớ mã '+s.sequence+' số',()=>chain()],['👀','Nhớ tên','Ai vừa chào con?',()=>observe(0)],['🧭','Mê cung','Nhớ các ngã rẽ',()=>observe(1)],['🧺','Đi chợ','Nhớ danh sách',()=>observe(2)],['🛋️','Trong phòng','Nhớ vị trí',()=>observe(3)],['🎧','Thám tử','Nghe và tìm chi tiết mới',()=>observe(4)]];
  show('Siêu trí nhớ',`<p><a href="../so-vui/" style="display:block;padding:12px;border-radius:18px;background:#ffe38a;color:#332667;font-weight:900">Sổ vui học bộ số · 15 bài cùng mẹ →</a></p><h3>Vui học bộ số · ${s.learned.length}/100</h3><small>Gợi nhớ theo bộ số Master Memory, dùng biểu tượng minh họa riêng. Thẻ 48 là mèo máy, 77 là súng nước.</small>
   ${row(Array.from({length:5},(_,i)=>b('unit'+i,two(i*20)+'–'+(i*20+19))).join(''))}
   ${s.missed.length?b('retry','Ôn '+s.missed.length+' cặp nhầm',true):''}${menu(list)}`);
  for(let i=0;i<5;i++)on('unit'+i,()=>unit(i));
  if(s.missed.length)on('retry',()=>practice(s.missed));wire(list);
 }
 function unit(i){
  const ids=Array.from({length:20},(_,j)=>i*20+j);
  show('Bài '+(i+1)+' · '+two(i*20)+'–'+(i*20+19),row(b('practice','Tìm số',true)+b('flip','Tìm hình')+b('memory','Các bài'))+
   '<div class="numbercards">'+ids.map(n=>b('card'+n,`<b>${two(n)}</b><span>${book[n][0]}</span><small>${book[n][2]}</small>`,s.learned.includes(n))).join('')+'</div>');
  ids.forEach(n=>on('card'+n,()=>{say(book[n][1]);toast(two(n)+' · '+book[n][1]+' · '+book[n][2])}));
  on('memory',memory);on('practice',()=>practice(ids));on('flip',()=>practice(ids,true));
 }
 function practice(ids,flip=false){
  const queue=shuffle(ids);let correct=0;
  function ask(){
   if(!queue.length){earn(2,'Ghép số và hình');return finish('Hết lượt','Đúng lần đầu '+correct+'/'+ids.length+'. Còn '+s.missed.length+' cặp cần ôn.',memory,'Luyện trí nhớ')}
   const n=queue.pop(),[symbol,en,vi]=book[n];
   const candidates=shuffle([n,...shuffle(book.map((_,k)=>k).filter(k=>k!==n)).slice(0,3)]);
   let fresh=true;
   show('Còn '+(queue.length+1)+' cặp',`<div class="bigpic">${flip?two(n):symbol}</div><h3>${flip?'Tìm hình tương ứng':en+' · '+vi}</h3>${row(candidates.map(j=>b('p'+j,flip?book[j][0]+' '+book[j][2]:two(j))).join(''))}<p role="status"></p>`);
   candidates.forEach(j=>on('p'+j,e=>{
    s.learned=s.learned.filter(k=>k!==n);s.missed=s.missed.filter(k=>k!==n);
    if(j!==n)fresh=false;
    s[fresh?'learned':'missed'].push(n);save();
    if(j!==n){q('[role=status]').textContent=two(n)+' · '+vi;e.currentTarget.disabled=true;return}
    if(fresh)correct++;say(en);ask();
   }));
  }
  ask();
 }
 function chain(done,pool=book.map((_,i)=>i),len=s.sequence){
  const choices=shuffle(pool).slice(0,Math.max(len,6)),goal=shuffle(choices).slice(0,len);
  let first=true;
  function learn(){
   show('Mật mã rương',`<p>Nhớ từ trái sang phải. Kể một câu chuyện nối các hình.</p>${row(goal.map(n=>b('read'+n,book[n][0]+' '+two(n))).join(''))}${b('go','Con nhớ rồi',true)}`);
   goal.forEach(n=>on('read'+n,()=>say(book[n][1])));on('go',recall);
  }
  function recall(){
   let pos=0;
   show('Nhập mã theo thứ tự',row(choices.map(n=>b('num'+n,two(n))).join(''))+'<p role="status"></p>'+b('again','Xem lại'));
   on('again',()=>{first=false;learn()});
   choices.forEach(n=>on('num'+n,e=>{
    const status=q('[role=status]');
    if(n!==goal[pos]){
     first=false;status.textContent='Gợi ý hình tiếp theo · '+book[goal[pos]][0];
     const missed=goal[pos];if(!s.missed.includes(missed))s.missed.push(missed);
     s.learned=s.learned.filter(v=>v!==missed);save();return;
    }
    e.currentTarget.disabled=true;status.textContent=goal.slice(0,++pos).map(two).join(' · ');
    if(pos===len){
     if(!done)s.sequence=Math.max(2,Math.min(7,len+(first?1:-1)));
     earn(2,'Nhớ chuỗi '+len);if(done)return done();
     finish('Rương đã mở!','Lượt tiếp theo có '+s.sequence+' hình.',()=>chain(),'Thử tiếp');
    }
   }));
  }
  learn();
 }
 function observe(mode){
  const options=[
   shuffle(crew.filter(([id])=>available(id))).slice(0,4).map(([id,name])=>[pic(id),name]),
   ['⬅️','➡️','⬆️','⬇️'].map(v=>[v,v]),
   ['🍞','🍓','🥛','🥚','🍅','🍋','🍰'].map(v=>[v,v]),
   ['🧸','🎈','🎁','⚽','📚','🧢'].map(v=>[v,v]),
   [['Sữa','Sữa'],['Nana','Nana'],['Mai','Mai'],['Kai','Kai']]
  ][mode];
  const a=shuffle(options),n=mode===2?3:Math.floor(Math.random()*3),ball=shuffle(['red','blue','green'])[0];
  const line=a[0][1]+' has a '+ball+' ball. '+a[1][1]+' has a kite.';
  const intro=mode===4?b('speak','🔊 Nghe chuyện')+'<details><summary>Xem lời kể</summary>'+line+'</details>':a.slice(0,mode===2?3:4).map(([v,name])=>`<div>${v}<small>${mode===0?name:''}</small></div>`).join('');
  show('Quan sát và ghi nhớ','<div class="observe">'+intro+'</div>'+b('recall','Con nhớ rồi',true));
  if(mode===4){on('speak',()=>say(line));say(line)}
  on('recall',()=>{
   const prompt=[a[n][0]+' tên là gì?','Ngã rẽ thứ '+(n+1)+' đi đâu?','Món nào KHÔNG có trong giỏ?','Vật nào ở vị trí '+(n+1)+' từ trái sang?',a[1][1]+' has a '+ball+' ball. Tên vừa bị đổi. Ai mới là người có bóng?'][mode];
   const correct=mode===4?0:n;
   choices('Thử nhớ',prompt,[a[correct][1],...a.filter((v,i)=>i!==correct).slice(0,3).map(v=>v[1])],0,()=>{
    earn(2,'Quan sát và ghi nhớ');finish('Đúng rồi!',prompt+' · '+a[correct][1],memory,'Chơi trò khác');
   },'Gợi ý · '+a[correct][1]);
  });
 }
 return {home,house:art.house,races,memory,report,letter,earn,cafe:art.shop,secret:()=>chain(),schoolbus:()=>{const u=next();if(u)study(u);else school.home()}};
}
