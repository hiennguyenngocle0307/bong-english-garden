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
