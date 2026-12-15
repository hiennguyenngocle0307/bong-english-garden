// A separate local store keeps children's artwork and voices out of shared reports.
function store(mode,value){
 return new Promise((resolve,reject)=>{
  const op=indexedDB.open('bong-family-memories',1);
  op.onupgradeneeded=()=>op.result.createObjectStore('pages',{autoIncrement:true});
  op.onerror=op.onblocked=()=>reject(op.error);
  op.onsuccess=()=>{
   const db=op.result,t=db.transaction('pages',mode==='list'?'readonly':'readwrite'),s=t.objectStore('pages');
   const rows=[];
   if(mode==='list'){
    const task=s.openCursor(null,'prev');
    task.onsuccess=()=>{const cursor=task.result;if(cursor){rows.push({...cursor.value,key:cursor.key});cursor.continue()}};
   }else s[mode](value);
   t.oncomplete=()=>{db.close();resolve(rows)};
   t.onabort=()=>{db.close();reject(t.error)};
  };
 });
}
export function memoryAlbum({q,on,b,row,show,toast,stop,e}){
 show('Thư nhà · Bông của tương lai','Phòng triển lãm',`<p>Vẽ một phát minh, viết một câu chuyện hoặc gửi lời nhắn cho Bông. Kỷ niệm chỉ lưu trong trình duyệt này. Tải về để giữ khi đổi máy.</p>
 <label>Người gửi <select id="author">${['Bông','Sữa','Mẹ Hiền','Ba Thắng','Ông ngoại','Bà ngoại','Ông nội','Bà nội','Cả nhà'].map(v=>'<option>'+v+'</option>').join('')}</select></label>
 <textarea maxlength="1200" placeholder="Hôm nay con tự làm được… / Dear future me…" aria-label="Lời nhắn"></textarea>
 <details><summary>🎨 Vẽ một bức tranh</summary>
 <canvas width="880" height="460" aria-label="Giấy vẽ"></canvas>
 ${row('<label>Màu <input type="color" value="#08746d"></label>'+b('wipe','Giấy mới'))}</details>
 ${row(b('record','🎙 Thu âm · 30 giây')+b('stop','Dừng')+b('keep','Lưu kỷ niệm','main'))}
 <audio controls hidden></audio><p role="status"></p><div id="cp-pages"></div>`);
 const canvas=q('.cp canvas'),g=canvas.getContext('2d'),text=q('.cp textarea'),author=q('#author'),host=q('#cp-pages'),status=q('.cp [role=status]'),preview=q('.cp audio');
 let drawing=false,art=false,stream,rec,timer,draft,previewURL,off=false,urls=[];
 const toggle=(k,disabled)=>q('[data-cp="'+k+'"]').disabled=disabled;
 const clear=()=>{g.fillStyle='white';g.fillRect(0,0,880,460);art=false};
 clear();on('wipe',clear);
 const point=ev=>{const box=canvas.getBoundingClientRect();return [(ev.clientX-box.left)*880/box.width,(ev.clientY-box.top)*460/box.height]};
 canvas.onpointerdown=ev=>{
  drawing=art=true;canvas.setPointerCapture(ev.pointerId);g.lineCap='round';g.lineWidth=7;g.strokeStyle=q('.cp input[type=color]').value;g.beginPath();g.moveTo(...point(ev));g.lineTo(...point(ev));g.stroke();
 };
 canvas.onpointermove=ev=>{if(drawing){g.lineTo(...point(ev));g.stroke()}};
 canvas.onpointerup=canvas.onpointercancel=()=>drawing=false;
 const failure=()=>status.textContent='Chưa lưu được. Hãy kiểm tra quyền lưu và dung lượng trên máy.';
 const url=blob=>{const src=URL.createObjectURL(blob);urls.push(src);return src};
 async function list(){
  const pages=await store('list');if(off)return;
  urls.forEach(src=>URL.revokeObjectURL(src));urls=[];
  host.innerHTML='<h2>Sổ kỷ niệm · '+pages.length+'</h2>'+pages.map(({author,when,note,art,voice,key})=>{
   const download=(src,type)=>`<a href="${src}" download="Bong-${key}.${type}">Tải ${type}</a>`;
   const img=art&&url(art),clip=voice&&url(voice);
   return `<article class="cp-box"><b>${e(author)} · ${new Date(when).toLocaleDateString('vi-VN')}</b><p style="white-space:pre-wrap">${e(note)}</p>
   ${img?'<img src="'+img+'" alt="Tranh của gia đình">':''}${clip?'<audio controls preload="none" src="'+clip+'"></audio>':''}
   ${row((img?download(img,'png'):'')+(clip?download(clip,voice.type.includes('mp4')?'m4a':voice.type.includes('ogg')?'ogg':'webm'):'')+(note?download(url(new Blob([note],{type:'text/plain'})),'txt'):'')+b('delete'+key,'Xóa'))}</article>`;
  }).join('');
  for(const {key} of pages)on('delete'+key,async()=>{if(confirm('Xóa kỷ niệm này trên máy?'))try{await store('delete',key);await list()}catch{failure()}});
 }
 list().catch(failure);
 const end=()=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop())};
 const ready=()=>{toggle('record',false);toggle('stop',true);toggle('keep',false)};
 ready();
 on('record',async()=>{
  stop();toggle('record',true);toggle('keep',true);preview.pause();status.textContent='Mẹ cho phép dùng micro khi trình duyệt hỏi nhé.';
  try{
   stream=await navigator.mediaDevices.getUserMedia({audio:true});
   if(off){end();return}
   rec=new MediaRecorder(stream);const parts=[];
   rec.ondataavailable=ev=>{if(ev.data.size)parts.push(ev.data)};
   rec.onstop=()=>{
    end();if(off)return;ready();
    if(!parts.length){status.textContent='Chưa thu được tiếng.';return}
    draft=new Blob(parts,{type:rec.mimeType});if(previewURL)URL.revokeObjectURL(previewURL);
    preview.src=previewURL=URL.createObjectURL(draft);preview.hidden=false;status.textContent='Nghe thử rồi bấm Lưu kỷ niệm.';
   };
   rec.start();toggle('stop',false);status.textContent='🔴 Đang thu…';timer=setTimeout(()=>{if(rec.state==='recording')rec.stop()},30000);
  }catch{end();if(!off){ready();status.textContent='Chưa mở được micro. Con vẫn có thể viết và vẽ.'}}
 });
 on('stop',()=>{if(rec?.state==='recording')rec.stop()});
 on('keep',async()=>{
  if(!draft&&!art&&!text.value.trim())return toast('Con viết, vẽ hoặc thu âm trước nhé!');
  toggle('keep',true);
  try{
   const page={author:author.value,note:text.value.trim(),when:Date.now(),voice:draft,art:art?await new Promise(resolve=>canvas.toBlob(resolve)):null};
   await store('add',page);if(off)return;
   clear();text.value='';preview.pause();preview.hidden=true;if(previewURL)URL.revokeObjectURL(previewURL);draft=previewURL=null;
   status.textContent='Đã lưu trên máy này.';await list();
  }catch{failure()}finally{if(!off)toggle('keep',false)}
 });
 return ()=>{off=true;end();preview.pause();host.querySelectorAll('audio').forEach(el=>el.pause());if(previewURL)URL.revokeObjectURL(previewURL);urls.forEach(src=>URL.revokeObjectURL(src))};
}
