import {weeks} from './week-bank.js';
import {readPptx} from './ppt-reference.js';
import {openStore,install,documentFile} from './school-store.js';

const el=id=>document.getElementById(id);
const status=text=>el('status').textContent=text;
const setView=id=>['setup','library','reader'].forEach(key=>el(key).hidden=key!==id);
const courses=[['a','A1','Tiếng Anh · Tiết 1'],['b','A2','Tiếng Anh · Tiết 2'],['m','M','Toán'],['s','S','Khoa học']];
let current,epoch=0,urls=[],images=[],task;
function cleanup(){
 task?.destroy().catch(()=>{});task=null;
 for(const url of [...urls,...images])URL.revokeObjectURL(url);
 urls=[];images=[];el('surface').replaceChildren();
 el('save').hidden=true;el('save').removeAttribute('href');
}
function titles(week){
 const first=1+4*Math.floor((week-1)/4);
 const list=courses.filter(([tag])=>tag!=='s'||week<15).map(([tag,abbr,label])=>({
  abbr,label,links:['Báo bài','Bài học'].map((name,i)=>[week+tag+(i+1),name])
 }));
 list.push({abbr:'KH',label:'Kế hoạch tháng',links:[['p'+first,'Tuần '+first+' – '+(first+3)]]});
 return list;
}
function library(){
 setView('library');
 el('week').value=current;
 el('prev').disabled=current===1;
 el('next').disabled=current===15;
 el('title').textContent=weeks[current-1].name;
 el('practice').href='term.html#w'+current;
 el('shelf').innerHTML=titles(current).map(({abbr,label,links})=>
  `<div class="book"><b><i>${abbr}</i>${label}</b><div class="pair">${links.map(([id,name])=>`<a href="#${current}/${id}" aria-label="${label} · ${name}">${name}</a>`).join('')}</div></div>`).join('');
 const note=el('notice');
 note.hidden=![1,6,15].includes(current);
 note.textContent=current===15?'EMG chưa có tài liệu Khoa học tuần này.':current===1?'Tệp bài học Toán trong thư mục tuần 1 của trường nói về đo độ dài.':'Tệp Toán tuần 6 trên EMG nói về âm thanh.';
}
async function reader(id,label,token){
 const ppt=id.startsWith('2m'),surface=el('surface');
 setView('reader');
 el('back').href='#'+current;
 el('doc').textContent=label;
 el('exercise').href='term.html#w'+current;
 el('number').textContent='…';
 for(const key of ['left','right','zoom'])el(key).disabled=true;
 status('Đang mở tài liệu…');
 const file=await documentFile(id);
 if(epoch!==token)return;
 const link=el('save');
 link.href=URL.createObjectURL(file);urls.push(link.href);
 link.download='EMG-'+id+(ppt?'.pptx':'.pdf');link.hidden=false;
 let pdf,slides;
 if(ppt)slides=await readPptx(file);
 else{
  const api=await import('./reader/pdf.js');
  api.GlobalWorkerOptions.workerSrc=new URL('reader/pdf.worker.js',document.baseURI).href;
  const data=await file.arrayBuffer();
  if(epoch!==token)return;
  task=api.getDocument({data,isEvalSupported:false,enableXfa:false,useSystemFonts:true});
  pdf=await task.promise;
 }
 if(epoch!==token)return;
 let pos=1,scale=1;
 const total=ppt?slides.count:pdf.numPages;
 async function show(page){
  if(epoch!==token||page<1||page>total)return;
  pos=page;
  for(const key of ['left','right','zoom'])el(key).disabled=true;
  try{
   const frame=document.createElement(ppt?'article':'canvas');
   frame.style.width=(scale*100)+'%';
   if(ppt){
    const contents=await slides.slide(pos-1);
    if(epoch!==token)return;
    images.forEach(url=>URL.revokeObjectURL(url));images=[];
    for(const text of contents.text){
     const p=document.createElement('p');p.textContent=text;frame.appendChild(p);
    }
    for(const item of contents.images){
     const img=new Image();img.src=URL.createObjectURL(item);images.push(img.src);frame.appendChild(img);
    }
    if(!frame.childElementCount)frame.textContent='Trang này có hiệu ứng riêng. Mẹ mở bản gốc bằng PowerPoint nhé.';
   }else{
    const pageObj=await pdf.getPage(pos);
    if(epoch!==token)return;
    const size=pageObj.getViewport({scale:1});
    const width=Math.min(2200,Math.max(900,surface.clientWidth*devicePixelRatio*scale));
    const viewport=pageObj.getViewport({scale:Math.min(width/size.width,2600/size.height)});
    frame.width=viewport.width;frame.height=viewport.height;
    await pageObj.render({canvasContext:frame.getContext('2d'),viewport}).promise;
    pageObj.cleanup();
   }
   if(epoch!==token)return;
   surface.replaceChildren(frame);surface.scrollTo(0,0);
   el('number').textContent='Trang '+pos+' / '+total;
   status('');
  }catch{
   if(epoch===token)status('Trang này chưa hiển thị được. Con có thể sang trang khác hoặc tải bản gốc.');
  }finally{
   if(epoch===token){
    el('left').disabled=pos<=1;el('right').disabled=pos>=total;el('zoom').disabled=false;
    el('zoom').textContent=scale*100+'%';
   }
  }
 }
 el('left').onclick=()=>show(pos-1);
 el('right').onclick=()=>show(pos+1);
 el('zoom').onclick=()=>{scale=scale===1?1.5:scale===1.5?2:1;show(pos)};
 await show(1);
}
function route(){
 const token=++epoch;
 cleanup();window.scrollTo(0,0);status('');
 const [week,id]=location.hash.slice(1).split('/');
 current=weeks.some(w=>String(w.week)===week)?Number(week):1;
 for(const group of titles(current)){
  const match=group.links.find(([key])=>key===id);
  if(match){
   reader(id,group.label+' · '+match[1],token).catch(()=>{
    if(token===epoch)status(el('save').hidden?'Chưa đọc được tệp. Mẹ kiểm tra bộ nhớ và cập nhật trình duyệt nhé.':'Mẹ tải bản gốc để đọc trên máy nhé.');
   });
   return;
  }
 }
 library();
}
function start(){
 el('week').innerHTML=weeks.map(w=>`<option value="${w.week}">Tuần ${w.week}</option>`).join('');
 el('week').onchange=e=>location.hash=e.target.value;
 el('prev').onclick=()=>location.hash=current-1;
 el('next').onclick=()=>location.hash=current+1;
 window.addEventListener('hashchange',route);
 route();
}
el('pick').onchange=async e=>{
 const picker=e.target,file=picker.files[0];
 if(!file)return;
 const bar=el('bar');picker.disabled=true;bar.hidden=false;bar.value=0;
 try{
  status('Đang kiểm tra tài liệu trên máy…');
  await install(file,n=>{bar.value=n;if(n===122)status('Đang lưu vào tủ sách…')});
  start();
 }catch(err){
  status(err.message==='wrong-file'?'Chưa đúng gói. Mẹ chọn Bong-EMG-Tai-lieu-goc.zip nhé.':'Máy chưa lưu được. Mẹ kiểm tra dung lượng trống và quyền lưu dữ liệu nhé.');
 }finally{bar.hidden=true;picker.value='';picker.disabled=false}
};
openStore().then(ready=>{
 if(ready)start();
 else{status('');setView('setup')}
}).catch(()=>status('Chưa mở được danh mục. Mẹ kiểm tra kết nối hoặc bấm Cập nhật ở trang chủ nhé.'));
