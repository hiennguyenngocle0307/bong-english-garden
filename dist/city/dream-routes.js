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
export function course(i,custom){
 const [icon,title,word,theme,road,tip]=lands[i];
 return {land:i,index:i,title,word,theme,road:custom||road,tip,icon};
}
export function decor(block,sign,i,finish){
 const white=0xfff7d9,gold=0xffbc30,red=0xee4864,blue=0x4fe4ff;
 for(let z=7,j=0;z<finish;z+=16,j++){
  const x=j%2?15:-18,c=[red,gold,blue,0x8856f1][j%4];
  const b=(y,w,h,d,col,k=0,dx=0,dz=0)=>block(x+dx,y,z+dz,w,h,d,col,k);
  b(-1,10,1.6,12,lands[i][6]);
  if(i===0){b(3,.28,7,.28,white);b(7,3,3,1,c,1);b(7,2,2,1.1,white,1);b(7,1,1,1.2,c,1)}
  if(i===1)for(let l=0;l<j%4+1;l++){
   b(1+l*2,6,2,5,[red,gold,blue][l%3]);for(const dx of [-2,0,2])b(2+l*2,.65,.6,.65,c,2,dx);
  }
  if(i===2)for(let k=-3;k<=3;k++){b(1,1.4,2,6,white,0,k*1.5);if(k%3)b(2.4,.82,1,3,0x1c163a,0,k*1.5-.6,1)}
  if(i===3){
   b(4,3,1.65,1.5,c,1);b(4,1.2,1.2,.45,c,0,3).rotation.z=.78;b(4.3,.35,.35,.35,0x28243c,1,-1.6,-1.2);
   for(let n=0;n<4;n++)b(5+n,.38,.38,.38,blue,1,-3+n%2);
  }
  if(i===4){b(2,3,1.8,2,0x68bf42,1);b(5,1.5,6,1.5,0x68bf42,0,2);b(8,2,1.2,1.5,0x9dda50,1,2);b(8,.25,.25,.25,0x36312f,1,2,-1.5);for(const dx of [-2,2])b(.8,1,2,1,0x68bf42,0,dx)}
  if(i===5||i===6&&j%2)for(let n=0;n<3;n++){
   b(1.4+n*2.5,6-n,2.5,5-n,red);b(2.7+n*2.5,8-n,.52,7-n,i===5?gold:0x178885);
   for(const dx of [-2,2])b(2+n*2.5,.5,.68,.5,gold,1,dx,-3+n*.5);
  }
  if(i===6&&!(j%2)){b(1,7,2,4,0xb25327);b(5,.2,9,.2,white);b(6,3,4,.2,gold,0,1.5)}
  if(i===7)for(const dx of [-3,0,3]){b(3,2.8,dx?6:10,4,blue,0,dx);b(dx?6:8,3,1,4,white,0,dx)}
  if(i===8){b(6,3,3,3,c,1);b(6,5,.24,5,gold,2).rotation.z=.4}
  if(i===9){b(4,3,8,3,0x8e78fb);b(9,4,3,4,0x503c99).rotation.z=.78;sign('★',x,5,z-1.7)}
 }
}
