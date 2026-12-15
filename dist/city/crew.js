// Local playmates. No accounts, messaging or network requests.
export const crew=[
 ['sua','Sữa',{gender:'boy',top:5,shirt:1,style:2,hat:'hat_cap',trim:11,kicks:4,face:2}],
 ['dad','Ba Thắng',{gender:'boy',top:7,shirt:12,style:2,trim:7,bottom:3,extra:1,hair:1}],
 ['mom','Mẹ Hiền',{gender:'girl',top:8,shirt:4,style:3,trim:9,bottom:4,kicks:1,extra:1}],
 ['mai','Mai',{gender:'girl',top:3,shirt:0,style:4,trim:8,bottom:4,headwear:3,pose:1}],
 ['kai','Kai',{gender:'boy',top:6,shirt:7,trim:3,style:2,hair:2,skin:2,kicks:5}],
 ['lin','Linh',{gender:'girl',top:1,shirt:10,trim:6,style:1,hair:6,extra:2,bottom:2,pose:3}]
];
let saved={};
try{saved=JSON.parse(localStorage.getItem('city-crew-v1'))||{}}catch{}
export function outfit(id){
 const base=crew.find(c=>c[0]===id)[2];
 return {hair:0,skin:0,extra:0,face:0,headwear:0,bag:0,pose:0,kicks:0,bottom:0,hat:'none',...base,...saved[id]};
}
export const friend=id=>Boolean(saved[id]);
export const followers=()=>crew.filter(([id],i)=>i<3||friend(id));
export function dress(id,look){
 saved[id]={...look};
 try{localStorage.setItem('city-crew-v1',JSON.stringify(saved));return true}catch{return false}
}

// Classmates can join the travelling party only after meeting in town.
export const classmates=[null,'kai',null,'lin',null,'mai'];
