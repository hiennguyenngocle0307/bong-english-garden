// A single private voice note per browser. Do not include this store in exports.
const database='garden-local-letters';
function note(action,value){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(database,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('notes');
  req.onerror=()=>reject(req.error);
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('notes',action==='get'?'readonly':'readwrite'),table=tx.objectStore('notes');
   const task=action==='put'?table.put(value,'mom'):table[action]('mom');
   tx.oncomplete=()=>{db.close();resolve(task.result)};
   tx.onabort=()=>{db.close();reject(tx.error)};
  };
 });
}
export function letters({show,q,b,on}){
 let stop=()=>{};
 function open(edit=false){
  stop();
  show('💌 Thư của mẹ',`<p>${edit?'Mẹ có thể thu tối đa 30 giây. Bản mới chỉ thay bản cũ khi mẹ bấm Lưu. Âm thanh nằm trên trình duyệt này.':'Con đã rất cố gắng. Mở thư nghe lời nhắn nhé!'}</p>
  <section id="voice"><audio controls hidden></audio><p role="status">Đang mở thư…</p>
  ${edit?b('record','🎙 Thu lời nhắn')+b('stop','Dừng')+b('keep','Lưu thư')+b('remove','Xóa thư đã lưu'):''}</section>`);
  const el=q('#voice'),audio=el.querySelector('audio'),status=el.querySelector('p');
  let url,rec,stream,timer,draft,done=false;
  const end=()=>{clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop())};
  const observer=new MutationObserver(()=>{if(!el.isConnected)stop()});
  observer.observe(el.parentNode,{childList:true});
  stop=()=>{done=true;observer.disconnect();audio.pause();end();if(url)URL.revokeObjectURL(url)};
  function preview(blob){
   audio.pause();if(url)URL.revokeObjectURL(url);
   audio.hidden=!blob;
   if(blob)audio.src=url=URL.createObjectURL(blob);else audio.removeAttribute('src');
  }
  const enable=(k,v)=>{if(edit)el.querySelector('[data-i="'+k+'"]').disabled=!v};
  ['record','keep','stop','remove'].forEach(k=>enable(k,false));
  const fail=()=>status.textContent='Không thể mở bộ nhớ âm thanh. Hãy kiểm tra dung lượng và quyền lưu trên máy.';
  note('get').then(blob=>{
   if(done)return;
   preview(blob);enable('record',true);enable('remove',!!blob);
   status.textContent=blob?'Bấm ▶ để nghe thư.':edit?'Mẹ bấm Thu rồi cho phép dùng micro nhé.':'Hộp thư đang trống. Mẹ có thể thu lời nhắn ở Góc bố mẹ.';
  }).catch(fail);
  if(!edit)return;
  on('record',async()=>{
   audio.pause();enable('record',false);enable('keep',false);enable('remove',false);
   try{
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    if(done){end();return}
    const chunks=[];rec=new MediaRecorder(stream);
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{
     end();if(done)return;
     draft=new Blob(chunks,{type:rec.mimeType});preview(draft);
     enable('stop',false);enable('record',true);enable('keep',!!draft.size);enable('remove',true);
     status.textContent=draft.size?'Nghe thử rồi bấm Lưu thư nhé.':'Không thu được âm thanh.';
    };
    rec.start();enable('stop',true);status.textContent='🔴 Đang thu, tối đa 30 giây.';
    timer=setTimeout(()=>{if(rec.state==='recording')rec.stop()},30000);
   }catch{end();enable('record',true);enable('remove',true);status.textContent='Chưa thu được. Mẹ kiểm tra quyền micro và trình duyệt nhé.'}
  });
  on('stop',()=>{if(rec?.state==='recording')rec.stop()});
  on('keep',async()=>{try{await note('put',draft);status.textContent='Đã lưu trên máy này. Con sẽ thấy phong thư sau thử thách.';enable('keep',false)}catch{fail()}});
  on('remove',async()=>{
   if(!confirm('Xóa thư đã lưu trên máy này?'))return;
   try{await note('delete');if(!done)open(true)}catch{fail()}
  });
 }
 return open;
}
