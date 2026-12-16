export async function retireInstalledShell(nav=globalThis.navigator||{},cacheStore=globalThis.caches,base=globalThis.document?.baseURI||globalThis.location?.href){
 if(!base||!/^https?:/.test(base))return;
 const target=new URL('./service-worker.js',base).href,scope=new URL('./',base).href;
 try{const registrations=await nav.serviceWorker?.getRegistrations?.()||[];for(const reg of registrations){const workers=[reg.active,reg.waiting,reg.installing].filter(Boolean);if(reg.scope===scope&&reg.active?.scriptURL===target&&!workers.some(w=>w?.scriptURL&&w.scriptURL!==target))await reg.unregister()}}catch{/* Browser use remains available when cleanup is restricted. */}
 try{if(cacheStore)for(const name of await cacheStore.keys())if(name.startsWith('bong-pwa-'))await cacheStore.delete(name)}catch{/* Keep lessons and progress usable even if CacheStorage is unavailable. */}
}

// Keep downloads in the installed app's own storage (Safari can use a separate store).
export function createPhoneApp(ctx){
 const native=globalThis.location?.hostname==='appassets.androidplatform.net';
 const standalone=()=>!!(navigator.standalone||window.matchMedia?.('(display-mode: standalone)').matches);
 const scope=new URL('./',import.meta.url).href;
 const cacheName='bong-library-v1:'+scope;
 const el=id=>document.getElementById(id);
 let prompt,registration,active=false,stop=false,info='',progress=0;
 const messages={
  idle:'',checking:'Đang kiểm tra bài mới…',current:'Đã có nội dung mới nhất.',
  ready:'Bài mới đã tải xong. Mở lại để áp dụng.',web:'Đã lấy bản web mới. Mở lại để dùng.',
  busy:'Máy đang tải bài. Chờ một chút rồi kiểm tra lại nhé.',
  large:'Gói mới vượt 25 MB. Hãy cài bản APK mới khi có.',
  error:'Chưa thể kiểm tra. Mẹ kiểm tra mạng và thử lại nhé. Bài đã lưu vẫn còn.',
  invalid:'Chưa xác minh được bản mới. Ứng dụng giữ bài cũ, mẹ thử lại sau nhé.',
  legacy:'Bản 1.1 tự tải khi khởi động. Đóng hẳn rồi mở lại app khi có mạng. Cài 1.2 để cập nhật bằng nút này.',
  partial:'Thư viện chưa tải đủ. Mở mục tải bài và chọn lại gói để tiếp tục.',
  limit:'Bản mới lớn hơn 25 MB. Chọn gói trong mục tải bài để cập nhật bằng Wi-Fi.'
 };
 let updateState='idle',watch;
 const canApply=()=>['ready','web'].includes(updateState);
 const label=()=>canApply()?'Mở lại':updateState==='checking'?'Đang kiểm tra…':'Cập nhật';
 function showUpdate(state){
  clearTimeout(watch);
  updateState=Object.prototype.hasOwnProperty.call(messages,state)?state:'error';
  const button=el('phone-update'),message=el('phone-update-info');
  if(button){button.disabled=state==='checking';button.textContent=label()}
  if(message)message.textContent=messages[updateState];
 }
 function updateHTML(){
  return `<div class="phone-update-line"><button id="phone-update" type="button" data-action="phone-update" ${updateState==='checking'?'disabled':''}>${label()}</button><span role="status" id="phone-update-info">${messages[updateState]}</span></div>`;
 }
 async function update(){
  if(canApply()){
   if(native)window.bongApply();
   else location.replace(new URL('?bongPack='+Date.now()+'#home',scope));
   return;
  }
  if(updateState==='checking')return;
  if(native){
   if(!window.bongUpdate)return showUpdate('legacy');
   showUpdate('checking');
   watch=setTimeout(()=>showUpdate('busy'),30000);
   window.bongUpdate();
   return;
  }
  if(active)return showUpdate('busy');
  showUpdate('checking');
  try{
   const res=await fetch(new URL('android-release.json?bongPack='+Date.now(),scope),{cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(15000)});
   if(!res.ok||!(await res.json()).version)throw Error();
   const result=await refreshLibrary(true);
   showUpdate(result||'web');
  }catch{showUpdate('error')}
 }
 function worker(){
  if(!registration)registration=navigator.serviceWorker.register(new URL('garden-sw.js',scope),{scope})
   .then(()=>navigator.serviceWorker.ready).catch(error=>{registration=null;throw error});
  return registration;
 }
 function boot(){
  if(native){window.bongUpdateStatus=showUpdate;return;}
  window.addEventListener?.('beforeinstallprompt',event=>{event.preventDefault();prompt=event;render()});
  window.addEventListener?.('appinstalled',()=>{prompt=null;render()});
  retireInstalledShell().then(()=>{
   if(!navigator.serviceWorker)return;
   if(standalone()||location.hash==='#phone-app'||navigator.serviceWorker.controller){
    worker().then(refreshLibrary).catch(()=>{});
    window.addEventListener?.('online',refreshLibrary);
   }
  });
 }
 function installCardHTML(){
  if(native)return '';
  return `<a class="phone-home" href="#phone-app"><img src="icons/app-192.png" alt="" width="36" height="36"><b>${standalone()?'Tải bài để học khi mất mạng':'Cài ứng dụng trên điện thoại'}</b><span>›</span></a>`;
 }
 function pageHTML(){
  return `<section class="phone-app-page">${updateHTML()}<a class="text-button" href="#home">‹ Về khu vườn</a>
  <div class="phone-app-hero"><img src="icons/app-192.png" alt="" width="90" height="90"><div>
  <div class="eyebrow">KHU VƯỜN TIẾNG ANH</div><h1>Vườn Bông</h1>
  <p>${native?'Bản Android đã có sẵn thư viện. Khi mở ứng dụng có mạng, máy kiểm tra nội dung mới và dùng bản đã tải ở lần mở tiếp theo.':standalone()?'Ứng dụng đã mở từ màn hình chính.':'Mang cả khu vườn theo con mỗi ngày.'}</p></div></div>
  ${native||standalone()?'':`<div class="phone-platform-guides">
  <article><h3>iPhone và iPad</h3><ol><li>Mở trang này bằng <b>Safari</b>.</li><li>Chạm <b>Chia sẻ</b>, chọn <b>Thêm vào Màn hình chính</b>.</li><li>Bật “Mở dưới dạng ứng dụng” nếu có, chọn <b>Thêm</b>.</li></ol></article>
  <article><h3>Android</h3><ol><li>Mở trang này bằng <b>Chrome</b>.</li><li>Chạm <b>⋮</b>, chọn <b>Thêm vào màn hình chính</b> rồi <b>Cài đặt</b>.</li></ol>
  <button id="phone-prompt" class="primary" data-action="phone-install" hidden>Cài Vườn Bông</button></article></div>`}
  ${native?'':`<section class="phone-install-steps"><h2>Thư viện ngoại tuyến</h2>
  <p>${standalone()?'':'Sau khi cài, hãy mở biểu tượng bông hoa rồi vào “Tải bài để học khi mất mạng”. '}Dùng Wi-Fi và giữ ứng dụng mở khi tải. Gói cơ bản có bài học, từ vựng và mã trò chơi. Gói đầy đủ có thêm tranh, nhạc, tài liệu và bài nghe. Nên để trống ít nhất 1 GB.</p>
  <div class="actions"><button class="secondary" id="phone-small" data-action="phone-small">Tải cơ bản</button><button class="primary" id="phone-all" data-action="phone-all">Tải tất cả · khoảng 640 MB</button>
  <button class="secondary" id="phone-stop" data-action="phone-stop" hidden>Tạm dừng</button></div>
  <progress id="phone-progress" max="1" value="0"></progress><p role="status" id="phone-info"></p>
  <small>Khi mở ứng dụng có mạng, gói đã tải tự cập nhật phần thay đổi đến 25 MB. Chọn lại gói để tải tiếp hoặc cập nhật thủ công. Máy có thể dọn thư viện khi thiếu dung lượng. Liên kết ngoài và dịch vụ trực tuyến vẫn cần mạng.</small></section>`}
  <section class="phone-install-steps"><h2>Học cùng Bông</h2><div class="actions">
  <a class="primary" href="so-vui/daily.html">Nhiệm vụ hôm nay</a><a class="secondary" href="#mom">Mẹ dạy Bông</a><a class="secondary" href="#parent-reports">Báo cáo cho mẹ</a></div>
  <p>Tiến độ lưu riêng trên từng máy và có thể khác giữa trình duyệt và ứng dụng. Dùng “Xuất tiến độ” rồi “Nhập tiến độ” trong Góc của mẹ để chuyển phần bài học. Tệp này không chứa tranh, hồ sơ thành phố, danh bạ hay báo cáo riêng.</p>
  <button class="secondary" data-action="parent">Mở Góc của mẹ</button></section></section>`;
 }
 function render(){
  if(!el('phone-info'))return;
  if(el('phone-prompt'))el('phone-prompt').hidden=!prompt;
  el('phone-info').textContent=info;
  el('phone-progress').value=progress;
  el('phone-small').disabled=el('phone-all').disabled=active;
  el('phone-stop').hidden=!active;
 }
 async function status(){
  if(!globalThis.caches||active||info)return;
  try{
   const cache=await caches.open(cacheName);
   const index=await cache.match(new URL('offline-index.json',scope));
   if(!index)return;
   const items=await index.json();
   const keys=new Set((await cache.keys()).map(r=>r.url));
   const saved=items.filter(([name,,hash])=>{
    const url=new URL(name,scope);url.searchParams.set('bongPack',hash);
    return keys.has(url.href);
   });
   if(active||info)return;
   progress=saved.length/items.length;
   info=progress===1?'Đã lưu đủ thư viện trên máy. Chọn lại gói khi có bản mới.':
    'Trên máy có '+saved.length+'/'+items.length+' tệp. Chọn gói để tiếp tục.';
   render();
  }catch{}
 }
 function note(){
  render();
  if(!native&&navigator.serviceWorker)worker().then(status).catch(()=>{});
 }
 // Only refresh a library already downloaded by this family. Never reload an active lesson.
 async function refreshLibrary(manual=false){
  manual=manual===true;
  if(active)return 'busy';
  if(!navigator.onLine)return 'error';
  if((!manual&&navigator.connection?.saveData)||!globalThis.caches)return;
  try{
   const cache=await caches.open(cacheName);
   const old=await cache.match(new URL('offline-index.json',scope));
   if(!old)return;
   const previous=await old.json();
   const keys=new Set((await cache.keys()).map(r=>r.url));
   const has=([path,,hash])=>{
    const url=new URL(path,scope);url.searchParams.set('bongPack',hash);
    return keys.has(url.href);
   };
   const pack=await cache.match(new URL('library-size',scope));
   let full;
   if(pack)full=(await pack.text())==='full';
   else if(previous.every(has))full=true;
   else if(previous.filter(row=>row[3]).every(has))full=false;
   else return 'partial';
   return await download(full,true);
  }catch{return 'error'}
 }
 async function download(full,auto=false){
  if(active)return;
  active=true;stop=false;progress=0;info='Đang kiểm tra thư viện…';render();
  try{
   await worker();
   const cache=await caches.open(cacheName);
   const index=new URL('offline-index.json',scope);
   const res=await fetch(index,{cache:'no-store'});
   if(!res.ok)throw Error();
   const files=(await res.clone().json()).filter(row=>full||row[3]);
   // Save the index after completing all workers so interrupted updates resume correctly.

   const saved=new Map((await cache.keys()).map(r=>[new URL(r.url).pathname,r.url]));
   if(auto){
    const delta=files.reduce((sum,[name,size,hash])=>{
     const u=new URL(name,scope);u.searchParams.set('bongPack',hash);
     return sum+(saved.get(u.pathname)===u.href?0:size);
    },0);
    if(delta>25e6){info='Có bản mới lớn hơn 25 MB. Mẹ chọn gói để cập nhật bằng Wi-Fi nhé.';return 'limit'}
   }
   let i=0,done=0,failed=0,bytes=0;
   const total=files.reduce((sum,row)=>sum+row[1],0);
   async function load(){
    while(!stop&&i<files.length){
     const [name,size,hash]=files[i++];
     const url=new URL(name,scope);
     if(!url.href.startsWith(scope))throw Error();
     url.searchParams.set('bongPack',hash);
     const prior=saved.get(url.pathname);
     if(prior!==url.href){
      try{
       const data=await fetch(url,{cache:'no-store'});
       if(!data.ok||data.status===206)throw Error();
       const buffer=await data.arrayBuffer();
       if(buffer.byteLength!==size)throw Error();
       const digest=await crypto.subtle.digest('SHA-256',buffer);
       const actual=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
       if(!actual.startsWith(hash))throw Error();
       await cache.put(url,new Response(buffer,{headers:{'Content-Type':data.headers.get('content-type')||'application/octet-stream'}}));
       if(prior)await cache.delete(prior);
      }catch(e){
       failed++;
       if(!navigator.onLine||e.name==='QuotaExceededError'||failed>=8)stop=true;
       continue;
      }
     }
     done++;bytes+=size;
     progress=bytes/total;
     if(done%10===0||done===files.length||prior!==url.href){
      info=`Đã lưu ${done}/${files.length} tệp · ${Math.round(bytes/1e6)}/${Math.ceil(total/1e6)} MB`;
      render();
     }
    }
   }
   await Promise.all([load(),load(),load(),load()]);
   if(done===files.length){
    const sizeKey=new URL('library-size',scope);
    if(full||!await cache.match(sizeKey))await cache.put(sizeKey,new Response(full?'full':'basic'));
    await cache.put(index,res);
   }else if(!auto&&!await cache.match(index))await cache.put(index,res);
   info=done===files.length?`Đã lưu đủ ${done} tệp của gói ${full?'đầy đủ':'cơ bản'} trên máy này.`:
    `Đã dừng ở ${done}/${files.length} tệp. ${failed?'Kiểm tra Wi-Fi và dung lượng trống. ':''}Chọn lại gói để tiếp tục.`;
   return done===files.length?'web':'partial';
  }catch{info='Chưa thể tải thư viện. Hãy mở bằng Safari hoặc Chrome, kiểm tra mạng và dung lượng trống.';return 'error'}
  finally{active=false;render()}
 }
 async function action(a){
  if(a==='phone-update')return update();
  if(a==='phone-install'&&prompt){const p=prompt;prompt=null;await p.prompt();render()}
  if(a==='phone-all'||a==='phone-small')await download(a==='phone-all');
  if(a==='phone-stop')stop=true;
 }
 return {boot,updateHTML,installCardHTML,pageHTML,note,action};
}
