// Each pattern is drawn directly on the articulated block figure.
export const cuts=['Áo dài','Kimono','Hanbok','Sari','Áo choàng Andean','Kaftan','Áo thêu','Áo thủy thủ','Áo bóng chày','Yếm họa sĩ'];
export const moods=['Mắt sao','Mắt tim','Phồng má','Ngủ ngon','Rưng rưng','Quyết tâm','Cười mèo','Chu môi','Mê mẩn','Ngại ngùng','Cười rạng rỡ','Kính râm'];
export const styles=[
 ['Áo dài sen · Việt Nam',12,0,11,3,3,3,4],
 ['Áo dài lam · Việt Nam',12,12,3,2,2,0,5],
 ['Áo dài ngọc · Việt Nam',12,6,8,3,1,3,1],
 ['Kimono anh đào · Nhật',13,8,7,3,1,3,5],
 ['Kimono đêm · Nhật',13,12,6,3,2,0,4],
 ['Yukata mùa hè · Nhật',13,10,4,3,4,1,10],
 ['Hanbok · Hàn Quốc',14,11,0,3,1,3,13],
 ['Hanbok biển · Hàn Quốc',14,9,1,3,3,1,2],
 ['Sari nghệ · Ấn Độ',15,3,7,3,3,0,4],
 ['Sari tím · Ấn Độ',15,4,10,3,1,3,5],
 ['Poncho · Peru',16,7,3,2,2,0,9],
 ['Poncho núi cao · Bolivia',16,6,12,3,4,0,14],
 ['Kaftan · Maroc',17,12,3,3,3,0,1],
 ['Kaftan bạc hà · Maroc',17,10,6,3,2,0,11],
 ['Vyshyvanka · Ukraina',18,11,7,3,3,3,4],
 ['Áo thêu đêm · Ukraina',18,12,11,2,2,0,0],
 ['Thủy thủ đại dương',19,11,12,4,4,1,4],
 ['Thuyền trưởng',19,12,11,2,2,0,9],
 ['Hải âu mùa hè',19,8,1,1,1,3,2],
 ['Varsity đào',20,0,11,2,4,2,10],
 ['Bóng chày Tokyo',20,12,7,3,2,0,15],
 ['Đội Gấu Trúc',20,2,11,2,1,2,14],
 ['Họa sĩ nhí',21,3,1,2,4,1,6],
 ['Xưởng gốm',21,10,13,2,2,0,7],
 ['Vườn dâu',21,8,7,1,3,3,5],
 ['Skater kẹo nho',1,4,10,2,4,2,12],
 ['Cà phê sách',4,13,11,3,2,0,13],
 ['Idol ánh bạc',11,9,12,4,1,1,15],
 ['Pop đường phố',2,6,0,2,3,2,11]
].map(([name,top,shirt,trim,bottom,style,headwear,face],i)=>[name,{top,shirt,trim,bottom,style,headwear,face,kicks:i%6,pose:i%6,extra:i===26?1:i===25||i===28?2:0,bag:i===25?2:0}]);
export function tailor({top,body,arms,shirt,accent,white,ink,part,std}){
 const gold=std(0xffc348),rose=std(0xfe5676);
 const panel=(mat,x,y,z,w,h,d=.05,angle=0)=>part(body,'wall',mat,x,y,z,w,h,d).rotation.z=angle;
 const band=(mat,y,h=.14,w=1.2)=>panel(mat,0,y,0,w,h,.78);
 const bead=(mat,x,y,z,r)=>part(body,'sphere',mat,x,y,z,r,r,.032);
 function blossom(x,y,z,r){
  for(let j=0;j<5;j++)bead(white,x+Math.sin(j*1.257)*r,y+Math.cos(j*1.257)*r,z,r*.66);
  bead(gold,x,y,z+.025,r*.55);
 }
 function trim(left,right,mat=white){
  panel(mat,-.13,2.14,.356,.09,.82,.055,.65);
  panel(mat,.13,2.14,.374,.09,.82,.055,-.65);
  for(const arm of arms){
   part(arm,'wall',shirt,0,-.56,0,left,.84,right);
   part(arm,'wall',accent,0,-.91,0,left+.016,.09,right+.016);
  }
 }
 if(top===12){
  band(shirt,2.49,.16,.7);
  panel(accent,.26,2.27,.34,.04,.53,.03,.88);
  for(const s of [-1,1])panel(shirt,0,1.06,s*.39,1.10,1.25,.10);
  for(let j=0;j<3;j++){
   blossom(-.29+j*.13,.68+j*.22,.462,.074);bead(gold,.11+j*.13,2.42-j*.12,.372,.034);
  }
  blossom(-.28,2.19,.355,.103);
 }else if(top===13){
  trim(.68,.76);panel(shirt,0,1.02,0,1.27,1.2,.82);
  panel(accent,0,1.62,0,1.32,.36,.9);band(gold,1.62,.055,1.34);
  panel(gold,0,1.62,.463,1.34,.05);
  for(const s of [-1,1])panel(accent,s*.23,1.69,-.51,.52,.48,.29,.22*s);
  panel(white,.32,1,.43,.03,1.11);
  blossom(-.29,.8,.44,.13);blossom(-.04,1.11,.44,.08);
 }else if(top===14){
  trim(.55,.61);
  for(let i=0;i<9;i++)part(body,'cyl',accent,0,1.64-i*.13,0,.59+i*.053,.19,.46+i*.036);
  band(gold,1.84,.10);panel(rose,.11,1.52,.58,.14,.77,.06,.21);
  blossom(.19,1.84,.59,.11);
 }else if(top===15){
  panel(shirt,0,1.02,0,1.24,1.15,.81);
  for(let j=-2;j<=2;j++)panel(j%2?accent:shirt,j*.21,.95,.42,.16,.96);
  panel(accent,0,1.96,.45,.4,1.4,.08,-.76);panel(gold,-.13,2.07,.51,.045,1.32,.05,-.76);
  panel(accent,.41,1.55,-.44,.45,1.9,.15);
  band(gold,.51,.09,1.29);
 }else if(top===16){
  for(let i=0;i<6;i++)panel([shirt,accent,gold,shirt,accent,shirt][i],0,2.38-i*.16,0,1.32+i*.195,.19,.84);
  for(let j=-4;j<=4;j++)panel(white,j*.215,1.75,.43,.118,.118,.05,.785);
  for(let j=-5;j<=5;j++)panel(gold,j*.2,1.43,.39,.043,.21);
 }else if(top===17){
  trim(.61,.68,gold);panel(shirt,0,1.01,0,1.37,1.29,.84);
  for(const s of [-1,1])panel(gold,s*.078,1.28,.46,.045,1.78);
  for(let i=0;i<6;i++)bead(accent,0,.72+i*.23,.495,.07);
  panel(accent,0,.5,.45,1.39,.13);
 }else if(top===18){
  trim(.58,.61,accent);
  for(let i=0;i<5;i++){
   panel(accent,0,2.31-i*.161,.367,.13,.13,.05,.785);
   for(const s of [-1,1])panel(ink,s*.16,2.31-i*.161,.37,.066,.066,.04,.785);
  }
  band(accent,1.47);
 }else if(top===19){
  trim(.5,.52,accent);panel(rose,0,1.95,.422,.12,.52,.06,.1);
  panel(gold,0,2.12,.466,.18,.18,.08,.77);
  for(const y of [1.47,1.61])band(accent,y,.06);
 }else if(top===20){
  for(const arm of arms)part(arm,'wall',white,0,-.4,0,.51,.85,.54);
  band(accent,1.49);panel(white,0,1.99,.34,.055,.95);
  for(let i=0;i<4;i++)bead(gold,0,1.69+i*.19,.387,.039);
  panel(accent,-.29,2.19,.36,.29,.29,.05,.78);bead(white,-.29,2.19,.39,.085);
 }else{
  panel(accent,0,1.59,.39,1.02,1.14,.17);
  for(const s of [-1,1]){
   panel(accent,.35*s,2.27,.35,.15,.55);bead(gold,.35*s,2.11,.48,.067);
  }
  panel(white,0,1.42,.5,.62,.38);blossom(.05,1.47,.54,.072);
 }
}
export function kawaii(g,n){
 const ink='#302139',pink='#f66191',gold='#ffcb26';
 function oval(x,y,w,h,color){
  g.fillStyle=color;g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fill();
 }
 function curve(x,y,a,b,u,v,col=ink,width=7){
  g.beginPath();g.lineWidth=width;g.lineCap='round';g.strokeStyle=col;
  g.moveTo(x,y);g.quadraticCurveTo(a,b,u,v);g.stroke();
 }
 function star(x,y,r){
  g.fillStyle=gold;g.beginPath();
  for(let k=0;k<10;k++){const a=Math.PI*k/5,v=r*(k%2?.46:1);g.lineTo(x+v*Math.sin(a),y-v*Math.cos(a))}
  g.closePath();g.fill();
 }
 for(const d of [-1,1]){
  const x=128+d*41;
  oval(128+d*65,154,22,12,'#ff92a1');
  if(n===5){
   oval(x-10,111,14,15,pink);oval(x+10,111,14,15,pink);
   g.beginPath();g.moveTo(x-24,114);g.lineTo(x,145);g.lineTo(x+24,114);g.fill();
  }else if(n===7||n===13||n===14){
   curve(x-20,119,x,n===7?144:88,x+20,119,ink,10);
   if(n===13)for(let j=0;j<3;j++)curve(x-12+j*10,148,x+j*10-15,156,x-19+j*10,164,pink,4);
  }else if(n===12){
   g.beginPath();g.strokeStyle=ink;g.lineWidth=6;
   for(let j=0;j<100;j++){let a=j*.18;g.lineTo(x+j*.25*Math.cos(a),117+j*.25*Math.sin(a))}
   g.stroke();
  }else if(n===15){
   oval(x,118,35,27,ink);curve(x-12,105,x-18,114,x-20,119,'#74e5ff',6);curve(117,111,128,107,139,111);
  }else{
   oval(x,117,19,25,ink);
   if(n===4)star(x,117,18);
   else{oval(x+7,106,7,8,'white');oval(x-6,128,4,4,'white')}
   if(n===8){oval(x,147,12,18,'#45caff');oval(x+4,143,3,6,'white');curve(x-21,84,x-8*d,78,x+21,84-16*d)}
   if(n===9)curve(x-19,84+d*12,x,86,x+19,84-d*12,ink,10);
  }
 }
 if(n===6){curve(107,159,128,167,149,159);oval(82,160,9,15,pink);oval(174,160,9,15,pink)}
 else if(n===7||n===12)oval(128,164,12,15,ink);
 else if(n===8)curve(108,176,128,148,148,176);
 else if(n===10){curve(99,156,108,180,128,157);curve(128,157,144,180,157,156)}
 else if(n===11){curve(120,149,146,158,124,162);curve(124,162,146,174,120,178)}
 else if(n===14||n===4||n===5){oval(128,164,27,21,ink);oval(128,173,19,10,pink)}
 else curve(106,154,128,187,150,154);
}
