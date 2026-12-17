import assert from 'node:assert/strict';
import {vocabulary,scenes} from './dist/bay-english.js';
import {errands} from './dist/bay-study.js';
import {readings,levels,maths} from './dist/grade-two.js';

assert.equal(scenes.length,12);
assert.equal(vocabulary.length,12);
for(const [i,room] of vocabulary.entries()){
 assert.equal(room.length,7);
 assert.equal(scenes[i].length,6);
 assert.notEqual(scenes[i][3],scenes[i][4]);
 for(const [x,y,en,vi,phrase,meaning,line,translation] of room){
  assert(x>0&&x<100&&y>0&&y<100);
  assert([en,vi,phrase,meaning,line,translation].every(Boolean));
  assert.equal(line.split('|').length,3);
 }
 assert.equal(errands[i].length,2);
 for(const [from,to,line,meaning] of errands[i]){
  assert(from!==to&&room[from]&&room[to]&&line&&meaning);
  assert(line.includes(room[from][2])&&line.includes(room[to][2]),line);
 }
}
assert.equal(readings.length,20);
for(const [title,passage,questions] of readings){
 assert(title&&passage&&questions.length===2);
 for(const [prompt,a,b,c,hint] of questions){
  assert(prompt&&a&&b&&c&&hint);
  assert.equal(new Set([a,b,c]).size,3);
 }
}
assert.equal(levels.length,4);
for(let n=0;n<10007;n++){
 for(let mode=0;mode<4;mode++){
  const {q,en,key,options,hint,solution}=maths(mode,n,n%12);
  assert(q&&en&&hint&&solution&&Number.isInteger(key)&&key>=0);
  assert(options.includes(key)&&new Set(options).size===3);
  const sum=mode===3?solution.split('\n')[2]:q;
  const [a,op,b,,c]=sum.split(' = ')[0].split(' ');
  const answer={'+':+a+(+b)+Number(c||0),'−':a-b,'×':a*b,':':a/b}[op];
  assert.equal(key,answer,q);
  assert(solution.includes(String(key)));
 }
}
console.log('PASS: 84 word cards, 24 listening missions, 40 reading questions and 40,028 generated exercises.');
