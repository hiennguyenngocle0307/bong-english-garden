// A modelled answer, a hint and an independent attempt are different observations.
// The calendar uses local dates, never rolling 24-hour intervals.
export const dayOf=(date=new Date())=>Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
export const milestones=['Làm quen','Nhận diện','Nghe hiểu','Tự nhớ','Diễn đạt','Vận dụng','Phản xạ','Nhớ bền'];
export const skills={
 identify:['Nhận diện',2],listen:['Nghe hiểu',3],recall:['Tự nhớ',4],spell:['Đánh vần',4],
 write:['Nghe và viết',4],order:['Ghép câu',5],say:['Nói thành câu',5],teach:['Dạy lại',6],
 mistake:['Sửa lời mẹ',6],story:['Kể chuyện',6],outside:['Dùng ngoài đời',6],role:['Nhập vai',6],
 quick:['Phản xạ',7],hide:['Che tranh',4]
};
export const marks=['Cùng mẹ làm mẫu','Có gợi ý','Tự làm được','Tự dùng ở cảnh mới'];
export const keyFor=(id,c)=>id+'|'+c.key;
export function observe(state,id,c,skill,mark,place='lesson',source='mom',day=dayOf()){
 if(!(mark>=0&&mark<=3)||!skills[skill])return;
 const key=keyFor(id,c), index=state.mastery ||= {};
 const item=index[key] ||= {track:{}};
 const prev=item.track[skill]||{}, free=mark>=2, distinct=prev.day!==day;
 // Same-day retries never buy an extra spacing interval.
 const streak=free?(prev.streak||0)+Number(distinct||!prev.streak):0;
 const gap=[1,3,7,14,30,60][Math.min(5,Math.max(0,streak-1))];
 const due=day+gap;
 item.track[skill]={day,mark,streak,due,place,source};
 const expressive=['recall','say','teach','mistake','story','outside','role','quick'].includes(skill);
 if(free&&expressive){
   if(mark===3&&item.firstUse!=null&&day>item.firstUse&&place!==item.firstPlace)item.transfer=true;
   if(item.firstUse==null){item.firstUse=day;item.firstPlace=place}
 }
 const reach=free?skills[skill][1]:1;
 item.best=Math.max(item.best||0,reach);
 if(item.transfer&&item.best>=7)item.best=8;
 const list=state.masteryLog ||= [];
 list.unshift({id,key:c.key,en:c.en,skill,mark,place,day,source});
 if(list.length>240)list.length=240;
 return item;
}
export function planned(state,day=dayOf()){
 const rows=[];
 for(const [key,item] of Object.entries(state.mastery||{})){
  for(const [skill,last] of Object.entries(item.track)){
    if(last.due<=day)rows.push({key,skill,...last});
  }
 }
 return rows.sort((a,b)=>a.due-b.due||a.mark-b.mark);
}
export function equivalent(a,b){
 const norm=v=>String(v).normalize('NFC').toLowerCase().replace(/[’‘]/g,"'")
 .replace(/\b(i'm|it's|she's|he's|they're|we're|you're|don't|can't|isn't|aren't|won't|doesn't|where's|what's|that's|there's)\b/g,w=>({
 "i'm":"i am","it's":"it is","she's":"she is","he's":"he is","they're":"they are","we're":"we are","you're":"you are","don't":"do not","can't":"cannot","isn't":"is not","aren't":"are not","won't":"will not","doesn't":"does not","where's":"where is","what's":"what is","that's":"that is","there's":"there is"
 })[w]).replace(/[.,!?;:“”"]/g,' ').trim().replace(/\s+/g,' ');
 return !!norm(a)&&norm(a)===norm(b);
}
