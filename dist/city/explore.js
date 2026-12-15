import {districts} from './districts.js';

// Prompt, safe choice, alternative, reason, spoken phrase.
const cases=[
 [
 ['Con không thấy mẹ ở siêu thị. Một người lạ bảo con ra bãi xe tìm mẹ.','Ở trong siêu thị, nhờ nhân viên tại quầy gọi mẹ','Đi ra ngoài tìm mẹ cùng người đó','Ở chỗ sáng, đông người. Nói với nhân viên rằng con bị lạc và chờ người nhà đến đón.','I am lost. Please help me find my mom.'],
 ['Thang cuốn đang chạy. Dây giày con bị tuột ngay trước khi bước lên.','Đứng tránh lối lên, nhờ người lớn buộc lại','Bước lên rồi mới cúi xuống buộc','Dây giày có thể mắc vào khe. Khi đi, nắm tay người lớn và đứng xa mép bậc.','Please help me tie my shoe.']
 ],[
 ['Quả bóng của Mít lăn ra đường.','Dừng lại trên vỉa hè và gọi người lớn','Chạy theo ngay khi thấy đường vắng','Xe có thể đến bất ngờ. Để người lớn xử lý, con ở lại nơi an toàn.','Please help me get my ball.'],
 ['Con thấy ghế xích đu bị nứt.','Tránh xa, báo người trông sân chơi','Ngồi thử xem ghế còn chắc không','Nhắc các bạn không ngồi lên ghế và đợi người lớn sửa xong.','This swing is broken.']
 ],[
 ['Một người con chưa biết rủ con đi xem hoa ở nơi khuất.','Từ chối và quay về cạnh người lớn đi cùng','Đi theo một lát rồi quay lại','Con có quyền nói không. Nếu thấy bất an, đến nơi đông người và kể ngay cho người lớn con tin tưởng.','No, thank you. I will stay here.'],
 ['Một bạn muốn ôm nhưng con không thích.','Nói dừng lại và lùi ra','Cố chịu vì sợ bạn buồn','Cơ thể là của con. Nếu bạn không dừng, con tìm người lớn giúp đỡ.','Please stop. I need space.']
 ],[
 ['Chó con lạ đang ăn ở bên đường.','Giữ khoảng cách, không chạm vào chó','Lại gần vuốt ve khi chó đang ăn','Thú nhỏ cũng có thể sợ. Hỏi người chăm sóc trước khi đến gần.','May I pet your dog?'],
 ['Con vừa bị mèo cào rách da.','Báo người lớn ngay để rửa vết thương và đi khám','Giấu đi vì vết xước nhỏ','Nhờ người lớn rửa bằng xà phòng dưới vòi nước khoảng 15 phút và đưa con đi khám ngay để bác sĩ đánh giá nguy cơ bệnh dại.','A cat scratched me. I need help.']
 ],[
 ['Con thấy một bạn dưới nước đang kêu cứu.','Đứng trên bờ, hô cứu và gọi cứu hộ ngay','Tự nhảy xuống kéo bạn lên','Gọi thật to để người lớn và cứu hộ nghe thấy. Không tự xuống nước.','Help! Someone is in the water!'],
 ['Con muốn xuống biển khi người lớn chưa tới.','Chờ người lớn đi cùng ở chỗ an toàn','Xuống mép nước một mình','Luôn có người lớn trông chừng ở gần. Phao đồ chơi không thay thế người lớn.','Can you come with me?']
 ],[
 ['Em bé nhặt được viên thuốc dưới sàn.','Gọi người lớn ngay và ngăn em cho vào miệng','Để em tự xem đó có phải kẹo không','Nếu nghi em đã nuốt thuốc, nhờ người lớn gọi cấp cứu ngay. Không tự gây nôn.','The baby found a pill!'],
 ['Con ngửi thấy mùi khét và thấy khói trong nhà.','Báo động, ra ngoài theo lối an toàn và gọi người lớn','Nán lại lấy đồ chơi','Tránh khói, không dùng thang máy và không quay vào nhà. Ở Việt Nam, gọi 114 từ nơi an toàn khi có cháy.','Fire! We need to get out!']
 ],[
 ['Sàn trước ga trơn vì băng.','Đi chậm, nắm tay người lớn và chọn lối đã dọn','Chạy lấy đà qua chỗ trơn','Không chạy nhảy gần bậc thềm trơn. Báo nhân viên để họ cảnh báo các bạn khác.','The floor is slippery.'],
 ['Ông bị ngã và đau, không đứng lên được.','Gọi người lớn và nhờ gọi cấp cứu ngay','Tự kéo ông đứng lên','Ở cạnh ông nếu an toàn. Đừng tự di chuyển người bị thương. Ở Việt Nam có thể gọi 115 để cấp cứu y tế.','My grandpa fell. Please call for help.']
 ],[
 ['Một bạn trên mạng xin địa chỉ nhà để gửi quà.','Không gửi, dừng trò chuyện và báo ba mẹ','Gửi địa chỉ để nhận quà','Giữ kín địa chỉ, tên trường, mật khẩu và ảnh riêng tư. Nhờ ba mẹ chặn hoặc báo cáo tài khoản.','I keep my address private.'],
 ['Con nhìn thấy dây điện bị hở ở phòng máy.','Tránh xa và báo người lớn ngay','Chạm vào xem còn điện không','Đừng chạm vào dây hoặc thiết bị. Nhắc mọi người tránh xa cho đến khi có người có chuyên môn xử lý.','Do not touch the wire.']
 ]
];
const games={
 1:['Vòng quay sắc màu','🎈🪁🎡🎠','balloon|kite|wheel|carousel'],
 2:['Đính hoa lên vương miện','🌸🌻🌷🌹','blossom|sunflower|tulip|rose'],
 3:['Bé thú cần gì?','💧🧺⚽🪮','water|bed|ball|brush'],
 4:['Thám hiểm bờ biển','🐚🦀🐬🐢','shell|crab|dolphin|turtle'],
 6:['Soạn túi đi tuyết','🧣🧤🧥👢','scarf|gloves|coat|boots'],
 7:['Đài quan sát','🌙⭐🌍🚀','moon|star|Earth|rocket']
};
const stores=[
 [['🍞','bread','bánh mì',3],['🥛','milk','sữa',4],['🧃','juice','nước ép',5],['🥚','egg','trứng',2],['🥕','carrot','cà rốt',1],['🍪','cookie','bánh quy',3]],
 [['🍎','apple','táo',2],['🍊','orange','cam',3],['🍐','pear','lê',4],['🍌','banana','chuối',1],['🍓','strawberry','dâu',5],['🥭','mango','xoài',3]]
];
const mix=items=>{
 const a=[...items];
 for(let n=a.length-1;n>0;n--){const k=Math.floor(Math.random()*(n+1));[a[n],a[k]]=[a[k],a[n]]}
 return a;
};
export function explorer(world,lessons,say,chime,toast){
 const panel=document.querySelector('#panel'),key='bong-outer-city-v1';
 let stamps=new Set();
 try{stamps=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
 let index=0;
 const button=(cmd,text)=>`<button data-trip="${cmd}">${text}</button>`;
 function display(title,html){
   lessons.open(`<h2>${title}</h2>${html}`,'outing');
 }
 function page(title,html){
   display(title,html+`<footer>${button('spot','📍 '+districts[index][1])}${button('map','🗺️ Đổi khu')}</footer>`);
 }
 function mark(type){
   stamps.add(index+type);chime();world.cheer();
   try{localStorage.setItem(key,JSON.stringify([...stamps]))}catch{toast('Dấu khám phá chỉ lưu trong lượt chơi này.')}
 }
 function map(){
   display('Chuyến đi của Bông',`<p>Chọn một khu để gặp bạn. Mỗi khu có một trò chơi và hai thử thách an toàn.</p><b>🎟️ Hộ chiếu của con · ${stamps.size}/24 dấu</b><div class="places">${districts.map(([icon,name,host,venue,stop,c],i)=>`<button style="--theme:#${c.toString(16).padStart(6,'0')}" data-trip="go${i}"><span>${icon}</span><strong>${name}</strong><small>${host} · ${['play','safe0','safe1'].filter(k=>stamps.has(i+k)).length}/3</small></button>`).join('')}</div>${button('home','⛲ Về quảng trường')}`);
 }
 function spot(){
   const [icon,name,host,venue,stop]=districts[index];
   page(icon+' '+name,`<p>${host} đang chờ con ở ${venue}. Con muốn chơi hay tập xử lý tình huống?</p><div class="choices">${button('play','🎪 '+venue+' · '+(games[index]?.[0]||'Mua hàng và tính tiền'))}${button('safety','🛟 '+stop+' · Kỹ năng an toàn')}${index===0?button('boutique','👗 Cửa hàng trang phục · Thử đồ 3D')+button('shop','🎁 Mua phụ kiện bằng xu học tập'):''}${button('walk','👣 Đi dạo trong khu')}</div>`);
 }
 function safety(n){
   const [prompt,correct,wrong,reason,line]=cases[index][n];
   page('🛟 '+districts[index][4]+' · '+(n+1)+'/2',`<h3>${prompt}</h3><div class="choices">${mix([correct,wrong]).map((v,i)=>button('pick'+i,v)).join('')}</div><p role="status">Con sẽ làm gì?</p>`);
   panel.querySelectorAll('.choices button').forEach(b=>b.onclick=()=>{
     if(b.textContent!==correct){
       b.disabled=true;panel.querySelector('[role=status]').textContent=reason+' Con thử lại nhé.';return;
     }
     mark('safe'+n);
     page('💚 Con chọn đúng rồi!',`<h3>${correct}</h3><p>${reason}</p><p>Con tập nói cùng mẹ nhé.</p>${button('listen','🔊 '+line)} ${button(n?'spot':'second',n?'Hoàn thành':'Tình huống tiếp →')}`);
     panel.querySelector('[data-trip=listen]').onclick=()=>say(line);
   });
 }
 function market(){
   const items=stores[index===0?0:1],list=mix(items).slice(0,2),cart=new Set();
   const total=()=>[...cart].reduce((sum,v)=>sum+v[3],0);
   const order='May I have '+list.map(v=>({egg:"an egg",apple:"an apple",orange:"an orange",bread:"some bread",milk:"some milk",juice:"some juice"}[v[1]]||"a "+v[1])).join(' and ')+', please?';
   function shelves(note='Chạm vào món hàng để thêm hoặc bỏ khỏi giỏ.'){
     page('🛒 '+districts[index][3]+' · 10 xu chơi',`<p>${button('order','🔊 '+order)}</p><div class="shelves">${items.map(([pic,en,vi,cost],i)=>`<button data-item="${i}" aria-pressed="${cart.has(items[i])}"><span>${pic}</span>${en} · ${cost} xu<small>${vi}</small></button>`).join('')}</div><p role="status">${note}</p>${button('pay','Tính tiền · '+total()+' xu')}`);
     panel.querySelector('[data-trip=order]').onclick=()=>say(order);
     panel.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{
       const v=items[b.dataset.item];say(v[1]);
       if(cart.has(v))cart.delete(v);else if(total()+v[3]>10)return shelves('Ví có 10 xu. Con bỏ bớt một món nhé.');else cart.add(v);
       shelves();
     });
     panel.querySelector('[data-trip=pay]').onclick=()=>{
       if(cart.size!==2||list.some(v=>!cart.has(v)))return shelves('Con nghe lại danh sách rồi chọn đúng hai món nhé.');
       const change=10-total();
       page('🧾 Quầy tính tiền',`<p>${list.map(v=>v[0]+' '+v[3]).join(' + ')} = ${total()} xu. Con đưa 10 xu. Con nhận lại bao nhiêu?</p>${mix([change,change-1,change+1]).map(n=>button('coin'+n,n+' xu')).join(' ')}<p role="status"></p>`);
       panel.querySelectorAll('[data-trip^=coin]').forEach(b=>b.onclick=()=>{
         if(Number(b.textContent.split(' ')[0])!==change){panel.querySelector('[role=status]').textContent='Con lấy 10 trừ '+total()+' nhé.';return}
         mark('play');say('Thank you!');
         page('🛍️ Đã mua đủ hàng',`<h3>${list.map(v=>v[0]+' '+v[1]).join(' · ')}</h3><p>Tiền thừa của con là ${change} xu. Cảm ơn con!</p>${button('play','Mua lượt khác')} ${button('safety','Tập an toàn')}`);
       });
     };
   }
   shelves();
 }
 function play(){
   if(!games[index])return market();
   const [title,pics,names]=games[index],words=names.split('|'),icons=Array.from(pics),queue=mix([0,1,2,3]);
   function turn(){
     const k=queue[0],word=words[k];
     const clue=index===3?['Cún khát nước','Mèo buồn ngủ','Cún muốn chơi','Mèo cần chải lông'][k]:'Find the '+word+'!';
     page(title+' · '+(5-queue.length)+'/4',`<h3>${clue}</h3>${button('hear','🔊 Nghe tiếng Anh')}<div class="places">${mix([0,1,2,3]).map(i=>button('tile'+i,`<span>${icons[i]}</span>`)).join('')}</div><p role="status">Chọn một hình nhé!</p>`);
     panel.querySelector('[data-trip=hear]').onclick=()=>say(word);
     panel.querySelectorAll('.places button').forEach(b=>b.onclick=()=>{
       const i=Number(b.dataset.trip.slice(4));say(words[i]);
       if(i!==k){b.disabled=true;panel.querySelector('[role=status]').textContent='Đó là '+words[i]+'. Thử lại nhé!';return}
       queue.shift();if(queue.length)return turn();
       mark('play');world.districts.celebrate(index);
       page('⭐ Đủ bốn hình rồi!',`<h3>${icons.join(' ')}</h3><p>${districts[index][2]} tặng con một dấu khám phá.</p>${index===1?button('ride','🎡 Lên vòng quay 3D'):button('walk','Ngắm cảnh 3D')} ${button('safety','Tập an toàn')} ${button('play','Chơi lại')}`);
     });
   }
   turn();
 }
 function enter(i,mode){
   index=i;
   if(mode==='play')play();else if(mode==='safety')safety(0);else spot();
 }
 panel.addEventListener('click',e=>{
   const cmd=e.target.closest('[data-trip]')?.dataset.trip;if(!cmd)return;
   if(cmd.startsWith('go')){
     index=Number(cmd.slice(2));lessons.close();world.districts.visit(index);
     toast(districts[index][1]+' · Chạm vào nhà hoặc bấm Nói chuyện');return;
   }
   if(cmd==='ride'){lessons.close();world.districts.ride();toast('Đi một vòng cùng Mít! Di chuyển để xuống sớm.');return}
   if(cmd==='home'){lessons.close();world.toPlaza();return}
   if(cmd==='boutique'||cmd==='shop'){
     lessons.close();
     document.querySelector(cmd==='boutique'?'[data-act=closet]':'[data-act=shop]').click();return;
   }
   if(cmd==='walk'){lessons.close();return}
   if(cmd==='map')map();
   if(cmd==='spot')spot();
   if(cmd==='play')play();
   if(cmd==='safety'||cmd==='second')safety(cmd==='second'?1:0);
 });
 return {map,enter};
}
