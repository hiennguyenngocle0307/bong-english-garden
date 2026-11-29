import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {gradeExam,createExamController} from './dist/exam.js';
import {buildPresentationIndex} from './dist/presentations.js';
const root=new URL('./dist/',import.meta.url);
const data=JSON.parse(fs.readFileSync(new URL('content.json',root)));
const manifest=JSON.parse(fs.readFileSync(new URL('audio-manifest.json',root)));
const catalog=JSON.parse(fs.readFileSync(new URL('catalog.json',root)));
const expectTotals={starters:{listening:10,reading:20},movers:{listening:15,reading:22},flyers:{listening:15,reading:36}};
for(const [paper,levels] of Object.entries(data.examSets))for(const [level,exam] of Object.entries(levels)){
 for(const mode of ['listening','reading']){
  const gs=exam[mode],answers={};
  for(const g of gs)g.answers.forEach((a,i)=>answers[`${g.part}-${i}`]=a.at(-1).toUpperCase()+' ');
  const full=gradeExam(gs,answers);assert.equal(full.total,expectTotals[level][mode]);assert.equal(full.score,full.total);
  const blank=gradeExam(gs,{});assert.equal(blank.score,0);assert.equal(blank.total,full.total);
  const g=gs.find(g=>!g.manual);answers[`${g.part}-0`]='completely wrong answer';assert.equal(gradeExam(gs,answers).score,full.total-1);
  for(const p of exam[mode+'Pages'])assert.ok(fs.existsSync(new URL(`${exam.pageFolder}/page-${p}.jpg`,root)));
  assert.ok(!exam[mode+'Pages'].includes(exam[mode+'Key']),'Answer keys must not be in exam question pages');
 }
 const tracks=paper==='v1'?manifest.v1[level]:manifest[level];assert.equal(tracks.length,paper==='v1'?1:level==='starters'?4:5);
 for(const a of tracks){assert.ok(a.duration>200);assert.ok(fs.existsSync(new URL(a.src,root)))}
 for(const p of [...exam.speakingPages,...exam.transcriptPages])assert.ok(fs.existsSync(new URL(`${exam.pageFolder}/page-${p}.jpg`,root)));
}
assert.equal(data.units.length,60);assert.equal(new Set(data.units.map(x=>x.id)).size,60);for(const level of ['starters','movers','flyers'])assert.equal(data.units.filter(u=>u.level===level).length,20);
for(const u of data.units){assert.ok(u.title&&u.rule&&u.meaning&&u.explain);assert.equal(u.shadowLines.length,3);for(const line of u.shadowLines)assert.ok(line.en&&line.vi&&line.audio);assert.ok(u.answer>=0&&u.answer<u.options.length);for(const a of [u.exampleAudio,...u.words.map(w=>w.audio),...u.shadowLines.map(l=>l.audio)])assert.ok(fs.existsSync(new URL(a,root)),a)}
for(const f of catalog){const u=new URL(f.url);assert.ok(['drive.google.com','docs.google.com'].includes(u.hostname));assert.ok(f.id&&f.title)}
// Exercise the exam lifecycle without a browser: new attempt, pause/resume, and partial grading.
globalThis.location={hash:'#exam'};
const nodes=new Map();const node=id=>{if(!nodes.has(id))nodes.set(id,{style:{},close(){},open:false,querySelectorAll(){return []},innerHTML:'',textContent:''});return nodes.get(id)};
globalThis.document={querySelector:node,querySelectorAll(){return []}};
globalThis.window={addEventListener(){},scrollTo(){}};
let draft,record;
const controller=createExamController({content:()=>data,manifest:()=>manifest,escapeHTML:String,toast(){},modal(){},finish:r=>record=r,saveDraft:d=>draft=d,getDraft:()=>draft,stopAudio(){}});
controller.action('exam-start',{dataset:{level:'movers',mode:'reading'}});
assert.equal(draft.paused,false);assert.equal(draft.remaining,1800);
controller.action('exam-pause',{});assert.equal(draft.paused,true);const remaining=draft.remaining;
controller.action('exam-pause',{});assert.equal(draft.paused,false);assert.ok(draft.deadline>Date.now()+remaining*1000-100);
draft.answers={'1-0':'a balcony','2-0':'C'};controller.action('exam-confirm-finish',{});
assert.equal(record.score,2);assert.equal(record.total,29);assert.equal(draft.finished,true);
controller.leave();assert.equal(draft.finished,true);
controller.action('exam-start',{dataset:{level:'starters',mode:'listening',paper:'v1'}});assert.equal(draft.paperId,'v1');draft.answers={'2-0':'wall','3-0':'B'};controller.action('exam-confirm-finish',{});assert.equal(record.score,2);assert.equal(record.total,10);assert.equal(record.paperId,'v1');
controller.action('exam-start',{dataset:{level:'starters',mode:'listening',paper:'v2'}});draft.answers={'2-0':'wall','3-0':'B'};controller.action('exam-confirm-finish',{});assert.equal(record.score,1);assert.equal(record.paperId,'v2');
console.log(`PASS: 12 graded papers; two sets cannot mix answers; answer-key isolation; ${data.units.length} bilingual lessons; 17 exam recordings; 180 shadowing lines; ${catalog.length} catalog entries; draft/pause/finish lifecycle.`);

const decks=buildPresentationIndex(catalog);
assert.deepEqual(Object.fromEntries(['starters','movers','flyers'].map(l=>[l,decks.filter(d=>d.level===l).length])),{starters:67,movers:1,flyers:46});
assert.equal(decks.reduce((n,d)=>n+d.variants.length,0),177);
const movers=decks.find(d=>d.id==='1vQztJ4063eKuosvRDmQc6np3-uIBq0Zt');assert.equal(movers.level,'movers');assert.equal(movers.unit,1);assert.equal(movers.lesson,'4');
const dup=decks.find(d=>d.variants.length>1);assert.ok(dup);assert.equal(new Set(dup.variants.map(v=>v.id)).size,dup.variants.length);
for(const level of ['starters','flyers']){const numbered=decks.filter(d=>d.level===level&&typeof d.unit==='number').map(d=>d.unit);assert.deepEqual(numbered,[...numbered].sort((a,b)=>a-b))}
assert.equal(buildPresentationIndex([{id:'bad',title:'Starters.pptx',level:'starters',mime_type:'application/vnd.ms-powerpoint',url:'javascript:alert(1)'}]).length,0);
console.log('PASS: 177 source PPTs grouped into 114 named lessons; explicit level overrides folder; unit sorting and unsafe-link rejection.');
