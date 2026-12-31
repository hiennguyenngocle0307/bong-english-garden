import {readerLevelContent,questLevelContent} from './story-level-content.js?v=garden16';
import {storyLevelAudio} from './story-level-audio.js?v=garden16';
import {storyAudio} from './story-audio.js';
export const storyLevels = [
  {id:'a1',name:'A1 · Dễ',description:'7–8 tuổi · câu ngắn, hợp với Bông'},
  {id:'a2',name:'A2 · Kể thêm',description:'9–10 tuổi · nối vài câu, thêm chi tiết'},
  {id:'b1',name:'B1 · Khám phá',description:'11–12 tuổi · kể liền ý, nói vì sao'}
];
export const storyLevel = learning => storyLevels.some(l=>l.id===learning?.storyLevel)?learning.storyLevel:'a1';
export function levelControl(action,level,disabled=false){
  return `<nav class="story-level-picker" aria-label="Mức đọc truyện cho bé"><span>Truyện cho bé</span>${storyLevels.map(l=>`<button type="button" data-action="${action}" data-level="${l.id}" aria-pressed="${l.id===level}" ${disabled?'disabled':''}><b>${l.name}</b><small>${l.description}</small></button>`).join('')}</nav>`;
}
export function readerForLevel(id,base,level){
  const d=readerLevelContent[level]?.[id];
  const credits=base.credits?{...base.credits,changes:base.credits.changes+(level==='a2'?'':` Bản học ${level.toUpperCase()} đã được biên soạn lại bằng tiếng Anh và tiếng Việt cho trẻ.`)}:undefined;
  return {...base,...(d||{}),id,level,managedLevels:true,audioPrefix:level==='a2'?id:`${id}-${level}`,credits,
    pages:base.pages.map((page,i)=>({...page,...(d?.pages?.[i]||{})})),questions:d?.questions||base.questions};
}
// A B1 answer is two sentences to say aloud. A third sentence that is repeated in every turn, or that makes the answer too long for a child, is left out.
const sentences=text=>text.split(/(?<=[.!?])\s+/);
export function spokenModel(turns,i){
  const model=turns?.[i]?.model,en=model?sentences(model[0]):[],vi=model?sentences(model[1]):[];
  if(en.length!==3||vi.length!==3||(model[0].split(/\s+/).length<25&&!turns.some((t,k)=>k!==i&&t.model?.[0].endsWith(en[2]))))return model;
  return [en.slice(0,2).join(' '),vi.slice(0,2).join(' ')];
}
export function missionForLevel(base,level){
  if(!base)return base;
  const d=questLevelContent[level]?.[base.id];
  return {...base,...(d||{}),level,audioPrefix:base.customWorld&&!d?`bong-neighborhood-${base.id}-${level}`:level==='a2'?base.id:`${base.id}-${level}`,
    turns:base.turns.map((turn,i)=>({...turn,...(d?.turns?.[i]||{}),...(level==='b1'&&d?.turns?.[i]?.model?{model:spokenModel(d.turns,i)}:{})})),
    ...(base.reading?{reading:base.reading.map((q,i)=>({...q,...(d?.reading?.[i]||{})}))}:{}),
    ...(base.virtue?{virtue:{...base.virtue,...(d?.virtue||{})}}:{})};
}
export function missionAudio(m,lang='en'){
  const prefix=m.audioPrefix||m.id;
  return (m.level&&m.level!=='a2'?storyLevelAudio:storyAudio)[prefix+'-'+lang]||null;
}
export function missionNarration(m,lang='en'){
  const i=lang==='vi'?1:0,parts=[m.story?.[i],...(m.openingDialogue||[]).map(line=>line.line?.[i]),m.fact?.[i]].filter(Boolean);
  if(m.virtue)parts.push(m.virtue.name?.[i],m.virtue.meaning?.[i],m.virtue.example?.[i]);
  return parts.filter(Boolean).join('\n\n');
}
