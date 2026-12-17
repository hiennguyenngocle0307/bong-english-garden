// Layered paper doll. Only numeric swatch indexes are read back from the device.
const storage='bong-bay-styles-v1';
const pieces=[
 ['Kiểu tóc','Tóc xõa','Hai búi','Tóc ngắn','Tóc bím'],
 ['Trang phục','Thủy thủ','Áo dài','Kimono','Áo khoác','Váy hoa','Yếm phố'],
 ['Màu vải','Anh đào','Biển xanh','Lá non','Mật ong','Hoa sim','Đỏ gạch'],
 ['Phụ kiện','Không đội','Nơ xinh','Tai nghe','Mũ nồi','Vương miện'],
 ['Nét mặt','Mỉm cười','Nháy mắt','Cười tít','Ngạc nhiên']
];
const colors=['#ff779a','#559bff','#48ceaa','#ffbd43','#ac8aec','#ed624f'];
const cast=['Bông','Sữa','Mẹ','Ba'];
const defaults=[[1,0,0,1,1],[2,5,1,2,2],[0,1,4,3,0],[2,3,2,0,0]];
const valid=(v,k)=>Number.isInteger(v)&&v>=0&&v<pieces[k].length-1;
function outfits(){
 let arr;
 try{arr=JSON.parse(localStorage.getItem(storage))}catch{}
 return defaults.map((row,j)=>row.map((v,k)=>valid(arr?.[j]?.[k],k)?arr[j][k]:v));
}
export function doll(who=0,look=outfits()[who]){
 const [h,s,c,a,e]=look;
 const hair=['#563144','#472e39','#633c32','#362d44'][who],cloth=colors[c];
 const curl='<path d="M31 42Q19 67 26 91M68 40Q80 68 75 91" fill="none" stroke-width="13" stroke-dasharray="3 10"/>';
 const face='<ellipse cx="34" cy="48" rx="2" ry="3" fill="#34273c"/>';
 const smile='<path d="M45 55Q50 61 55 55" fill="none"/>';
 return `<svg class="bc-doll" viewBox="0 0 100 143" role="img" aria-label="${cast[who]} · ${pieces[1][s+1]}">
 <g stroke="#422d48" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round">
 <ellipse cx="50" cy="134" rx="32" ry="5" fill="#53325e25" stroke="none"/>
 <g fill="${hair}">${['<rect x="15" y="28" width="70" height="68" rx="20"/>','<circle cx="22" cy="23" r="14"/><circle cx="78" cy="23" r="14"/>','',curl.replace('stroke-width="13"','stroke-width="16"')+`<g stroke="${hair}">${curl}</g>`][h]}</g>
 <g fill="#ffdbb9"><rect x="36" y="101" width="11" height="27" rx="5"/><rect x="53" y="101" width="11" height="27" rx="5"/>
 <circle cx="23" cy="97" r="6"/><circle cx="77" cy="97" r="6"/></g>
 <path fill="white" d="M36 118H47V132H30Q28 123 36 123ZM53 118H64V123Q72 123 70 132H53Z"/>
 <path d="M30 131H47M53 131H70" stroke="${cloth}" stroke-width="4"/>
 <path fill="#585f93" d="M32 89H68V113H52L50 103L48 113H32Z"/>
 <g fill="${cloth}">
 <path d="M37 69L24 76L16 92L29 98L37 86M63 69L76 76L84 92L71 98L63 86"/>
 <path d="M33 69Q50 64 67 69L66 87L${s===1?'72 118L50 111L28 118':s===3||s===5?'69 98L31 98':'76 110Q50 116 24 110'}L34 87Z"/>
 ${[
 '<path fill="white" d="M31 69L50 90L69 69Z"/><path fill="#f85e6a" d="M50 85L41 81V91L50 87L59 91V81Z"/><path stroke="white" stroke-width="3" d="M30 104Q50 109 70 104" fill="none"/>',
 '<path stroke="#ffed99" fill="none" d="M50 69L63 78V92L50 110"/><path stroke="#fff" d="M38 87h10m-5-5v10m-4-9 8 8m0-8-8 8M32 105h9m-5-4v9"/>',
 '<path fill="white" d="M32 69L50 88L68 69L64 66L50 79L36 66Z"/><path fill="#ffce63" d="M32 84H68V94H32Z"/><circle cx="58" cy="101" r="4" fill="white"/>',
 '<path fill="white" d="M40 68L50 79L60 68L57 98H43Z"/><path stroke="white" d="M32 88h6m24 0h6"/>',
 `<g fill="#fff8d4" stroke="none">${[38,53,65,43,58].map((x,i)=>`<circle cx="${x}" cy="${[93,90,101,103,78][i]}" r="3"/>`).join("")}</g><path d="M34 85H66" stroke="white" stroke-width="4"/>`,
 '<path fill="#fffcde" d="M37 70V88H63V70L58 68V81H42V68Z"/><path d="M41 86H59V93Q50 99 41 93Z"/>'
 ][s]}</g>
 <g fill="#ffdabd"><circle cx="18" cy="47" r="6"/><circle cx="82" cy="47" r="6"/><rect x="18" y="14" width="64" height="55" rx="25"/></g>
 <path fill="${hair}" d="M17 44Q10 11 48 10Q87 9 83 46Q72 39 67 27L63 37L55 31Q43 39 29 38L34 32Z"/>
 <path fill="none" stroke="#fff" opacity=".28" stroke-width="4" d="M29 23q5-5 11-5m6-1h3"/>
 <path d="M24 54H30M70 54H76" stroke="#ff9196" stroke-width="4"/>
 ${e===2?'<path d="M29 48q5-7 10 0m22 0q5-7 10 0" fill="none"/>':face+(e===1?'<path d="M62 48l8-3m-8 3 8 2"/>':face.replace('34" cy','66" cy'))}
 ${e===3?'<ellipse cx="50" cy="57" rx="3" ry="4" fill="#b8556e"/>':e===2?'<path d="M43 54H57Q50 68 43 54Z" fill="#f38386"/>':smile}
 ${['','<path fill="#ff7393" d="M67 21Q46 6 54 31L67 26Q86 42 82 16Z"/><circle cx="67" cy="23" r="5" fill="#ffcd61"/>','<path d="M14 41Q14 4 50 6T86 41" fill="none" stroke="#6862cf" stroke-width="6"/><g fill="#88ebed"><rect x="8" y="35" width="12" height="22" rx="6"/><rect x="80" y="35" width="12" height="22" rx="6"/></g>','<path fill="'+cloth+'" d="M18 26Q10 14 43 7L46 2L52 3V7Q77 5 80 20Z"/>','<path fill="#ffce43" d="M33 20L30 5L43 12L50 2L57 12L70 5L67 20Z"/><circle fill="#ff7094" cx="50" cy="14" r="3"/>'][a]}
 </g></svg>`;
}
export function closet(dlg,refresh){
 const looks=outfits();
 let who=0;
 function paint(){
  dlg.innerHTML=`<div class="bc-look"><button class="bc-x" aria-label="Đóng">×</button><h2>Tủ đồ gia đình</h2>
   <div class="bc-tabs">${cast.map((n,j)=>`<button data-who="${j}" aria-pressed="${j===who}">${n}</button>`).join('')}</div>
   <div class="bc-mirror">${doll(who,looks[who])}</div>
   ${pieces.map(([title,...names],k)=>`<div class="bc-controls"><button data-change="${k}" aria-label="${title} trước">‹</button><span><small>${title}</small>${k===2?`<i style="background:${colors[looks[who][2]]}"></i>`:''}${names[looks[who][k]]}</span><button data-change="${k}" aria-label="${title} sau">›</button></div>`).join('')}
   <button class="bm-main">Lưu cho cả nhà</button></div>`;
  dlg.querySelector('.bc-x').onclick=()=>dlg.close();
  dlg.querySelectorAll('[data-who]').forEach(b=>b.onclick=()=>{who=+b.dataset.who;paint();dlg.querySelectorAll('[data-who]')[who].focus({preventScroll:true})});
  dlg.querySelectorAll('[data-change]').forEach((b,j)=>b.onclick=()=>{
   const i=+b.dataset.change,n=pieces[i].length-1;
   looks[who][i]=(looks[who][i]+(j%2?1:-1)+n)%n;
   paint();dlg.querySelectorAll('[data-change]')[j].focus({preventScroll:true});
  });
  dlg.querySelector('.bm-main').onclick=e=>{
   try{localStorage.setItem(storage,JSON.stringify(looks))}catch{e.target.textContent='Máy chưa lưu được. Nhờ Mẹ kiểm tra nhé!';return}
   dlg.close();refresh();
  };
 }
 paint();dlg.showModal();
}
