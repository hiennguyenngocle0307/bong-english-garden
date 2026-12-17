// Load one compressed document at a time. The ZIP itself never enters the public bundle.
const DB='bong-private-school-1',KEY='emg-grade2-01';
const catalog=async()=>{
 const response=await fetch('./reader/catalog.json');
 if(!response.ok)throw Error('catalog');
 return response.json();
};
export const bundled=window.bongSchoolPack===true;
let index,archive;
async function localFile(file){
 const db=await new Promise((resolve,reject)=>{
  const req=indexedDB.open(DB,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('files');
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error);
 });
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('files',file?'readwrite':'readonly');
   const table=tx.objectStore('files');
   const req=file?table.put(file,KEY):table.get(KEY);
   tx.oncomplete=()=>resolve(req.result);
   tx.onabort=()=>reject(tx.error);
  });
 }finally{db.close()}
}
export async function openStore(){
 index=await catalog();
 if(bundled)return true;
 archive=await localFile().catch(()=>null);
 return archive?.size===index.size;
}
async function verify(data,digest){
 const hash=await crypto.subtle.digest('SHA-256',data);
 if(btoa(String.fromCharCode(...new Uint8Array(hash)))!==digest)throw Error('wrong-file');
}
export async function install(file,onProgress){
 if(file.size!==index.size)throw Error('wrong-file');
 let n=0;
 for(const [start,len,digest] of Object.values(index.entries)){
  await verify(await file.slice(start,start+len).arrayBuffer(),digest);
  onProgress(++n);
 }
 // Commit only after all 122 entries have been checked. No partial replacement.
 await localFile(file);
 archive=file;
}
export async function documentFile(id){
 const [start,len,digest]=index.entries[id];
 let data;
 if(bundled){
  const response=await fetch('./private/school-01.bin',{headers:{Range:'bytes='+start+'-'+(start+len-1)}});
  if(response.status!==206)throw Error('range');
  data=await response.arrayBuffer();
 }else data=await archive.slice(start,start+len).arrayBuffer();
 await verify(data,digest);
 const inflated=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
 const type=id.startsWith('2m')?'application/vnd.openxmlformats-officedocument.presentationml.presentation':'application/pdf';
 return new Response(inflated,{headers:{'Content-Type':type}}).blob();
}
