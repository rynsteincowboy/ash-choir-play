/* ---------- sound: all synthesized ---------- */
const SND=(()=>{
 let ac=null,M,MU,FX,RV,NB,on=true,want='road',cur=null,drone=[],nextT=0,stepI=0,timer=null,lastFx={};
 try{on=localStorage.getItem('ash-sound')!='0'}catch(e){}
 const mf=m=>440*2**((m-69)/12);
 function init(){
  if(ac){if(ac.state=='suspended')ac.resume().catch(()=>{});return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{ac=new AC()}catch(e){return}
  M=ac.createGain();M.gain.value=on?.9:0;M.connect(ac.destination);
  const comp=ac.createDynamicsCompressor();comp.connect(M);
  MU=ac.createGain();MU.gain.value=.3;MU.connect(comp);FX=ac.createGain();FX.gain.value=.55;FX.connect(comp);
  RV=ac.createConvolver();const L=ac.sampleRate*2.4,ib=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const d=ib.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3}RV.buffer=ib;const rg=ac.createGain();rg.gain.value=.35;RV.connect(rg);rg.connect(comp);
  NB=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const nd=NB.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  timer=setInterval(tick,90);setMode(want)}
 function env(g,t,a,v,dur){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
 function out(node,dest,wet){node.connect(dest);if(wet){const w=ac.createGain();w.gain.value=wet;node.connect(w);w.connect(RV)}}
 function pluck(m,t,dur,v,dest=MU,wet=.4,bright=2600){const o=ac.createOscillator(),o2=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o2.type='triangle';o.frequency.value=mf(m);o2.frequency.value=mf(m)*1.003;f.type='lowpass';f.frequency.setValueAtTime(bright,t);f.frequency.exponentialRampToValueAtTime(300,t+dur*.7);f.Q.value=2;o.connect(f);o2.connect(f);f.connect(g);env(g,t,.005,v,dur);out(g,dest,wet);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05)}
 function tone(type,f0,t,dur,v,f1,dest=FX,wet=.2){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);o.connect(g);env(g,t,.004,v,dur);out(g,dest,wet);o.start(t);o.stop(t+dur+.05)}
 function noise(t,dur,v,type,f0,f1,q=1,dest=FX,wet=.2,a=.005){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=NB;s.loop=true;f.type=type;f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q;s.connect(f);f.connect(g);env(g,t,a,v,dur);out(g,dest,wet);s.start(t,Math.random());s.stop(t+dur+.05)}
 function bell(m,t,v,dest=FX){[[1,1],[2,.5],[2.4,.4],[3,.3],[4.2,.2],[5.4,.12],[.5,.35]].forEach(([r,a])=>tone('sine',mf(m)*r,t,(r<1?6:4.5)/Math.sqrt(r),v*a,0,dest,.6))}
 function stopDrone(){const t=ac.currentTime;drone.forEach(n=>{try{n.g.gain.cancelScheduledValues(t);n.g.gain.setValueAtTime(n.g.gain.value,t);n.g.gain.linearRampToValueAtTime(0,t+1.2);n.s.forEach(o=>o.stop(t+1.3))}catch(e){}});drone=[]}
 function addDrone(ms,v,cut=500,type='sawtooth'){const t=ac.currentTime,g=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=cut;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+2.5);const s=[];ms.forEach((m,i)=>{[0,1].forEach(k=>{const o=ac.createOscillator();o.type=type;o.frequency.value=mf(m)*(k?1.004:1);o.connect(f);o.start(t);s.push(o)})});const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.07;lg.gain.value=cut*.4;lfo.connect(lg);lg.connect(f.frequency);lfo.start(t);s.push(lfo);f.connect(g);out(g,MU,.5);drone.push({g,s})}
 function addWind(v){const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=NB;s.loop=true;f.type='bandpass';f.frequency.value=500;f.Q.value=.8;const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.11;lg.gain.value=300;lfo.connect(lg);lg.connect(f.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+3);s.connect(f);f.connect(g);g.connect(MU);s.start(t);lfo.start(t);drone.push({g,s:[s,lfo]})}
 function setMode(m){want=m;if(!ac||m==cur)return;cur=m;stopDrone();stepI=0;nextT=ac.currentTime+.4;
  if(m=='road')addDrone([38,45],.05,450);
  if(m=='battle'||m=='boss')addDrone([33,40],.06,380);
  if(m=='dark'){addDrone([33,36,40],.045,300);addWind(.09)}
  if(m=='win'){fx('victory');addDrone([38,45,50],.05,600)}}
 const RD=[50,52,53,55,57,59,60,62,64,65,67,69,71,72,74],ROOT=[38,36,38,45];let mel=9;
 const RH=[[1,0,1,1,0,1,0,0],[1,0,0,1,1,0,1,0],[1,1,0,1,0,0,1,0],[1,0,1,0,1,0,0,0],[0,0,1,1,1,0,1,0]];let rh=RH[0];
 function road(i,t,d){const bar=Math.floor(i/8)%4,s=i%8,phr=Math.floor(i/16)%8;
  if(s==0){pluck(ROOT[bar],t,d*7,.16,MU,.5,900);pluck(ROOT[bar]+12,t+d*4,d*3,.07,MU,.5,900);rh=pick(RH)}
  if(phr==3||phr==7)return;
  if(rh[s]){mel=Math.max(5,Math.min(14,mel+pick([-2,-1,-1,1,1,2,0,3,-3])));if(s==6&&i%16>8)mel=pick([7,11,9]);pluck(RD[mel],t,d*2.4,.13,MU,.45)}}
 const PH=[57,58,57,55,57,60,58,57],BR=[0,0,-2,1];
 function battle(i,t,d,boss){const s=i%16,bar=Math.floor(i/16)%4;
  if([0,6,8,14].includes(s)){tone('sine',110,t,.35,.5,48,MU,.1);noise(t,.08,.18,'lowpass',400,0,1,MU,.1)}
  if(s==4||s==12)noise(t,.12,.22,'bandpass',1800,900,1.5,MU,.2);
  if(s%2)noise(t,.05,.05,'highpass',7000,0,1,MU,.1);
  if(s%2==0)pluck(PH[(s/2)%8]+BR[bar]-12,t,d*1.8,.1,MU,.3,1600);
  if(s==0&&bar%2==0)pluck(PH[0]+BR[bar]+12,t+d*2,d*6,.08,MU,.6);
  if(boss&&s==0&&bar==0)bell(45,t,.18,MU)}
 function dark(i,t,d){if(i%24==0)bell(pick([45,48,50,41]),t,.12,MU);if(i%6==3&&Math.random()<.45)pluck(pick([57,60,62,64,67,69]),t,d*4,.06,MU,.7,1400)}
 function tick(){if(!ac||ac.state!='running'||!cur)return;const d=cur=='battle'||cur=='boss'?.23:cur=='dark'?.42:.39;
  while(nextT<ac.currentTime+.35){if(cur=='road'||cur=='win')road(stepI,nextT,d);else if(cur=='dark')dark(stepI,nextT,d);else battle(stepI,nextT,d,cur=='boss');stepI++;nextT+=d}}
 function fx(k,x){if(!ac||!on)return;const t=ac.currentTime+.01;if(lastFx[k]&&t-lastFx[k]<.045)return;lastFx[k]=t;
  switch(k){
   case 'swing':noise(t,.16,.25,'bandpass',600,3200,2,FX,.1,.04);break;
   case 'bow':tone('triangle',180,t,.18,.25,120);noise(t+.02,.2,.12,'bandpass',3000,1200,1.5);break;
   case 'xbow':tone('square',90,t,.08,.2,60);noise(t,.06,.3,'highpass',2000);noise(t+.03,.25,.12,'bandpass',2500,800,1.5);break;
   case 'thud':tone('sine',140,t,.18,.45,55);noise(t,.1,.35,'lowpass',900,200);break;
   case 'hurt':tone('sine',120,t,.2,.4,50);noise(t,.12,.3,'lowpass',700,150);tone('sawtooth',220,t+.02,.15,.06,140);break;
   case 'bone':for(let i=0;i<3;i++)noise(t+i*.035,.04,.3,'bandpass',2200+i*500,0,6,FX,.2);tone('square',900,t,.03,.05);break;
   case 'miss':noise(t,.18,.12,'bandpass',2500,900,2,FX,.1,.03);break;
   case 'growl':{const o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=85;l.frequency.value=28;lg.gain.value=25;l.connect(lg);lg.connect(o.frequency);f.type='lowpass';f.frequency.value=700;o.connect(f);f.connect(g);env(g,t,.03,.25,.45);out(g,FX,.1);o.start(t);l.start(t);o.stop(t+.5);l.stop(t+.5);break}
   case 'fall':tone('sine',90,t,.5,.4,40);noise(t+.05,.3,.2,'lowpass',500,120);break;
   case 'slain':tone('triangle',200,t,.35,.15,70);break;
   case 'toll':bell(41,t,.4);break;
   case 'drink':for(let i=0;i<6;i++)tone('sine',400+Math.random()*500,t+i*.06,.06,.12,900+Math.random()*400);bell(79,t+.35,.06);break;
   case 'fire':noise(t,.9,.4,'bandpass',300,2500,1,FX,.3,.08);for(let i=0;i<8;i++)noise(t+.2+Math.random()*.7,.03,.25,'highpass',3000);break;
   case 'smoke':noise(t,1.2,.25,'lowpass',1200,300,.7,FX,.4,.2);break;
   case 'grave':bell(84,t,.08);noise(t,.6,.25,'bandpass',2500,600,2,FX,.4);break;
   case 'stone':tone('sine',70,t,.6,.3,60);noise(t,.3,.15,'lowpass',300);break;
   case 'chime':[74,78,81,86].forEach((m,i)=>bell(m,t+i*.09,.08));break;
   case 'nochime':tone('sine',220,t,.6,.12,200);tone('sine',233,t,.6,.08,210);break;
   case 'coin':tone('square',2093,t,.07,.05);tone('square',2637,t+.07,.12,.05);bell(96,t+.05,.02);break;
   case 'steps':for(let i=0;i<4;i++)noise(t+i*.22,.08,.18,'lowpass',500,200);break;
   case 'ok':pluck(74,t,.4,.15,FX,.4);pluck(81,t+.1,.6,.15,FX,.4);break;
   case 'fail':pluck(50,t,.5,.15,FX,.4,900);pluck(49,t+.12,.7,.12,FX,.4,900);break;
   case 'ui':pluck(86,t,.12,.04,FX,.2,3000);break;
   case 'victory':[50,57,62,65,69,74].forEach((m,i)=>pluck(m,t+i*.12,1.4,.16,FX,.5));bell(62,t+.8,.18);break;
   case 'defeat':[57,53,50,45,38].forEach((m,i)=>pluck(m,t+i*.35,1.6,.14,FX,.6,1200));bell(38,t+1.6,.2);break;
   case 'battle':tone('sine',110,t,.4,.5,45);bell(57,t,.08);noise(t,.4,.2,'bandpass',800,200);break}}
 function toggle(){on=!on;try{localStorage.setItem('ash-sound',on?'1':'0')}catch(e){}if(on)init();if(ac)M.gain.setTargetAtTime(on?.9:0,ac.currentTime,.05)}
 document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend().catch(()=>{});else ac.resume().catch(()=>{})});
 return {init,fx,mode:setMode,toggle,get on(){return on}}})();

