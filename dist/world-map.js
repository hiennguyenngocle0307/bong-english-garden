import {sanitizeJourney,regionOpen} from './world-journey.js?v=world-expansion-20261201-r1';
import {sanitizeAdventure} from './world-adventure-state.js?v=world-expansion-20261201-r1';
import {sanitizeTalks} from './world-talk-state.js';
export const worldSize={width:37,height:37};
export const worldSpawn={x:18,y:18};
export const worldBiomes=[
 {id:'city',en:'City',vi:'Thành phố',ground:['#d1dfdc','#cbdad6'],road:['#e2dedf','#d8d5d9'],wall:'#edc1d6',roof:'#a77dac'},
 {id:'country',en:'Countryside',vi:'Nông thôn',ground:['#c8dda7','#bed6a2'],road:['#efdcb8','#e8d2aa'],wall:'#f0c58c',roof:'#bd855e'},
 {id:'forest',en:'Forest',vi:'Khu rừng',ground:['#a8c8a6','#9cbea0'],road:['#dbc8a2','#d2bc99'],wall:'#bad3ae',roof:'#729b7e'},
 {id:'zoo',en:'Zoo',vi:'Sở thú',ground:['#d4dfb4','#c9d6a7'],road:['#e6d9be','#deceb1'],wall:'#f2cf9d',roof:'#b99b73'},
 {id:'park',en:'Fun Park',vi:'Công viên vui chơi',ground:['#bcded1','#b0d5ca'],road:['#f1d6dd','#e8cbd5'],wall:'#d1c0e6',roof:'#a187bf'},
 {id:'fashion',en:'Fashion City',vi:'Thành phố Thời Trang',ground:['#f1c9df','#e7bdda'],road:['#fff0d7','#f4e1d3'],wall:'#f4b7a1',roof:'#b67aa8'},
 {id:'beach',en:'Pearl Bay',vi:'Thành phố Biển Ngọc',ground:['#a9dce2','#9bd1dc'],road:['#f6e3bf','#ecd7b2'],wall:'#f1d097',roof:'#6faab8'}
];
const places={
 city:[['makeup','Beauty Salon','Tiệm trang điểm','2 Flower Street'],['nails','Nail Salon','Tiệm nail','4 Flower Street'],['hair','Hair Salon','Tiệm tóc','6 Flower Street'],['pets','Pet Shop','Tiệm thú cưng','8 Flower Street']],
 country:[['market','Farm Market','Chợ nông sản','1 Meadow Lane'],['farm','Vegetable Farm','Vườn rau','3 Meadow Lane'],['barn','Red Barn','Chuồng trại','5 Meadow Lane'],['farmhouse','Farmhouse','Nhà nông trại','7 Meadow Lane']],
 forest:[['forest_gate','Forest Gate','Cổng rừng','1 Pine Trail'],['river','River Bridge','Cầu qua suối','2 River Path'],['treehouse','Treehouse','Nhà trên cây','3 Oak Trail'],['picnic','Picnic Spot','Chỗ dã ngoại','4 Fern Path']],
 zoo:[['zoo_gate','Zoo Entrance','Cổng sở thú','1 Safari Road'],['lions','Lion Enclosure','Khu sư tử','2 Savanna Road'],['giraffes','Giraffe Lookout','Khu hươu cao cổ','3 Acacia Walk'],['penguins','Penguin Pool','Hồ chim cánh cụt','4 Penguin Way']],
 park:[['park_gate','Park Gate','Cổng công viên','1 Rainbow Avenue'],['playground','Playground','Sân chơi','2 Sunny Way'],['icecream','Ice Cream Cart','Xe kem','3 Picnic Lane'],['wheel','Ferris Wheel','Vòng quay','4 Star Avenue']],
 fashion:[['fabric_shop','Fabric Shop','Cửa hàng vải','1 Fashion Lane'],['tailor_shop','Tailor Studio','Tiệm may','3 Fashion Lane'],['fitting_room','Fitting Room','Phòng thử đồ','5 Fashion Lane'],['market_stall','Market Stall','Quầy hội chợ','7 Fashion Lane']],
 beach:[['harbor_gate','Pearl Bay Harbour','Cảng Biển Ngọc','1 Ocean Walk'],['lighthouse','Little Lighthouse','Hải đăng nhỏ','3 Ocean Walk'],['tide_pools','Tide Pools','Hồ thủy triều','5 Ocean Walk'],['beach_cleanup','Clean Beach Path','Lối dạo biển','7 Ocean Walk']]
};
export const worldRooms=worldBiomes.flatMap(b=>places[b.id].map(([id,en,vi,address],i)=>{const x=[11,22,11,22][i],y=[11,11,22,22][i];return {id,en,vi,address,biome:b.id,icon:id,x,y,w:4,h:3,colour:b.wall,roof:b.roof,description:'Hỏi và đáp ngay tại '+vi.toLocaleLowerCase('vi')+'.',door:{x:x+2,y:y+4}}}));
export const roomsForBiome=id=>worldRooms.filter(r=>r.biome===id);
export function worldWater(x,y,biome='city'){return biome==='forest'&&x>=5&&x<=7&&y>=5&&y<=31&&Math.abs(y-18)>1||biome==='beach'&&y>=32&&x>=3&&x<=34}
export function walkable(x,y,biome='city'){return Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&y>=0&&x<worldSize.width&&y<worldSize.height&&!worldWater(x,y,biome)&&!roomsForBiome(biome).some(r=>x>=r.x-.3&&x<=r.x+r.w-.7&&y>=r.y-.3&&y<=r.y+r.h-.7)}
export function worldPath(from,to,biome='city'){
 if(!walkable(from.x,from.y,biome)||!Number.isFinite(to.x)||!Number.isFinite(to.y))return [];
 const rounded={x:Math.round(from.x),y:Math.round(from.y)},goal={x:Math.round(to.x),y:Math.round(to.y)};
 if(!walkable(goal.x,goal.y,biome))return [];
 // A walker can stop between tiles beside a wall. Rejoin a reachable tile centre first.
 const clear=(a,b)=>{const n=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)*12));for(let i=0;i<=n;i++)if(!walkable(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,biome))return false;return true};
 const candidates=[];for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++){const p={x:rounded.x+dx,y:rounded.y+dy};if(walkable(p.x,p.y,biome)&&clear(from,p))candidates.push(p)}
 const start=candidates.sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y))[0];if(!start)return [];
 const key=p=>p.x+','+p.y,queue=[start],parents=new Map([[key(start),null]]);
 for(let i=0;i<queue.length;i++){const current=queue[i];if(key(current)===key(goal)){const route=[];let p=current;while(parents.get(key(p))){route.unshift(p);p=parents.get(key(p))}if(Math.hypot(start.x-from.x,start.y-from.y)>.04)route.unshift(start);return route}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const p={x:current.x+dx,y:current.y+dy};if(walkable(p.x,p.y,biome)&&!parents.has(key(p))){parents.set(key(p),current);queue.push(p)}}}
 return [];
}
export const nearbyRoom=(p,biome='city')=>roomsForBiome(biome).find(r=>Math.hypot(p.x-r.door.x,p.y-r.door.y)<1.55)||null;
export function sanitizeWorldState(raw={}){const journey=sanitizeJourney(raw.journey),biome=worldBiomes.some(b=>b.id===raw.biome)&&regionOpen(journey,raw.biome)?raw.biome:'city',p=raw.biome===biome?raw.position:null;return {biome,level:['starters','movers','flyers'].includes(raw.level)?raw.level:'starters',position:p&&walkable(Number(p.x),Number(p.y),biome)?{x:Number(p.x),y:Number(p.y)}:{...worldSpawn},visited:Array.isArray(raw.visited)?[...new Set(raw.visited.filter(id=>worldRooms.some(r=>r.id===id)))]:[],talks:sanitizeTalks(raw.talks),adventure:sanitizeAdventure(raw.adventure),journey}}
