import assert from 'node:assert/strict';
import {subjects,papers} from './dist/term-bank.js';

assert.deepEqual(Object.keys(subjects).map(s=>papers.filter(p=>p.s===s).length),[12,10,9,3]);
assert.equal(new Set(papers.map(p=>p.id)).size,34);
const questions=papers.flatMap(p=>p.questions);
assert.equal(questions.length,354);
assert.equal(questions.filter(q=>q.write).length,10);
for(const p of papers){
 assert.ok(p.id.startsWith(p.s));
 for(const x of p.questions){
  for(const v of [x.prompt,x.hint,x.step,...(x.write?[]:[x.key])]){
   assert.ok(typeof v==='string'&&v.trim(),p.id);
  }
  if(x.opts){
   assert.equal(x.opts.filter(a=>a===x.key).length,1,x.prompt);
   assert.equal(new Set(x.opts).size,x.opts.length,x.prompt);
  }
  if(x.dict)assert.ok(p.text.startsWith(x.key)&&x.audio===x.key,p.title);
  const sum=x.prompt.match(/^(\d+) ([+−]) (\d+) = …$/);
  if(sum)assert.equal(+x.key,+sum[1]+(sum[2]==='+'?1:-1)*sum[3]);
 }
}
const range=questions.find(x=>x.prompt.includes('17 + 25 <'));
assert.deepEqual([range.key,...range.also],['43','44','45']);
console.log('PASS: 34 term sheets, 354 prompts, answer choices, sums and dictations.');
