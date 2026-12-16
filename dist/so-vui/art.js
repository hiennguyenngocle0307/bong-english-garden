import {pairs} from './lessons.js';
import {plates} from './plates.js';

const custom={
 35:'<path fill="#6fbc49" d="M63 12Q46 7 43 31C34 47 0 67 23 86S82 68 77 33Q77 14 63 12Z"/><path fill="#ff974c" d="M62 20Q55 17 50 34C27 62 16 70 29 80S71 64 70 32Z"/><path fill="#654347" d="M56 39Q44 48 38 66Q57 66 56 39Z"/>',
 47:'<path fill="#ffa153" d="M8 79H24V62H40V45H56V28H72V11H92V90H8Z"/><path d="M14 79H28M31 62H44M47 45H60M63 28H76"/>',
 48:'<path fill="#7ecbd0" d="M15 31V7L36 24H66L86 7V36Q107 88 50 88T15 31Z"/><rect x="17" y="39" width="66" height="33" rx="14" fill="#3c3861"/><path stroke="#fff" stroke-width="7" d="M34 51V58M66 51V58"/><path d="M44 78Q50 85 56 78"/>',
 68:'<path d="M50 24Q45 8 62 6"/><path fill="#ffc35b" d="M50 20C27 20 27 43 37 48C0 63 24 92 50 92S100 63 63 48C73 43 73 20 50 20Z"/>',
 69:'<path fill="#ffca42" d="M30 5H69L95 31V69L69 95H30L5 69V31Z"/><circle cx="50" cy="50" r="32" fill="white"/><path fill="#3c3861" d="M50 18a32 32 0 1 1 0 64a16 16 0 0 0 0-32a16 16 0 0 1 0-32"/><circle cx="50" cy="34" r="3" fill="white" stroke="none"/><circle cx="50" cy="66" r="3" fill="#3c3861"/>',
 70:'<path d="M55 27L68 6" stroke-width="9" stroke="#875036"/><path fill="#9fc648" d="M38 20L48 26L60 15L63 26L77 21L78 34L91 34L86 48L97 56L86 61L91 75L77 74L74 88L61 84L51 95L43 87L27 92L26 80L11 81L16 69L5 59L16 49L9 38L25 37L26 24L36 30Z"/><path fill="#ffde58" d="M55 38Q19 55 35 76Q75 79 55 38Z"/>',
 75:'<rect fill="#7dae72" x="16" y="46" width="76" height="32" rx="12"/><rect fill="#53684c" x="36" y="20" width="43" height="26" rx="12"/><path stroke-width="9" d="M8 33H42"/><rect x="11" y="61" width="85" height="25" rx="13" fill="#49535d"/>'+[26,40,54,68,82].map(x=>`<circle cx="${x}" cy="73" r="6" fill="#d3eb9b"/>`).join(''),
 81:'<rect x="20" y="6" width="60" height="88" rx="10" fill="#614975"/><circle cx="50" cy="28" r="13" fill="#ffe47c"/><circle cx="50" cy="65" r="19" fill="#91eee4"/><circle cx="50" cy="65" r="6" fill="#6f5cc1"/>',
 88:'<g fill="none" stroke="#617896" stroke-width="8"><circle cx="26" cy="34" r="20"/><circle cx="74" cy="66" r="20"/><path d="M41 45L59 55"/></g>',
 90:'<rect x="6" y="20" width="88" height="65" rx="12" fill="#fdbb77"/><path fill="white" d="M20 41H63V61H42Q25 61 20 41Z"/><rect x="60" y="40" width="26" height="10" rx="3" fill="#774832"/>'
};
export function icon(n){
 return custom[n]?`<svg class="icon" viewBox="0 0 100 100" stroke="#473556" fill="none" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" aria-label="${pairs[n][2]}">${custom[n]}</svg>`:`<span class="icon ${pairs[n][0].length>4?'double':''}">${pairs[n][0]}</span>`;
}
const dbName='bong-number-pictures';
let photos=[];
export const ready=()=>photos.length===100;
export function picture(n){
 return photos[n]?`<img class="plate" src="${photos[n]}" alt="${pairs[n][2]}">`:icon(n);
}
function useImages(blobs){
 photos.forEach(url=>URL.revokeObjectURL(url));
 photos=blobs.map(blob=>URL.createObjectURL(blob));
}
function storage(mode,blobs){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open(dbName,1);
  open.onupgradeneeded=()=>open.result.createObjectStore('cards');
  open.onerror=()=>reject(open.error);
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('cards',mode),store=tx.objectStore('cards');
   const task=blobs?store.put(blobs,'images'):store.get('images');
   tx.oncomplete=()=>{db.close();resolve(task.result)};
   tx.onabort=()=>{db.close();reject(tx.error)};
  };
 });
}

// Use the exact, untouched JPEG streams from the family's workbook.
const inApk=globalThis.location?.hostname==='appassets.androidplatform.net';
export function drawing(n){
 return photos[n]?`<span class="book-sketch"><img src="${photos[n]}" alt="${pairs[n][2]}"></span>`:icon(n);
}
async function readCards(file){
 const zip=file.size===1484277;
 const expected=zip?'47dc9b179c4904ff28ccd62939e6d05473a8b98588e5e622576f8b7d53587838':'85bd2db24a972dd2f0c544f0605133d5db5e5f876f8f68ea82c1ba494d38ef1f';
 const wrong='Mẹ chọn gói Bong-100-hinh.zip hoặc đúng bản Sổ vui học bộ số 75 trang nhé.';
 if(!zip&&file.size!==44685036)throw Error(wrong);
 const digest=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
 if(Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')!==expected)throw Error(wrong);
 // The verified ZIP stores uncompressed entries 00.jpg ... 99.jpg, 36-byte local headers.
 let at=0;
 return plates.map(([start,length])=>{
  if(zip){start=at+36;at=start+length}
  return file.slice(start,start+length,'image/jpeg');
 });
}
export async function restore(){
 try{
  const cached=await storage('readonly');
  if(cached?.length===100){useImages(cached);return}
 }catch{}
 if(inApk){
  try{
   const res=await fetch(new URL('cards.zip',import.meta.url));
   if(res.ok)useImages(await readCards(await res.blob()));
  }catch{}
 }
}
export async function setPDF(file){
 const blobs=file?await readCards(file):[];
 await storage('readwrite',blobs);
 useImages(blobs);
}
