import {placeDialogues} from './world-dialogues.js?v=world-expansion-20261201-r1';

export const teamMembers=[
  {id:'luna',name:'Luna',role:'Bạn tiên dẫn đường',en:'Let’s find a new friend!',vi:'Mình cùng gặp một người bạn mới nhé!',colour:'#ad93cf',kind:'fairy'},
  {id:'coco',name:'Coco',role:'Bạn mèo luyện nói',en:'Tell me one more thing!',vi:'Bông nói thêm một ý nữa nhé!',colour:'#e9b692',kind:'cat'},
  {id:'pip',name:'Pip',role:'Bạn thỏ gợi ý',en:'We can try together.',vi:'Mình cùng thử nhé.',colour:'#97c6bb',kind:'bunny'},
  {id:'bibi',name:'Bibi',role:'Bạn thỏ dẫn lối sở thú',en:'Let’s look after our animal friends.',vi:'Mình cùng chăm các bạn thú nhé!',colour:'#dea8c6',kind:'bunny'},
  {id:'rio',name:'Rio',role:'Bạn mèo tổ chức lễ hội',en:'Let’s build a party for everyone!',vi:'Mình cùng làm lễ hội cho mọi người nhé!',colour:'#96bdd9',kind:'cat'},
  {id:'mina',name:'Mina',role:'Bạn thỏ lập kế hoạch cửa tiệm',en:'Let’s plan a fair little shop!',vi:'Mình cùng lập kế hoạch tiệm nhỏ thật công bằng nhé!',colour:'#e8a7bd',kind:'bunny'},
  {id:'tiko',name:'Tiko',role:'Bạn rái cá quan sát biển',en:'Let’s explore the bay safely!',vi:'Mình cùng khám phá vịnh biển an toàn nhé!',colour:'#83c8bd',kind:'otter'},
];

export const worldGoods=[
  {id:'rose',slot:'dress',name:'Váy hồng hoa',value:'#e69abd',level:1,cost:0,icon:'✿'},
  {id:'mint',slot:'dress',name:'Váy bạc hà',value:'#8ccfbc',level:2,cost:40,icon:'✿'},
  {id:'lilac',slot:'dress',name:'Váy tím mộng mơ',value:'#b7a0de',level:3,cost:60,icon:'✿'},
  {id:'sky',slot:'dress',name:'Váy xanh trời',value:'#93c8e3',level:4,cost:80,icon:'✿'},
  {id:'coral',slot:'dress',name:'Váy san hô Biển Ngọc',value:'#ef927f',level:9,cost:115,icon:'✿'},
  {id:'starlight',slot:'dress',name:'Váy ánh sao trưởng nhóm',value:'#e9c36d',level:12,cost:150,icon:'✿'},
  {id:'sunset',slot:'dress',name:'Váy hoàng hôn',value:'#efb38e',level:6,cost:100,icon:'✿'},
  {id:'gold-hair',slot:'hair',name:'Tóc vàng',value:null,level:1,cost:0,icon:'🎀'},
  {id:'brown-hair',slot:'hair',name:'Tóc nâu hạt dẻ',value:'#a57c65',level:2,cost:30,icon:'🎀'},
  {id:'violet-hair',slot:'hair',name:'Tóc tím thần tiên',value:'#b5a0cf',level:5,cost:70,icon:'🎀'},
  {id:'gold-crown',slot:'crown',name:'Vương miện vàng',value:null,level:1,cost:0,icon:'♛'},
  {id:'silver-crown',slot:'crown',name:'Vương miện ánh trăng',value:'#bbcce0',level:3,cost:50,icon:'♛'},
  {id:'pink-crown',slot:'crown',name:'Vương miện hồng',value:'#e6a4c5',level:4,cost:65,icon:'♛'},
  {id:'plain',slot:'accessory',name:'Không phụ kiện',value:'none',level:1,cost:0,icon:'✧'},
  {id:'star-wand',slot:'accessory',name:'Đũa phép ngôi sao',value:'wand',level:5,cost:90,icon:'✧'},
  {id:'fairy-wings',slot:'accessory',name:'Cánh tiên',value:'wings',level:8,cost:120,icon:'🦋'},
  {id:'flower-sticker',slot:'gift',name:'Sticker hoa lấp lánh',value:'flower',level:1,cost:15,icon:'🌸'},
  {id:'cat-sticker',slot:'gift',name:'Sticker mèo đồng đội',value:'cat',level:1,cost:25,icon:'🐱'},
  {id:'rainbow-gift',slot:'gift',name:'Hộp quà cầu vồng',value:'rainbow',level:3,cost:75,icon:'🎁'},
  {id:'royal-sticker',slot:'gift',name:'Huy hiệu công chúa',value:'royal',level:6,cost:100,icon:'👑'},
  {id:'team-compass',slot:'team-gear',name:'La bàn sao cho đội',value:'compass',level:1,cost:30,icon:'🧭'},
  {id:'team-backpack',slot:'team-gear',name:'Ba lô thám hiểm',value:'backpack',level:2,cost:50,icon:'🎒'},
  {id:'team-water-bottle',slot:'team-gear',name:'Bình nước du hành',value:'bottle',level:2,cost:35,icon:'🫙'},
  {id:'team-telescope',slot:'team-gear',name:'Kính ngắm sao',value:'telescope',level:3,cost:65,icon:'🔭'},
  {id:'team-moon-boots',slot:'team-gear',name:'Ủng bước trên Mặt Trăng',value:'boots',level:4,cost:80,icon:'🥾'},
  {id:'team-shop-kit',slot:'team-gear',name:'Bộ dụng cụ mở tiệm',value:'shop-kit',level:9,cost:95,icon:'🧵'},
  {id:'team-shell-compass',slot:'team-gear',name:'La bàn vỏ sò',value:'shell-compass',level:12,cost:125,icon:'🐚'},
];

export const teamSkills=[
  {id:'guide',name:'Bạn dẫn đường',vi:'Gợi ý đường đi và bản đồ'},
  {id:'words',name:'Bạn nhớ từ',vi:'Nhắc từ và mẫu câu'},
  {id:'nature',name:'Bạn quan sát',vi:'Chia sẻ điều thú vị về thiên nhiên'},
  {id:'builder',name:'Bạn xây dựng',vi:'Cùng lập kế hoạch công trình'},
  {id:'cheer',name:'Bạn cổ vũ',vi:'Khích lệ thử lại và giúp nhau'},
];

const ids=Object.keys(placeDialogues),free=worldGoods.filter(g=>!g.cost).map(g=>g.id),defaults={dress:'rose',hair:'gold-hair',crown:'gold-crown',accessory:'plain'};
const safeText=(value,fallback,max)=>typeof value==='string'&&value.trim()?value.trim().slice(0,max):fallback;
export const defaultTeamProfile=t=>({name:t.name,role:t.role,skill:t.id==='luna'?'guide':t.id==='coco'?'words':t.id==='bibi'||t.id==='tiko'?'nature':t.id==='rio'||t.id==='mina'?'builder':'cheer',gear:null});

export function adventureTotals(a){
  const entries=Object.values(a.missions||{}),count=entries.reduce((n,r)=>n+r.count,0),xp=entries.length*30+(count-entries.length)*10,earned=entries.length*40+(count-entries.length)*10,spent=(a.purchases||[]).reduce((n,id)=>n+(worldGoods.find(g=>g.id===id)?.cost||0),0);
  return {xp,earned,coins:Math.max(0,earned-spent),level:1+Math.floor(xp/60),next:60-xp%60,completed:entries.length,count};
}

export function sanitizeAdventure(raw={}){
  raw=raw&&typeof raw==='object'?raw:{};
  const missions={};
  for(const id of ids){const r=raw.missions?.[id];if(r&&Number.isSafeInteger(r.round)&&r.round>=0&&r.round<=100000&&Number.isSafeInteger(r.count)&&r.count>0)missions[id]={round:r.round,count:Math.min(r.count,r.round+1)}}
  const wallHop=raw.wallHop&&typeof raw.wallHop==='object'?raw.wallHop:{};
  const a={missions,purchases:[],equipped:{...defaults},buddy:teamMembers.some(t=>t.id===raw.buddy)?raw.buddy:'luna',teamProfiles:{},wallHop:{cleared:Number.isInteger(wallHop.cleared)?Math.max(0,Math.min(5,wallHop.cleared)):0,stickers:Number.isInteger(wallHop.stickers)?Math.max(0,Math.min(5,wallHop.stickers)):0}};
  for(const id of Array.isArray(raw.purchases)?raw.purchases:[]){const g=worldGoods.find(g=>g.id===id),t=adventureTotals(a);if(g?.cost&&!a.purchases.includes(id)&&g.level<=t.level&&g.cost<=t.coins)a.purchases.push(id)}
  for(const slot of Object.keys(defaults)){const g=worldGoods.find(g=>g.id===raw.equipped?.[slot]&&g.slot===slot);if(g&&[...free,...a.purchases].includes(g.id))a.equipped[slot]=g.id}
  for(const member of teamMembers){
    const base=defaultTeamProfile(member),profile=raw.teamProfiles?.[member.id]||{},gear=worldGoods.find(g=>g.id===profile.gear&&g.slot==='team-gear'&&a.purchases.includes(g.id));
    a.teamProfiles[member.id]={name:safeText(profile.name,base.name,18),role:safeText(profile.role,base.role,34),skill:teamSkills.some(s=>s.id===profile.skill)?profile.skill:base.skill,gear:gear?.id||null};
  }
  return a;
}

export function awardMission(raw,id,record){const a=sanitizeAdventure(raw);if(!ids.includes(id)||record.cursor!==3||record.turns?.length!==3||!record.turns.every(t=>t.done)||a.missions[id]?.round>=record.round)return {state:a,awarded:false};const old=a.missions[id],first=!old;a.missions[id]={round:record.round,count:(old?.count||0)+1};return {state:a,awarded:true,first,coins:first?40:10,xp:first?30:10}}
export function buyWorldGood(raw,id){const a=sanitizeAdventure(raw),g=worldGoods.find(g=>g.id===id),t=adventureTotals(a);if(!g||!g.cost||a.purchases.includes(id)||g.level>t.level||g.cost>t.coins)return {state:a,bought:false};a.purchases.push(id);if(g.slot!=='gift'&&g.slot!=='team-gear')a.equipped[g.slot]=id;return {state:a,bought:true,good:g}}
export function equipWorldGood(raw,id){const a=sanitizeAdventure(raw),g=worldGoods.find(g=>g.id===id);if(g&&g.slot!=='gift'&&g.slot!=='team-gear'&&[...free,...a.purchases].includes(id))a.equipped[g.slot]=id;return a}
export function editTeamProfile(raw,id,{name,role,skill}={}){const a=sanitizeAdventure(raw),member=teamMembers.find(t=>t.id===id);if(!member)return a;const before=a.teamProfiles[id];a.teamProfiles[id]={...before,name:safeText(name,before.name,18),role:safeText(role,before.role,34),skill:teamSkills.some(s=>s.id===skill)?skill:before.skill};return a}
export function equipTeamGood(raw,id,goodId){const a=sanitizeAdventure(raw),member=teamMembers.find(t=>t.id===id),good=worldGoods.find(g=>g.id===goodId);if(member&&good?.slot==='team-gear'&&a.purchases.includes(good.id))a.teamProfiles[id]={...a.teamProfiles[id],gear:good.id};return a}
export function princessLook(a){return Object.fromEntries(Object.entries(a.equipped).map(([slot,id])=>[slot==='dress'?'colour':slot,worldGoods.find(g=>g.id===id)?.value]))}

export function buddySVG(id,profile={}){
  const t=teamMembers.find(t=>t.id===id)||teamMembers[0],gear=worldGoods.find(g=>g.id===profile.gear&&g.slot==='team-gear');
  const ears=t.kind==='bunny'?'<ellipse cx="35" cy="21" rx="9" ry="19" fill="#d5eae2"/><ellipse cx="65" cy="21" rx="9" ry="19" fill="#d5eae2"/>':t.kind==='cat'?'<path d="M18 40 22 9 45 30M57 28 80 9 83 43" fill="#e9b692" stroke="#b2826b" stroke-width="2"/>':t.kind==='otter'?'<circle cx="22" cy="31" r="13" fill="#c98d65"/><circle cx="78" cy="31" r="13" fill="#c98d65"/>':'<path d="M22 48Q-4 8 26 22L47 44M78 48Q104 8 74 22L53 44" fill="#d3c1ec"/>';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#f8f1ff"/>${ears}<ellipse cx="50" cy="57" rx="33" ry="29" fill="${t.colour}"/><ellipse cx="50" cy="66" rx="23" ry="16" fill="#fff2e7"/><ellipse cx="37" cy="54" rx="4" ry="6" fill="#66516f"/><ellipse cx="63" cy="54" rx="4" ry="6" fill="#66516f"/><path d="M43 68q7 8 14 0" fill="none" stroke="#9a6981" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="65" r="5" fill="#eeadbf"/><circle cx="73" cy="65" r="5" fill="#eeadbf"/>${t.kind==='fairy'?'<path d="m50 18 4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1z" fill="#f4d388"/>':''}${gear?`<circle cx="78" cy="77" r="14" fill="#fff" stroke="#dac9e5"/><text x="78" y="82" text-anchor="middle" font-size="15">${gear.icon}</text>`:''}</svg>`;
}
