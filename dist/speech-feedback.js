// Small, explicit practice rules; no AI score, semantic judgment or pronunciation estimate.
export function basicSpeechFeedback(text, {model='',readAlong=false}={}) {
  text=String(text||'').trim().slice(0,4000);
  const words=text.match(/[\p{L}]+(?:['’][\p{L}]+)*/gu)||[];
  const corrections=[];
  for (const [pattern,replacement,why] of [
    [/\bI is\b/gi,'I am','Với “I”, mình dùng “am”.'],
    [/\b(?:he|she|it) are\b/gi,m=>m.replace(/are$/i,'is'),'Với “he / she / it”, mình dùng “is”.'],
    [/\b(?:we|they|you) is\b/gi,m=>m.replace(/is$/i,'are'),'Với “we / they / you”, mình dùng “are”.']
  ]) for(const match of text.matchAll(pattern)) corrections.push({original:match[0],corrected:typeof replacement==='function'?replacement(match[0]):replacement,why_vi:why});
  const tips=[];
  if(words.length) tips.push(words.length<4?'Con thử thêm một chi tiết: ai, ở đâu hoặc con thích gì.':'Con nghe lại một lần để xem bản chữ đã đúng lời mình chưa.');
  if(readAlong&&model) {
    const normalize=s=>(s.toLowerCase().match(/[\p{L}]+(?:['’][\p{L}]+)*/gu)||[]);
    const heard=new Set(normalize(text));
    const missing=[...new Set(normalize(model))].filter(w=>w.length>3&&!heard.has(w)).slice(0,5);
    if(words.length&&missing.length) tips.push('Khi đọc theo mẫu, con nghe và thử lại các từ: '+missing.join(', ')+'. Máy cũng có thể nghe nhầm.');
    else if(words.length) tips.push('Bản chữ có các từ chính trong mẫu. Con nghe lại giọng mình rồi thử đọc liền ý nhé.');
  } else if(words.length) tips.push('Con được dùng ý riêng. Thử thêm “and”, “then” hoặc “because” khi hợp ý.');
  return {text,words:words.length,corrections,tips,summary:words.length?`Bông đã nói ${words.length} từ. Mình cùng xem bản chữ nhé!`:'Chưa nhận được chữ. Con có thể thu lại hoặc gõ đúng lời mình đã nói.'};
}
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function speechFeedbackHTML(text,options={}) {
  const f=basicSpeechFeedback(text,options);
  return `<section class="speech-basic-feedback" aria-label="Góp ý nhanh không cần API"><h4>🌼 Góp ý nhanh · không cần API</h4><p>${escape(f.summary)}</p>${f.corrections.length?f.corrections.map(c=>`<div class="speech-fix"><span lang="en">${escape(c.original)}</span><b lang="en">${escape(c.corrected)}</b><p>${escape(c.why_vi)} Nếu máy nghe nhầm, con sửa bản chữ trước nhé.</p></div>`).join(''):''}<ul>${f.tips.map(t=>`<li>${escape(t)}</li>`).join('')}</ul><small>Gợi ý cơ bản từ chữ nhận được; chưa xác nhận toàn bộ ngữ pháp, ý nghĩa hoặc chấm phát âm. Cách nói đúng khác vẫn được chấp nhận.</small></section>`;
}
