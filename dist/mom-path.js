// Build companion activities from the exact words, translations and recordings of each lesson.
export function companion(item, number, eu) {
  const title = eu ? item.title_vi : item.title;
  const words = item.words.map((w,i) => ({
    ...w, ipa: w.ipa || '',
    tip: [
      `Con nghe từ có nghĩa là “${w.vi}”, rồi nhắc lại cùng Mẹ nhé.`,
      `Mẹ nói “${w.vi}”. Bông thử nói bằng tiếng Anh trước khi nghe nhé!`,
      `Mình nghĩ đến “${w.vi}” rồi vẽ một hình thật nhanh để Sữa đoán nhé.`,
      `Con nhắm mắt nghe, rồi mở mắt và chỉ cho Mẹ từ có nghĩa là “${w.vi}” nhé.`
    ][i%4]
  }));
  const examples = eu ? item.models : item.shadowLines;
  const model = examples[0];
  const rule = eu ? item.pattern.explain_vi : item.rule;
  const practice = words.map((w,i) => {
    const choices = words.map(x=>x.vi);
    const offset = (i*2 + number) % words.length;
    const options = choices.slice(offset).concat(choices.slice(0,offset));
    return {type:'listen', say:w.en, audio:w.audio, options, answer:options.indexOf(w.vi),
      mom:'Bông lắng nghe rồi chạm vào nghĩa tiếng Việt nhé.',
      hint:`Con nghe lại “${w.en}” nhé. Mẹ gợi ý bằng hình này ${w.emoji}.`,
      explain:`“${w.en}” nghĩa là “${w.vi}”.`};
  });
  if (!eu) practice.push({type:'choose',q:item.question, options:item.options,answer:item.answer,
    hint:item.rule,explain:item.explain,after:item.options[item.answer]});
  for (const x of examples.slice(0,2)) {
    const parts=x.en.trim().split(/\s+/);
    if (parts.length>1) practice.push({type:'order',words:parts,vi:x.vi,say:x.en,audio:x.audio,
      mom:'Mẹ đọc, con xếp các thẻ thành câu. Xong rồi mình đổi vai nhé!',
      hint:`Bắt đầu bằng “${parts[0]}”. Con nghe lại để tìm phần tiếp theo nhé.`});
  }
  return {
    id:'mom-'+item.id, unit:eu?item.unit:number, lesson:item.lesson,
    series:eu?(item.level==='starter'?'Starter':'Level '+item.level):'',
    emoji:item.emoji||words[0].emoji,title_en:item.title_en||item.english,title_vi:title,
    source:item.sourceLabel||'Khu vườn của Bông · '+title,
    warmup:{scene:words.map(w=>w.emoji),
      mom:[`Bông ơi, mình cùng khám phá bài “${title}” nhé! Con tìm thử hình nào gợi cho con nhớ đến “${words[0].vi}”?`,
        `Mẹ sẽ đọc trước. Lát nữa con làm cô giáo, dạy lại cho Mẹ câu “${model.en}” nhé!`],
      goals:[`Nghe và nhận ra ${words.length} từ · ${words.map(w=>w.en).join(' · ')}`, model.en+' — '+model.vi]},
    words,patterns:[{title, mom:rule+' Mình cùng nghe rồi nhắc lại từng câu nhé.', examples,
      rows:[{role:'say',parts:[model.en]}],vi:()=>model.vi}],
    practice,summary:{badge:'🌟 '+title,mom:`Bông đã hoàn thành bài “${title}” rồi! Giờ Mẹ nói “${model.vi}”. Con thử nói lại bằng tiếng Anh mà không nhìn thẻ nhé. Nếu quên, mình nghe lại cùng nhau.`}
  };
}

export function populate(programs,topics,lessons) {
  for (const p of programs) {
    const eu=p.id==='everybody';
    const list=eu?lessons:topics.filter(x=>x.level===p.id);
    list.forEach((item,i)=>{
      const existing=p.units.find(u=>u.origin===item.id || (!u.origin && u.title_en===(item.title_en||item.english)));
      if(existing) {
        existing.origin=item.id;
        if(eu) existing.series='Starter';
      } else p.units.push({...companion(item,i+1,eu),origin:item.id});
    });
  }
}

export function suggest(units,record) {
  const pending=units.filter(u=>!record(u.id).done);
  const recent=list=>list.reduce((best,u)=>!best || (record(u.id).at||0)>(record(best.id).at||0)?u:best,null);
  const started=recent(pending.filter(u=>record(u.id).reached || record(u.id).at));
  if(started) return started;
  const last=recent(units.filter(u=>record(u.id).done));
  return units.slice(units.indexOf(last)+1).find(u=>!record(u.id).done) || pending[0] || units[0];
}
