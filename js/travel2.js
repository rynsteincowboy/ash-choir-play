/* ---------- stage 2: walk anywhere on the map, road by road; less reading ---------- */
/* shortest route in days over the roads you can see */
function mpath(a,b){if(a==b)return [];const D={[a]:0},P={},Q=[a],seen=new Set();
 while(Q.length){Q.sort((x,y)=>D[x]-D[y]);const u=Q.shift();if(seen.has(u))continue;seen.add(u);if(u==b)break;
  for(const n of nb(u)){const d=D[u]+n.d;if(D[n.to]==null||d<D[n.to]){D[n.to]=d;P[n.to]=u;Q.push(n.to)}}}
 if(D[b]==null)return null;const out=[];for(let x=b;x!=a;x=P[x])out.unshift(x);return out}
const mdays=(a,path)=>{let d=0,c=a;for(const s of path){d+=nb(c).find(n=>n.to==s).d;c=s}return d};
/* warnings before setting out: food for the trip, and anyone badly hurt */
const hurtOnes=()=>S.party.filter(c=>c.hp<c.max*.4);
function tWarn(days){const need=days*S.party.length,h=hurtOnes(),L=[];
 if(S.food<need)L.push(`\u26a0 Not enough food: the trip needs ${need} provisions and you have ${S.food}. Anyone who goes without loses 4 health a day.${PL[S.loc].t=='town'?' Buy more at the Market first.':''}`);
 if(h.length)L.push(`\u26a0 ${h.map(c=>`${esc(c.name)} (${c.hp} health)`).join(' and ')} ${h.length>1?'are':'is'} badly hurt.${PL[S.loc].t=='town'?' Rest at the Inn before you go.':' Drink a draught or rest at the next town.'}`);
 return L.length?`<div class="twarn">${L.map(l=>`<p>${l}</p>`).join('')}</div>`:''}
/* tapping a far place plans the whole route */
{const _g=A.go;A.go=v=>{if(v&&v!=S.loc&&PL[v]&&!nb(S.loc).some(n=>n.to==v)){const p=mpath(S.loc,v);if(p&&p.length){S.mapSel=v;S.mapPath=p;render();return}}S.mapPath=null;_g(v)}}
function routeLine(path){let c=PL[S.loc],o='';for(const s of path){const b=PL[s];o+=`<line x1="${c.x}" y1="${c.y}" x2="${b.x}" y2="${b.y}" stroke="#ffd27a" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 14" opacity=".95"/>`;c=b}return `<g pointer-events="none">${o}</g>`}
{const _vm=vMap;vMap=function(){let h=_vm();const route=S.route&&S.route.length?S.route:null,plan=S.mapSel&&S.mapPath&&S.mapPath.length>1?S.mapPath:null,path=plan||(route&&!S.mapSel?route:null);
 if(path){const i=h.indexOf('<g id="mtok"');if(i>0)h=h.slice(0,i)+routeLine(path)+h.slice(i)}
 h=h.replace(/You are at <b>([^<]*)<\/b>\. To travel, tap a numbered circle on a red road \(the number is days of travel\)/,(m,n)=>`You are at <b>${n}</b>. Tap any place to walk there`);
 const panel=(html)=>{const a=h.indexOf('<div class="card panel">');if(a<0)return;h=h.slice(0,a)+`<div class="card panel">${html}</div>`};
 if(plan){const dest=PL[S.mapSel],d=mdays(S.loc,plan),need=d*S.party.length;
  panel(`<h3>${dest.n}</h3><p>${pdesc(S.mapSel)}</p><p class="mute">${plan.length} stops: ${plan.map(k=>PL[k].n).join(' \u2192 ')}. ${d} days, ${need} provisions. The company stops if something happens on the road.</p>${tWarn(d)}<div class="row"><button class="pri" data-a="setp" data-v="${S.mapSel}" data-focus="1">Walk to ${dest.n}</button><button data-a="go" data-v="">Cancel</button></div>`)}
 else if(route&&!S.mapSel){const dest=PL[route[route.length-1]];panel(`<h3>On the way to ${dest.n}</h3><p class="mute">${route.length} more stop${route.length>1?'s':''}: ${route.map(k=>PL[k].n).join(' \u2192 ')}.</p>${tWarn(mdays(S.loc,route))}<div class="row"><button class="pri" data-a="rgo" data-focus="1">Keep walking \u25b6</button><button data-a="rstop">Stop here</button></div>`)}
 return h}}
function rNext(){if(!S.route||!S.route.length){S.route=null;return}const nx=S.route[0];if(!nb(S.loc).some(n=>n.to==nx)){S.route=null;render();return}S.view='map';render();setTimeout(()=>A.set(nx),60)}
A.setp=v=>{const p=S.mapSel==v&&S.mapPath?S.mapPath:mpath(S.loc,v);if(!p||!p.length)return;S.route=[...p];S.mapSel=null;S.mapPath=null;rNext()};
A.rgo=()=>rNext();
A.rstop=()=>{S.route=null;render()};
/* after each leg: pass through quiet towns, stop for anything else */
{const _t=travel;travel=function(to){const R=S.route;if(R&&R[0]==to)R.shift();S._rauto=1;_t(to);S._rauto=0;
 if(R&&R.length&&S.route===R){if(S.view=='map'&&S.loc==to){const nd=nb(S.loc).find(n=>n.to==R[0]),short=nd&&S.food<nd.d*S.party.length,hurt=hurtOnes().length;if(PL[to].t=='town'&&(short||hurt)){S.view='town';S.town='home';log(`You stop in ${PL[to].n}: ${short?'there is not enough food for the next road':'someone is badly hurt'}. Tap Leave town, then Keep walking, when you are ready.`);render()}else{log(`You pass through ${PL[S.loc].n}.`);render();setTimeout(rNext,450)}}}
 else if(R&&!R.length)S.route=null}}
/* reaching a town mid-route (also after a road event) keeps you on the map */
{const _a=arrive;arrive=function(){_a();if(S.route&&S.route.length&&S.view=='town'&&PL[S.loc].t=='town'){S.view='map';if(!S._rauto)render()}}}
/* picking a single road clears any longer plan */
{const _s=A.set;A.set=v=>{if(!S.route||S.route[0]!=v)S.route=null;_s(v)}}
/* the hint line follows the route */
{const _nh=nextHint;nextHint=function(){if(S.view=='map'&&S.route&&S.route.length&&!S.mapSel){const d=mdays(S.loc,S.route),h=hurtOnes();if(S.food<d*S.party.length)return `Food is low for the walk to ${PL[S.route[S.route.length-1]].n}. ${PL[S.loc].t=='town'?'Buy provisions in town first.':'Keep walking only if you must.'}`;if(h.length)return `${h.map(c=>esc(c.name)).join(' and ')} ${h.length>1?'are':'is'} badly hurt. ${PL[S.loc].t=='town'?'Rest at the Inn before you go on.':'Give a draught, or rest at the next town.'}`;return `Tap <b>Keep walking</b> to go on to ${PL[S.route[S.route.length-1]].n}.`}return _nh()}}

/* ---------- less reading: long story text shows its start, the rest behind "Read more" ---------- */
const tagsOk=t=>!/<(\w+)[^>]*>(?![\s\S]*<\/\1>)/.test(t)&&!/^[\s\S]*?<\/(\w+)>/.test(t.replace(/<(\w+)[^>]*>[\s\S]*?<\/\1>/g,''));
function shortText(seg){const ps=seg.match(/<p>[\s\S]*?<\/p>/g);if(!ps||ps.join('')!=seg.trim())return null;
 const plain=ps.map(p=>p.replace(/<[^>]+>/g,'')).join(' ');if(plain.length<200)return null;
 let first=ps[0],rest=ps.slice(1);const t=first.replace(/^<p>|<\/p>$/g,'');
 if(t.replace(/<[^>]+>/g,'').length>170&&!/<(div|button|span|img|svg)/i.test(t)){const ss=t.match(/[^.!?]+[.!?\u201d"]+\s*/g)||[t];let a='',i=0;while(i<ss.length&&(i==0||(a+ss[i]).replace(/<[^>]+>/g,'').length<150||!tagsOk(a))){a+=ss[i];i++}
  const tail=ss.slice(i).join('');if(i<ss.length&&tagsOk(a)&&tagsOk(tail)&&a+tail==t){first=`<p>${a.trim()}</p>`;rest=[`<p>${tail.trim()}</p>`,...rest]}}
 if(!rest.length)return null;return first+`<div class="evmore" ${S.event&&S.event.more?'':'hidden'}>${rest.join('')}</div>`+(S.event&&S.event.more?'':`<button class="evmorebtn" data-a="evmore">Read more \u25be</button>`)}
{const _ve=vEvent;vEvent=function(){let h=_ve();const ev=S.event;if(!ev)return h;const a=h.indexOf('</h2>');if(a<0)return h;let s=a+5;
 const km=h.indexOf('</div></div>',s);if(h.startsWith('<div class="kmap">',s)&&km>0)s=h.indexOf('</div>',h.lastIndexOf('<div class="kfl',km))+6;
 const ends=['<div class="choices"','<p class="res"','<div class="rollbox"','<div class="rhelp"','<div class="ask"','<button class="die"'].map(t=>h.indexOf(t,s)).filter(x=>x>0);if(!ends.length)return h;const e=Math.min(...ends);
 const r=shortText(h.slice(s,e));return r?h.slice(0,s)+r+h.slice(e):h}}
A.evmore=()=>{if(S.event)S.event.more=1;const m=document.querySelector('.evmore');if(m)m.hidden=false;const b=document.querySelector('.evmorebtn');if(b)b.remove()};
/* the opening movie already told the story, so the first page is short */
{const _i=EV.intro;EV.intro=()=>{const e=_i();if(S.flags.movie)e.x='The reeve of Harrowgate needs the three cursed bells broken, and he is paying.\n\nHe has four companions ready for the job: you.';return e}}
