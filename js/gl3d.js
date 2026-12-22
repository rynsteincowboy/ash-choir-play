/* ---------- v2.03: WebGL stage 1: a real 3D battlefield (three.js) ----------
   A WebGL layer sits behind the battle canvas. It draws the ground, the obstacles as 3D models, and real
   lights with real shadows. The fighters are still the hand-drawn figures (new 3D models come in a later stage):
   each is drawn into its own little picture and stood upright in the 3D scene, so trees and pillars hide
   anyone behind them. Health bars, arrows, sparks and text stay on the 2D layer on top.

   The 3D view uses the same projection as the old drawing, so everything lines up: screen x = X,
   screen y = Z - Y (one unit of height rises one tile up the screen), depth = how far forward and up a point is.
   If WebGL is missing, or the player turns 3D off in the menu, the game draws exactly as before. */
const G3={on:false,ok:null,R:null,scene:null,cam:null,key:'',ob:[],units:new Map(),lights:[],decal:null,cv3:null,s:0,w:0,h:0,dpr:1};
const G3PHONE=()=>typeof TOUCH!='undefined'&&TOUCH;
/* on unless the player turned it off. Automated test browsers start with it off (they draw 3D very slowly, without a
   graphics card) unless a test turns it on with localStorage 'ash-gfx' = '3d'. */
function g3Want(){try{const v=localStorage.getItem('ash-gfx');return v?v!=='2d':!navigator.webdriver}catch(e){return true}}
function g3Avail(){if(G3.ok==null){try{const c=document.createElement('canvas');G3.ok=!!(window.THREE&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){G3.ok=false}}return G3.ok}
/* which battlefields are outdoors in daylight (sun and sky), and which are lit only by torches and glowing things */
const G3SUN={field:1,moor:1,snow:1,mill:1,walls:1};
function g3Renderer(){if(G3.R)return G3.R;const T=THREE;
 const R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});R.setClearColor(0x0b1716,1);
 R.outputColorSpace=T.SRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 R.domElement.id='cv3';R.domElement.setAttribute('aria-hidden','true');
 R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();G3.ok=false;G3.on=false;try{localStorage.setItem('ash-gfx-lost','1')}catch(_){}});
 G3.R=R;G3.cam=new T.OrthographicCamera();return R}
/* the oblique projection that matches the 2D drawing exactly (see the note at the top) */
function g3Proj(shx,shy){const M=new THREE.Matrix4(),D=H+12,m=G3.m||0,WW=W+2*m,HH=H+2*m,mp=G3.mpx||0;
 M.set(2/WW,0,0,-1+2*m/WW+2*shx/(G3.w+2*mp), 0,2/HH,-2/HH,1-2*m/HH-2*shy/(G3.h+2*mp), 0,-2/D,-2/D,1-4/D, 0,0,0,1);
 G3.cam.projectionMatrix.copy(M);G3.cam.projectionMatrixInverse.copy(M).invert()}
/* ---- obstacles as 3D models ---- */
const G3M={};function g3Mat(c,o){const k=c+JSON.stringify(o||{});return G3M[k]||(G3M[k]=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.9,metalness:0},o||{})))}
function g3Rock(r,sz,c){const T=THREE,geo=T.BufferGeometryUtils.mergeVertices(new T.IcosahedronGeometry(sz,2)),p=geo.attributes.position,ph=[r()*6,r()*6,r()*6];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=.86+.12*Math.sin(x*9+ph[0])*Math.cos(z*8+ph[1])+.06*Math.sin(y*14+ph[2]);p.setXYZ(i,x*f*1.15,Math.max(-sz*.15,y*f*.62),z*f)}geo.computeVertexNormals();const m=new T.Mesh(geo,g3Mat(c,{roughness:.95}));m.position.y=sz*.35;return m}
const G3OB={
 rock:(r)=>{const g=new THREE.Group();g.add(g3Rock(r,.36,'#86806f'));const b=g3Rock(r,.17,'#8a877c');b.position.set(.28,.1,.12);g.add(b);return g},
 tree:(r)=>{const T=THREE,g=new T.Group(),tr=new T.Mesh(new T.CylinderGeometry(.09,.15,1.3,7),g3Mat('#4a3420'));tr.position.y=.65;g.add(tr);
  for(let i=0;i<6;i++){const a=i*1.1+r(),rr=.18+r()*.22,b=new T.Mesh(new T.IcosahedronGeometry(.36+r()*.18,1),g3Mat(i%2?'#2e4a28':'#3a5a30',{flatShading:true}));b.position.set(Math.cos(a)*rr,1.45+r()*.45,Math.sin(a)*rr*.8);g.add(b)}return g},
 stone:(r)=>{const T=THREE,m=new T.Mesh(new T.BoxGeometry(.38,1.35,.26),g3Mat('#8a8a7e',{flatShading:true}));m.position.y=.62;m.rotation.set((r()-.5)*.1,(r()-.5)*.14,(r()-.5)*.14);const g=new T.Group();g.add(m);return g},
 pillar:(r)=>{const T=THREE,g=new T.Group(),c='#a8a294',sh=new T.Mesh(new T.CylinderGeometry(.24,.26,1.9,12),g3Mat(c));sh.position.y=1.05;g.add(sh);
  for(const [y,hh] of [[.08,.16],[2.05,.18]]){const b=new T.Mesh(new T.BoxGeometry(.66,hh,.66),g3Mat('#948e80'));b.position.y=y;g.add(b)}return g},
 grave:(r)=>{const T=THREE,g=new T.Group(),m=new T.Mesh(new T.SphereGeometry(.42,10,6,0,Math.PI*2,0,Math.PI/2),g3Mat('#4a4232'));m.scale.set(1,.35,.7);g.add(m);
  const st=new T.Mesh(new T.BoxGeometry(.34,.5,.1),g3Mat('#8a8676'));st.position.set(0,.3,-.2);st.rotation.z=(r()-.5)*.25;g.add(st);return g},
 barrel:(r)=>{const T=THREE,g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.24,.24,.62,14),g3Mat('#7a4e2c'));b.position.y=.31;g.add(b);
  for(const y of [.1,.52]){const h=new T.Mesh(new T.TorusGeometry(.245,.018,4,16),g3Mat('#3a3a3a',{metalness:.6,roughness:.5}));h.rotation.x=Math.PI/2;h.position.y=y;g.add(h)}return g},
 crate:(r)=>{const T=THREE,g=new T.Group(),b=new T.Mesh(new T.BoxGeometry(.6,.5,.5),g3Mat('#8a6438'));b.position.y=.25;b.rotation.y=(r()-.5)*.16;g.add(b);
  const e=new T.LineSegments(new T.EdgesGeometry(b.geometry),new T.LineBasicMaterial({color:'#4a3018'}));e.position.copy(b.position);e.rotation.copy(b.rotation);g.add(e);return g},
 sacks:(r)=>{const T=THREE,g=new T.Group();for(const [x,z,y] of [[-.2,0,.16],[.2,.05,.16],[0,-.05,.4]]){const m=new T.Mesh(new T.SphereGeometry(.22,10,8),g3Mat('#d8cfb8'));m.scale.set(1.1,.75,.9);m.position.set(x,y,z);g.add(m)}return g},
 cairn:(r)=>{const g=new THREE.Group();let y=0;for(let i=0;i<4;i++){const sz=.3-i*.06,m=g3Rock(r,sz,'#7a786e');m.position.y=y+sz*.3;y+=sz*.75;g.add(m)}return g},
 pew:(r)=>{const T=THREE,g=new T.Group(),s=new T.Mesh(new T.BoxGeometry(.9,.08,.3),g3Mat('#5a3a20'));s.position.y=.3;g.add(s);const b=new T.Mesh(new T.BoxGeometry(.9,.4,.06),g3Mat('#4a3018'));b.position.set(0,.5,-.14);g.add(b);
  for(const x of [-.4,.4]){const l=new T.Mesh(new T.BoxGeometry(.06,.3,.28),g3Mat('#3a2410'));l.position.set(x,.15,0);g.add(l)}return g}};
function g3Shadows(o){o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}})}
/* ---- set up the scene for a new fight (or after the window changes size) ---- */
function g3Build(C,w,h,dpr){const T=THREE,sc=new T.Scene();G3.scene=sc;G3.units.forEach(e=>{e.tex.dispose()});G3.units=new Map();
 /* the ground: the painted battlefield, now lit by real light. It does not write depth, so the fighters' little
    pictures (which reach a little below their feet) are never cut off by it. */
 window.G3BG=1;const bg=bgDraw(C,w,h,dpr);window.G3BG=0;
 const gt=new T.CanvasTexture(bg);gt.colorSpace=T.SRGBColorSpace;gt.anisotropy=4;
 const gm=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({map:gt,roughness:1,metalness:0,depthWrite:false}));
 gm.rotation.x=-Math.PI/2;gm.position.set(W/2,0,H/2);gm.receiveShadow=true;gm.renderOrder=-2;sc.add(gm);
 /* v2.06: with the tilted camera, the ground carries on past the edges of the battlefield, darker, out into the gloom */
 if(G3.m){const e=G3.m+1.5,geo=new T.PlaneGeometry(W+2*e,H+2*e,1,1),uv=geo.attributes.uv,ps=geo.attributes.position;
  for(let i=0;i<ps.count;i++){const X=W/2+ps.getX(i),Z=H/2-ps.getY(i);uv.setXY(i,X/W,1-Z/H)}
  const skm=new T.MeshStandardMaterial({map:gt,roughness:1,depthWrite:false});
  /* darker the further past the edge, smoothly, so there is no seam */
  skm.onBeforeCompile=sh=>{sh.uniforms.uWH={value:new T.Vector2(W,H)};sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vGW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvGW=(modelMatrix*vec4(position,1.)).xz;');
   sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vGW;uniform vec2 uWH;').replace('#include <map_fragment>','#include <map_fragment>\n{vec2 o=max(max(-vGW,vGW-uWH),0.);float d=length(o);diffuseColor.rgb*=1.-.62*smoothstep(0.,2.2,d);}')};
  const sk=new T.Mesh(geo,skm);sk.rotation.x=-Math.PI/2;sk.position.set(W/2,-.002,H/2);sk.receiveShadow=true;sk.renderOrder=-3;sc.add(sk)}
 /* a skirt of ground beyond the edges, so shadows never fall off into nothing */
 /* marks on the ground (footprints, dropped weapons, arrows stuck in the earth): drawn by the old code into their own layer */
 const dc=document.createElement('canvas');dc.width=bg.width;dc.height=bg.height;const dt=new T.CanvasTexture(dc);dt.colorSpace=T.SRGBColorSpace;
 const dm=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({map:dt,transparent:true,depthWrite:false,roughness:1}));
 dm.rotation.x=-Math.PI/2;dm.position.set(W/2,.004,H/2);dm.receiveShadow=true;dm.renderOrder=-1;sc.add(dm);G3.decal={cv:dc,ctx:dc.getContext('2d'),tex:dt,n:0};
 /* light */
 const sun=!!G3SUN[C.terr];G3.lights=[];
 /* v2.04: outdoors, each fight happens at a time of day (morning, noon or evening), and rain dims and greys the light */
 const rain=C.wx=='rain',tod=C.terr=='snow'?1:Math.floor(rng((C.seed||1)*31+7)()*3);G3.amb={sun,rain,tod};
 if(sun){const P=[{sky:'#ffe8cc',gr:'#4a4030',hs:1.25,c:'#ffc890',i:1.9,pos:[-7,5.5,-4]},{sky:'#dfe8ff',gr:'#4a4030',hs:1.25,c:'#fff0d8',i:1.7,pos:[-4,10,-6]},{sky:'#ffd2b0',gr:'#4a3a2c',hs:1.15,c:'#ff9a60',i:1.9,pos:[7,5,-4]}][tod];
  sc.add(new T.HemisphereLight(rain?'#b8c4d0':P.sky,P.gr,(C.terr=='snow'?1.5:P.hs)*(rain?1.05:1)));
  const d=new T.DirectionalLight(rain?'#c8d0dc':P.c,(C.terr=='snow'?1.3:P.i)*(rain?.45:1));d.position.set(W/2+P.pos[0],P.pos[1],H/2+P.pos[2]);d.target.position.set(W/2,0,H/2);sc.add(d.target);
  d.castShadow=G3Q.t>0;const sm=G3PHONE()||G3Q.t<2?1024:2048;d.shadow.mapSize.set(sm,sm);Object.assign(d.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40});d.shadow.bias=-.0005;d.shadow.normalBias=.02;d.shadow.radius=3;sc.add(d)}
 else{sc.add(new T.HemisphereLight('#8090b0','#302418',.95));sc.add(new T.AmbientLight('#ffffff',.35))}
 /* a soft light from where the player sits, so the sides of things facing you are never pitch black */
 {const f=new T.DirectionalLight(sun?'#fff4e0':'#c8d0e0',sun?.35:.55);f.position.set(W/2,7,H+9);f.target.position.set(W/2,0,H/2);sc.add(f.target,f)}
 const L=(LIT[C.terr]||[]).map(([x,y,c,r,f])=>({x:x*W,z:y*H+.25,c,r,f}));let shad=0;const maxS=G3Q.t<1?0:G3PHONE()||G3Q.t<2?1:2;
 for(const l of L.sort((a,b)=>b.r-a.r)){const p=new T.PointLight(l.c,(sun?6:10)*l.r,l.r*3.4,1.6);p.position.set(l.x,2.1,l.z);
  if(shad<maxS){p.castShadow=true;p.shadow.mapSize.set(512,512);p.shadow.bias=-.004;p.shadow.radius=4;shad++}sc.add(p);G3.lights.push({p,l,base:p.intensity})}
 /* obstacles */
 G3.ob=[];const r=rng((C.seed||1)*13+5);for(const o of C.ob||[]){const f=G3OB[o.k];if(!f)continue;const m=f(r);g3Shadows(m);m.position.set(o.x,0,o.y+.3);if(/rock|tree|sacks|cairn|grave/.test(o.k))m.rotation.y+=(r()-.5)*1.2;sc.add(m);G3.ob.push(m)}
 /* soft contact shadows under every obstacle, so nothing floats */
 {const ac=document.createElement('canvas');ac.width=ac.height=64;const ag=ac.getContext('2d'),rg=ag.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,'rgba(0,0,0,.55)');rg.addColorStop(1,'rgba(0,0,0,0)');ag.fillStyle=rg;ag.fillRect(0,0,64,64);
  const at=new T.CanvasTexture(ac),am=new T.MeshBasicMaterial({map:at,transparent:true,depthWrite:false});
  for(const o of C.ob||[]){const m=new T.Mesh(new T.PlaneGeometry(1,1),am);m.rotation.x=-Math.PI/2;const r0=(o.r||.35)*(o.tall?2.4:2.8);m.scale.set(r0,r0*.85,1);m.position.set(o.x,.006,o.y+.3);m.renderOrder=-1;sc.add(m)}}
 /* a pool of lights for flashes: fire flasks, prayers, the rally horn, sparks off armour. Always there (dark when unused),
    because adding and removing lights makes the graphics card rebuild its programs and stutter. */
 G3.fl=[];for(let i=0;i<4;i++){const p=new T.PointLight('#ffb050',0,5,1.6);p.position.set(-5,1,-5);sc.add(p);G3.fl.push(p)}
 G3.w=w;G3.h=h;G3.dpr=dpr;try{g3FxBuild(C,w+2*(G3.mpx||0),h+2*(G3.mpx||0),dpr)}catch(e){console.error(e);G3.fx3=null}}
/* how a flash from an effect lights things: colour, strength, reach, height */
const G3FX={fire:['#ff9a40',26,4.5,.7],glow:['#fff0c8',10,3.2,.9],ring:['#ffd27a',8,3.6,.6],spark:['#fff2d0',5,1.8,.9],smoke:null,arrow:null,slash:null};
function g3Flashes(C){const live=[];for(const f of C.fx||[]){const d=G3FX[f.k];if(!d)continue;live.push({f,d})}
 live.sort((a,b)=>b.d[1]*b.f.t-a.d[1]*a.f.t);
 G3.fl.forEach((p,i)=>{const o=live[i];if(!o){p.intensity=0;return}const a=Math.max(0,o.f.t/o.f.m),k=o.f.k=='fire'?Math.sin(a*Math.PI)*(.85+.15*Math.random()):a;
  p.color.set(o.f.c&&o.f.k=='spark'?o.f.c:o.d[0]);p.intensity=o.d[1]*k;p.distance=o.d[2];p.position.set(o.f.x,o.d[3],o.f.y+.3)})}
/* fighters stand in the light around them: brighter and warmer near a torch, dim in the dark corners */
function g3Tint(u,Zc){const A=G3.amb||{};let r,g,b;if(A.sun){r=g=b=A.rain?.9:1;if(A.tod==0){g*=.97;b*=.92}if(A.tod==2){g*=.92;b*=.84}}else{r=.74;g=.76;b=.82}
 const add=(p,base)=>{if(!p.intensity)return;const dx=p.position.x-u.x,dz=p.position.z-Zc,d=Math.hypot(dx,dz),R=p.distance||6;if(d>=R)return;const f=Math.pow(1-d/R,1.6)*p.intensity/(base||12)*.55;r+=p.color.r*f;g+=p.color.g*f;b+=p.color.b*f};
 for(const L of G3.lights)add(L.p,A.sun?40:14);for(const p of G3.fl||[])add(p,14);
 const m=Math.max(r,g,b),k=m>1.25?1.25/m:1;return [r*k,g*k,b*k]}
/* a fighter: their hand-drawn picture on an upright card, plus an invisible body that casts their shadow */
const G3BOX={w:3.2,top:2.3,bot:1.0};
function g3Unit(u){let e=G3.units.get(u);if(e)return e;const T=THREE,cv=document.createElement('canvas'),tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
 const card=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,alphaTest:.02,toneMapped:false}));card.renderOrder=1;
 const inv=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),body=new T.Group(),torso=new T.Mesh(new T.CapsuleGeometry(.17,.62,4,10),inv),head=new T.Mesh(new T.SphereGeometry(.13,10,8),inv);
 torso.position.y=.5;head.position.y=1.02;body.add(torso,head);body.traverse(m=>{if(m.isMesh)m.castShadow=true});
 G3.scene.add(card,body);e={cv,ctx:cv.getContext('2d'),tex,card,body};G3.units.set(u,e);return e}
function g3DrawUnits(us,s,sel,ts){const dpr=G3.dpr,C=S.combat,seen=new Set();
 /* ground marks first: the old code draws them the first time any fighter is drawn each frame, so give it a
    stand-in that draws nothing itself, aimed at the ground layer */
 if(G3.decal){const d=G3.decal,busy=(C.fp&&C.fp.length)||(C.drops&&C.drops.length)||(C.gdec&&C.gdec.length)||(C.garrows&&C.garrows.length);
  d.f=(d.f||0)+1;if((busy||d.n)&&d.f%3==0){const g=d.ctx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,d.cv.width,d.cv.height);g.setTransform(dpr,0,0,dpr,0,0);
   try{sprite(g,{id:'g3ground',x:-99,y:-99,fled:1,dead:1,fx:{},side:'n',k:'man',hp:0,max:1},s,false,ts)}catch(e){}d.tex.needsUpdate=true;d.n=busy?1:0}}
 for(const u of us){if(u.fled&&u.x<0)continue;seen.add(u);const e=g3Unit(u),dk=(u.sc||1)*(typeof depthOf=='function'?depthOf(u):1),zc=dk*(s<32?1.85:s<45?1.6:1.38);
  const bw=G3BOX.w*dk,tp=G3BOX.top*dk,bt=G3BOX.bot*dk,pw=Math.max(8,Math.round(bw*s*dpr)),ph=Math.max(8,Math.round((tp+bt)*s*dpr));
  if(e.cv.width!=pw||e.cv.height!=ph){e.cv.width=pw;e.cv.height=ph;e.tex.dispose()}
  const g=e.ctx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,pw,ph);g.setTransform(dpr,0,0,dpr,0,0);g.translate(bw/2*s-u.x*s,tp*s-u.y*s);
  try{sprite(g,u,s,u===sel,ts)}catch(err){}e.tex.needsUpdate=true;
  const gOff=.33*zc,Zc=u.y+gOff;e.card.scale.set(bw,tp+bt,1);e.card.position.set(u.x,gOff+(tp-bt)/2,Zc);{const t=g3Tint(u,Zc);e.card.material.color.setRGB(t[0],t[1],t[2])}
  const lie=u.dead?Math.min(1,u.df||1):0;e.body.visible=lie<.6;e.body.position.set(u.x,0,Zc);e.body.scale.setScalar(dk*(QUAD(u)?.8:1));}
 for(const [u,e] of G3.units)if(!seen.has(u)){G3.scene.remove(e.card,e.body);e.tex.dispose();e.card.material.dispose();G3.units.delete(u)}}
/* each frame: decide whether 3D is on, keep the layer in place and the right size, draw */
function g3Pre(){const C=S.combat,cv=$('cv');G3.on=false;if(!C||!cv||!g3Want()||!g3Avail())return;
 let R;try{R=g3Renderer()}catch(e){G3.ok=false;return}
 if(R.domElement.parentElement!==cv.parentElement)cv.parentElement.insertBefore(R.domElement,cv);
 const w=cv.getBoundingClientRect().width||cv.clientWidth;if(!w)return;const h=w*H/W,dpr=Math.min(devicePixelRatio||1,G3PHONE()?1.5:2,G3Q.t>1?9:G3Q.t>0?1.25:1);
 const tl=g3CamWant(),m=tl?3:0;G3.m=m;G3.mpx=m*w/W;const key=[G3Q.t,tl,C.terr,C.wx||'',C.seed,(C.ob||[]).length,H,Math.round(w),dpr,C._g3id||(C._g3id=Math.random())].join('|');
 if(key!=G3.key){try{g3Build(C,w,h,dpr)}catch(e){console.error(e);G3.ok=false;return}G3.key=key;R.setPixelRatio(1);R.setSize(Math.round((w+2*G3.mpx)*dpr),Math.round((h+2*G3.mpx)*dpr),false)}
 /* sit exactly under the battle canvas (sizes in page units, so the page's own scaling is respected) */
 const mp=G3.m*cv.clientWidth/W,st=R.domElement.style,cw=(cv.clientWidth+2*mp)+'px',ch=(cv.clientHeight+2*mp)+'px',ct=(cv.offsetTop-mp)+'px',cl=(cv.offsetLeft-mp)+'px';G3.mcss=mp;if(st.width!=cw||st.height!=ch||st.top!=ct||st.left!=cl)Object.assign(st,{width:cw,height:ch,top:ct,left:cl});
 G3.s=w/W;G3.on=true;g3TiltApply(cv)}
function g3Post(ts){if(!G3.on)return;const C=S.combat,t=ts/1000;
 for(const L of G3.lights){L.p.intensity=L.base*(.88+.12*Math.sin(t*9+L.l.x)+.05*Math.sin(t*23+L.l.z))}
 if(G3.fl)g3Flashes(C);
 const sh=C.sh||0;g3Proj(sh?(Math.random()-.5)*sh*24:0,sh?(Math.random()-.5)*sh*24:0);
 if(G3.fx3)g3FxUpdate(C,t);
 try{g3Render()}catch(e){console.error(e);G3.ok=false;G3.on=false}}
{const _d=draw;draw=function(ts){g3Pre();if(!G3.on){if(G3.R&&G3.R.domElement.parentElement)G3.R.domElement.remove();g3TiltOff()}_d(ts);g3Post(ts)}}
{const _o=drawOb;drawOb=function(){if(G3.on)return;return _o.apply(this,arguments)}}
/* the menu switch: 3D graphics on or off (remembered on this computer) */
A.gfx=()=>{try{localStorage.setItem('ash-gfx',g3Want()?'2d':'3d')}catch(e){}G3.key='';g3MenuLabel();if(S.combat)draw(performance.now())};
function g3MenuLabel(){const b=$('hb-gfx');if(b){const on=g3Want()&&g3Avail();b.textContent=g3Avail()?`3D battle graphics: ${on?'on':'off'}`:'3D battle graphics: not available on this device';b.setAttribute('aria-pressed',on);b.disabled=!g3Avail()}}
{const sb=document.getElementById('hb-snd');if(sb&&!document.getElementById('hb-gfx')){sb.insertAdjacentHTML('afterend','<button id="hb-gfx" data-a="gfx" aria-pressed="true"></button>');g3MenuLabel()}}

/* ---------- v2.05: WebGL stage 3: glow, fog and particles ----------
   Torch flames, embers, fireflies and flashes glow: they are drawn into a second scene, blurred into a soft
   bloom (on computers; phones get the glow without the blur, which is costly) and added over the picture.
   Low fog drifts over the ground in misty places, under the fighters so they stay easy to see.
   Particles are drawn by the graphics card: each moves by a formula of time, so thousands cost almost nothing. */
const G3P_VS=`attribute vec4 aS;attribute vec4 aV;attribute vec4 aC;uniform float uT,uPx,uSz;uniform int uK;varying vec4 vC;
void main(){vec3 p;float a=1.,sz=aV.w;float ph=fract(uT*aS.w+aS.z);
 if(uK==0){p=vec3(aS.x+sin(uT*.3+aS.z*6.)*.4,.2+ph*2.2,aS.y+cos(uT*.25+aS.z*5.)*.3);a=sin(ph*3.1416);}
 else if(uK==1){p=vec3(aS.x+sin(uT*2.+aS.z*9.)*.15*ph+aV.x*ph,.15+ph*aV.y,aS.y+aV.z*ph);a=(1.-ph)*(.6+.4*sin(uT*14.+aS.z*20.));}
 else if(uK==2){p=vec3(aS.x+sin(uT*.8+aS.z*7.)*.35,3.2-ph*3.4,aS.y);a=smoothstep(0.,.1,ph)*smoothstep(1.,.85,ph);}
 else if(uK==3){p=vec3(aS.x+sin(uT*.5+aS.z*8.)*.8,.45+sin(uT*.9+aS.z*4.)*.3,aS.y+cos(uT*.4+aS.z*6.)*.6);a=pow(max(0.,sin(uT*aS.w*6.+aS.z*30.)),3.);}
 else{float age=uT-aS.w,life=aC.w;if(age<0.||age>life){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;vC=vec4(0.);return;}
  p=vec3(aS.x,aS.z,aS.y)+aV.xyz*age+vec3(0.,-4.,0.)*age*age*.5*aV.w;p.y=max(p.y,0.);a=1.-age/life;sz=.13+.1*fract(aS.w*97.);}
 vC=vec4(aC.rgb,a);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=max(1.,sz*uSz*uPx);}`;
const G3P_FS=`uniform float uI,uH;varying vec4 vC;void main(){vec2 d=gl_PointCoord-.5;float r=length(d);if(r>.5)discard;float f=mix(smoothstep(.5,0.,r),1.-smoothstep(.18,.5,r),uH);gl_FragColor=vec4(vC.rgb*uI,vC.a*f);
 #include <colorspace_fragment>
}`;
/* kinds: 0 dust motes drifting up, 1 embers rising from a fire, 2 snow falling, 3 fireflies and wisps, 4 bursts */
function g3Pts(n,k,fill,o){const T=THREE,g=new T.BufferGeometry(),S=new Float32Array(n*4),V=new Float32Array(n*4),Cc=new Float32Array(n*4);
 for(let i=0;i<n;i++)fill(i,S,V,Cc);g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));
 g.setAttribute('aS',new T.BufferAttribute(S,4));g.setAttribute('aV',new T.BufferAttribute(V,4));g.setAttribute('aC',new T.BufferAttribute(Cc,4));
 const m=new T.ShaderMaterial({vertexShader:G3P_VS,fragmentShader:G3P_FS,transparent:true,depthWrite:false,depthTest:false,
  blending:o.add===false?T.NormalBlending:T.AdditiveBlending,uniforms:{uT:{value:0},uPx:{value:40},uSz:{value:o.sz||1},uK:{value:k},uI:{value:o.i||1},uH:{value:o.h||0}}});
 const p=new T.Points(g,m);p.frustumCulled=false;p.renderOrder=6;return p}
function g3Col(c){const x=new THREE.Color(c);return [x.r,x.g,x.b]}
/* the soft round spot used for glows */
function g3Spot(){if(G3.spot)return G3.spot;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return G3.spot=new THREE.CanvasTexture(c)}
/* a tiling cloud picture for the fog */
function g3FogCv(){if(G3.fogC)return G3.fogC;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=rng(77);
 for(let i=0;i<70;i++){const x=r()*256,y=r()*256,R0=20+r()*60,al=(.12+r()*.1).toFixed(2);for(const dx of [-256,0,256])for(const dy of [-256,0,256]){const q=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,R0);q.addColorStop(0,'rgba(255,255,255,'+al+')');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x+dx-R0,y+dy-R0,R0*2,R0*2)}}
 return G3.fogC=c}
/* how misty each battlefield is, and the colour of its mist */
const G3FOG={barrow:[.38,'#a8d0c0'],tomb:[.4,'#a0b8b0'],moor:[.4,'#d8d0d8'],cave:[.35,'#90a8b0'],abbey:[.22,'#d0c8b8'],mill:[.4,'#d8e8e8'],nave:[.18,'#d0c8b8'],castle:[.12,'#d8ccb8'],snow:[.18,'#ffffff'],mine:[.25,'#b0a898'],alley:[.28,'#b8c0c0'],foundry:[.2,'#806050'],walls:[.18,'#d0d4d8'],field:[.12,'#e0ecd8']};
function g3FxBuild(C,w,h,dpr){const T=THREE,ph=G3PHONE(),gs=new T.Scene(),X={gs,pts:[],fog:[],glows:[]};
 if(G3.fx3){try{G3.fx3.cp&&G3.fx3.cp.dispose();G3.fx3.rt&&G3.fx3.rt.dispose()}catch(e){}}G3.fx3=X;const r=rng((C.seed||1)*57+3),A=G3.amb||{};
 /* fog: two slow layers drifting different ways, under the fighters */
 let fg=G3FOG[C.terr];if(fg&&C.terr=='field'&&A.tod==0)fg=[.42,'#f0e8d8'];if(fg&&A.rain)fg=[fg[0]+.12,fg[1]];
 if(fg)for(let i=0;i<(ph?1:2);i++){const tx=new T.CanvasTexture(g3FogCv());tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(W/7,H/7);
  const m=new T.MeshBasicMaterial({map:tx,color:fg[1],transparent:true,opacity:Math.min(.8,fg[0]*(i?.6:1)*1.1),depthWrite:false});
  const q=new T.Mesh(new T.PlaneGeometry(W+6,H+6),m);q.rotation.x=-Math.PI/2;q.position.set(W/2,.12+i*.18,H/2);q.renderOrder=-.5;G3.scene.add(q);X.fog.push({m,dx:(i?-.012:.018),dz:(i?.008:-.006)})}
 /* torch glow: a bright spot on each flame and a wide soft halo */
 const L=(LIT[C.terr]||[]);for(const [x,y,c,rad,f] of L){const col=new T.Color(c).multiply(new T.Color(1,.62,.36));
  for(const [sc,op,k] of f?[[.4,.62,1]]:[]){const sp=new T.Sprite(new T.SpriteMaterial({map:g3Spot(),color:col.clone().multiplyScalar(op),blending:T.AdditiveBlending,transparent:true,depthWrite:false,depthTest:false}));
   sp.scale.set(sc,sc,1);sp.position.set(x*W,.02,y*H-(k?.06:0));gs.add(sp);X.glows.push({sp,op,col,x})}}
 /* the particles that belong to this place */
 const n=k=>Math.round(k*(ph?.45:1)),add=(p,host)=>{(host||gs).add(p);X.pts.push(p)},flames=L.filter(l=>l[4]);
 if(flames.length&&!G3SUN[C.terr])add(g3Pts(n(14*flames.length),1,(i,S,V,Cc)=>{const l=flames[i%flames.length],c=g3Col(i%3?'#ffb050':'#ffe0a0');S.set([l[0]*W+(r()-.5)*.1,l[1]*H+.05,r(),.25+r()*.35],i*4);V.set([(r()-.5)*.5,1.2+r()*1.2,(r()-.5)*.2,.05+r()*.04],i*4);Cc.set([...c,1],i*4)},{i:2.2}));
 if(/foundry|mine/.test(C.terr))add(g3Pts(n(C.terr=='foundry'?120:50),1,(i,S,V,Cc)=>{S.set([r()*W,r()*H,r(),.12+r()*.2],i*4);V.set([(r()-.5)*.6,1.5+r()*2.2,(r()-.5)*.3,.04+r()*.04],i*4);Cc.set([...g3Col(r()<.5?'#ff8030':'#ffc060'),1],i*4)},{i:2}));
 if(/castle|nave|abbey|mill|alley|barrow|tomb|cave/.test(C.terr))add(g3Pts(n(70),0,(i,S,V,Cc)=>{S.set([r()*W,r()*H,r(),.03+r()*.04],i*4);V.set([0,0,0,.035+r()*.03],i*4);Cc.set([...g3Col(/barrow|tomb|cave/.test(C.terr)?'#a8e0d0':'#ffe8c0'),1],i*4)},{i:.55}));
 if(C.terr=='snow')add(g3Pts(n(260),2,(i,S,V,Cc)=>{S.set([r()*(W+2)-1,r()*(H+4)-1,r(),.08+r()*.1],i*4);V.set([0,0,0,.05+r()*.05],i*4);Cc.set([1,1,1,1],i*4)},{i:.95,add:false}),G3.scene);
 if((/field|moor/.test(C.terr)&&A.tod==2&&!A.rain)||/barrow|tomb/.test(C.terr))add(g3Pts(n(26),3,(i,S,V,Cc)=>{S.set([r()*W,r()*H,r(),.3+r()*.4],i*4);V.set([0,0,0,.08],i*4);Cc.set([...g3Col(/barrow|tomb/.test(C.terr)?'#80ffd8':'#d8ff70'),1],i*4)},{i:1.6}));
 /* bursts thrown out by fire flasks, sparks, prayers and the rally horn */
 const NB=ph?220:500;X.burst=g3Pts(NB,4,(i,S,V,Cc)=>{S.set([0,0,0,-99],i*4);Cc.set([0,0,0,1],i*4)},{i:1.1,h:1,add:false});X.nb=NB;X.bi=0;X.seen=new WeakSet();(C.fx||[]).forEach(f=>X.seen.add(f));gs.add(X.burst);X.pts.push(X.burst);
 /* the bloom: computers only */
 if(!ph&&T.UnrealBloomPass&&T.EffectComposer){const bw=Math.max(2,Math.round(w*dpr/2)),bh=Math.max(2,Math.round(h*dpr/2)),rt=new T.WebGLRenderTarget(bw,bh,{type:T.HalfFloatType});X.rt=rt;
  const cp=new T.EffectComposer(G3.R,rt);cp.renderToScreen=false;cp.setPixelRatio(1);cp.setSize(bw,bh);cp.addPass(new T.RenderPass(gs,G3.cam));cp.addPass(new T.UnrealBloomPass(new T.Vector2(bw,bh),.6,.4,.15));X.cp=cp;
  const qm=new T.ShaderMaterial({uniforms:{tB:{value:null}},vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'uniform sampler2D tB;varying vec2 vU;void main(){gl_FragColor=vec4(texture2D(tB,vU).rgb,1.);\n#include <colorspace_fragment>\n}',blending:T.AdditiveBlending,depthTest:false,depthWrite:false,transparent:true});
  X.qs=new T.Scene();const q=new T.Mesh(new T.PlaneGeometry(2,2),qm);q.frustumCulled=false;X.qs.add(q);X.qm=qm;X.qc=new T.Camera()}}
/* what each kind of flash throws out: how many, colours, speed outward, speed upward, how long, weight */
const G3BU={fire:[34,['#ff7a20','#ffb040','#ffe080'],1.6,2.6,1,1],spark:[9,['#fff2d0','#ffd080'],2.2,1.6,.35,.6],glow:[18,['#ffe0a8','#ffc860'],.5,1.4,.9,-.15],ring:[26,['#ffb048','#ffd890'],2.4,.5,.7,0]};
function g3FxUpdate(C,t){const X=G3.fx3,px=G3.w*G3.dpr/W;
 for(const p of X.pts){const u=p.material.uniforms;u.uT.value=t;u.uPx.value=px}
 for(const f of X.fog){f.m.map.offset.set((t*f.dx)%1,(t*f.dz)%1)}
 for(const o of X.glows){const fl=.86+.14*Math.sin(t*9+o.x*W)+.06*Math.sin(t*23+o.x);o.sp.material.color.copy(o.col).multiplyScalar(o.op*fl)}
 /* a new flash throws out a burst */
 const g=X.burst.geometry,S=g.attributes.aS,V=g.attributes.aV,Cc=g.attributes.aC;let ch=false;
 for(const f of C.fx||[]){if(X.seen.has(f))continue;X.seen.add(f);const d=G3BU[f.k];if(!d)continue;const n=Math.round(d[0]*(G3PHONE()?.6:1));
  for(let j=0;j<n;j++){const i=X.bi;X.bi=(X.bi+1)%X.nb;const a=Math.random()*6.283,sp=d[2]*(.35+Math.random()*.65),c=g3Col(d[1][j%d[1].length]);
   S.array.set([f.x,f.y+.3,f.k=='ring'?.05:.35,t+Math.random()*.05],i*4);V.array.set([Math.cos(a)*sp,d[3]*(.4+Math.random()*.6),Math.sin(a)*sp*.7,d[5]],i*4);Cc.array.set([...c,d[4]*(.6+Math.random()*.6)],i*4)}ch=true}
 if(ch){S.needsUpdate=V.needsUpdate=Cc.needsUpdate=true}}
function g3Render(){const R=G3.R,X=G3.fx3;R.autoClear=true;R.render(G3.scene,G3.cam);if(!X)return;R.autoClear=false;
 if(X.cp&&G3Q.t>1){const cc=G3.cc||(G3.cc=new THREE.Color());R.getClearColor(cc);const ca=R.getClearAlpha();R.setClearColor(0x000000,0);X.cp.render();R.setClearColor(cc,ca);R.setRenderTarget(null);X.qm.uniforms.tB.value=X.cp.readBuffer.texture;R.render(X.qs,X.qc)}
 R.render(X.gs,G3.cam);R.autoClear=true}

/* ---------- v2.06: WebGL stage 4: the tilted camera ----------
   The battlefield is seen at an angle, like a board on a table: the far side is smaller and the near side bigger.
   The 3D layer and the 2D layer on top of it (health bars, rings, arrows, words) are tilted together by exactly
   the same perspective, so they stay lined up. A tap is turned back through the same perspective to find the
   spot on the battlefield it touched. Menu > Camera switches between tilted and flat. */
const G3T={on:false,str:'',k:1,ty:0,th:0,P:1};
function g3CamWant(){try{return localStorage.getItem('ash-cam')!=='flat'}catch(e){return true}}
/* the battle canvas's own, untilted box on the page; the game measures the battlefield by it */
function g3Rect(cv){const p=cv.offsetParent||cv.parentElement,pr=HTMLElement.prototype.getBoundingClientRect.call(p),f=(pr.width/(p.offsetWidth||1))||1;
 return new DOMRect(pr.left+(cv.offsetLeft+p.clientLeft)*f,pr.top+(cv.offsetTop+p.clientTop)*f,cv.offsetWidth*f,cv.offsetHeight*f)}
function g3TiltApply(cv){if(!g3CamWant()){g3TiltOff();return}const ow=cv.offsetWidth,oh=cv.offsetHeight;if(!ow||!oh)return;
 const th=(G3PHONE()?15:20)*Math.PI/180,P=oh*2.4,a=(oh/2)*Math.sin(th)/P,k=1/(1+a),bot=(oh/2)*Math.cos(th),ty=oh/2-bot;
 const str=`translateY(${ty.toFixed(2)}px) perspective(${P.toFixed(1)}px) rotateX(${(th*180/Math.PI).toFixed(2)}deg) scale(${k.toFixed(4)})`;
 Object.assign(G3T,{on:true,k,ty,th,P,ow,oh});
 const o3=`${(ow/2+(G3.mcss||0)).toFixed(2)}px ${(oh/2+(G3.mcss||0)).toFixed(2)}px`;for(const [el,o] of [[cv,'50% 50%'],[G3.R&&G3.R.domElement,o3]]){if(el&&(el.style.transform!=str||el.style.transformOrigin!=o)){el.style.transform=str;el.style.transformOrigin=o}}
 if(!cv.hasOwnProperty('getBoundingClientRect'))cv.getBoundingClientRect=function(){return g3Rect(this)};
 const wr=cv.parentElement;if(wr&&!wr.classList.contains('tilt'))wr.classList.add('tilt')}
function g3TiltOff(){if(!G3T.on)return;G3T.on=false;const cv=$('cv');for(const el of [cv,G3.R&&G3.R.domElement])if(el)el.style.transform='';
 if(cv){delete cv.getBoundingClientRect;cv.parentElement&&cv.parentElement.classList.remove('tilt')}}
/* from a point on the tilted picture back to the battlefield underneath (page-unit offsets from the box's top left) */
function g3Untilt(lx,ly){const {k,ty,th,P,ow,oh}=G3T,X=lx-ow/2,Y=ly-oh/2-ty,y0=Y/(k*(Math.cos(th)+Y*Math.sin(th)/P)),w=1-k*y0*Math.sin(th)/P,x0=X*w/k;return [x0+ow/2,y0+oh/2]}
function g3Tilt(lx,ly){const {k,ty,th,P,ow,oh}=G3T,x=(lx-ow/2)*k,y=(ly-oh/2)*k,w=1-y*Math.sin(th)/P;return [x/w+ow/2,y*Math.cos(th)/w+oh/2+ty]}
/* taps and clicks on the battlefield: correct the point before the game reads it */
document.addEventListener('click',e=>{if(!G3T.on)return;const cv=e.target&&e.target.closest&&e.target.closest('#cv');if(!cv)return;
 const r=g3Rect(cv),f=r.width/G3T.ow,[x,y]=g3Untilt((e.clientX-r.left)/f,(e.clientY-r.top)/f);
 Object.defineProperty(e,'clientX',{value:r.left+x*f,configurable:true});Object.defineProperty(e,'clientY',{value:r.top+y*f,configurable:true})},true);
A.cam=()=>{try{localStorage.setItem('ash-cam',g3CamWant()?'flat':'tilt')}catch(e){}g3CamLabel();if(S.combat)draw(performance.now())};
function g3CamLabel(){const b=$('hb-cam');if(b)b.textContent='Battle camera: '+(g3CamWant()?'tilted':'flat')}
{const _m=g3MenuLabel;g3MenuLabel=function(){_m.apply(this,arguments);const g=$('hb-gfx');if(g&&!$('hb-cam')){const b=document.createElement('button');b.id='hb-cam';b.dataset.a='cam';b.className=g.className;g.after(b)}g3CamLabel()}}
g3MenuLabel();
