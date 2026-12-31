// Landmark scenery stays beyond the playable tiles. The quest map owns all hit targets.
export function addKingdomScenery(T, world, biome, {G, mesh, std, roundedBox}) {
  const palette = {
    city: [0xf0b8d0,0x795acf,0xaee7ef],
    country: [0xffc474,0xbb614f,0x92d178],
    forest: [0x60ad85,0x3c7869,0xc2ec9c],
    zoo: [0xf8cf87,0xc27750,0xb4d667],
    park: [0xeeb3ef,0x8271dc,0x60d6c0],
    fashion: [0xf9a3cb,0xb13f85,0xffd69c],
    beach: [0xfff3d0,0xff886b,0x68d6d8],
  };
  const [primary, accent, soft] = palette[biome];
  const materials = new Map();
  const paint = color => {
    if (!materials.has(color)) materials.set(color,std(color,{roughness:.72}));
    return materials.get(color);
  };
  const blocks = roundedBox(1,1,1,.16);
  const district = new T.Group();
  world.add(district);
  function add(parent, shape, color, x,y,z, w,h,d) {
    const item=mesh(shape,paint(color),x,y,z,w,h,d,false);
    parent.add(item);
    return item;
  }
  function booth(g,x,z) {
    add(g,blocks,primary,x,2.5,z,5,5,4.4);
    add(g,G.roof,accent,x,6,z,4.4,2.4,4.1);
    for(const dx of [-1.35,1.35]) {
      add(g,blocks,0xfff0bd,x+dx,3.3,z+2.2,1.2,1.45,.24);
      add(g,blocks,soft,x+dx,3.3,z+2.33,.88,1.08,.12);
    }
    add(g,blocks,accent,x,1.3,z+2.23,1.2,2.6,.2);
  }
  const motifs = {
    city(g) { booth(g,-3,0); booth(g,3,-1.2); },
    country(g) {
      add(g,G.cyl,0xf8deb4,0,3,0,2,6,2);
      add(g,G.cone,accent,0,7,0,2.5,2,2.5);
      for(let i=0;i<4;i++){
        const a=.45+i*Math.PI/2;
        add(g,blocks,accent,1.6*Math.sin(a),6+1.6*Math.cos(a),2.2,.5,3.2,.22).rotation.z=-a;
      }
      add(g,G.sphere,primary,0,6,2.3,.45,.45,.28);
    },
    forest(g) {
      add(g,G.cyl,0x846653,0,3,0,1.15,6,1.25);
      for(let i=0;i<7;i++) {
        const a=i*Math.PI*2/7;
        add(g,G.sphere,i%2?primary:accent,Math.cos(a)*2.1,5.5+i%3,Math.sin(a)*2.1,2.5,2.6,2.3);
      }
      add(g,blocks,0xffdb84,0,1.35,1.2,.85,1.8,.17);
    },
    zoo(g) {
      for(let i=0;i<5;i++) add(g,G.sphere,i%2?primary:accent,i*2.1-4.2,1+(i%3)*.8,-.5,2.3,2+(i%2)*.8,1.9);
      for(const x of [-3,3]) {
        add(g,G.cyl,0x987142,x,2,.6,.18,4,.18);
        add(g,G.sphere,soft,x,4,.6,2.6,.8,1.7);
      }
    },
    park(g) {
      for(const x of [-1.7,1.7])add(g,blocks,soft,x,2.8,.1,.35,5.6,.45).rotation.z=x*.16;
      add(g,G.torus,accent,0,6,0,3.6,3.6,2);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        add(g,blocks,i%2?soft:primary,3.6*Math.sin(a),6+3.6*Math.cos(a),.3,.9,1,.85);
      }
      add(g,G.sphere,0xffde88,0,6,.1,.6,.6,.48);
    },
    fashion(g) {
      for(const x of [-2.8,2.8]) {
        add(g,blocks,primary,x,2.25,0,4.6,4.5,3.6);
        add(g,blocks,0xffeade,x,2.1,1.85,3.05,2.8,.25);
        add(g,G.sphere,accent,x,4.65,.2,2.35,.75,1.85);
        for(let i=0;i<5;i++)add(g,blocks,i%2?accent:soft,x-1.6+i*.8,3.5,2,.81,.32,.72);
      }
    },
    beach(g) {
      add(g,G.cyl,primary,0,3.6,0,1.35,7.2,1.35);
      for(const y of [2.1,4.65])add(g,G.cyl,accent,0,y,0,1.37,.66,1.37);
      add(g,G.cyl,soft,0,7.12,0,1.65,.45,1.65);
      add(g,G.cyl,0xffd870,0,7.8,0,1.12,1.02,1.12);
      add(g,G.cone,accent,0,8.83,0,1.65,1.4,1.65);
    },
  };
  // Low, walk-over mosaic around the existing fountain. No pickup or collision.
  for(let i=0;i<24;i++) {
    const theta=i*Math.PI/12;
    const tile=add(district,blocks,i%3===0?soft:i%3===1?primary:0xffefd8,
      36+Math.sin(theta)*3.5,.065,34+Math.cos(theta)*3.5,.59,.075,.81);
    tile.rotation.y=theta;
  }
  // Face the two landmarks into the map. The familiar landmarks frame the initial camera view.
  for(const [x,z,yaw] of [[37,-9,0],[-9,37,Math.PI/2]]) {
    const landmark=new T.Group();
    landmark.position.set(x,0,z);
    landmark.rotation.y=yaw;
    add(landmark,G.sphere,soft,0,-.38,0,8.8,1.0,5.7);
    motifs[biome](landmark);
    district.add(landmark);
  }
}
