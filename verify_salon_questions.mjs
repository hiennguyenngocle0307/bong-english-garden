import fs from 'node:fs/promises';import assert from 'node:assert/strict';
const root=new URL('./dist/',import.meta.url),content=JSON.parse(await fs.readFile(new URL('content.json',root))),data=JSON.parse(await fs.readFile(new URL('salon-questions.json',root))),units=new Map(content.units.map(u=>[u.id,u])),ids=new Set();let count=0,audio=0;
const norm=s=>String(s).trim().toLowerCase();
assert.equal(data.version,1);assert.match(data.notice_vi,/hoang dã/);
assert.deepEqual(Object.keys(data.levels),['starters','movers','flyers']);
for(const [level,shops] of Object.entries(data.levels)){
 assert.deepEqual(Object.keys(shops),['makeup','nails','hair','pets']);
 for(const [shop,questions] of Object.entries(shops)){
  assert.equal(questions.length,8);assert.equal(questions.filter(q=>q.kind==='grammar').length,2);assert.equal(new Set(questions.map(q=>q.kind)).size,4);let wordIds=new Set();
  for(const q of questions){count++;assert.ok(!ids.has(q.id));ids.add(q.id);assert.ok(q.id.startsWith(level+'-'+shop+'-'));const unit=units.get(q.source.unit);assert.ok(unit);assert.equal(unit.level,level);assert.ok(q.prompt_vi&&q.prompt_en&&q.explanation_vi);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length);assert.equal(new Set(q.options.map(norm)).size,q.options.length,'no ambiguous duplicate choices');
   if(q.kind==='grammar'){assert.equal(q.source.type,'grammar');assert.equal(q.prompt_vi,unit.question);assert.deepEqual(q.options,unit.options);assert.equal(q.answer,unit.answer);assert.equal(q.explanation_vi,unit.explain)}
   else{assert.equal(q.source.type,'word');const word=unit.words[q.source.index];assert.ok(word);wordIds.add(unit.id+':'+q.source.index);const field=q.kind==='meaning'?'en':'vi';assert.deepEqual(q.options,unit.words.map(w=>w[field]));assert.equal(q.options[q.answer],word[field]);assert.equal(q.answer,q.source.index);assert.equal(q.explanation_vi,`“${word.en}” nghĩa là “${word.vi}”.`);if(q.kind==='listen'){assert.equal(q.audio,word.audio);assert.ok((await fs.stat(new URL(q.audio,root))).size>1000);audio++}else assert.equal(q.audio,undefined);if(unit.id.endsWith('-wildlife'))assert.match(q.prompt_vi,/động vật hoang dã/)}
  }
  assert.equal(wordIds.size,6,'six distinct vocabulary targets per shop');
 }
}
assert.equal(count,96);assert.equal(audio,24);assert.equal(ids.size,96);assert.ok((await fs.stat(new URL('salon-questions.json',root))).size<55*1024);
console.log('PASS:96 source-bound game questions across3 levels/four shops; six distinct vocab targets/two exact grammar questions per bank, four task forms, unique options, all24 local listening MP3s, wildlife labels and size budget.');
