export const lands=[
 ['🍭','Candy Kingdom','SWEET','🍬candy 🍒cherry 🧁cake 🍪cookie 🍯honey','JJLJRJ','Bật cao qua kẹo dẻo',0xa13276],
 ['🧱','Brick City','BUILD','🧱brick 🌉bridge 🪜ladder 🏠house 🚧road','WPWJW','Ghép nhịp cầu theo màu',0x295ab4],
 ['🎹','Keyboard World','MUSIC','🎵note 🥁drum 🎹piano 🎸guitar 🎻violin','PLCPR','Chọn phím để chơi nốt nhạc',0x432574],
 ['🧜‍♀️','Mermaid Ocean','WAVES','🐬dolphin 🦀crab 🐚shell 🐳whale 🐟fish','DJCDJL','Lặn, nhảy và đón cá heo',0x017b93],
 ['🦕','Dinosaur World','FOSSIL','🦕dinosaur 🦴bone 🪨rock 🌋volcano 🥚egg','DLJRWD','Luồn qua cổ khủng long',0x276541],
 ['🏯','Ancient China','SILK','🏮lantern 🐉dragon 🐼panda 🍵tea 🪭fan','PWLDWR','Leo cổng đèn lồng',0x973345],
 ['🐉','Việt Nam xưa','RICE','🌾rice 🥁drum 🪷lotus ⛵boat 🌊river','WJPLWR','Vượt thành cổ bên thuyền buồm',0x816131],
 ['❄️','Ice Kingdom','FROST','❄️snow 🧊ice 🐧penguin 🦭seal 🧣scarf','LCRWDR','Trượt sang làn băng',0x386fb2],
 ['🪐','Galaxy World','ORBIT','🌍earth ⭐star 🌙moon 🪐planet 🚀rocket','JJWLDW','Nhảy xa dưới trọng lực thấp',0x322375],
 ['🔮','Magic Academy','LIGHT','🌈rainbow 🪞mirror 💡bulb 🌞sun 🧲magnet','DPWJPCW','Ánh sáng và phép màu',0x653289]
];
export const dreamSkies = [
 ['#a984e8','#ffdde5','#fff1ce'], ['#5da6da','#c1edff','#e7ffe3'],
 ['#7772c4','#dcc8ff','#ffe6ee'], ['#52aace','#b3f1f0','#e5fff6'],
 ['#5cabc2','#bce8d4','#fff1ce'], ['#d6829d','#ffcfb6','#fff1c7'],
 ['#6b9fb1','#c6ecdf','#ffefbc'], ['#7d96df','#daf3ff','#f5eaff'],
 ['#292764','#514881','#9493d6'], ['#7565c8','#dcc5f6','#fff1cb']
];

export function course(i,custom){
 const [icon,title,word,theme,road,tip]=lands[i];
 return {land:i,index:i,title,word,theme,road:custom||road,tip,icon};
}
export function decor(block,sign,i,finish){
 const white=0xfff7d9,gold=0xffbc30,red=0xee4864,blue=0x4fe4ff;
 for(let z=7,j=0;z<finish;z+=16,j++){
  const x=j%2?15:-18,c=[red,gold,blue,0x8856f1][j%4];
  const b=(y,w,h,d,col,k=0,dx=0,dz=0)=>block(x+dx,y,z+dz,w,h,d,col,k);
  b(-1.2,4.76,1.42,5.06,0x776d95,1);
  b(-.65,10,1.24,11,lands[i][6],3);
  b(-.08,9.8,.28,10.8,i===8?0xbda4ee:0xffdeb1,3);
  for(const dx of [-3.8,3.8])b(.26,.65,.38,.65,j%2?blue:gold,1,dx,-3.8);
  if(i===0){
   b(2.7,.22,5.6,.22,white,2);
   b(6.3,2.55,2.55,.56,c,1);
   for(let n=0;n<25;n++){
    const angle=n*.44,radius=.12+n*.083;
    b(6.3+Math.sin(angle)*radius,.22,.22,.12,white,1,Math.cos(angle)*radius,-.53+radius*.026);
   }
   b(.9,1.55,.93,1.4,0xf8adcc,1,-2.8,2.9);
   b(1.52,1.52,.44,1.36,white,1,-2.8,2.9);
   b(1.99,.28,.29,.24,red,1,-2.8,2.9);
  }
  if(i===1)for(let l=0;l<j%3+2;l++){
   b(1+l*2,6,2,5,[red,gold,blue][l%3],3);for(const dx of [-2,0,2])b(2+l*2,.65,.6,.65,c,2,dx);
  }
  if(i===2)for(let k=-3;k<=3;k++){b(1,1.4,2,6,white,3,k*1.5);if(k%3)b(2.4,.82,1,3,0x1c163a,3,k*1.5-.6,1)}
  if(i===3){
   b(4,3,1.65,1.5,c,1);b(4,1.1,1.1,.35,c,3,3).rotation.z=.78;
   b(4.18,.75,1.1,.42,c,1,.36,-1.23).rotation.z=-.54;
   b(4.3,.35,.35,.35,0x28243c,1,-1.6,-1.2);
   for(let n=0;n<5;n++){
    const dx=-3.9+n*.49;
    b(.68+n%3*.18,.19,.63+n%3*.18,.25,n%2?0x8c63d2:0xf180aa,1,dx,-2.9).rotation.z=(n-2)*-.21;
   }
   b(.53,1.05,.48,.65,0xffe2a3,1,1.8,-2.9);
   for(let n=0;n<4;n++)b(5+n,.38,.38,.38,blue,1,-3+n%2);
  }
  if(i===4){
   const green=0x68bf42;
   b(2,2.9,1.54,1.66,green,1);b(5,1.52,5.1,1.5,green,3,2);
   b(7.9,1.5,1.07,1.4,0x9dda50,1,1.6);b(8.1,.23,.24,.22,0x36312f,1,1.3,-1.39);
   b(1.86,1.55,.45,.48,green,1,-2.8).rotation.z=-.24;
   for(const dx of [-1.8,1.6])for(const dz of [-.93,.93])
    b(.83,.64,1.6,.64,green,3,dx,dz);
   b(.76,.55,.71,.49,0xffead6,1,-2.9,-2.8);
   b(.58,.39,.56,.37,0xffd2ad,1,-3.7,-2.8);
  }
  if(i===5||i===6&&j%2)for(let n=0;n<3;n++){
   b(1.4+n*2.5,6-n,2.5,5-n,red);b(2.7+n*2.5,8-n,.52,7-n,i===5?gold:0x178885);
   for(const dx of [-2,2])b(2+n*2.5,.5,.68,.5,gold,1,dx,-3+n*.5);
  }
  if(i===6&&!(j%2)){b(1,7,2,4,0xb25327);b(5,.2,9,.2,white);b(6,3,4,.2,gold,0,1.5)}
  if(i===7)for(const dx of [-3,0,3]){
   const height=dx?5:7.4;
   b(height/2,2.6,height,3.4,dx<0?0x81d9ef:blue,3,dx);
   b(height,2.7,.52,3.5,white,3,dx);
   b(height-.46,.14,1.55,.21,0xd8fbff,1,dx-.64,-1.71);
  }
  if(i===8){b(6,3,3,3,c,1);b(6,5,.24,5,gold,2).rotation.z=.4}
  if(i===9){b(4,3,8,3,0x8e78fb);b(9,4,3,4,0x503c99).rotation.z=.78;sign('★',x,5,z-1.7)}
 }
}
