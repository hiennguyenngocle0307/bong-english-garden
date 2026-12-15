import {pages} from './pages.js';
import {book} from '../city/island-lessons.js';

export const two=n=>String(n).padStart(2,'0');
const range=(start,len)=>Array.from({length:len},(_,i)=>i+start);
const decode=data=>data.match(/../g).map(Number);
const labels={
  3:'1718080903151304060205121400190716011110',
  8:'3736223025392634322320382428332135312927',
 13:'4652475955584542504349444854415751564053',
 18:'6171666760687763707265766964627874797375',
 23:'9095859984989489888292918387979680868193'
};
// For the grids retain the printed order of both the clues and the five column headings.
export function lesson(id){
 const start=id<=10?(id-1)%5*20:id===12||id===14?50:0;
 const size=id===15?100:id>10?50:20;
 const cards=range(start,size);
 const parts=[];
 function add(kind,p,items=decode(pages[p])){
  parts.push({kind,p,items,key:id+'-'+parts.length});
 }
 const study=(p,n)=>add('study',p,cards.slice(n*25,n*25+25));
 if(id<6){
  const p=2+(id-1)*5;
  study(p,0);
  add('grid',p+1,decode(labels[p+1]));
  add('write',p+2);
  add('find',p+3);
  add('write',p+4);
 }else if(id<=10){
  const p=27+(id-6)*3;
  study(p,0);
  add('find',p+1);
  add('write',p+2);
 }else{
  const p=[42,46,50,53,56][id-11];
  for(let i=0;i<size/25;i++)study(p+i,i);
  if(id<=12||id===15){
   for(let i=0;i<size/25;i++)add('write',p+size/25+i);
  }
  if(id===13||id===14)add('find',p+2);
  if(id===15){add('find',64);add('find',65)}
 }
 const find=parts.filter(a=>a.kind==='find').flatMap(a=>a.items);
 if(find.length){
  const gaps=cards.filter(n=>!find.includes(n));
  if(gaps.length)add('extra',0,gaps);
 }
 return {id,start,cards,parts,span:two(start)+'–'+two(start+size-1)};
}
export const lessons=range(1,15).map(lesson);
export const runs=range(66,9).map(p=>({kind:'run',key:'run-'+p,p,items:decode(pages[p])}));
export function columns(p,i){
 const offset=5*Math.floor(i/5);
 return decode(pages[p]).slice(offset,offset+5);
}
export const titles={study:'Khám phá thẻ',grid:'Nối tên với số',write:'Nhìn hình, viết số',find:'Nhìn số, tìm hình',extra:'Ôn bù ngoài đề',run:'Chuyển số thành hình',review:'Mẹ dò bài'};
export const pairs=book.map(triple=>[...triple]);
for(const [i,en,vi] of [
 [3,'heart','trái tim'],[15,'bag of money','túi tiền'],[17,'musical note','nốt nhạc'],
 [30,'mountain and sun','núi và mặt trời'],[38,'diamond ring','nhẫn kim cương'],
 [46,'bow and target','cung và bia'],[49,'cup','ly / tách'],[54,'waiter','người phục vụ'],
 [55,'boxing gloves','găng tay đấm bốc'],[56,'lifebuoy','phao cứu sinh'],[57,'city gate','cổng thành'],
 [58,'clown','chú hề'],[68,'bottle gourd','bầu hồ lô'],[76,'sugarcane juice','nước mía'],
 [81,'speaker','loa thùng'],[85,'beans','hạt đậu'],[90,'knife and chopping board','dao và thớt'],
 [99,'badminton racket','vợt cầu lông']
]) pairs[i].splice(1,2,en,vi);
export function attempt(record={},ok,now){
 const streak=ok?(record.streak||0)+1:0;
 const delay=[0,1,3,7,14,30][Math.min(streak,5)];
 return {streak, correct:(record.correct||0)+Number(ok), missed:(record.missed||0)+Number(!ok), due:now+delay*86400000};
}
