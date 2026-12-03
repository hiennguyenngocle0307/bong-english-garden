import {readerLevelContent,questLevelContent} from './story-level-content.js?v=rapunzel-reader-20261202-r1';
import {storyLevelAudio} from './story-level-audio.js?v=rapunzel-reader-20261202-r1';
import {storyAudio} from './story-audio.js';
export const storyLevels = [
  {id:'a1',name:'A1 · Dễ',description:'Câu ngắn · nghe và nói từng ý'},
  {id:'a2',name:'A2 · Kể thêm',description:'Nối vài câu · thêm chi tiết'},
  {id:'b1',name:'B1 · Khám phá',description:'Kể liền ý · nói vì sao'}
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
export function missionForLevel(base,level){
  if(!base)return base;
  const d=base.customWorld?null:questLevelContent[level]?.[base.id];
  return {...base,...(d||{}),level,audioPrefix:base.customWorld?`bong-neighborhood-${base.id}-${level}`:level==='a2'?base.id:`${base.id}-${level}`,
    turns:base.turns.map((turn,i)=>({...turn,...(d?.turns?.[i]||{})})),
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
