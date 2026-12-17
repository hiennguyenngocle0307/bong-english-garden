import {photos} from './culture-images.js';
const places=[
 ['Việt Nam','Áo dài','Phở','Gói bánh chưng dịp Tết','Hai tà áo dài phủ bên ngoài quần. Nhiều gia đình cùng gói bánh chưng vuông bằng lá dong.'],
 ['Nhật Bản','Kimono','Sushi','Hanami · ngắm hoa','Dải lưng rộng gọi là obi. Mùa xuân, nhiều gia đình ngồi dưới tán anh đào để ngắm hoa.'],
 ['Hàn Quốc','Hanbok','Bibimbap','Chuseok · làm bánh songpyeon','Áo jeogori ngắn đi với váy chima rộng. Vào dịp Chuseok, nhiều nhà làm bánh gạo hình bán nguyệt.'],
 ['Ấn Độ','Sari','Dosa','Diwali · thắp đèn','Sari là tấm vải dài quấn quanh người. Những đèn dầu nhỏ được gọi là diya. Dosa rất phổ biến ở miền Nam.'],
 ['Scotland','Kilt','Haggis','Highland Games · tung thân cây','Scotland thuộc Vương quốc Anh. Kilt thường có họa tiết ô tartan. Trong hội thi, lực sĩ cố tung lật một thân cây.'],
 ['Mexico','Váy múa Jalisco','Tacos','Día de Muertos · tưởng nhớ người đã khuất','Nhìn các dải ruy băng trên váy múa. Nhiều gia đình bày hoa cúc vạn thọ và món ăn để nhớ người thân.'],
 ['Ma-rốc','Caftan','Couscous','Mời khách uống trà bạc hà','Caftan Ma-rốc thường có thêu dọc thân áo. Trà bạc hà thể hiện lòng hiếu khách. Couscous còn phổ biến ở nhiều nước Bắc Phi.'],
 ['Trung Quốc','Hán phục','Sủi cảo','Tết Đoan Ngọ · đua thuyền rồng','Kiểu áo này có cổ giao nhau và tay rộng. Khi đua thuyền rồng, các tay chèo cùng theo nhịp trống.'],
 ['Ghana','Vải kente','Waakye','Dệt vải kente','Những dải vải nhiều màu được dệt rồi ghép lại. Waakye là món cơm và đậu. Kente cũng có ở nước láng giềng Togo.']
];
const key='bong-culture-stamps-v1';
export function studio(){
 let stamps=[],i=0,mode=0,solved=false,photo=false;
 try{stamps=JSON.parse(localStorage.getItem(key))||[]}catch{}
 function art(k,t){
  const x=t?k%3*2+t-1:k%3,y=Math.floor(k/3);
  return `<div class="cm-art" style="background-image:url(assets/fashion-world/${t?'travel':'dolls'}.webp);background-size:${t?600:300}% 300%;background-position:${x*(t?20:50)}% ${y*50}%"></div>`;
 }
 function draw(){
  const root=document.querySelector('#cm-game');if(!root)return;
  const a=places[i],choices=[i,(i+4+mode)%9,(i+1+mode)%9],idx=mode*9+i;
  const src=photos[idx],real=photo&&src?.length&&idx!==6;
  const offset=(i*2+mode+1)%3;
  root.innerHTML=`<div class="cm-scene">${art(i,mode)}
    ${real?`<img src="${src[0]}" referrerpolicy="no-referrer" alt="Ảnh tư liệu"><a href="${src[1]}" target="_blank" rel="noopener">Ảnh thật · Tác giả và giấy phép ↗</a>`:'<small>Tranh minh họa</small>'}</div>
   <div class="cm-side"><small>BỘ SƯU TẬP · ★ ${stamps.length}/27</small>
   <h2>Ghép ảnh du lịch</h2>
   <div class="cm-tabs">${['Búp bê','Món ăn','Phong tục'].map((l,k)=>`<button data-mode="${k}" aria-pressed="${mode===k}">${l}</button>`).join('')}</div>
   <h3>${mode?'Chọn '+(mode===1?'món ăn':'phong tục')+' theo ảnh của '+a[0]:a[1]+' gắn với nơi nào?'}</h3>
   <div class="cm-answers">${choices.slice(offset).concat(choices.slice(0,offset)).map(k=>`<button data-cm="${k}" ${solved?'disabled':''}>${mode?art(k,0):''}${mode?places[k][mode+1]:places[k][0]}</button>`).join('')}</div>
   <p role="status">${solved?'★ '+a.slice(0,4).join(' · ')+'. '+a[4]:'Chạm vào thẻ phù hợp với hình. Mỗi nơi có nhiều truyền thống khác nhau.'}</p>
   <div class="cm-tabs">${src?.length&&idx!==6?`<button id="cm-real">${real?'Xem tranh':'Xem ảnh thật'}</button>`:''}
   <button id="cm-next">${solved?'Câu tiếp':'Đổi hình'} →</button></div></div>`;
  const pic=root.querySelector('img');
  if(pic)pic.onerror=()=>{pic.remove();root.querySelector('p').textContent='Chưa tải được ảnh thật. Con dùng hình minh họa hoặc mở nguồn ảnh nhé.'};
  root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=+b.dataset.mode;photo=solved=false;draw()});
  root.querySelectorAll('[data-cm]').forEach(b=>b.onclick=()=>{
   if(+b.dataset.cm!==i){b.disabled=true;root.querySelector('p').textContent='Thử lại nhé! '+a[4];return}
   solved=true;
   if(!stamps.includes(idx)){stamps.push(idx);try{localStorage.setItem(key,JSON.stringify(stamps))}catch{}}
   draw();
  });
  const realBtn=root.querySelector('#cm-real');
  if(realBtn)realBtn.onclick=()=>{photo=!photo;draw()};
  root.querySelector('#cm-next').onclick=()=>{
   if(solved){if(++mode===3){mode=0;i=(i+1)%9}}
   else i=(i+1)%9;
   photo=solved=false;draw();
  };
 }
 return draw;
}
