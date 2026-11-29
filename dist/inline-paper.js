// Fields use normalized coordinates from the unmodified source PDF pages.
export function inlineFieldsHTML(fields,answers,e,disabled=false){
 const safe=n=>Math.max(0,Math.min(1,Number(n)||0));
 return `<div class="paper-inputs">${fields.filter(f=>/^\d-\d+$/.test(f.key)&&['text','longtext','boolean','choice'].includes(f.kind)).map(f=>{const v=String(answers[f.key]||''),part=f.key.split('-')[0],q=Number(f.key.split('-')[1])+1,style=`left:${safe(f.x)*100}%;top:${safe(f.y)*100}%;width:${safe(f.w)*100}%;height:${safe(f.h)*100}%;`,label=`Part ${part}, câu ${q}`;
  if(f.kind==='choice')return `<button type="button" class="paper-choice ${v.toLowerCase()===String(f.value).toLowerCase()?'selected':''}" style="${style}" data-action="exam-choice" data-key="${f.key}" data-value="${e(f.value)}" aria-label="${label}, chọn ${e(f.value)}" aria-pressed="${v.toLowerCase()===String(f.value).toLowerCase()}" ${disabled?'disabled':''}>${v.toLowerCase()===String(f.value).toLowerCase()?'✓':''}</button>`;
  if(f.kind==='boolean')return `<select class="paper-boolean" style="${style}" data-answer="${f.key}" aria-label="${label}, chọn đúng hoặc sai" ${disabled?'disabled':''}><option value="" ${!v?'selected':''}></option><option value="yes" ${['yes','tick','✓'].includes(v)?'selected':''}>✓</option><option value="no" ${['no','cross','x','✗'].includes(v)?'selected':''}>✗</option></select>`;
  if(f.options?.length)return `<select class="paper-answer paper-letter-select" style="${style}" data-answer="${f.key}" aria-label="${label}, chọn chữ cái" ${disabled?'disabled':''}><option value=""></option>${f.options.map(option=>`<option value="${e(option)}" ${v.toUpperCase()===option?'selected':''}>${e(option)}</option>`).join('')}</select>`;
  if(f.kind==='longtext')return `<textarea class="paper-long-answer" style="${style}" data-answer="${f.key}" aria-label="${label}" maxlength="4000" spellcheck="false" ${disabled?'disabled':''}>${e(v)}</textarea>`;
  return `<input class="paper-answer" style="${style}" data-answer="${f.key}" aria-label="${label}" autocomplete="off" spellcheck="false" maxlength="${f.maxLength||160}" value="${e(v)}" ${disabled?'disabled':''}>`;
 }).join('')}</div>`;
}
