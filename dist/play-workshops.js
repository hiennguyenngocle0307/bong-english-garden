// Small, replayable activities between the story introduction and family role play.
export function workshops({show,b,on,q,row,english,speak,image,a,save,state},i,name,back){
 const rand=n=>Math.floor(Math.random()*n);
 const pick=xs=>xs[rand(xs.length)];
 const footer=()=>row(b('back','← Nhập vai với mẹ')+a('worlds','Hộ chiếu'));
 function draw(title,html){
  show(name+' · Thử thách thêm',title,html+footer());
  on('back',back);
 }
 const done=(msg,phrase)=>{
  const visits=state.cpGames ||= {};
  visits[i]=(visits[i]||0)+1;save();
  draw('Con đã làm được!',english(phrase)+'<div class="cp-clue">'+msg+'</div><p>Đã khám phá '+Object.keys(visits).length+'/8 trò · Lượt chơi ở đây '+visits[i]+'</p>'+row(b('again','Chơi lại','main')));
  speak(phrase);on('again',start);
 };
 function budget(shop){
  const prices=shop?[3,4,5]:[2,3,4],names=shop?['🍞 Bread','🧃 Juice','🧁 Cake']:['🌼 Flowers','🎈 Balloons','🏮 Lanterns'];
  const basket=[1+rand(2),1+rand(2),1+rand(2)],price=basket.reduce((s,n,k)=>s+n*prices[k],0);
  const cash=price+1+rand(8),target=shop?cash-price:price;
  const counts=[0,0,0];let change=false;
  function update(){
   const line=shop?(change?'How much change?':basket.map((n,k)=>n+' × '+names[k]).join(' · ')):'We need at least one of each.';
   const sum=counts.reduce((n,count,k)=>n+count*(change?[1,2,5]:prices)[k],0);
   draw(shop?(change?'Thối tiền cho ông':'Gói đơn cho ông'):'Trang trí lễ hội',english(line)+
    '<p>'+(change?'Ông đưa '+cash+' xu. Hóa đơn '+price+' xu. Chọn tiền trả lại.':shop?'Chạm món để lấy đúng số lượng.':'Mua ít nhất một món mỗi loại, chi vừa đủ '+target+' xu.')+'</p>'+
    '<div class="cp-moods">'+counts.map((n,k)=>b('item'+k,(change?'🪙 '+[1,2,5][k]:names[k]+' · '+prices[k])+' xu × '+n)).join('')+'</div>'+
    '<p class="cp-clue">'+sum+' xu</p>'+row(b('clear','Làm lại')+b('ok',change?'Trả lại':shop?'Tính tiền':'Bày tiệc','main'))+'<p role="status"></p>');
   speak(shop&&!change?'I would like '+basket[0]+(basket[0]===1?' loaf':' loaves')+' of bread, '+basket[1]+(basket[1]===1?' glass':' glasses')+' of juice and '+basket[2]+(basket[2]===1?' cake':' cakes')+', please.':line);
   counts.forEach((n,k)=>on('item'+k,()=>{if(n<30)counts[k]++;update()}));
   on('clear',()=>{counts.fill(0);update()});
   on('ok',()=>{
    if(shop&&!change){
     if(counts.every((n,k)=>n===basket[k])){change=true;counts.fill(0);return update()}
     q('[role=status]').textContent='So từng món với phiếu của ông nhé.';return;
    }
    if(!change&&counts.includes(0)){q('[role=status]').textContent='Mỗi loại cần có ít nhất một món.';return}
    if(sum!==target){q('[role=status]').textContent=sum>target?'Đang nhiều hơn rồi. Mình chia lại nhé.':'Còn thiếu một chút. Con thử cộng thêm nhé.';return}
    done(shop?cash+' − '+price+' = '+target:names.map((s,k)=>s.split(' ')[0].repeat(counts[k])).join(' '),shop?'Here is your change.':'We have everything we need!');
   });
  }
  update();
 }
 function salon(){
  const styles=['🎀 Bow','🌸 Flower','⭐ Star'],colours=['Red','Blue','Green'],shades=['#c52f46','#2368c1','#128466'];
  const k=rand(3),c=rand(3);let hair=0,tint=0;
  function update(){
   const line='I’d like a '+colours[c].toLowerCase()+' '+styles[k].split(' ')[1].toLowerCase()+', please.';
   draw('Phối phụ kiện theo lời khách',english(line)+`<div class="cp-style" style="border-color:${shades[tint]}">${image('family-stickers/bong')}<span class="pin-${hair}" aria-label="${colours[tint]} ${styles[hair].split(' ')[1]}" style="color:${shades[tint]}">${['','✿','★'][hair]}</span></div>`+
    row(styles.map((v,j)=>b('s'+j,v,hair===j?'selected':'')).join(''))+
    row(colours.map((v,j)=>b('c'+j,v,tint===j?'selected':'')).join(''))+b('check','Mời khách xem','main')+'<p role="status"></p>');
   speak(line);
   styles.forEach((v,j)=>{on('s'+j,()=>{hair=j;update()});on('c'+j,()=>{tint=j;update()})});
   on('check',()=>{
    if(hair===k&&tint===c)return done('Bông đã chọn đúng kiểu phụ kiện và màu viền.','Do you like it?');
    q('[role=status]').textContent=hair===k?'Đúng kiểu rồi, thử đổi màu viền nhé.':'Mình nghe lại tên phụ kiện nhé.';
   });
  }
  update();
 }
 function pattern(story){
  const choices=story?['🌾 Straw','🪵 Sticks','🧱 Bricks']:['🌺 Red','🌼 Yellow','🪻 Purple','🌷 Pink'];
  const target=story?[0,1,2]:Array.from({length:Math.min(6,3+(state.cpGames?.[4]||0))},()=>rand(4));
  const order=story?[1,2,0]:[0,1,2,3];let built=[];
  function preview(){
   const line=target.map(k=>choices[k].split(' ')[1]).join(', ')+'.';
   draw(story?'Ba ngôi nhà theo thứ tự':'Theo dấu ong nhỏ',english(line)+
    '<div class="cp-clue">'+target.map(k=>choices[k].split(' ')[0]).join(' → ')+'</div><p>'+(story?'Heo út dùng gạch. Trước đó, hai anh đã dùng gì?':'Nhớ từ trái sang phải. Một màu có thể lặp lại.')+'</p>'+b('ready','Con nhớ rồi','main'));
   speak(line);on('ready',test);
  }
  function test(){
   draw('Xếp lại từ trí nhớ','<div class="cp-clue">'+(built.map(k=>choices[k].split(' ')[0]).join(' ')||'…')+'</div>'+
    row(order.map(k=>b('x'+k,choices[k])).join(''))+'<p role="status"></p>'+b('again','Nhìn lại'));
   on('again',()=>{built=[];preview()});
   order.forEach(k=>on('x'+k,()=>{
    if(target[built.length]!==k){q('[role=status]').textContent='Manh mối tiếp theo · '+choices[target[built.length]];return}
    built.push(k);
    if(built.length===target.length)return done(built.map(k=>choices[k].split(' ')[0]).join(' '),story?'The last house was made of bricks.':'I remember the colours!');
    test();
   }));
  }
  preview();
 }
 function rover(){
  let power=0,steps=0;
  function update(){
   draw('Xe thăm dò năng lượng','<p>Mô hình giả lập. Một lượt sạc thêm 2 vạch. Xe chứa tối đa 4 vạch. Mỗi bước đi dùng 1 vạch. Đưa xe tới trạm rồi giữ lại 1 vạch nhé.</p>'+
   '<div class="cp-clue">'+ '· '.repeat(steps)+'🚙 '+'· '.repeat(5-steps)+'🏁</div><p>Năng lượng '+power+'/4 · Đã đi '+steps+'/5</p>'+row(b('charge','☀️ Charge +2')+b('drive','Drive −1','main')+b('reset','Đặt lại'))+'<p role="status"></p>');
   on('reset',rover);
   on('charge',()=>{if(power>2){q('[role=status]').textContent='Pin chưa đủ chỗ để sạc thêm 2 vạch.';return}power+=2;update()});
   on('drive',()=>{
    if(!power){q('[role=status]').textContent='Hết pin rồi. Tìm nắng để sạc nhé.';return}
    if(steps===4&&power!==2){q('[role=status]').textContent='Bước cuối cần đúng 2 vạch trước khi đi. Thử sạc hoặc đặt lại nhé.';return}
    power--;steps++;if(steps===5)return done('6 vạch đã sạc − 5 vạch đã dùng = 1 vạch còn lại.','We made it to the station!');update();
   });
  }
  update();
 }
 function passport(){
  const cards=[['🇰🇪 Kenya','Nairobi','Nhiều người ở Kenya sử dụng tiếng Swahili và tiếng Anh.'],['🇻🇳 Việt Nam','Hà Nội','Áo dài thường được mặc trong dịp lễ và những sự kiện đặc biệt.'],['🇯🇵 Nhật Bản','Tokyo','Yukata là loại kimono nhẹ thường gặp trong lễ hội mùa hè.'],['🇪🇬 Ai Cập','Cairo','Koshari thường có cơm, mì, đậu lăng và sốt cà chua.'],['🇧🇷 Brazil','Brasília','Tiếng Bồ Đào Nha là ngôn ngữ chính thức của Brazil.'],['🇫🇷 Pháp','Paris','Ngày 14 tháng 7 là ngày Quốc khánh Pháp.']];
  const n=rand(cards.length),[country,capital,info]=cards[n];
  draw('Bưu thiếp từ '+country,'<div class="cp-clue">'+country+' · '+capital+'</div><p>'+info+'</p>'+b('hide','Gấp bưu thiếp','main'));
  on('hide',()=>{
   draw('Tìm thủ đô của '+country,row(cards.map((v,j)=>b('capital'+j,v[1])).join(''))+'<p role="status"></p>');
   cards.forEach((v,j)=>on('capital'+j,()=>{if(j===n)done(info,'Welcome to '+capital+'!');else q('[role=status]').textContent=v[1]+' là thủ đô của '+v[0]+'. Thử lại nhé.'}));
  });
 }
 function island(){
  const [child,toy,place]=pick([['Baby Bear','a book','under the chair'],['Mother Bear','a cup','on the table'],['Father Bear','a ball','next to the door']]);
  const line=child+' found '+toy+' '+place+'.';
  draw('Một trang mới của nhà Gấu',english(line)+'<p>Con hình dung ai, vật gì và ở đâu nhé.</p>'+b('hide','Gấp sách lại','main'));speak(line);
  const stages=[['Who?',child,['Mother Bear','Baby Bear','Father Bear']],['What?',toy,['a ball','a book','a cup']],['Where?',place,['on the table','next to the door','under the chair']]];
  function test(j){
   const [ask,answer,options]=stages[j];
   draw(ask,row(options.map((v,k)=>b('opt'+k,v)).join(''))+'<p role="status"></p>'+b('look','Xem lại trang này'));
   on('look',()=>speakLine());
   function speakLine(){q('[role=status]').textContent=line}
   options.forEach((v,k)=>on('opt'+k,()=>{if(v!==answer)return speakLine();if(j===2)done('Giờ con đổi một chi tiết và đố mẹ tìm ra nhé!',line);else test(j+1)}));
  }
  on('hide',()=>test(0));
 }
 function start(){[()=>budget(true),()=>budget(false),salon,()=>pattern(true),()=>pattern(false),rover,passport,island][i]()}
 start();
}
