import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseHTML} from 'linkedom';
import {createMomLessons,findMomUnit} from './dist/mom-lessons.js';
import {suggest} from './dist/mom-path.js';

const {window}=parseHTML('<html><body><main id="main"></main></body></html>');
Object.assign(globalThis,{window,document:window.document,location:{hash:'#mom'},setTimeout:()=>0});
window.scrollTo=()=>{};
const load=name=>JSON.parse(readFileSync(new URL('./dist/'+name+'.json',import.meta.url)));
const topics=load('content').units, lessons=load('everybody-lessons').lessons;
const state={momLessons:{}};
const mom=createMomLessons({state,save(){},toast(){},escapeHTML:String});
mom.configure(topics,lessons);
const ids=new Set();
for (const item of [...topics,...lessons]){
  const id=mom.companionLink(item.id).match(/#mom-lesson\/([^"]+)/)[1];
  ids.add(id);
  const {unit:u}=findMomUnit(id);
  assert.equal(u.origin,item.id);
  assert.ok(u.words.length && u.patterns.length && u.practice.length);
  for (const q of u.practice) {
    if (['listen','choose'].includes(q.type)) assert.ok(q.options[q.answer],id);
    if (q.type==='order') assert.ok(q.words.length>1,id);
  }
}
assert.equal(ids.size,156);
for(const level of ['starters','movers','flyers','everybody'])assert.match(mom.hub(level),/mom-suggest/);
const units=[...ids].map(id=>findMomUnit(id).unit);
const [a,b,c]=units;
assert.equal(suggest(units,u=>({done:u===b.id})),c);
assert.equal(suggest(units,u=>({at:u===c.id?2:1,reached:1})),c);
assert.equal(suggest(units,()=>({done:true})),a);
const act=(action,dataset={})=>mom.action('mom-'+action,{dataset});
for(const u of [a,units.at(-1)]){
  mom.render(u.id);
  act('next');
  for(let i=0;i<u.words.length;i++){
    mom.leave();mom.render(u.id);
    assert.equal(document.querySelector('.mom-word-en').textContent,u.words[i].en);
    act('say-word');act('next');
  }
  act('say-model');act('next');
  for(const [i,q] of u.practice.entries()){
    mom.leave();mom.render(u.id);
    assert.equal(state.momLessons[u.id].qi,i);
    assert.equal(state.momLessons[u.id].cursor,3);
    if(q.type==='order'){
      const cards=[...document.querySelectorAll('[data-action="mom-build"]')];
      for(const word of q.words){
        const index=cards.findIndex(el=>el.textContent.trim()===word);
        assert.ok(index>=0,word);
        act('build',cards.splice(index,1)[0].dataset);
      }
    }else act('answer',{v:String(q.answer)});
    act('next');
  }
  assert.ok(document.querySelector('.mom-summary'));
  act('finish');
  assert.equal(state.momLessons[u.id].done,true);
}
console.log('156 companion links, recommendations, word and practice resume, summary and rewards OK');

const {reviewCards}=await import('./dist/mom-review.js');
for(const unit of units){
 const cards=reviewCards(unit);
 assert.ok(cards.some(c=>c.kind==='word') && cards.some(c=>c.kind==='sentence'),unit.id);
}
const oldProgress=JSON.stringify(state.momLessons);
mom.openReview(a.id);
const recall=name=>act('recall-'+name);
recall('words');
assert.ok(!document.querySelector('.mr-answer'));
recall('hint');
recall('show');
const answer=document.querySelector('.mr-answer strong').textContent;
recall('again');
mom.leave();
mom.openReview(a.id);
recall('retry');
const field=document.querySelector('.mr-form input');
field.value=answer.toUpperCase()+'!';
mom.action('mom-size',document.querySelector('[data-mode="xl"]'));
assert.equal(document.querySelector('.mr-form input').value,field.value);
field.closest('form').dispatchEvent(new window.Event('submit',{cancelable:true}));
assert.match(document.querySelector('.mr-answer').textContent,/Đúng rồi/);
recall('known');
assert.match(document.querySelector('.mr-card').textContent,/1\/1/);
assert.equal(JSON.stringify(state.momLessons),oldProgress);
mom.leave();
mom.render(a.id);
assert.equal(document.querySelector('.mom-lesson').dataset.size,'xl');
assert.ok(document.querySelector('.mr-link'));
console.log('Recall, retry, size preference and independent progress OK');

mom.leave();
for(const [program,count] of Object.entries({starters:21,movers:20,flyers:20,everybody:48})){
  mom.openReview('units-'+program);
  const links=[...document.querySelectorAll('.mr-unit')];
  assert.equal(links.length,count);
  for(const link of links){
    mom.openReview(link.getAttribute('href').split('/')[1]);
    assert.ok(document.querySelector('[data-action="mom-recall-all"]'));
    if(program==='everybody')assert.equal(document.querySelectorAll('a[href^="#mom-review/mom-"]').length,2);
  }
}
mom.openReview('unit-starters-1');
assert.equal(document.querySelectorAll('a[href^="#mom-review/mom-"]').length,4);
recall('all');
recall('show');
recall('again');
mom.leave();
mom.openReview('unit-starters-1');
assert.ok(document.querySelector('[data-action="mom-recall-fresh"]'));
recall('retry');
recall('show');
recall('known');
assert.match(document.querySelector('.mr-card').textContent,/1\/1/);
mom.openReview('unit-everybody-level-1-1');
assert.ok(!document.querySelector('[data-action="mom-recall-retry"]'));
assert.equal(JSON.stringify(state.momLessons),oldProgress);
console.log('109 unit/topic routes, grouped lessons, continuing and retry OK');
