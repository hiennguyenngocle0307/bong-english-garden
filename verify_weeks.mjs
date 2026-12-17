import assert from 'node:assert/strict';
import {weeks} from './dist/week-bank.js';
import {papers} from './dist/term-bank.js';
import {doll} from './dist/bay-closet.js';

assert.equal(weeks.length,15);
const ids=new Set(papers.map(p=>p.id));
for(const [index,p] of weeks.entries()){
 assert.equal(p.week,index+1);
 assert(!ids.has(p.id)); ids.add(p.id);
 assert.equal(p.folders.length,index===14?3:4);
 assert(p.folders.every(Number.isSafeInteger));
 assert.equal(p.questions[0].audio,p.story);
 assert.equal(p.questions.length,6);
 assert.equal(p.questions[3].strict,p.week===15);
 for(const q of p.questions){
  for(const v of [q.prompt,q.hint,q.step,q.key])assert(v.trim(),p.id);
  if(q.opts){
   assert(q.opts.includes(q.key),p.id);
   assert.equal(new Set(q.opts.map(s=>q.strict?s:s.toLowerCase())).size,3,p.id);
  }
 }
}
assert.equal(new Set(weeks.flatMap(p=>p.folders)).size,59);
for(let i=0;i<4;i++)for(let j=0;j<6;j++){
 const svg=doll(i,[i,j,j,j%5,i]);
 assert.match(svg,/^<svg/);assert(!/NaN|undefined|\$\{/.test(svg));
}
console.log('PASS: 15 weekly sheets, 90 questions, 59 EMG folders and family outfits.');
