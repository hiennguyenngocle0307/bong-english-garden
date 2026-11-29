// Original toy-block geometry. Canvas draws real extruded faces rather than a flat avatar image.
export function tint(hex,amount){const value=hex.replace('#','');return '#'+[0,2,4].map(i=>Math.max(0,Math.min(255,parseInt(value.slice(i,i+2),16)+amount)).toString(16).padStart(2,'0')).join('')}
export function block(paint,project,x,y,z,width,depth,height,colour){const corners=[[x-width/2,y-depth/2],[x+width/2,y-depth/2],[x+width/2,y+depth/2],[x-width/2,y+depth/2]],top=corners.map(([a,b])=>project(a,b,z+height)),base=corners.map(([a,b])=>project(a,b,z));const poly=(points,fill)=>{paint.beginPath();paint.moveTo(points[0].x,points[0].y);for(const p of points.slice(1))paint.lineTo(p.x,p.y);paint.closePath();paint.fillStyle=fill;paint.fill();paint.strokeStyle=tint(colour,-18);paint.lineWidth=.6;paint.stroke()};poly([top[1],top[2],base[2],base[1]],tint(colour,-19));poly([top[2],top[3],base[3],base[2]],colour);poly(top,tint(colour,23));return {top,base}}
export function drawBlockPrincess(paint,project,position,tile,{walking=false,time=0,colour='#e69abd',hair=null,crown=null,accessory='none'}={}){
 const {x,y}=position,cycle=walking?Math.sin(time/115):0,bob=walking?Math.abs(cycle)*tile*.028:0,p=(a,b,z)=>project(a,b,z+bob),cube=(xx,yy,z,w,d,h,c)=>block(paint,p,xx,yy,z,w,d,h,c),shade=project(x,y,0);paint.beginPath();paint.ellipse(shade.x,shade.y+3,tile*.36,tile*.14,0,0,Math.PI*2);paint.fillStyle='#4b68722d';paint.fill();
 if(accessory==='wings'){for(const side of [-1,1])cube(x+side*.55,y-.25,.75*tile,.65,.14,.65*tile,'#d4c5ee')}
 // Block shoes, alternating legs, a flared dress and articulated block arms.
 for(const side of [-1,1]){const step=cycle*side*.13;cube(x+side*.16,y+step,.07*tile,.18,.23,.30*tile,'#fff0dc');cube(x+side*.16,y+step+.035,0,.22,.32,.12*tile,'#a487bd')}
 cube(x,y,.33*tile,.77,.63,.34*tile,colour);cube(x,y,.66*tile,.51,.41,.38*tile,colour);cube(x,y,.97*tile,.37,.39,.08*tile,'#fff2f7');
 for(const side of [-1,1]){cube(x+side*.43,y-cycle*side*.13,.63*tile+cycle*side*.04*tile,.18,.23,.37*tile,'#ffe1c5');cube(x+side*.43,y-cycle*side*.13,.89*tile+cycle*side*.04*tile,.25,.26,.19*tile,tint(colour,18))}
 cube(x,y,1.02*tile,.18,.18,.11*tile,'#ffe1c5');cube(x,y-.10,1.07*tile,.72,.62,.59*tile,(hair||'#edc16c'));cube(x,y+.03,1.12*tile,.60,.53,.53*tile,'#ffe2c8');
 // Gold side locks, fringe, and a three-point crown with a jewel.
 cube(x-.36,y-.02,1.02*tile,.18,.60,.59*tile,(hair||'#eac06a'));cube(x+.35,y-.03,1.08*tile,.16,.56,.55*tile,(hair||'#e8b95d'));cube(x,y-.015,1.62*tile,.73,.64,.15*tile,(hair||'#f0c96f'));cube(x-.10,y+.30,1.48*tile,.47,.10,.17*tile,(hair||'#f0c96f'));
 cube(x,y-.02,1.77*tile,.52,.41,.10*tile,(crown||'#e6bf61'));for(const [offset,height] of [[-.19,.18],[0,.27],[.19,.18]])cube(x+offset,y-.02,1.84*tile,.12,.28,height*tile,(crown||'#f6d57b'));
 const face=[p(x-.27,y+.31,1.15*tile),p(x+.27,y+.31,1.15*tile),p(x+.27,y+.31,1.51*tile),p(x-.27,y+.31,1.51*tile)];paint.beginPath();paint.moveTo(face[0].x,face[0].y);for(const q of face.slice(1))paint.lineTo(q.x,q.y);paint.closePath();paint.fillStyle='#ffe3ca';paint.fill();
 const dot=(xx,yy,z,rx,ry,fill)=>{const q=p(xx,yy,z);paint.beginPath();paint.ellipse(q.x,q.y,rx,ry,0,0,Math.PI*2);paint.fillStyle=fill;paint.fill()};for(const offset of [-.14,.14]){dot(x+offset,y+.30,1.39*tile,tile*.036,tile*.049,'#64516d');dot(x+offset-.015,y+.305,1.415*tile,tile*.011,tile*.014,'#fff')}dot(x-.24,y+.30,1.27*tile,tile*.052,tile*.025,'#efa8ba');dot(x+.24,y+.30,1.27*tile,tile*.052,tile*.025,'#efa8ba');
 const mouth=p(x,y+.305,1.27*tile);paint.beginPath();paint.arc(mouth.x,mouth.y,tile*.04,0,Math.PI);paint.strokeStyle='#a96980';paint.lineWidth=1.6;paint.stroke();dot(x,y+.205,1.85*tile,tile*.035,tile*.04,'#b69bdf');
 if(accessory==='wand'){cube(x+.64,y+.16,.40*tile,.07,.07,.95*tile,'#c3a2d6');cube(x+.64,y+.16,1.35*tile,.25,.25,.26*tile,'#f3d68a')}
 return {height:tile*2.12,foot:shade,head:p(x,y,1.40*tile)};
}
