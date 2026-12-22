/* ---------- v2.08: WebGL stage 6: air and light over the towns, the map and the story pictures ----------
   A see-through 3D layer sits over the big picture on screen and fills it with moving air, drawn by the
   graphics card: chimney smoke and drifting pollen in town by day, fireflies, embers and low mist at night,
   cloud shadows and sea mist sliding over the map, dust turning in the light indoors and in story pictures.
   It never takes a click: everything underneath works exactly as before. Off when 3D graphics are off. */
const G3S={R:null,scene:null,cam:null,cv:null,host:null,key:'',pts:[],raf:0,t0:0};
const G3S_VS=`attribute vec4 aS;attribute vec4 aV;attribute vec4 aC;uniform float uT,uPx,uAsp;uniform int uK;varying vec4 vC;varying float vSoft;
void main(){vec2 p;float a=1.,sz=aV.w,ph=fract(uT*aS.w+aS.z);vSoft=0.;
 if(uK==0){p=vec2(aS.x+sin(uT*.21+aS.z*6.)*.03+ph*aV.x,aS.y+ph*aV.y+sin(uT*.33+aS.z*5.)*.015);a=sin(ph*3.1416);}
 else if(uK==1){p=vec2(aS.x+ph*aV.x+sin(uT*.8+aS.z*9.)*.012*ph,aS.y+ph*aV.y);a=sin(ph*3.1416)*(1.-ph*.4);sz=aV.w*(.4+ph*1.6);vSoft=1.;}
 else if(uK==2){p=vec2(aS.x+sin(uT*.5+aS.z*8.)*.05,aS.y+sin(uT*.7+aS.z*4.)*.03);a=pow(max(0.,sin(uT*aS.w*6.+aS.z*30.)),3.);}
 else{p=vec2(fract(aS.x+uT*aV.x)*1.6-.3,aS.y+sin(uT*.05+aS.z*6.)*.02);a=1.;vSoft=1.;}
 vC=vec4(aC.rgb,a*aC.a);gl_Position=vec4(p.x*2.-1.,p.y*2.-1.,0.,1.);gl_PointSize=max(1.,sz*uPx);}`;
const G3S_FS=`varying vec4 vC;varying float vSoft;void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;float f=vSoft>.5?pow(smoothstep(.5,0.,r),1.6):smoothstep(.5,.1,r);gl_FragColor=vec4(vC.rgb,vC.a*f);
 #include <colorspace_fragment>
}`;
function g3sPts(n,k,fill,add){const T=THREE,g=new T.BufferGeometry(),S=new Float32Array(n*4),V=new Float32Array(n*4),C=new Float32Array(n*4),r=Math.random;
 for(let i=0;i<n;i++)fill(i,S,V,C,r);g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aS',new T.BufferAttribute(S,4));g.setAttribute('aV',new T.BufferAttribute(V,4));g.setAttribute('aC',new T.BufferAttribute(C,4));
 const m=new T.ShaderMaterial({vertexShader:G3S_VS,fragmentShader:G3S_FS,transparent:true,depthTest:false,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,uniforms:{uT:{value:0},uPx:{value:400},uAsp:{value:1},uK:{value:k}}});
 const p=new T.Points(g,m);p.frustumCulled=false;return p}
/* which picture is on screen, and what moves in its air */
function g3sTarget(){const v=$('view');if(!v)return null;for(const sel of ['#twsvg','#iwsvg','#map','svg.scene']){const e=v.querySelector(sel);if(e&&e.getBoundingClientRect().width>180)return e}return null}
function g3sKind(el){if(el.id=='map')return 'map';if(el.id=='twsvg')return S.night?'night':'town';if(el.id=='iwsvg')return 'inside';return 'scene'}
function g3sBuild(kind){const T=THREE,sc=new T.Scene(),ph=G3PHONE(),n=k=>Math.round(k*(ph?.7:1)),add=p=>{sc.add(p);G3S.pts.push(p)};G3S.pts=[];
 const col=(c,a)=>{const x=new T.Color(c);return [x.r,x.g,x.b,a]};
 const tint=(typeof TL!='undefined'&&TL[S.loc]&&TL[S.loc].tint)||null;
 if(kind=='town'){
  /* smoke from the chimneys along the rooftops */
  let hs=0;for(const c of String(S.loc))hs=(hs*31+c.charCodeAt(0))>>>0;const hr=()=>((hs=(hs*1103515245+12345)>>>0)/4294967296);const ch=[];const nc=3+Math.floor(hr()*3);for(let i=0;i<nc;i++)ch.push([.08+hr()*.84,.5+hr()*.16]);
  add(g3sPts(n(60),1,(i,S,V,C,r)=>{const c=ch[i%ch.length];S.set([c[0],c[1],r(),.05+r()*.04],i*4);V.set([.04+r()*.03,.22+r()*.1,0,.05+r()*.03],i*4);C.set(col(r()<.5?'#d8d2c8':'#bfb8ae',.4),i*4)},false));
  /* pollen and dust drifting in the sunlight */
  add(g3sPts(n(70),0,(i,S,V,C,r)=>{S.set([r(),r()*.85,r(),.03+r()*.04],i*4);V.set([.04*(r()-.3),.06+r()*.05,0,.006+r()*.005],i*4);C.set(col('#fff4d0',.85),i*4)},true))}
 else if(kind=='night'){
  add(g3sPts(n(30),2,(i,S,V,C,r)=>{S.set([r(),.05+r()*.45,r(),.08+r()*.08],i*4);V.set([0,0,0,.013+r()*.008],i*4);C.set(col('#e8ff90',1),i*4)},true));
  add(g3sPts(n(40),0,(i,S,V,C,r)=>{S.set([.2+r()*.6,.1+r()*.3,r(),.05+r()*.05],i*4);V.set([.02*(r()-.5),.25+r()*.1,0,.004+r()*.003],i*4);C.set(col('#ffb050',.8),i*4)},true));
  add(g3sPts(n(16),3,(i,S,V,C,r)=>{S.set([r(),.02+r()*.18,r(),0],i*4);V.set([.004+r()*.004,0,0,.35+r()*.2],i*4);C.set(col('#a8b8c8',.11),i*4)},false))}
 else if(kind=='map'){
  /* cloud shadows sliding across the land, and mist on the sea */
  add(g3sPts(n(14),3,(i,S,V,C,r)=>{S.set([r(),.1+r()*.8,r(),0],i*4);V.set([.006+r()*.004,0,0,.45+r()*.3],i*4);C.set(col('#0e1a1c',.26),i*4)},false));
  add(g3sPts(n(10),3,(i,S,V,C,r)=>{S.set([r(),.02+r()*.2,r(),0],i*4);V.set([.004+r()*.003,0,0,.3+r()*.2],i*4);C.set(col('#e8f0f0',.15),i*4)},false));
  add(g3sPts(n(8),2,(i,S,V,C,r)=>{S.set([.2+r()*.6,.3+r()*.5,r(),.05],i*4);V.set([0,0,0,.006],i*4);C.set(col('#fff0c0',.6),i*4)},true))}
 else{/* indoors and story pictures: dust turning slowly in the light */
  add(g3sPts(n(kind=='inside'?60:45),0,(i,S,V,C,r)=>{S.set([r(),r(),r(),.02+r()*.03],i*4);V.set([.03*(r()-.5),.05+r()*.04,0,.006+r()*.005],i*4);C.set(col(tint||'#ffe6b8',.8),i*4)},true));
  if(kind=='scene')add(g3sPts(n(18),0,(i,S,V,C,r)=>{S.set([r(),0,r(),.05+r()*.05],i*4);V.set([.05*(r()-.5),.5+r()*.3,0,.003+r()*.003],i*4);C.set(col('#ffa040',.7),i*4)},true))}
 G3S.scene=sc}
function g3sFrame(ts){G3S.raf=0;if(!G3S.R||!G3S.host||!G3S.host.isConnected||document.hidden){g3sStop();return}
 const r=G3S.host.getBoundingClientRect(),cv=G3S.cv,par=cv.parentElement,pr=par.getBoundingClientRect(),kz=(par.offsetWidth&&pr.width)?pr.width/par.offsetWidth:1,w=r.width/kz,h=r.height/kz;if(!w||!h){g3sStop();return}
 const dpr=Math.min((devicePixelRatio||1)*kz,G3PHONE()?1.25:1.5),W2=Math.round(w*dpr),H2=Math.round(h*dpr);
 if(cv.width!=W2||cv.height!=H2)G3S.R.setSize(W2,H2,false);
 const st=cv.style,L=((r.left-pr.left)/kz-par.clientLeft+par.scrollLeft)+'px',Tp=((r.top-pr.top)/kz-par.clientTop+par.scrollTop)+'px';if(st.left!=L||st.top!=Tp||st.width!=w+'px'||st.height!=h+'px')Object.assign(st,{left:L,top:Tp,width:w+'px',height:h+'px'});
 if(r.bottom<0||r.top>innerHeight){setTimeout(()=>{if(!G3S.raf&&G3S.host)G3S.raf=requestAnimationFrame(g3sFrame)},400);return}const t=ts/1000;for(const p of G3S.pts){p.material.uniforms.uT.value=t;p.material.uniforms.uPx.value=Math.min(W2,H2)}
 G3S.R.render(G3S.scene,G3S.cam);G3S.raf=requestAnimationFrame(g3sFrame)}
function g3sStop(){if(G3S.raf)cancelAnimationFrame(G3S.raf);G3S.raf=0;if(G3S.cv&&G3S.cv.parentElement)G3S.cv.remove();G3S.host=null;G3S.key=''}
function g3sUpdate(){try{if(S.combat||!g3Want()||!g3Avail()){g3sStop();return}const el=g3sTarget();if(!el){g3sStop();return}
 if(!G3S.R){const R=new THREE.WebGLRenderer({alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'low-power'});R.setClearColor(0,0);R.outputColorSpace=THREE.SRGBColorSpace;R.setPixelRatio(1);
  R.domElement.className='g3air';R.domElement.setAttribute('aria-hidden','true');R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();g3sStop();G3S.R=null});G3S.R=R;G3S.cv=R.domElement;G3S.cam=new THREE.Camera()}
 const kind=g3sKind(el),key=kind+'|'+S.loc;if(key!=G3S.key){g3sBuild(kind);G3S.key=key}
 const par=el.parentElement;if(getComputedStyle(par).position=='static')par.style.position='relative';
 if(G3S.cv.parentElement!==par||G3S.cv.nextSibling!==el.nextSibling)el.after(G3S.cv);G3S.host=el;
 if(!G3S.raf)G3S.raf=requestAnimationFrame(g3sFrame)}catch(e){console.error(e);g3sStop()}}
{const _r=render;render=function(){const o=_r.apply(this,arguments);setTimeout(g3sUpdate,0);return o}}
{const _g=A.gfx;A.gfx=function(){const o=_g.apply(this,arguments);g3sUpdate();return o}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)g3sUpdate()});
