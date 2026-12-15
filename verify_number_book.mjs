import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {lessons,columns,runs,pairs,two,attempt} from './dist/so-vui/lessons.js';
import {hints} from './dist/so-vui/hints.js';
import {plates} from './dist/so-vui/plates.js';
assert.equal(hints.length,100);
assert.equal(plates.length,100);
assert.equal(pairs.length,100);
assert.equal(lessons.length,15);
const pages=lessons.flatMap(l=>l.parts).concat(runs).map(p=>p.p).filter(Boolean);
assert.deepEqual(pages,Array.from({length:73},(_,i)=>i+2));
assert.equal(runs.length,9);
for(const r of runs){
 assert.equal(r.items.length,500);
 assert.equal(new Set(r.items).size,100);
}
for(const l of lessons){
 const list=kind=>l.parts.filter(p=>kind.includes(p.kind)).flatMap(p=>p.items);
 const sorted=a=>[...new Set(a)].sort((a,b)=>a-b);
 assert.deepEqual(list(['study']),l.cards);
 if(list(['write']).length)assert.deepEqual(sorted(list(['write'])),l.cards);
 if(list(['find']).length)assert(l.cards.every(n=>list(['find','extra']).includes(n)));
 for(const {items,kind,p} of l.parts){
  items.forEach((n,i)=>{
   assert(hints[n]&&pairs[n].every(Boolean));
   if(kind==='grid')assert(columns(p,i).includes(n));
  });
 }
}
assert.equal(lessons[7].parts.at(-1).items[0],59);
assert.equal(lessons[14].parts.at(-1).items[0],75);
assert.deepEqual(runs[0].items.slice(0,5),[58,55,16,21,70]);
assert.equal(two(6),'06');
let stats=attempt(undefined,false,1);
assert.equal(stats.due,1);
stats=attempt(stats,true,2);
assert.equal(stats.due,2+86400000);
assert.equal(attempt(stats,true,3).due,3+3*86400000);
const {document,window}=parseHTML('<html><body><nav></nav><main id="book"></main><div id="alert"></div></body></html>');
const saved={};
const current=()=>JSON.parse(saved['bong-number-book-v1']);
Object.assign(globalThis,{document,window,localStorage:{setItem:(k,v)=>saved[k]=v,getItem:k=>saved[k]||null}});
window.scrollTo=()=>{};
await import('./dist/so-vui/book.js');
const go=id=>{
 const el=document.querySelector('[data-go="'+id+'"]');
 assert.ok(el,id+' missing from '+document.body.textContent.slice(0,140));el.click();
};
const write=n=>{
 for(const digit of two(n))go('digit:'+digit);
 go('check');go('advance');
};
go('lesson:1');go('play:1-2');
for(const n of [0,6,9,1,19])write(n);
assert.deepEqual(current().progress['1-2'].retry,[0]);
write(18);
assert.equal(current().progress['1-2'].right,4);
assert.equal(current().stats[18].missed,1);
go('chain');
for(const n of [18,6,9,1,19]){
 const target=[...document.querySelectorAll('[data-go^="tile:"]')].find(b=>b.textContent.includes(pairs[n][2]));
 assert(target);target.click();
}
assert.match(document.body.textContent,/ghép lại cả dãy/);
go('continue');
go('lesson:1');
go('play:1-1');
for(const n of lessons[0].parts[1].items.slice(0,5)){go('pick:'+n);go('advance')}
assert.equal(current().progress['1-1'].right,5);
go('lesson:1');
go('test:1');
for(const n of current().review){go('flip');go('pick:'+n);go('advance')}
assert.equal(current().progress.review.right,5);
go('mom');
go('home');
go('practice');
go('play:run-66');
for(const n of runs[0].items.slice(0,5)){go('pick:'+n);go('advance')}
assert.equal(current().progress['run-66'].right,5);
console.log('Passed 15 lessons, 100 pairs, 4,500 practice prompts, 73 workbook pages, two-way recall, family review, retry and sequence game.');
