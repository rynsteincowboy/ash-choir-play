/* ---------- v2.07: WebGL stage 5: the fighters as 3D models ----------
   Every fighter is a little jointed 3D figure, built from simple shapes and moved by code: hips, knees,
   shoulders and elbows bend to walk, swing, draw a bow, flinch and fall. Their clothes, armour, headgear and
   weapon come from what the fighter really has, so a mailed guard with a shield looks different from a
   hooded cutpurse with a dagger. They are lit by the same torches and sun as everything else and cast real shadows.
   The old drawing still supplies the coloured ring at each fighter's feet and the glows for spells, so those
   stay exactly as players know them. The hanged man keeps his drawing. */
const G3MK={man:1,bones:1,drowned:1,cult:1,golem:1,wolf:1,hound:1,bear:1};
function g3ModelsWant(){try{return localStorage.getItem('ash-models')!=='2d'}catch(e){return true}}
/* skin tones: chosen per fighter from their name, so each keeps theirs */
const G3SKIN=['#e8c09a','#d8a47c','#b8835a','#8d5a3a','#f0cfae'];
const G3ARM={mail:['#8d939a',.55,.45],plate:['#c0c5cc',.75,.3],leather:['#6e4a2a',0,.8],gambeson:['#c9b98e',0,.95],brig:['#5c3a28',.15,.7]};
/* the materials of one figure (its own, so it can flash when hit) */
function g3MM(M,c,o){const k=c+(o?JSON.stringify(o):'');if(M[k])return M[k];const m=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85,metalness:0,flatShading:true},o||{}));
 m.emissive=new THREE.Color(c).multiplyScalar(.17);m.userData.e0=m.emissive.clone();return M[k]=m}
function g3P(geo,m,x,y,z,sh){const o=new THREE.Mesh(geo,m);o.position.set(x||0,y||0,z||0);if(sh!==false){o.castShadow=true}return o}
const G3G={};function g3Geo(k,f){return G3G[k]||(G3G[k]=f())}
/* a limb: a pivot at the joint with a capsule hanging down from it */
function g3Limb(M,c,r,len,sh){const p=new THREE.Group(),T=THREE;const m=g3P(g3Geo('cap'+r+'_'+len,()=>new T.CapsuleGeometry(r,len,3,7)),g3MM(M,c),0,-len/2-r*.4,0,sh);p.add(m);p.userData.len=len+r*.8;return p}
function g3Weapon(M,wk,col){const T=THREE,g=new T.Group(),steel=g3MM(M,'#c8ccd2',{metalness:.8,roughness:.3}),wood=g3MM(M,'#6a4526'),dark=g3MM(M,'#2a2420');
 if(wk=='sword'||wk=='longsword'||wk=='dagger'){const L=wk=='longsword'?.4:wk=='dagger'?.13:.3;g.add(g3P(new T.BoxGeometry(.022,L,.008),steel,0,L/2+.05,0));
  g.add(g3P(new T.BoxGeometry(.11,.018,.022),g3MM(M,'#9a7a3a',{metalness:.6,roughness:.4}),0,.045,0));g.add(g3P(new T.CylinderGeometry(.014,.014,.08,6),dark,0,0,0,false))}
 else if(wk=='axe'){g.add(g3P(new T.CylinderGeometry(.014,.016,.42,6),wood,0,.14,0));const h=new T.Mesh(new T.CylinderGeometry(.09,.09,.014,10,1,false,0,Math.PI),steel);h.rotation.x=Math.PI/2;h.rotation.z=Math.PI/2;h.position.set(.02,.3,0);h.castShadow=true;g.add(h)}
 else if(wk=='mace'){g.add(g3P(new T.CylinderGeometry(.014,.016,.34,6),wood,0,.1,0));g.add(g3P(new T.IcosahedronGeometry(.055,0),steel,0,.29,0))}
 else if(wk=='spear'){g.add(g3P(new T.CylinderGeometry(.012,.013,.85,6),wood,0,.2,0));g.add(g3P(new T.ConeGeometry(.026,.1,6),steel,0,.67,0))}
 else if(wk=='bow'||wk=='warbow'){const R=wk=='warbow'?.3:.24,b=new T.Mesh(new T.TorusGeometry(R,.011,4,14,Math.PI*.9),wood);b.rotation.z=Math.PI/2+Math.PI*.05;b.castShadow=true;b.position.x=-R*.25;g.add(b);
  const s=new T.Mesh(new T.CylinderGeometry(.002,.002,R*1.95,3),g3MM(M,'#e8dcc0'));s.position.x=-R*.25-R*.02;g.add(s);g.userData.bow=1}
 else if(wk=='xbow'){g.add(g3P(new T.BoxGeometry(.04,.04,.34),wood,0,.02,.1));const a=new T.Mesh(new T.TorusGeometry(.16,.01,4,10,Math.PI*.7),dark);a.rotation.x=-Math.PI/2;a.rotation.z=Math.PI*.15+Math.PI;a.position.z=.24;g.add(a)}
 return g}
/* one person, skeleton, drowned man, cultist or bell golem */
function g3Human(u){const T=THREE,M={},root=new T.Group(),fig=new T.Group(),J={};root.add(fig);const k=u.k,f=u.f||'',boss=!!u.boss;
 const skin=k=='bones'?'#e2dac4':k=='drowned'?'#93ab9c':k=='golem'?'#9a7340':G3SKIN[(hashS(u.n||u.id)>>>0)%G3SKIN.length];
 const col=u.col||'#888',dk=shade(col,-.35),A=G3ARM[u.ar],tr=k=='drowned'?'#2e3e3a':u.side=='p'?'#3a2e24':'#2e2a22',bootC='#2a1c12';
 const thin=k=='bones',robe=k=='cult'||f=='wraith',bulky=k=='golem';
 const hipY=bulky?.3:.3,shY=bulky?.64:.59;
 /* hips and legs */
 const hips=new T.Group();hips.position.y=hipY;fig.add(hips);J.hips=hips;
 for(const sd of [-1,1]){const lg=g3Limb(M,thin?skin:tr,thin?.018:bulky?.06:.042,.11,!robe);lg.position.set(sd*.06*(bulky?1.4:1),0,0);hips.add(lg);
  const sn=g3Limb(M,thin?skin:tr,thin?.016:bulky?.055:.038,.1,!robe);sn.position.y=-lg.userData.len;lg.add(sn);
  if(!thin){const bt=g3P(new T.BoxGeometry(bulky?.12:.07,.05,bulky?.16:.12),g3MM(M,bootC),0,-sn.userData.len+.005,.02);sn.add(bt)}
  J[sd<0?'lLeg':'rLeg']=lg;J[sd<0?'lShin':'rShin']=sn;if(robe)lg.visible=false}
 /* body */
 const torso=new T.Group();torso.position.y=hipY;fig.add(torso);J.torso=torso;const tw=bulky?1.7:thin?.55:1;
 if(k=='golem'){const pts=[];for(let i=0;i<=8;i++){const t=i/8;pts.push(new T.Vector2(.07+.17*Math.pow(t,1.6)+.02*Math.sin(t*9),.55-t*.5))}
  const bell=new T.Mesh(new T.LatheGeometry(pts,14),g3MM(M,'#8a6a3a',{metalness:.7,roughness:.35}));bell.position.y=-.05;bell.castShadow=true;torso.add(bell);
  torso.add(g3P(new T.TorusGeometry(.2,.02,5,16),g3MM(M,'#5a4224',{metalness:.6,roughness:.5}),0,0,0));torso.children[torso.children.length-1].rotation.x=Math.PI/2}
 else if(thin){torso.add(g3P(new T.CylinderGeometry(.016,.016,.27,5),g3MM(M,skin),0,.14,0));for(let i=0;i<4;i++){const rb=new T.Mesh(new T.TorusGeometry(.06-i*.006,.01,4,10),g3MM(M,skin));rb.rotation.x=Math.PI/2;rb.position.y=.17+i*.035;rb.scale.z=.7;rb.castShadow=true;torso.add(rb)}
  torso.add(g3P(new T.TorusGeometry(.055,.014,4,10),g3MM(M,skin),0,.02,0));torso.children[torso.children.length-1].rotation.x=Math.PI/2}
 else{const tc=A&&!robe?A[0]:col,tm=A&&!robe?g3MM(M,tc,{metalness:A[1],roughness:A[2]}):g3MM(M,col);
  torso.add(g3P(new T.CylinderGeometry(.105*tw,.085*tw,.27,8),tm,0,.15,0));
  /* the tunic or robe below the belt */
  const sk=robe?new T.CylinderGeometry(.09,.17,.33,9,1,true):new T.CylinderGeometry(.088,.12,.15,9,1,true);const skm=g3MM(M,robe?col:(A&&u.ar!='plate'?col:dk),{side:T.DoubleSide});
  torso.add(g3P(sk,skm,0,robe?-.15:-.05,0));
  torso.add(g3P(new T.CylinderGeometry(.09*tw,.09*tw,.025,8),g3MM(M,'#3a2616'),0,.02,0));
  if(A&&!robe&&u.ar!='plate')torso.add(g3P(new T.CylinderGeometry(.1*tw+.004,.1*tw+.004,.04,8),g3MM(M,col),0,.27,0));
  if(k=='drowned')for(let i=0;i<4;i++){const w=g3P(new T.BoxGeometry(.02,.16+i*.03,.01),g3MM(M,'#3a5a3a'),-.06+i*.04,-.06,.085);w.rotation.z=(i-1.5)*.15;torso.add(w)}}
 /* cloak, hanging from the shoulders down the back */
 if(u.cloak||f=='brig'||f=='chief'||f=='cutpurse'||f=='knight'||f=='castellan'){const cc=f=='chief'?'#6e140c':f=='cutpurse'?'#1e1b18':f=='knight'||f=='castellan'?'#28304a':'#3a2e24';
  const cl=new T.Mesh(new T.CylinderGeometry(.11,.19,.5,10,1,true,Math.PI*.55,Math.PI*.9),g3MM(M,cc,{side:T.DoubleSide}));cl.position.set(0,.06,-.015);cl.castShadow=true;torso.add(cl);J.cloak=cl}
 /* head */
 const head=new T.Group();head.position.y=shY-hipY+.025;torso.add(head);J.head=head;const hr=bulky?.08:.1;
 if(k=='golem'){head.add(g3P(new T.SphereGeometry(.07,8,6),g3MM(M,'#6a5030',{metalness:.6,roughness:.4}),0,.06,0));const ey=g3P(new T.SphereGeometry(.018,6,4),new T.MeshBasicMaterial({color:'#ffb040'}),0,.065,.06,false);head.add(ey);J.eye=ey}
 else{head.add(g3P(new T.SphereGeometry(hr,10,8),g3MM(M,skin),0,.1,0));
  if(thin){for(const sd of [-1,1])head.add(g3P(new T.SphereGeometry(.02,5,4),new T.MeshBasicMaterial({color:f=='wight'||f=='wraith'?'#7fffd8':'#1a1410'}),sd*.032,.105,.072,false));head.add(g3P(new T.BoxGeometry(.07,.03,.06),g3MM(M,skin),0,.04,.02))}
  else{for(const sd of [-1,1])head.add(g3P(new T.SphereGeometry(.016,6,4),g3MM(M,'#1a1410'),sd*.036,.11,hr-.008,false));head.add(g3P(new T.BoxGeometry(.022,.035,.026),g3MM(M,skin),0,.085,hr+.004,false))}
  const hg=u.hg||(k=='cult'?'cowl':k=='man'&&u.side=='e'?'bhood':null),hc=u.hc||'#2a1c12';
  if(hg=='helm'){head.add(g3P(new T.SphereGeometry(hr+.012,10,6,0,Math.PI*2,0,Math.PI*.55),g3MM(M,'#9aa0a8',{metalness:.75,roughness:.35}),0,.1,0));head.add(g3P(new T.BoxGeometry(.012,.06,.012),g3MM(M,'#9aa0a8',{metalness:.75,roughness:.35}),0,.09,.09))}
  else if(hg=='hat'){head.add(g3P(new T.CylinderGeometry(.15,.15,.012,12),g3MM(M,'#3a3026'),0,.16,0));head.add(g3P(new T.CylinderGeometry(.06,.08,.08,10),g3MM(M,'#3a3026'),0,.2,0))}
  else if(hg=='cap'){head.add(g3P(new T.SphereGeometry(hr+.01,10,6,0,Math.PI*2,0,Math.PI*.38),g3MM(M,dk),0,.1,0))}
  else if(hg=='hood'||hg=='bhood'||hg=='dhood'||hg=='cowl'){const hcC=hg=='cowl'?(k=='cult'?shade(col,-.2):'#6a6a5a'):hg=='dhood'?'#24201c':hg=='bhood'?'#3a2e24':shade(col,-.15);
   const hd=new T.Mesh(new T.SphereGeometry(hr+.022,10,8,Math.PI*.15,Math.PI*1.7,0,Math.PI*.62),g3MM(M,hcC,{side:T.DoubleSide}));hd.rotation.y=Math.PI;hd.position.y=.1;hd.castShadow=true;head.add(hd);
   if(k=='cult'){const pt=g3P(new T.ConeGeometry(.06,.16,8),g3MM(M,hcC),0,.24,-.02);pt.rotation.x=-.3;head.add(pt)}
   head.add(g3P(new T.CylinderGeometry(.1,.12,.05,10,1,true),g3MM(M,hcC,{side:T.DoubleSide}),0,.0,0))}
  else if(!thin&&k!='drowned'||k=='drowned'){{const hm=g3P(new T.SphereGeometry(hr+.008,10,6,0,Math.PI*2,0,Math.PI*.4),g3MM(M,k=='drowned'?'#2a3a30':hc),0,.105,-.012);hm.rotation.x=-.35;head.add(hm)}}
  if(u.beard&&!thin){head.add(g3P(new T.SphereGeometry(.05,8,6,0,Math.PI*2,Math.PI*.45,Math.PI*.55),g3MM(M,u.hc||'#3a2a1a'),0,.075,.045))}
  if(f=='cantor'||f=='wight'){const cr=new T.Mesh(new T.CylinderGeometry(.075,.07,.04,8,1,true),g3MM(M,'#d8b040',{metalness:.8,roughness:.3,side:T.DoubleSide}));cr.position.y=.18;head.add(cr)}}
 /* arms */
 for(const sd of [-1,1]){const sl=thin?skin:A&&!robe?(u.ar=='plate'||u.ar=='mail'?A[0]:col):robe?col:col;
  const ua=g3Limb(M,sl,thin?.016:bulky?.055:.035,bulky?.15:.12);ua.position.set(sd*(.125*tw+(bulky?.03:0)),shY-hipY-.02,0);torso.add(ua);
  const fa=g3Limb(M,thin?skin:sl,thin?.014:bulky?.05:.031,bulky?.14:.11);fa.position.y=-ua.userData.len;ua.add(fa);
  const hd=g3P(new T.SphereGeometry(thin?.022:bulky?.06:.032,6,5),g3MM(M,bulky?'#6a5030':skin),0,-fa.userData.len,0);fa.add(hd);
  const hand=new T.Group();hand.position.y=-fa.userData.len;fa.add(hand);
  J[sd<0?'lArm':'rArm']=ua;J[sd<0?'lFore':'rFore']=fa;J[sd<0?'lHand':'rHand']=hand}
 /* weapon and shield */
 const wk=u.wk;const ranged=wk=='bow'||wk=='warbow'||wk=='xbow';
 if(wk&&wk!='none'){const w=g3Weapon(M,wk,col);if(wk=='bow'||wk=='warbow'){J.lHand.add(w);w.rotation.x=Math.PI/2}else{J.rHand.add(w);w.rotation.x=Math.PI/2;if(wk=='xbow')w.rotation.x=0}J.weap=w}
 if(SHIELDED(f)||f=='knight'||f=='warden'){const sh=new T.Group(),d=g3P(new T.CylinderGeometry(.14,.14,.02,14),g3MM(M,f=='guard'?'#2a3a6a':col)),b=g3P(new T.SphereGeometry(.035,8,6),g3MM(M,'#c0a050',{metalness:.7,roughness:.35}),0,.012,0);
  sh.add(d,b);d.rotation.x=0;sh.rotation.x=Math.PI/2;sh.rotation.z=0;sh.position.set(-.02,-.05,.05);J.lFore.add(sh);J.shield=sh}
 if(f=='wraith'){fig.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial){o.material.transparent=true;o.material.opacity=.72}})}
 const h={root,fig,J,M:Object.values(M),k,ranged,wk,quad:false};return h}
/* wolf, hound or bear */
function g3Quad(u){const T=THREE,M={},root=new T.Group(),fig=new T.Group(),J={};root.add(fig);const bear=u.k=='bear',hound=u.k=='hound',col=u.col||(bear?'#4a3424':hound?'#3a3532':'#6a6a68'),dk=shade(col,-.3);
 const L=bear?.17:.15,bodyR=bear?.15:.09,bodyL=bear?.32:.3;
 const body=new T.Group();body.position.y=L*2+bodyR*.6;fig.add(body);J.body=body;
 const tr=g3P(new T.CapsuleGeometry(bodyR,bodyL,4,10),g3MM(M,col),0,0,0);tr.rotation.x=Math.PI/2;body.add(tr);
 if(!bear)body.add(g3P(new T.SphereGeometry(bodyR*1.05,8,6),g3MM(M,shade(col,.08)),0,.02,bodyL*.35));
 const head=new T.Group();head.position.set(0,bodyR*.5,bodyL/2+bodyR*.7);body.add(head);J.head=head;
 head.add(g3P(new T.SphereGeometry(bear?.1:.075,8,6),g3MM(M,col),0,0,0));
 if(hound){const em=new T.MeshStandardMaterial({color:'#ff8a3a',emissive:'#ff5a10',emissiveIntensity:1.6,roughness:.5});for(const sx of[-1,1])head.add(g3P(new T.SphereGeometry(.018,6,4),em,sx*.038,.02,.06));
  const ridge=new T.MeshStandardMaterial({color:'#5a2a18',emissive:'#c83a10',emissiveIntensity:.55,roughness:.9});for(let i=0;i<5;i++){const c=g3P(new T.ConeGeometry(.022,.07,5),ridge,0,bodyR*.95,bodyL*.42-i*bodyL*.2);c.rotation.x=-.5;body.add(c)}}
 const sn=g3P(new T.CylinderGeometry(bear?.045:.03,bear?.06:.05,bear?.09:.12,7),g3MM(M,shade(col,.1)),0,-.02,bear?.1:.1);sn.rotation.x=Math.PI/2;head.add(sn);
 head.add(g3P(new T.SphereGeometry(.018,5,4),g3MM(M,'#141010'),0,-.01,bear?.15:.165,false));
 for(const sd of [-1,1]){const e=g3P(bear?new T.SphereGeometry(.03,6,4):new T.ConeGeometry(.028,.07,5),g3MM(M,dk),sd*.05,bear?.08:.085,-.01);if(!bear)e.rotation.z=-sd*.25;head.add(e);
  head.add(g3P(new T.SphereGeometry(.012,5,4),new T.MeshBasicMaterial({color:u.side=='e'?'#ffcc40':'#202020'}),sd*.038,.025,.06,false))}
 if(!bear){const tl=new T.Group();tl.position.set(0,.03,-bodyL/2-bodyR*.6);body.add(tl);const tm=g3P(new T.CapsuleGeometry(.025,.16,3,6),g3MM(M,dk),0,0,-.09);tm.rotation.x=Math.PI/2+.5;tl.add(tm);J.tail=tl}
 let i=0;for(const fz of [1,-1])for(const sd of [-1,1]){const lg=g3Limb(M,i<2?col:dk,bear?.045:.028,L*.75);lg.position.set(sd*bodyR*.7,-bodyR*.3,fz*bodyL*.42);body.add(lg);
  const sh=g3Limb(M,dk,bear?.04:.024,L*.7);sh.position.y=-lg.userData.len;lg.add(sh);J['l'+i]=lg;J['s'+i]=sh;i++}
 return {root,fig,J,M:Object.values(M),k:u.k,quad:true}}
/* make or fetch the figure for a fighter */
function g3Model(u){const e=G3.units.get(u);if(!e)return null;if(e.mdl!==undefined)return e.mdl;
 if(!G3MK[u.k]||!g3ModelsWant()){e.mdl=null;return null}
 try{const h=QUAD(u)?g3Quad(u):g3Human(u);G3.scene.add(h.root);const ly=u.side=='e'?2:1;h.root.traverse(o=>{if(o.isMesh&&o.castShadow!==false)o.receiveShadow=false;if(o.isMesh)o.layers.enable(ly)});e.mdl=h;e.body.visible=false;e.yaw=null}catch(err){console.error(err);e.mdl=null}
 return e.mdl}
const g3E=x=>x*x*(3-2*x);
/* pose the figure for this moment: walking, swinging, drawing a bow, flinching, cheering, lying dead */
function g3Pose(u,h,zc,ts,dt){const J=h.J,t=ts/1000,mv=u.mvg&&!u.dead,ph=u.ph||0,sw=mv?Math.sin(ph):0,p=u.at>0?1-u.at/.28:0,hurt=u.hu>0?Math.min(1,u.hu/.18):0;
 const face=u.face||1,cheer=typeof cheering=='function'&&cheering(u),low=!u.dead&&u.max&&u.hp<u.max*.3&&!cheer;
 /* turn to face the way they are fighting, three-quarters towards the viewer */
 const yaw=face*(Math.PI/2-.5);const e=G3.units.get(u);e.yaw=e.yaw==null?yaw:e.yaw+(yaw-e.yaw)*Math.min(1,dt*10);h.fig.rotation.y=e.yaw;
 let lift=0;
 if(h.quad){const run=mv?1:0,a=.55*run;J.l0.rotation.x=sw*a;J.l3.rotation.x=sw*a;J.l1.rotation.x=-sw*a;J.l2.rotation.x=-sw*a;for(let i=0;i<4;i++)J['s'+i].rotation.x=-Math.max(0,Math.sin(ph+(i%3?Math.PI:0)))*.6*run;
  J.body.position.y=J.body.position.y;J.body.rotation.x=(mv?Math.sin(ph*2)*.04:Math.sin(t*1.6)*.015)-(p>0?Math.sin(p*Math.PI)*.25:0)+hurt*.2;
  J.head.rotation.x=p>0?-Math.sin(p*Math.PI)*.5:Math.sin(t*.9+u.y)*.05;if(J.tail)J.tail.rotation.y=Math.sin(t*(mv?9:3))*.35;
  h.fig.position.z=p>0?Math.sin(p*Math.PI)*.18:0;lift=mv?Math.abs(Math.sin(ph))*.02:0}
 else{const legA=mv?.65:0;J.lLeg.rotation.x=sw*legA;J.rLeg.rotation.x=-sw*legA;J.lShin.rotation.x=mv?Math.max(0,-Math.sin(ph))*.9:0;J.rShin.rotation.x=mv?Math.max(0,Math.sin(ph))*.9:0;
  lift=mv?Math.abs(Math.cos(ph))*.022:0;
  /* arms: walking swing, then the weapon on top */
  let la=mv?-sw*.45:.05,ra=mv?sw*.45:.05,lf=-.25,rf=-.3,lz=.12,rz=-.12;
  if(h.ranged){la=-1.35;lf=-.05;lz=.0;ra=-1.2;rf=-1.6;rz=0;if(p>0){const dr=p<.6?p/.6:1-(p-.6)/.4;rf=-1.6-.6*dr;ra=-1.25+.15*dr}}
  else if(h.wk&&h.wk!='none'){ra=mv?ra*.5-.3:-.35;rf=-.9;
   if(p>0){if(h.wk=='spear'){const k=p<.4?p/.4:p<.6?1:1-(p-.6)/.4;ra=-1.1-.4*k;rf=-.4+.4*k;h.fig.position.z=0;}
    else{const up=p<.35?g3E(p/.35):p<.6?1-g3E((p-.35)/.25)*1.6:-.6+g3E((p-.6)/.4)*.6;ra=-.35-2.4*up;rf=-.9+.5*up}}}
  if(J.shield){la=-.6;lf=-1.2;lz=.25}
  if(cheer){const hop=Math.max(0,Math.sin(t*3.2*Math.PI+u.y*1.7));lift+=hop*.08;ra=-2.8;rf=-.2;if(!J.shield&&!h.ranged){la=-2.6;lf=-.2}}
  J.lArm.rotation.set(la,0,lz);J.rArm.rotation.set(ra,0,rz);J.lFore.rotation.x=lf;J.rFore.rotation.x=rf;
  /* the body: breathing, leaning into a blow, recoiling when hit, hunched when badly hurt */
  const atk=p>0?Math.sin(p*Math.PI):0,br=Math.sin(t*1.9+u.x)*.012;
  J.torso.rotation.x=atk*.22-hurt*.32+(low?.28:0);J.torso.scale.set(1,1+br,1);J.head.rotation.x=-hurt*.3+(low?-.15:0)+(h.k=='bones'?Math.sin(t*2+u.y)*.06:0);
  if(J.cloak)J.cloak.rotation.x=-(mv?.25+Math.abs(sw)*.1:.04+Math.sin(t*1.3+u.x)*.03);
  if(J.eye)J.eye.scale.setScalar(.8+.3*Math.sin(t*4));
  h.fig.position.z=atk*.08;if(u.f=='wraith'){lift+=.06+Math.sin(t*1.7+u.x)*.03}}
 h.fig.position.y=lift;
 /* death: fall backwards and settle */
 if(u.dead){const d=g3E(Math.min(1,u.df==null?1:u.df));h.fig.rotation.z=0;
  if(h.quad){h.fig.rotation.z=face*d*Math.PI/2*.95;h.fig.position.y=d*.05}else{h.fig.rotation.x=-.2*(1-d);h.root.rotation.z=face*d*Math.PI/2*.94;h.fig.position.y=d*.03}}
 else{h.fig.rotation.x=h.quad?0:-.2;h.fig.rotation.z=0;h.root.rotation.z=0}
 /* flash when struck: white first, then red */
 const fl=u.hu>0&&!u.dead?(u.hu>.1?[1,.95,.85,.55]:[1,.25,.15,.45]):null;
 if(fl||h.fl){for(const m of h.M){if(!m.emissive)continue;if(fl)m.emissive.setRGB(fl[0]*fl[3],fl[1]*fl[3],fl[2]*fl[3]);else m.emissive.copy(m.userData.e0)}h.fl=!!fl}
 if(u.dead&&!h.dim){for(const m of h.M)if(m.color){m.color.multiplyScalar(.7)}h.dim=1}}
/* hook into the 3D layer's fighter drawing: the figure takes the place of the drawn body */
window.G3NOBODY=0;
for(const nm of ['human','wolf','bones','cultist','golem']){const f=window[nm];if(typeof f!='function')continue;window[nm]=function(g,u){if(window.G3NOBODY&&G3MK[u.k])return;return f.apply(this,arguments)}}
{const _du=g3DrawUnits;let lt=0;g3DrawUnits=function(us,s,sel,ts){const dt=Math.min(.1,Math.max(0,(ts-lt)/1000||0));lt=ts;
 for(const u of us){if(u.fled&&u.x<0)continue;g3Unit(u)}
 for(const [u,e] of G3.units)if(e.mdl&&(!us.includes(u)||(u.fled&&u.x<0))){G3.scene.remove(e.mdl.root);e.mdl=undefined}
 const want=g3ModelsWant();window.G3NOBODY=want?1:0;try{_du.apply(this,arguments)}finally{window.G3NOBODY=0}
 for(const u of us){const e=G3.units.get(u);if(!e)continue;const h=want?g3Model(u):null;if(!h)continue;
  const dk=(u.sc||1)*(typeof depthOf=='function'?depthOf(u):1),zc=dk*(s<32?1.85:s<45?1.6:1.38),Zc=u.y+.33*zc;
  h.root.visible=!(u.fled&&u.x<0);h.root.position.set(u.x,0,Zc);h.root.scale.setScalar(zc*(h.quad?(u.k=='bear'?1.2:1.1):s<32?1:1.15));
  try{g3Pose(u,h,zc,ts,dt)}catch(err){}}
 }}
/* a new fight builds a new scene: forget the old figures */
{const _b=g3Build;g3Build=function(){G3.units.forEach(e=>{if(e.mdl)G3.scene&&G3.scene.remove(e.mdl.root)});return _b.apply(this,arguments)}}
/* the drawn halo and the painted shadows are not needed under a figure that casts a real shadow */
/* the health bar sits above the figure's head, which stands taller than the old drawing */
{const _hb=hbar;hbar=function(g,u,s){if(typeof G3!='undefined'&&G3.on&&!u.dead&&G3MK[u.k]&&!QUAD(u)&&g3ModelsWant()){const z=s*(u.sc||1)*(s<32?1.85:s<45?1.6:1.38),by0=u.y*s-z*.56,up=Math.min(z*(s<32?.26:.36),Math.max(0,by0-4));g.save();g.translate(0,-up);try{return _hb.apply(this,arguments)}finally{g.restore()}}return _hb.apply(this,arguments)}}
/* Menu > Fighters: 3D models / drawings */
A.mdl=()=>{try{localStorage.setItem('ash-models',g3ModelsWant()?'2d':'3d')}catch(e){}G3.key='';g3MdlLabel();if(S.combat)draw(performance.now())};
function g3MdlLabel(){const b=$('hb-mdl');if(b)b.textContent='Fighters: '+(g3ModelsWant()?'3D models':'drawings')}
{const _m=g3MenuLabel;g3MenuLabel=function(){_m.apply(this,arguments);const c=$('hb-cam');if(c&&!$('hb-mdl')){const b=document.createElement('button');b.id='hb-mdl';b.dataset.a='mdl';b.className=c.className;c.after(b)}g3MdlLabel()}}
g3MenuLabel();

/* v2.11: a fighter hidden behind a pillar, a barrel or a bigger foe shows through it as a soft outline:
   companions in teal, foes in red. Only parts covered by something well in front of them show, so a
   fighter's own arm behind their body never does. */
const G3SIL_VS=`uniform float uK;void main(){vec4 w=modelMatrix*vec4(position,1.);w.y+=uK;w.z+=uK;gl_Position=projectionMatrix*viewMatrix*w;}`;
const G3SIL_FS=`uniform vec3 uC;uniform float uA;void main(){gl_FragColor=vec4(uC,uA);}`;
function g3SilMat(c,a){return new THREE.ShaderMaterial({vertexShader:G3SIL_VS,fragmentShader:G3SIL_FS,uniforms:{uK:{value:.3},uC:{value:new THREE.Color(c)},uA:{value:a}},transparent:true,depthTest:true,depthWrite:false,depthFunc:THREE.GreaterDepth})}
{const _r=g3Render;g3Render=function(){_r.apply(this,arguments);try{if(!g3ModelsWant()||!G3.scene)return;const R=G3.R,cam=G3.cam,sc=G3.scene;
 const M=G3.sil||(G3.sil=[g3SilMat('#7fe8d4',.5),g3SilMat('#ff6a55',.38)]);const ac=R.autoClear,om=sc.overrideMaterial,bg=sc.background,fg=sc.fog;R.autoClear=false;sc.background=null;sc.fog=null;const su=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const hid=[];for(const [u,e] of G3.units)if(e.mdl&&e.mdl.root.visible&&(u.dead||u.fled)){e.mdl.root.visible=false;hid.push(e.mdl.root)}
 for(const [ly,m] of [[1,M[0]],[2,M[1]]]){if(ly==2&&typeof G3Q!='undefined'&&G3Q.t<1)continue;cam.layers.set(ly);sc.overrideMaterial=m;R.render(sc,cam)}
 cam.layers.set(0);hid.forEach(r=>r.visible=true);R.shadowMap.autoUpdate=su;sc.overrideMaterial=om;sc.background=bg;sc.fog=fg;R.autoClear=ac}catch(e){console.error(e)}}}
/* v2.12: the dead go limp: arms fall to the sides and a bow or weapon lies along the body instead of sticking up */
{const _p=g3Pose;g3Pose=function(u,h,zc,ts,dt){const o=_p.apply(this,arguments);try{if(u.dead&&h&&h.J&&!h.quad){const J=h.J,k=Math.min(1,(u.df||0)*1.5);
 for(const [a,f] of [['lArm',.15],['rArm',-.15]])if(J[a])J[a].rotation.set(J[a].rotation.x*(1-k),J[a].rotation.y*(1-k),J[a].rotation.z*(1-k)+f*k);
 for(const a of ['lFore','rFore'])if(J[a])J[a].rotation.x*=1-k;
 if(J.weap){if(/bow/.test(u.wk||''))J.weap.visible=k<.5;else J.weap.rotation.x=J.weap.rotation.x*(1-k)}}}catch(e){}return o}}
