import {loadThree} from './world-3d.js?v=kingdom-tour1';

// Illustrated, deliberately compressed distances. The lessons supply the real facts.
const objects = [
  [['sun',0xffbc50,1.05,0,0],['earth',0x71b6ee,.29,1.83,.28],['clay',0xf19972,.18,-1.62,-.22]],
  [['stone',0xaaa7ae,.58,-.95,-.1],['cloud',0xe8b77f,.82,.85,.17]],
  [['earth',0x619dff,.99,-.31,0],['stone',0xd4ced8,.34,1.39,.45]],
  [['clay',0xdf7153,1.06,0,0],['stone',0xd7b59c,.13,1.62,.55]],
  [['banded',0xe7ae79,1.16,-.09,0],['stone',0xd9c4aa,.2,1.54,-.38]],
  [['ringed',0xf0cb80,.88,0,0]],
  [['cloud',0x91e4dc,.76,-.95,.06],['cloud',0x6a89ef,.69,.91,-.14]],
  [['sun',0xffb967,.32,-1.31,.43],['sun',0xa7bcff,.29,-.34,-.48],['sun',0xffdd9b,.36,.56,.31],['sun',0xc5a9f5,.17,1.42,-.41]],
  [],
];

function texture(T, kind, color) {
  const canvas=document.createElement('canvas');
  canvas.width=256; canvas.height=128;
  const g=canvas.getContext('2d');
  if(!g)return null;
  const ink='#'+color.toString(16).padStart(6,'0');
  g.fillStyle=ink;g.fillRect(0,0,256,128);
  if(kind==='earth') {
    for(const [x,y,angle] of [[48,36,-.24],[83,77,.7],[142,35,-.19],[174,68,1.2],[208,88,-.1]]) {
      g.fillStyle=y%2?'#82bf78':'#93c98a';g.beginPath();g.ellipse(x,y,16+y%10,11+y%6,angle,0,Math.PI*2);g.fill();
      g.fillStyle='#edffff9a';g.beginPath();g.ellipse(x-9,y+13,11,4,.1,0,Math.PI*2);g.fill();
    }
  } else if(['cloud','banded','ringed','sun'].includes(kind)) {
    for(let i=0;i<15;i++){
      g.fillStyle=i%2?'#ffffff40':'#94435428';
      g.beginPath();g.moveTo(0,i*9);g.bezierCurveTo(86,i*9+12,172,i*9-12,256,i*9);
      g.lineTo(256,i*9+4);g.bezierCurveTo(172,i*9-8,86,i*9+16,0,i*9+4);g.fill();
    }
    if(kind==='banded'){g.fillStyle='#c57058';g.beginPath();g.ellipse(120,81,20,6,.06,0,Math.PI*2);g.fill();}
  } else for(let i=0;i<22;i++){
    const x=(i*41+13)%256,y=(i*71+3)%128;
    g.fillStyle='#6b374626';g.beginPath();g.ellipse(x,y,3+i%9,2+i%4,.45,0,Math.PI*2);g.fill();
  }
  const map=new T.CanvasTexture(canvas); map.encoding=T.sRGBEncoding;
  return map;
}

export async function mountOrbit(host,index) {
  if(!host || !window.WebGLRenderingContext) return null;
  await loadThree();
  if(!host.isConnected)return null;
  const T=window.THREE;
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  let renderer;
  try {renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});}
  catch {return null;}
  renderer.outputEncoding=T.sRGBEncoding;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.5));
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(34,1,.1,60);
  const set=new T.Group();
  scene.add(set,new T.HemisphereLight(0xfedcca,0x6774bd,.95));
  const key=new T.DirectionalLight(0xffeab8,1.75);
  key.position.set(-3,5,6);scene.add(key);
  camera.position.set(0,1.3,7);camera.lookAt(0,0,0);

  for(const [kind,color,size,x,y] of objects[index] || objects[0]){
    const map=texture(T,kind,color);
    const material=kind==='sun'
      ? new T.MeshBasicMaterial({color:map?0xffffff:color,map})
      : new T.MeshStandardMaterial({color:map?0xffffff:color,map,roughness:.82});
    const planet=new T.Mesh(new T.SphereGeometry(size,32,20),material);
    planet.position.set(x,y,0);planet.rotation.y=-.37;set.add(planet);
    if(kind==='ringed'){
      for(const [inner,outer,shade] of [[1.08,1.26,0xe1b284],[1.3,1.52,0xf2d9a2],[1.56,1.73,0xb18bbf]]){
        const ring=new T.Mesh(new T.RingGeometry(inner,outer,64),new T.MeshStandardMaterial({color:shade,side:T.DoubleSide,roughness:.75}));
        ring.rotation.x=1.16;ring.rotation.y=-.35;set.add(ring);
      }
    }
  }
  if(index===8) {
    const positions=[],colors=[];
    for(let i=0;i<360;i++){
      const r=.15 + 1.95*((i*37%367)/367),a=i%3*Math.PI*2/3+r*3.3+(i%11)*.055;
      positions.push(Math.cos(a)*r,Math.sin(a)*r*.72,Math.sin(i*5)*(.16-r*.045));
      colors.push(...(i%4===0?[.97,.67,.94]:[.76,.73,1]));
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    set.add(new T.Points(geo,new T.PointsMaterial({size:.085,vertexColors:true,transparent:true,opacity:.9})));
  }
  const draw=()=>renderer.render(scene,camera);
  const resize=()=>{
    const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);
    camera.aspect=w/h;camera.position.z=Math.max(6.6,7.3/camera.aspect);
    camera.lookAt(0,0,0);camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw();
  };
  function turn(amount){set.rotation.y+=amount;draw();}
  let drag=null;
  canvas.addEventListener('pointerdown',e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{
    if(drag===null)return;
    turn((e.clientX-drag)*.011);drag=e.clientX;
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>{drag=null;});
  host.prepend(canvas);
  resize();
  const observer=new ResizeObserver(resize);observer.observe(host);
  return {turn,dispose(){
    observer.disconnect();
    scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();});
    renderer.dispose();renderer.forceContextLoss();canvas.remove();
  }};
}
