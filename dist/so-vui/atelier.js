import {convert} from './art-room.js';
import {day,update} from '../day-pass.js?v=brush1';
const $=s=>document.querySelector(s);
const galleryKey='bong-paintings-v1';
let gallery=[];
try{gallery=JSON.parse(localStorage.getItem(galleryKey))||[]}catch{}
$('#book').innerHTML=`<section class="sheet art">
 <a href="hands.html">✍ Vẽ hai tay và dò trí nhớ · 00–99 →</a><h1>Từ chữ đến tranh</h1><p>Nhập chữ hoặc số. Mỗi chữ có một hình gợi nhớ, mỗi cặp số dùng một thẻ của Sổ số. Con thử kể một chuyện nối các hình rồi che chữ và đọc lại nhé.</p>
 <input id="phrase" maxlength="36" value="Bông 13" aria-label="Chữ hoặc dãy số">
 <div id="symbols" class="tray"></div>
 <div class="actions"><button id="mask">Che chữ</button><button id="export">Tải dữ liệu JSON</button></div>
 <h2>Xưởng của Bông</h2>
 <select id="task" aria-label="Đề bài"><option>Vẽ con bướm từ số 13</option><option>Biến số 02 thành vịt</option><option>Hai quả trứng 00</option><option>Trang giấy trắng</option></select>
 <p id="guide"></p>
 <div class="actions"><input id="color" type="color" aria-label="Màu cọ" value="#7644e9"><input id="width" type="range" min="2" max="52" value="10" aria-label="Nét cọ"><button id="erase">Tẩy</button><button id="undo">↶ Lùi</button></div>
 <canvas id="paint" width="840" height="560" aria-label="Giấy vẽ"></canvas>
 <p>Chạm một hình phía trên rồi chạm vào giấy để in hình. Đổi đề sẽ thay nét mẫu và giữ các nét con vẽ.</p>
 <div class="actions"><button id="clear">Giấy mới</button><button id="download">Tải PNG</button><button class="primary" id="save">Cất tranh${day().art?'':' · +2 xu'}</button></div>
 <p id="msg" role="status"></p><h2>Phòng tranh · 6 tranh gần nhất</h2>
 <div id="gallery" class="tray"></div>
 </section>`;
let cards,hidden=false,stamp='',eraser=false;
const say=message=>$('#msg').textContent=message;
function refresh(){
 cards=convert($('#phrase').value);
 $('#symbols').replaceChildren();
 for(const card of cards){
  const button=document.createElement('button');
  button.innerHTML='<b></b><span class="icon"></span><small></small>';
  button.querySelector('b').textContent=hidden?'?':card.original;
  button.querySelector('span').textContent=card.image;
  button.querySelector('small').textContent=hidden?'':card.label+' · '+card.code;
  button.onclick=()=>{stamp=card.image;$('#guide').textContent='Con chạm vào giấy để đặt '+card.label+' nhé.'};
  $('#symbols').append(button);
 }
 $('#mask').textContent=hidden?'Hiện chữ':'Che chữ';$('#phrase').hidden=hidden;
}
$('#mask').onclick=()=>{hidden=!hidden;refresh()};
$('#phrase').oninput=refresh;refresh();
function download(url,name){
 const link=document.createElement('a');link.href=url;link.download='Bong-'+name;link.click();
}
$('#export').onclick=()=>{
 const url=URL.createObjectURL(new Blob([JSON.stringify(cards,null,2)],{type:'application/json'}));
 download(url,'the.json');setTimeout(()=>URL.revokeObjectURL(url),5000);
};
const canvas=$('#paint'),g=canvas.getContext('2d');
let paths=[],drawing;
const hints=['Số 1 làm thân. Thêm cánh trái đối xứng với số 3, thêm râu và những đốm màu.','Thêm mỏ vào đầu số 2, nối thân vịt theo nét dưới. Con vẽ sóng nước cho vịt bơi nhé.','Con vẽ mắt và chân cho hai quả trứng. Chúng đang đi đâu thế?','Con tưởng tượng mình ở trong câu chuyện, rồi vẽ một chi tiết làm Sữa bất ngờ.'];
function draw(){
 g.fillStyle='#fff';g.fillRect(0,0,840,560);
 const i=$('#task').selectedIndex;
 g.font='bold 300px system-ui';g.fillStyle='#e5ddf7';g.textAlign='center';
 g.fillText(['13','2','00',''][i],i===0?508:420,390);
 g.lineJoin=g.lineCap='round';
 for(const p of paths){
  if(p.stamp){g.font='86px sans-serif';g.fillStyle='#312747';g.fillText(p.stamp,p.x,p.y+30);continue}
  g.strokeStyle=p.color;g.lineWidth=p.width;g.beginPath();g.moveTo(p.x-.1,p.y);
  for(const point of p.points)g.lineTo(point.x,point.y);
  g.stroke();
 }
}
function guide(){ $('#guide').textContent=hints[$('#task').selectedIndex];draw() }
$('#task').onchange=guide;guide();
function pos(e){
 const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.x)*840/r.width,y:(e.clientY-r.y)*560/r.height};
}
canvas.onpointerdown=e=>{
 if(!e.isPrimary)return;
 canvas.setPointerCapture(e.pointerId);
 const start=pos(e);
 const p={...start,points:[start],stamp,color:eraser?'white':$('#color').value,width:Number($('#width').value)};
 paths.push(p);drawing=stamp?null:p;stamp='';guide();
};
canvas.onpointermove=e=>{if(drawing&&e.isPrimary){drawing.points.push(pos(e));draw()}};
canvas.onlostpointercapture=()=>drawing=null;
$('#erase').onclick=()=>{eraser=!eraser;stamp='';$('#erase').textContent=eraser?'Dùng cọ':'Tẩy'};
$('#color').oninput=()=>{eraser=false;stamp='';$('#erase').textContent='Tẩy'};
$('#undo').onclick=()=>{paths.pop();draw()};
$('#clear').onclick=()=>{if(!paths.length||confirm('Bắt đầu tranh mới? Tranh chưa cất sẽ mất.')){paths=[];draw()}};
$('#download').onclick=()=>download(canvas.toDataURL(),'ve.png');
function shelf(){
 $('#gallery').replaceChildren();
 for(const url of gallery){
  if(typeof url!=='string'||!url.startsWith('data:image/'))continue;
  const link=document.createElement('a');link.href=url;link.download='Bong.png';
  const img=document.createElement('img');img.alt='Tải tranh đã cất';img.src=url;link.append(img);$('#gallery').append(link);
 }
}
shelf();
$('#save').onclick=()=>{
 if(!paths.some(p=>p.color!=='white'||p.stamp))return say('Con vẽ hoặc đặt hình lên giấy trước nhé.');
 const url=canvas.toDataURL(),next=[url,...gallery.filter(x=>x!==url)].slice(0,6);
 try{
  localStorage.setItem(galleryKey,JSON.stringify(next));gallery=next;shelf();
  const reward=!day().art;update(d=>d.art=true);$('#save').textContent='Cất tranh';
  say(reward?'Bức tranh đầu tiên hôm nay! +2 xu đảo.':'Tranh của con đã vào phòng triển lãm.');
 }catch{say('Máy chưa lưu được tranh. Con dùng Tải PNG nhé.')}
};
