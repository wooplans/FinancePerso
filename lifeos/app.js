// Écrans et interactions
const U={min:0,tab:'jour',rt:null,k:null,sheet:null,sd:{},pas:0,saut:0,busy:{},exo:null};
let wake=null,actx=null,tk=null;
const heure=()=>{const d=now();return d.getHours()+d.getMinutes()/60};
const curK=()=>U.k||today();
const rtNow=()=>U.rt||(heure()>=15||heure()<3?'s':'m');
const editable=k=>k===today()||(k===plus(today(),-1)&&k>=S.created);
let toT;function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toT);toT=setTimeout(()=>e.classList.remove('on'),3600)}
function beep(notes,v=.12){if(!S.set.son)return;try{actx=actx||new AudioContext();actx.resume();let t=actx.currentTime;notes.forEach(([f,d])=>{const o=actx.createOscillator(),g=actx.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(actx.destination);o.start(t);o.stop(t+d);t+=d*.85})}catch(e){}}
const SFX={ok:[[660,.07],[990,.12]],fin:[[523,.1],[659,.1],[784,.1],[1047,.25]],go:[[880,.15],[1175,.25]],rep:[[440,.2]]};
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
async function awake(on){try{if(on&&!wake){wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>wake=null)}else if(!on&&wake){wake.release();wake=null}}catch(e){}}
function pop(t,el){const r=el?.getBoundingClientRect?.();const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.left=(r?Math.min(r.left+16,innerWidth-110):innerWidth/2-40)+'px';e.style.top=(r?r.top:innerHeight/2)+'px';document.body.append(e);setTimeout(()=>e.remove(),850)}
// Toute action qui peut rapporter des XP passe par ici
function gain(f,el){
  const a=xp(),l=level(a).n,sa=streak(),k=today(),ba=badges().filter(b=>b.ok).map(b=>b.n);
  f();save();const b=xp(),n=level(b);
  if(b>a){pop('+'+(b-a)+' XP',el);beep(SFX.ok);vib(25);jump()}
  const sb=streak(),nb=badges().filter(x=>x.ok&&!ba.includes(x.n));
  render();
  if(n.n>l){beep(SFX.fin);vib([80,60,80,60,200]);open_('niveau',{n:n.n,r:n.r})}
  else if(sb.st[k]==='ok'&&sa.st[k]!=='ok'){beep(SFX.fin);vib([60,40,120]);toast(`Journée validée. Série de ${sb.n} jour${sb.n>1?'s':''}.`)}
  else if(nb.length){beep(SFX.fin);toast('Nouveau badge : '+nb[0].n)}
}

// ── Navigation
let hist=false;
function guard(){if(!hist){history.pushState({l:1},'');hist=true}}
function open_(n,d={}){U.sheet=n;U.sd=d;guard();layer();}
function close_(){const n=U.sheet;stopTool();U.sheet=null;U.sd={};layer();if(n==='seance')awake(false);render()}
addEventListener('popstate',()=>{hist=false;if(U.sheet){const n=U.sheet;if(['exo','remplacer','feel'].includes(n)&&S.gym.cur){U.sheet='seance';U.sd={};guard();layer()}else if(n==='onb'){guard()}else{close_();if(U.tab!=='jour')guard()}}else if(U.tab!=='jour'){U.tab='jour';render()}else history.back()});

// ── Rendu
const xpBar=l=>`<div class="bar" role="img" aria-label="${l.in} sur ${l.of} XP"><i style="width:${l.in/l.of*100}%"></i></div>`;
function render(){
  const y=scrollY;const v={jour:vJour,gym:vGym,journal:vJournal,prog:vProg}[U.tab]();
  $('#app').innerHTML=v+`<nav class="t" aria-label="Menu"><div>${[['jour','sun','Aujourd\'hui'],['gym','bell','Gym'],['journal','pen','Journal'],['prog','bars','Progrès']].map(([t,i,n])=>`<button data-a="tab" data-t="${t}" ${U.tab===t?'aria-current="page"':''}>${ico(i,22)}${n}</button>`).join('')}</div></nav>`;
  scrollTo(0,y);if(U.tab==='jour')drawScene();
}
const semaineNo=()=>Math.floor(diff(monday(S.created),monday(today()))/7);
function sceneData(){const w=monday(today()),s=streak(),t=today();return{h:heure(),monde:semaineNo(),idx:dow(t)-1,pas:U.pas,saut:U.saut,
  jours:[...Array(7)].map((_,i)=>{const k=plus(w,i);return{st:k>t?'futur':k<S.created?'avant':s.st[k]||'futur',gym:!!S.gym.plan[i+1]}})}}
function drawScene(){const c=$('#sc');if(!c)return;const w=Math.round(c.clientWidth/2)||180;if(c.width!==w){c.width=w;c.height=100}scene(c,sceneData())}
function jump(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;[3,6,7,6,3,0].forEach((v,i)=>setTimeout(()=>{U.saut=v;drawScene()},i*55))}
setInterval(()=>{if(document.hidden||U.tab!=='jour'||U.sheet||matchMedia('(prefers-reduced-motion:reduce)').matches)return;U.pas++;drawScene()},480);

function vJour(){
  const k=curK(),t=today(),w=monday(t),l=level(),s=streak(),rt=rtNow(),L=habOf(k,rt),d=S.days[k]||{c:{},p:0},ed=editable(k),wk=questsOf(w);
  const rest=L.filter(h=>!d.c[h.id]&&!h.bonus),min=rest.reduce((a,h)=>a+(+h.min||0),0);
  const repDue=reportDue();
  return`<div class="sc"><canvas id="sc" aria-hidden="true"></canvas>
  <div class="ti f" style="font-size:19px">Monde ${semaineNo()+1} : ${MONDES[semaineNo()%5].n}</div>
  <button class="ib set" data-a="reglages" aria-label="Réglages">${ico('gear',24)}</button>
  <div class="nodes">${[...Array(7)].map((_,i)=>{const x=plus(w,i);return`<button data-a="voirjour" data-k="${x}" aria-pressed="${x===k}" aria-label="${fdate(x)}" ${x>t?'disabled':''}><span>${JL[i+1]}</span></button>`}).join('')}</div></div>
  <div class="hud"><div class="row sp" style="margin-bottom:8px"><div class="f" style="font-size:20px">Niveau ${l.n}, ${l.r}</div><div class="row" style="gap:16px"><span class="stat" aria-label="Série de ${s.n} jours">${ico('fire',22)}${s.n}</span><span class="stat" aria-label="${s.jk} jokers">${ico('shield',22)}${s.jk}</span></div></div>${xpBar(l)}<div class="row sp sm mu" style="margin-top:6px"><span>${l.in} / ${l.of} XP</span><span>${s.jk<3?`Joker dans ${s.toJoker} jour${s.toJoker>1?'s':''} validé${s.toJoker>1?'s':''}`:'Jokers au maximum'}</span></div></div>
  <main style="padding-top:14px">
  ${repDue?`<button class="b gold" data-a="bilan" data-w="${repDue}" style="margin-bottom:14px">${ico('map',24,'#2b2107','#a77b1f')}Ouvrir le bilan de la semaine</button>`:''}
  ${rappel()}${k===t?vConseil():''}${k!==t?`<div class="tip cold row sp" style="margin-bottom:12px"><span>${esc(fdate(k))}${ed?' : tu peux encore corriger.':' : lecture seule.'}</span><button class="lk" data-a="voirjour" data-k="${t}">Aujourd'hui</button></div>`:''}
  <div class="seg"><button data-a="rt" data-r="m" aria-pressed="${rt==='m'}">Matin ${habOf(k,'m').filter(h=>d.c[h.id]).length}/${habOf(k,'m').length}</button><button data-a="rt" data-r="s" aria-pressed="${rt==='s'}">Soir ${habOf(k,'s').filter(h=>d.c[h.id]).length}/${habOf(k,'s').length}</button></div>
  <div class="row sp mt sm mu"><span>${rest.length?`Reste ${min?min+' min, ':''}${rest.length} à cocher`:L.length?'Routine complète, bravo.':'Rien de prévu.'}</span><span>Journée ${d.p||0} % (objectif ${S.goal} %)</span></div>
  <div class="bar t" style="margin-top:6px"><i style="width:${Math.min(100,d.p||0)}%"></i></div>
  ${k===t&&S.habits.some(h=>h.fx)?(f=>`<div class="pan mt"><div class="row sp"><b>${f.eat?'Fenêtre de repas ouverte':'Jeûne en cours'}</b><span class="f" style="font-size:19px;color:${f.eat?'var(--gold)':'var(--ice)'}">${f.eat?'ferme':'s\'ouvre'} dans ${dur(f.left)}</span></div><div class="bar" style="margin:8px 0 6px"><i style="width:${f.p*100}%;background:${f.eat?'var(--gold)':'var(--ice)'}"></i></div><p class="mu sm">${f.eat?`Dernier repas avant ${hh(S.fast+8)}.`:'Eau, thé ou café sans sucre ni lait uniquement.'}</p></div>`)(fasting()):''}
  ${L.map(h=>{const o=!!d.c[h.id];return`<div class="hab ${o?'ok':''}"><button class="tk" data-a="cocher" data-id="${h.id}" role="checkbox" aria-checked="${o}" ${ed?'':'disabled'}><span class="box">${o?ico('check',20):''}</span>${ico(h.ic,28)}<span class="gr"><b>${esc(hn(h))}</b><small>${[h.id==='reveil'&&wakeOn()&&k===t?wakeTxt():'',h.id==='reveil'&&wakeOn()?(d.w!=null?'levé à '+hm2(d.w):o?'heure à dire dans ton journal':''):'',h.fx==='open'?'à partir de '+hh(S.fast):h.fx==='close'?'avant '+hh(S.fast+8):'',tpsTxt(k,h.id)||(h.min?h.min+' min':''),h.bonus?'bonus':'',o&&h.id!=='reveil'?d.c[h.id][2]==='j'?'dit dans ton journal':'fait à '+new Date(d.c[h.id][0]).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):''].filter(Boolean).join(', ')}</small></span></button>${h.tool||h.auto?`<button class="ib" data-a="outil" data-id="${h.id}">${h.auto?'Ouvrir':'Lancer'}</button>`:`<button class="ib" data-a="note" data-id="${h.id}" aria-label="Note : ${esc(h.n)}">Note</button>`}</div>`}).join('')}
  <h2>Quêtes de la semaine</h2>
  ${wk.map(q=>{const n=qDone(q,w),ok=n>=q.x,lk=qLien(q);return`<div class="hab ${ok?'ok':''}"><${q.k==='main'?`button data-a="quete" data-id="${q.id}"`:'div'} class="tk"><span class="box">${ok?ico('check',20):`<span class="f">${n}</span>`}</span><span class="gr"><b>${esc(q.t)}</b><small>${Math.min(n,q.x)} sur ${q.x}, 40 XP${q.p?'. '+esc(q.p):''}${lk?'<br>'+esc(lk):''}</small></span></${q.k==='main'?'button':'div'}></div>`}).join('')}
  </main>`;
}

// ── Gym
const poids=(e,w)=>e.t==='bw'?'Poids du corps':w==null?'À régler':kg(w)+(e.t==='db'?' par haltère':'');
function vGym(){
  const g=S.gym,nx=nextSess(),w=monday(today()),wn=g.log.filter(l=>inWeek(l.date,w)).length,sel=U.sess||(g.cur?g.cur.s:nx?nx.s:'push'),ss=g.sess[sel],noW=ss.ex.filter(i=>EX[i].t!=='bw'&&g.w[i]?.cur==null).length;
  return`<main><div class="row sp"><h1>Gym</h1><span class="stat">${ico('bell',24)}${wn}/${Object.keys(g.plan).length} cette semaine</span></div>
  ${g.cur?`<button class="b go mt2" data-a="reprendre">Reprendre la séance ${g.sess[g.cur.s].n}</button>`:''}
  <div class="seg mt2">${Object.entries(g.sess).map(([i,x])=>`<button data-a="sess" data-s="${i}" aria-pressed="${i===sel}">${x.n}</button>`).join('')}</div>
  <p class="mu mt">${ss.sub}. ${nx&&nx.s===sel?(nx.k===today()?'Prévue aujourd\'hui.':'Prévue '+fdate(nx.k,{weekday:'long',day:'numeric'})+'.'):''}</p>
  <div class="pan mt">${ss.ex.map(i=>{const e=EX[i],a=advice(i);return`<button class="exl" data-a="exo" data-id="${i}"><span class="gr"><b>${e.n}</b><br><span class="mu sm">${e.s} × ${e.lo}-${e.hi} ${e.u}</span></span><span class="sm" style="text-align:right">${poids(e,g.w[i]?.cur).replace(' par haltère','')}${a&&a.w&&!a.down?`<br><b style="color:var(--or)">passe à ${kg(a.w)}</b>`:''}</span></button>`}).join('')}</div>
  ${noW?`<button class="b gold mt" data-a="depart">Régler mes poids de départ</button>`:''}
  ${g.cur?'':`<button class="b go mt" data-a="demarrer" data-s="${sel}">Commencer ${ss.n}</button>`}
  ${noW?'':`<button class="lk" data-a="depart">Modifier tous mes poids</button>`}
  <h2>Dernières séances</h2>${g.log.length?`<div class="pan">${g.log.slice(-6).reverse().map(l=>`<button class="exl" data-a="logv" data-id="${l.id}"><span class="gr"><b>${g.sess[l.s]?.n||l.s}</b> <span class="mu sm">${fdate(l.date,{weekday:'short',day:'numeric',month:'short'})}</span></span><span class="sm mu">${dureeOk(l)?l.min+' min':'durée ?'}</span><b style="color:var(--gold)">+${l.xp} XP</b></button>`).join('')}</div>`:'<p class="mu">Ta première séance apparaîtra ici.</p>'}</main>`;
}
function startSess(s){S.gym.cur={s,t0:Date.now(),i:0,ex:S.gym.sess[s].ex.map(mkEx),tim:null,auto:false};save();awake(true);open_('seance')}
function mkEx(id){const e=EX[id],l=lastOf(id);return{id,w:S.gym.w[id]?.cur??null,f:null,sets:[...Array(e.s)].map((_,i)=>({r:l?.r[i]??e.lo,ok:0}))}}
const curE=()=>{const c=S.gym.cur;return c.ex[c.i]};
function setW(id,w){const e=EX[id],m=maxOf(e);w=Math.max(0,Math.min(m,Math.round(w*100)/100));const g=S.gym.w[id]||(S.gym.w[id]={start:w,d:today()});g.cur=w;return w}
function shSeance(){
  const c=S.gym.cur;if(!c)return'';const x=curE(),e=EX[x.id],l=lastOf(x.id),a=advice(x.id),cu=x.sets.findIndex(s=>!s.ok),all=cu<0,done=c.ex.filter(y=>y.sets.every(s=>s.ok)).length;
  return`<header><button class="ib" data-a="fermer" aria-label="Quitter l'écran, la séance reste en cours"><span class="f" style="font-size:28px">×</span></button><div class="f" style="font-size:19px">${S.gym.sess[c.s].n}, exercice ${c.i+1} sur ${c.ex.length}</div><button class="lk" data-a="finir">Finir</button></header>
  <div class="bar" style="margin-bottom:18px"><i style="width:${done/c.ex.length*100}%"></i></div>
  <div class="row sp"><div class="gr"><h1>${e.n}</h1><p class="mu">${e.mu}</p></div><button class="lk" data-a="exo" data-id="${x.id}">Technique</button></div>
  <div class="pan mt">${e.t==='bw'?`<p>${e.s} séries de ${e.lo} à ${e.hi} ${e.u==='s'?'secondes':e.u}, au poids du corps.</p>`:`<div class="stp"><button class="ib" data-a="w" data-d="-1" aria-label="Moins lourd">−</button><div style="text-align:center"><div class="num">${x.w==null?'?':String(x.w).replace('.',',')}</div><div class="mu sm">kg${e.t==='db'?' par haltère':e.t==='db1'?', un haltère':' à la poulie'}</div></div><button class="ib" data-a="w" data-d="1" aria-label="Plus lourd">+</button></div>${x.w==null?'<p class="tip mt sm">Première fois : choisis un poids que tu soulèves proprement avec 2 répétitions de réserve.</p>':''}`}
  ${l?`<p class="mu sm mt">La dernière fois, ${fdate(l.date,{day:'numeric',month:'long'})} : ${l.w?kg(l.w)+', ':''}${l.r.join(' / ')} ${e.u}</p>`:''}</div>
  ${a&&!x.sets.some(s=>s.ok)&&(a.max||x.w!==a.w)?`<div class="tip mt">${a.t}${a.w?` <button class="b gold mt" data-a="appliquer" data-w="${a.w}">${a.down?'Redescendre':'Passer'} à ${kg(a.w)}</button>`:''}</div>`:''}
  <div class="pan mt">${x.sets.map((s,i)=>`<div class="set ${s.ok?'ok':''} ${i===cu?'cu':''}" ${i?'':'style="border:0"'}><span class="no">${i+1}</span><div class="stp s"><button class="ib" data-a="r" data-i="${i}" data-d="-1" aria-label="Moins">−</button><div class="num">${s.r}<span class="mu sm" style="font-family:Figtree"> ${e.u==='s'?'s':'reps'}</span></div><button class="ib" data-a="r" data-i="${i}" data-d="1" aria-label="Plus">+</button></div><button class="v" data-a="valider" data-i="${i}" role="checkbox" aria-checked="${!!s.ok}" aria-label="Série ${i+1} faite">${s.ok?ico('check',26):''}</button></div>`).join('')}</div>
  ${all?`<div class="pan mt"><p style="font-weight:650;margin-bottom:10px">C'était comment ?</p><div class="chips">${[['facile','Facile'],['bien','Juste bien'],['dur','Dur']].map(([v,n])=>`<button class="chip" data-a="feel" data-v="${v}" aria-pressed="${x.f===v}">${n}</button>`).join('')}</div></div>`:''}
  <div class="row mt2"><button class="b" data-a="nav" data-d="-1" ${c.i?'':'disabled'}>Précédent</button>${c.i<c.ex.length-1?`<button class="b ${all?'go':''}" data-a="nav" data-d="1">Suivant</button>`:`<button class="b ${all?'go':''}" data-a="finir">Finir</button>`}</div>
  <div class="row sp mt"><button class="lk" data-a="remplacer">Remplacer l'exercice</button>${all?'':`<button class="lk" data-a="auto">Séquence auto (${e.work} s / ${e.rest} s)</button>`}</div>
  <div style="height:110px"></div><div id="tim"></div>`;
}
function startTim(ph,sec){S.gym.cur.tim={ph,end:Date.now()+sec*1000,tot:sec};drawTim()}
function drawTim(){
  const b=$('#tim'),c=S.gym.cur;if(!b||!c)return;const t=c.tim;if(!t){b.innerHTML='';return}
  const r=Math.max(0,Math.ceil((t.end-Date.now())/1000));
  if(!b.firstChild||b.dataset.p!==t.ph){b.dataset.p=t.ph;b.innerHTML=`<div class="tim ${t.ph==='rest'?'rp':''}"><div><div class="row sp"><div class="row"><span class="num" id="tn"></span><span class="f" style="font-size:19px">${t.ph==='rest'?'Repos':'Travail'}</span></div><div class="row" style="gap:6px">${t.ph==='rest'?'<button class="b" data-a="plus15">+15 s</button>':''}<button class="b" data-a="passer">${t.ph==='rest'?'Passer':'Série faite'}</button>${c.auto?'<button class="b" data-a="stopauto">Stop</button>':''}</div></div></div></div>`}
  $('#tn').textContent=Math.floor(r/60)+':'+pad(r%60);
}
function timEnd(){const c=S.gym.cur,t=c.tim;if(!t)return;c.tim=null;vib([200,80,200]);
  if(t.ph==='work'){const i=curE().sets.findIndex(s=>!s.ok);if(i>=0)validSet(i);return}
  beep(SFX.go);if(c.auto&&curE().sets.some(s=>!s.ok))startTim('work',EX[curE().id].work);save();layer()}
function validSet(i){const c=S.gym.cur,x=curE(),s=x.sets[i];s.ok=s.ok?0:1;
  if(s.ok){c.tl=Date.now();beep(SFX.ok);vib(30);if(x.sets.some(y=>!y.ok))startTim('rest',EX[x.id].rest);else{c.auto=false;if(c.i<c.ex.length-1)startTim('rest',EX[x.id].rest);else c.tim=null}}
  save();layer()}
// Moins de 10 min ou 4 h pile : séance saisie après coup ou laissée ouverte, la durée n'est pas fiable
const dureeOk=l=>l.mok||(l.min>=10&&l.min<240);
function endSess(d){
  const c=S.gym.cur,ex={};let rec=0;
  c.ex.forEach(x=>{const r=x.sets.filter(s=>s.ok).map(s=>s.r);if(!r.length)return;const p=lastOf(x.id);if(p&&x.w>p.w)rec++;ex[x.id]={w:x.w||0,r,f:x.f}});
  const n=Object.keys(ex).length;if(!n){S.gym.cur=null;save();close_();toast('Séance annulée, aucune série validée.');return}
  const k=today(),l={id:uid(),date:k,fin:c.tl||Date.now(),s:c.s,min:Math.max(1,Math.min(240,Math.round(((c.tl||Date.now())-c.t0)/6e4))),ex,bike:!!d.bike,run:!!d.run,xp:60+rec*10+(d.bike?20:0)+(d.run?15:0)};
  U.sheet=null;S.gym.cur=null;awake(false);layer();U.tab='gym';
  gain(()=>{S.gym.log.push(l);autoHab(k,'gym')});if(!U.sheet)open_('logv',{id:l.id,neuf:true});
}

// ── Journal
const hm=ts=>new Date(ts).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),SRCI={audio:'mic',manuscrit:'pen',ecrit:'txt'};
const mood=(v,c='')=>`<span class="mood ${c}" role="img" aria-label="${v} sur 5">${[1,2,3,4,5].map(i=>`<i class="${i<=v?'x':''}"></i>`).join('')}</span>`;
function reportDue(){const t=today(),w=monday(t),p=plus(w,-7),has=x=>S.journal.some(j=>inWeek(j.date,x))||S.gym.log.some(l=>inWeek(l.date,x))||Object.keys(S.days).some(k=>inWeek(k,x)&&S.days[k].p);
  if(dow(t)===7&&!S.reports[w]&&has(w))return w;if(dow(t)<=4&&!S.reports[p]&&has(p))return p;return null}
function vJournal(){
  const t=today(),w=monday(t),due=reportDue(),J=S.journal,att=J.filter(j=>!j.ai&&!(j.via==='chat')),R=Object.keys(S.reports).sort().reverse(),days=[...new Set(J.map(j=>j.date))].sort().reverse();
  return`<main><h1>Journal</h1><p class="mu" style="margin-top:4px">Parle, écris ou photographie ta page. Tout se regroupe par jour.</p>
  <label class="b go mt2" style="margin-bottom:0;font-size:16px">${ico('cam',24,'#241003','#f08a2e')}Ajouter mes pages<input type="file" accept="image/*" multiple data-c="photos" style="position:absolute;opacity:0;width:1px;height:1px"></label>
  <button class="b mt" data-a="ecrire">Écrire ici</button>
  ${CLOUD.url&&!Lien.on()?`<div class="tip cold mt">Parle à Claude pendant la journée, tes audios arrivent ici tout seuls. <button class="lk" data-a="reglages" data-s="mic">Relier Claude</button></div>`:Lien.err==='ferme'?`<div class="tip al mt">Le lien avec Claude est coupé. <button class="lk" data-a="reglages" data-s="mic">Le rétablir</button></div>`:''}
  ${modeIA()==='abo'?(n=>n?`<div class="tip mt">${n} page${n>1?'s attendent':' attend'} Claude.${btnC(PHR.pages,'Faire lire par Claude','gold')}${IA.key?`<button class="lk mt" data-a="toutlire" ${U.busy.all?'disabled':''}>${U.busy.all?'Lecture en cours…':'Lire avec la clé API'}</button>`:''}</div>`:'')(J.filter(j=>!j.text&&!j.ai&&j.ph?.length).length):!IA.key?`<div class="tip mt">Pour que Claude lise tes pages, ajoute ta clé API. <button class="lk" data-a="reglages" data-s="ia">Ajouter ma clé</button></div>`:att.length>1?`<button class="b mt" data-a="toutlire" ${U.busy.all?'disabled':''}>${U.busy.all?'Lecture en cours…':`Faire lire ${att.length} pages en attente`}</button>`:''}
  <h2>Bilan de la semaine</h2>
  <button class="pan row" style="width:100%" data-a="bilan" data-w="${due||w}">${ico('map',34)}<span class="gr"><b>${due?'Ton bilan t\'attend':'Semaine en cours'}</b><br><span class="mu sm">${due?`Semaine du ${fdate(due,{day:'numeric',month:'long'})}. 40 XP et 3 nouvelles quêtes.`:`${(n=>n+(n>1?' entrées':' entrée'))(S.journal.filter(j=>inWeek(j.date,w)).length)}. Le bilan complet s'ouvre dimanche.`}</span></span></button>
  ${R.length?`<div class="chips mt">${R.slice(0,6).map(x=>`<button class="chip" data-a="bilan" data-w="${x}">${fdate(x,{day:'numeric',month:'short'})}</button>`).join('')}</div>`:''}
  <h2>Mes journées</h2>${days.length?`<div class="pan">${days.slice(0,U.jmax||21).map(d=>{const L=Jour.of(d),g=S.jours[d],m=g?.ai||[...L].reverse().find(j=>j.ai)?.ai,b=U.busy['j'+d]||L.some(j=>U.busy[j.id]);return`<button class="exl" data-a="jourj" data-id="${d}"><span class="gr" style="min-width:0"><b>${d===t?"Aujourd'hui":fdate(d,{weekday:'long',day:'numeric',month:'short'})}</b><br><span class="mu sm" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${b?'Claude lit…':esc((g?.text||L.find(j=>j.text)?.text||'En attente de lecture').slice(0,90))}</span></span><span class="row" style="gap:5px">${[...new Set(L.map(srcOf))].map(x=>ico(SRCI[x],18)).join('')}<span class="f">${L.length}</span></span>${m?mood(m.h):''}</button>`}).join('')}</div>${days.length>(U.jmax||21)?'<button class="lk" data-a="plusj">Voir plus</button>':''}`:'<p class="mu">Ta première entrée rapporte 10 XP et coche le journal dans ta routine.</p>'}</main>`;
}
async function shrink(f,m=1568,q=.82){const im=await createImageBitmap(f),r=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return new Promise((o,k)=>c.toBlob(b=>b?o(b):k(Error()),'image/jpeg',q))}
async function addPhotos(fs){
  if(!fs.length)return;toast('Enregistrement…');const ph=[];
  try{for(const f of[...fs].slice(0,8)){const b=await shrink(f),id=uid();await Ph.put(id,b);ph.push(id)}}catch(e){toast('Cette image ne peut pas être ouverte. Essaie une photo JPEG ou PNG.');if(!ph.length)return}
  if(fs.length>8)toast('8 pages maximum par entrée : les suivantes ont été ignorées.');
  const j=newEntry('',ph);U.tab='journal';render();if(autoAPI())lire(j.id);
}
function newEntry(text,ph){const j={id:uid(),ts:Date.now(),date:today(),mo:rtNow2(),text,ph,src:ph.length?'manuscrit':'ecrit',ai:null};gain(()=>{S.journal.push(j);autoHab(j.date,'journal',j.mo)});if(leversJournal())refresh();return j}
const rtNow2=()=>heure()>=15||heure()<3?'s':'m';
async function lire(id,quiet){const j=S.journal.find(x=>x.id===id);if(!j||U.busy[id])return;U.busy[id]=1;refresh();
  try{const r=await IA.page(j);if(!S.journal.includes(j))return;if(r.texte&&!j.text)j.text=r.texte;j.ai=r.ai;save();leversJournal();if(!quiet)toast('Page lue.')}catch(e){if(quiet)throw e;toast(e.message)}finally{delete U.busy[id];refresh()}}
function refresh(){if(!U.sheet)render();else if(['page','bilan','jourj'].includes(U.sheet)&&document.activeElement?.tagName!=='TEXTAREA')layer()}
const ALERT=`<div class="tip al mt"><b>Ce que tu as écrit a l'air très lourd à porter.</b><br>Parles-en aujourd'hui à quelqu'un de confiance ou à un médecin. Si tu te sens en danger maintenant, appelle les urgences ou demande à un proche de rester avec toi.</div>`;
function shPage(){const j=S.journal.find(x=>x.id===U.sd.id);if(!j)return'';const b=U.busy[j.id];
  return hd(fdate(j.date))+`<p class="mu" style="margin-bottom:10px">${SRCN[srcOf(j)]}, ${hm(j.ts)}</p>${srcOf(j)==='audio'?'':`<div class="seg"><button data-a="jmo" data-v="m" aria-pressed="${j.mo==='m'}">Matin</button><button data-a="jmo" data-v="s" aria-pressed="${j.mo==='s'}">Soir</button></div>`}
  ${j.ph.length?`<div class="phs mt" id="phs"></div>`:''}
  ${j.ai?`${j.ai.al?ALERT:''}<div class="pan mt"><div class="row" style="gap:22px;flex-wrap:wrap"><span class="row sm">Humeur ${mood(j.ai.h)}</span><span class="row sm">Énergie ${mood(j.ai.e,'en')}</span></div><p class="mt">${esc(j.ai.n)}</p><p class="mu sm mt">${j.ai.th.map(esc).join(', ')}</p></div>`:''}
  <label for="jt">Texte de la page</label><textarea id="jt" data-c="jtext" rows="9" placeholder="${b?'Claude lit ta page…':'Le texte apparaîtra ici après la lecture.'}">${esc(j.text)}</textarea>
  ${modeIA()==='abo'&&!j.text&&!j.ai?btnC(PHR.pages,'Faire lire par Claude'):''}${modeIA()==='abo'&&!IA.key?'':`<button class="b ${j.ai?'':'go'} mt" data-a="lire" ${b||(!j.ph.length&&!j.text)?'disabled':''}>${b?'Lecture en cours…':j.ai?'Relancer l\'analyse':modeIA()==='abo'?'Lire avec la clé API':'Faire lire par Claude'}</button>`}
  <button class="lk mt" style="color:var(--red)" data-a="supj">Supprimer cette page</button>`}
function shJour(){const d=U.sd.id,L=Jour.of(d),g=S.jours[d],b=U.busy['j'+d];
  return hd(fdate(d))+`${g?`${g.ai?.al?ALERT:''}<div class="pan"><h3>Ma journée</h3><p class="pre mt">${esc(g.text)}</p>${g.ai?`<div class="row mt" style="gap:22px;flex-wrap:wrap"><span class="row sm">Humeur ${mood(g.ai.h)}</span><span class="row sm">Énergie ${mood(g.ai.e,'en')}</span></div>${g.ai.n?`<p class="mt" style="color:var(--gold)">${esc(g.ai.n)}</p>`:''}`:''}</div>`:''}
  ${L.length?`${!g||Jour.stale(d)?(modeIA()==='abo'?btnC(PHR.jour(d),g?'Demander la mise à jour à Claude':'Demander à Claude de regrouper'):'')+(modeIA()==='abo'&&!IA.key?'':`<button class="${modeIA()==='abo'?'lk':'b go'} mt" data-a="regrouper" ${b?'disabled':''}>${b?'Claude regroupe…':modeIA()==='abo'?'Le faire avec la clé API':g?'Mettre à jour ma journée':'Regrouper ma journée'}</button>`):''}
  <h2>${L.length} entrée${L.length>1?'s':''}</h2>${L.map(j=>`<button class="pan" style="display:block;width:100%" data-a="page" data-id="${j.id}" data-ret="${d}"><span class="row">${ico(SRCI[srcOf(j)],22)}<b class="gr">${hm(j.ts)}, ${SRCN[srcOf(j)].toLowerCase()}</b>${j.ai?mood(j.ai.h):''}</span><span class="mt pre" style="display:block">${U.busy[j.id]?'Claude lit ta page…':esc(j.text)||'En attente de lecture.'}</span></button>`).join('')}`:'<p class="mu mt">Aucune entrée ce jour-là.</p>'}
  ${g&&!Jour.stale(d)?`<button class="lk mt" data-a="regrouper" ${b?'disabled':''}>${b?'Claude regroupe…':'Refaire le regroupement'}</button>`:''}`}
function shBilan(){const w=U.sd.w,r=S.reports[w],b=U.busy['b'+w],n=S.journal.filter(j=>inWeek(j.date,w)),un=n.filter(j=>!j.text).length;
  const ul=(t,a)=>a.length?`<h3 class="mt2">${t}</h3><ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'';
  if(!r)return hd('Bilan de la semaine')+`<p>Semaine du ${fdate(w,{day:'numeric',month:'long'})}. Claude croise ton journal, tes routines et tes séances, puis te propose 3 quêtes pour la suite.</p>
   <div class="pan mt"><p>${n.length} page${n.length>1?'s':''} de journal${un?`, dont ${un} pas encore lue${un>1?'s':''}`:''}</p><p>${S.gym.log.filter(l=>inWeek(l.date,w)).length} séance(s) de gym</p><p>${[...Array(7)].filter((_,i)=>(S.days[plus(w,i)]?.p||0)>=S.goal).length} journée(s) validée(s)</p></div>
   ${w===monday(today())&&dow(today())<7?'<p class="tip mt">La semaine n\'est pas finie. Tu peux faire un bilan maintenant, mais il sera plus juste dimanche.</p>':''}
   ${modeIA()==='abo'?`${btnC(PHR.bilan,'Demander mon bilan à Claude')}${IA.key?`<button class="lk mt" data-a="genbilan" ${b?'disabled':''}>${b?'Claude réfléchit…':'Le faire avec la clé API'}</button>`:''}`:`<button class="b go mt2" data-a="genbilan" ${b?'disabled':''}>${b?'Claude réfléchit, environ une minute…':'Faire mon bilan'}</button>`}`;
  const nx=plus(w,7);
  return hd(`Semaine du ${fdate(w,{day:'numeric',month:'long'})}`)+`${r.alerte?ALERT:''}<p class="mt" style="font-size:18px">${esc(r.resume)}</p>${ul('Ce qui marche',r.marche)}${ul('Ce qui te freine',r.freine)}${ul('Pour la semaine prochaine',r.conseils)}
  ${r.quetes.length?`<h3 class="mt2">Quêtes proposées</h3>${r.quetes.map(q=>`<div class="pan mt"><b>${esc(q.t)}</b> <span style="color:var(--gold)">${q.x} fois</span><p class="mu sm">${esc(q.p)}</p></div>`).join('')}${r.acc?'<p class="mu mt">Quêtes acceptées.</p>':`<button class="b gold mt" data-a="accq">Accepter ces quêtes</button>`}`:''}
  ${r.question?`<h3 class="mt2">À creuser dans ton journal</h3><p>${esc(r.question)}</p>`:''}${IA.key?`<button class="lk mt2" data-a="genbilan" ${b?'disabled':''}>${b?'Claude réfléchit…':'Refaire ce bilan'+(modeIA()==='abo'?' avec la clé API':'')}</button>`:''}`}
async function genBilan(w){const id='b'+w;if(U.busy[id])return;U.busy[id]=1;layer();
  try{await Lien.sync().catch(()=>{});for(const j of S.journal.filter(j=>inWeek(j.date,w)&&!j.text&&j.ph.length))await lire(j.id,true).catch(e=>{if(/autre appareil/.test(e.message))return;throw e});
   const r=await IA.week(w),old=S.reports[w];delete U.busy[id];if(old?.acc)r.acc=false;gain(()=>{S.reports[w]=r})}catch(e){toast(e.message)}finally{delete U.busy[id];refresh()}}

// ── Progrès
function line(pts,o={}){ // [[date,val]]
  if(!pts.length)return'';const W=320,H=130,v=pts.map(p=>p[1]).concat(o.g??[]),a=Math.min(...v),b=Math.max(...v),lo=a===b?a-1:a-(b-a)*.12,hi=a===b?b+1:b+(b-a)*.12,span=Math.max(1,diff(pts[0][0],pts.at(-1)[0])),X=k=>pts.length<2?W/2:8+diff(pts[0][0],k)/span*(W-16),Y=n=>H-22-(n-lo)/(hi-lo)*(H-40);
  let d='';pts.forEach((p,i)=>{d+=i?(o.step?`H${X(p[0])}V${Y(p[1])}`:`L${X(p[0])} ${Y(p[1])}`):`M${X(p[0])} ${Y(p[1])}`});
  return`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="De ${(o.f||kg)(pts[0][1])} à ${(o.f||kg)(pts.at(-1)[1])}">${o.g?`<line x1="0" x2="${W}" y1="${Y(o.g)}" y2="${Y(o.g)}" stroke="#a3c2bd" stroke-dasharray="4 4"/><text x="${W}" y="${Y(o.g)-5}" text-anchor="end" fill="#a3c2bd" font-size="12">objectif ${kg(o.g)}</text>`:''}<path d="${d}" fill="none" stroke="#e7c36c" stroke-width="3"/>${pts.map(p=>`<rect x="${X(p[0])-3}" y="${Y(p[1])-3}" width="6" height="6" fill="#f08a2e"/>`).join('')}<text x="4" y="${H-4}" fill="#a3c2bd" font-size="12">${fdate(pts[0][0],{day:'numeric',month:'short'})}</text>${pts.length>1?`<text x="${W-4}" y="${H-4}" text-anchor="end" fill="#a3c2bd" font-size="12">${fdate(pts.at(-1)[0],{day:'numeric',month:'short'})}</text>`:''}</svg>`}
const exPts=id=>{const b=EX[id].t==='bw';return S.gym.log.filter(l=>l.ex[id]).map(l=>[l.date,b?Math.max(...l.ex[id].r):l.ex[id].w])};
function vProg(){
  const l=level(),s=streak(),t=today(),bl=S.gym.body,nx=RANGS.find(r=>r[0]>l.n),W=16,st=plus(monday(t),-(W-1)*7);
  const cells=[...Array(W*7)].map((_,i)=>{const k=plus(st,i),p=S.days[k]?.p||0;return`<i style="background:${k>t?'transparent':s.st[k]==='joker'?'#8fd0ea':p>=S.goal?'#e7c36c':p>=40?'#8d7c4a':p>0?'#3f5a4d':'#0c2b30'}"></i>`}).join('');
  const hs=S.habits.map(h=>{let d=0,n=0;for(let i=0;i<14;i++){const k=plus(t,-i);if(k<S.created)break;if(!applies(h,k)||(k===t&&!isDone(k,h.id)))continue;n++;if(isDone(k,h.id))d++}return{h,n,p:n?Math.round(d/n*100):0}}).filter(x=>x.n);
  const ex=[...new Set(S.gym.log.flatMap(x=>Object.keys(x.ex)))].filter(i=>EX[i]);
  return`<main><h1>Progrès</h1>
  <div class="pan mt2"><div class="row sp"><h3>Niveau ${l.n}, ${l.r}</h3><span class="mu sm">${nb(xp())} XP au total</span></div><div style="margin:10px 0 6px">${xpBar(l)}</div><p class="mu sm">${nx?`Prochain rang : ${nx[1]}, au niveau ${nx[0]}.`:'Rang le plus haut atteint.'}</p></div>
  ${vObjs()}
  <h2>Régularité</h2><div class="pan"><div class="row" style="gap:26px;margin-bottom:12px"><span class="stat">${ico('fire',22)}${s.n} en cours</span><span class="stat">${ico('cup2',22)}${s.best} record</span></div><div class="heat" role="img" aria-label="Tes 16 dernières semaines">${cells}</div><p class="mu sm mt">Un carré par jour, 16 semaines. Doré : journée validée. Bleu : joker utilisé.</p></div>
  <h2>Habitudes, 14 derniers jours</h2><div class="pan">${hs.map(x=>`<div class="row" style="min-height:42px">${ico(x.h.ic,20)}<span class="gr sm">${esc(hn(x.h))}${x.h.rt==='s'&&x.h.n==='Lecture'?' du soir':''}</span><div class="bar t" style="width:90px"><i style="width:${x.p}%"></i></div><span class="f" style="width:46px;text-align:right">${x.p} %</span></div>`).join('')||'<p class="mu">Coche ta première habitude pour lancer les statistiques.</p>'}</div>
  ${vTemps()}
  <h2>Mes charges</h2><div class="pan">${ex.length?ex.map(i=>{const e=EX[i],w=S.gym.w[i],g=w?(w.cur||0)-(w.start||0):0;return`<button class="exl" data-a="exo" data-id="${i}"><span class="gr"><b>${e.n}</b><br><span class="mu sm">${e.t==='bw'?'Record '+Math.max(...exPts(i).map(p=>p[1]))+' '+e.u:`Départ ${kg(w?.start)}, maintenant ${kg(w?.cur)}`}</span></span>${e.t==='bw'?'':`<b style="color:${g>0?'var(--gold)':'var(--mu)'}">${g>0?'+':''}${kg(g)}</b>`}</button>`}).join(''):'<p class="mu">Après ta première séance, tu verras ici ton poids de départ, ton poids actuel et ta courbe.</p>'}</div>
  <h2>Poids du corps</h2><div class="pan">${bl.length?line(bl.map(b=>[b.d,b.kg]),{g:S.gym.target}):'<p class="mu">Pèse-toi une fois par semaine, le matin.</p>'}<div class="row mt"><input id="bk" inputmode="decimal" placeholder="Poids, kg" aria-label="Poids du jour en kg"><button class="b w gold" data-a="peser">Ajouter</button></div><div class="row mt"><input id="bt" inputmode="decimal" placeholder="Objectif, kg" aria-label="Objectif en kg" value="${S.gym.target||''}"><button class="b w" data-a="cible">Fixer</button></div></div>
  <h2>Badges</h2><div class="bad">${badges().map(b=>`<div class="pan ${b.ok?'':'no'}">${ico(b.ic,34)}<b>${b.n}</b><span class="mu">${b.ok?b.d:`${nb(b.v)} / ${b.x}`}</span></div>`).join('')}</div></main>`;
}

// ── Feuilles
const hd=(t)=>`<header><h2 style="margin:0">${esc(t)}</h2><button class="ib" data-a="fermer" aria-label="Fermer"><span class="f" style="font-size:28px">×</span></button></header>`;
const SH={
 seance:shSeance,page:shPage,jourj:shJour,bilan:shBilan,
 onb:()=>`<div class="big" style="min-height:auto;padding-top:6px">${ico('sun',72)}<h1>Life OS</h1><p>Chaque jour est une étape sur la carte. Coche tes routines, gagne des XP et garde ta série en vie.</p></div>
  <div class="pan mt2"><p class="row">${ico('fire',26)}<span>Atteins ${S.goal} % de ta journée pour la valider et prolonger ta série.</span></p><p class="row mt">${ico('shield',26)}<span>7 jours validés d'affilée donnent un joker. Un joker sauve ta série si tu rates un jour.</span></p><p class="row mt">${ico('map',26)}<span>Le dimanche, Claude fait ton bilan et te donne 3 quêtes.</span></p></div>
  <button class="b go mt2" data-a="onbok">Commencer</button>${CLOUD.url?'<button class="lk mt" data-a="reglages" data-s="svg">J\'ai déjà un code de récupération</button>':''}`,
 niveau:()=>`<div class="big">${ico('star',110)}<h1 style="font-size:40px">Niveau ${U.sd.n}</h1><p style="font-size:19px">Rang : ${U.sd.r}</p><button class="b go" data-a="fermer">Continuer</button></div>`,
 note:()=>{const h=S.habits.find(x=>x.id===U.sd.id);return hd(hn(h))+`<label for="hn">Note</label><textarea id="hn" rows="11">${esc(h.note||'')}</textarea><button class="b go mt" data-a="savenote">Enregistrer</button>${h.id==='reveil'&&wakeOn()&&editable(curK())?'<button class="b mt" data-a="leverfix">Corriger l\'heure de lever</button>':''}`},
 exo:()=>{const id=U.sd.id,e=EX[id],p=exPts(id),w=S.gym.w[id];return hd(e.n)+`<p class="mu">${e.mu}. ${e.s} séries de ${e.lo} à ${e.hi} ${e.u==='s'?'secondes':e.u}, ${e.rest} s de repos.</p>
  ${e.t!=='bw'?`<div class="pan mt"><div class="stp"><button class="ib" data-a="xw" data-id="${id}" data-d="-1" aria-label="Moins lourd">−</button><div style="text-align:center"><div class="num">${w?.cur==null?'?':String(w.cur).replace('.',',')}</div><div class="mu sm">kg${e.t==='db'?' par haltère':''}</div></div><button class="ib" data-a="xw" data-id="${id}" data-d="1" aria-label="Plus lourd">+</button></div>${w?`<p class="mu sm mt" style="text-align:center">Départ : ${kg(w.start)}, le ${fdate(w.d,{day:'numeric',month:'long'})}</p>`:''}</div>`:''}
  ${p.length&&e.t!=='bw'?`<div class="pan mt">${line(p,{step:1})}</div>`:''}<h3 class="mt2">Le mouvement</h3><ol>${e.d.map(x=>`<li>${x}</li>`).join('')}</ol><h3 class="mt2">À surveiller</h3><ul>${e.tips.map(x=>`<li>${x}</li>`).join('')}</ul>`},
 depart:()=>hd('Mes poids')+`<p class="mu">Règle ce que tu soulèves aujourd'hui. Le premier poids réglé devient ton point de départ. En cas de doute, commence plus léger.</p>${Object.entries(S.gym.sess).map(([,x])=>`<h3 class="mt2">${x.n}</h3><div class="pan mt">${x.ex.filter(i=>EX[i].t!=='bw').map(i=>`<div class="exl"><span class="gr">${EX[i].n}<br><span class="mu sm">${EX[i].t==='cable'?'poulie':EX[i].t==='db'?'par haltère':'un haltère'}</span></span><div class="stp s"><button class="ib" data-a="xw" data-id="${i}" data-d="-1" aria-label="Moins">−</button><div class="num" style="min-width:52px">${S.gym.w[i]?.cur==null?'?':String(S.gym.w[i].cur).replace('.',',')}</div><button class="ib" data-a="xw" data-id="${i}" data-d="1" aria-label="Plus">+</button></div></div>`).join('')}</div>`).join('')}<button class="b go mt2" data-a="fermer">Enregistrer</button>`,
 remplacer:()=>{const x=curE(),c=S.gym.cur;return hd('Remplacer')+`<p class="mu">Le remplacement reste en place pour tes prochaines séances.</p><div class="pan mt">${Object.keys(EX).filter(i=>i!==x.id&&!c.ex.some(y=>y.id===i)&&(EX[i].g===EX[x.id].g||(['quads','ischios'].includes(EX[i].g)&&['quads','ischios'].includes(EX[x.id].g)))).map(i=>`<button class="exl" data-a="remp" data-id="${i}"><span class="gr"><b>${EX[i].n}</b><br><span class="mu sm">${EX[i].mu}</span></span></button>`).join('')||'<p>Pas d\'autre exercice pour ce muscle.</p>'}</div>`},
 finir:()=>{const c=S.gym.cur,n=c.ex.reduce((a,x)=>a+x.sets.filter(s=>s.ok).length,0),t=c.ex.reduce((a,x)=>a+x.sets.length,0);return hd('Finir la séance')+`<p>${n} séries validées sur ${t}.</p><div class="mt"><label class="ck"><input type="checkbox" data-f="bike">Venu à vélo (+20 XP)</label><label class="ck"><input type="checkbox" data-f="run">Tapis de course (+15 XP)</label></div><button class="b go mt" data-a="finirok">${n?'Terminer':'Annuler la séance'}</button><button class="b mt" data-a="reprendre">Continuer</button>`},
 logv:()=>{const l=S.gym.log.find(x=>x.id===U.sd.id);if(!l)return'';const vol=Object.entries(l.ex).reduce((a,[i,x])=>a+x.w*(EX[i]?.t==='db'?2:1)*x.r.reduce((b,r)=>b+r,0),0);return hd(U.sd.neuf?'Séance terminée':S.gym.sess[l.s]?.n||'Séance')+`<p>${fdate(l.date)}, ${dureeOk(l)?l.min+' min':'durée à préciser'}, +${l.xp} XP${l.bike?', à vélo':''}${l.run?', avec tapis':''}</p><p class="mu">${nb(vol)} kg soulevés au total</p><label for="ld">Durée en minutes</label><div class="row"><input id="ld" inputmode="numeric" value="${dureeOk(l)?l.min:''}"><button class="b w" data-a="duree">Corriger</button></div><div class="pan mt">${Object.entries(l.ex).map(([i,x])=>`<div class="exl"><span class="gr"><b>${EX[i]?.n}</b><br><span class="mu sm">${x.r.join(' / ')} ${EX[i]?.u}${x.f?', '+({facile:'facile',bien:'juste bien',dur:'dur'})[x.f]:''}</span></span><b>${x.w?kg(x.w):''}</b></div>`).join('')}</div>${U.sd.neuf?'<button class="b go mt2" data-a="fermer">Continuer</button>':`<button class="lk mt" style="color:var(--red)" data-a="supl">Supprimer cette séance</button>`}`},
 ecrire:()=>hd('Écrire dans le journal')+`<textarea id="et" rows="12" placeholder="${rtNow2()==='m'?'Comment tu te sens ce matin ? Qu\'est-ce qui compte aujourd\'hui ?':'Qu\'est-ce qui s\'est passé aujourd\'hui ? Comment tu te sens ?'}"></textarea><button class="b go mt" data-a="saveecrit">Enregistrer</button>`,
 versions:()=>hd('Revenir à une date')+`<p class="mu">L'app garde l'état de fin de journée des 30 derniers jours où tu l'as utilisée. Choisir une date remplace l'état actuel sur tous tes appareils.</p>${!U.sd.l?'<p class="mt">Chargement…</p>':U.sd.l.length?`<div class="pan mt">${U.sd.l.map(j=>`<button class="exl" data-a="revenir" data-j="${j}"><b>${fdate(j)}</b></button>`).join('')}</div>`:'<p class="tip mt">Pas encore d\'ancienne version. La première apparaîtra demain.</p>'}`,
 lever:shLever,finoutil:shFinOutil,obj:shObj,
 outil:shOutil,reglages:shReglages,habs:shHabs,hab:shHab,
 confirm:()=>hd(U.sd.t)+`<p>${esc(U.sd.m)}</p><button class="b mt2" style="background:#c75b3a" data-a="confok">${esc(U.sd.b)}</button><button class="b mt" data-a="fermer">Annuler</button>`
};
let confFn=null;const confirm_=(t,m,b,f)=>{confFn=f;open_('confirm',{t,m,b})};
function layer(){
  const L=$('#layer'),o=$('.sh',L),same=o&&L.dataset.s===U.sheet+(U.sd.id||'')+(U.sheet==='seance'?S.gym.cur?.i:''),y=same?o.scrollTop:0;
  if(!U.sheet){L.innerHTML='';document.body.style.overflow='';return}
  const full=['seance','onb','reglages','habs','depart','outil','niveau','bilan','page','jourj'].includes(U.sheet);
  L.innerHTML=`<div class="lay" data-a="${full?'':'fond'}"><section class="sh ${full?'full':''}" role="dialog" aria-modal="true">${SH[U.sheet]()}</section></div>`;
  L.dataset.s=U.sheet+(U.sd.id||'')+(U.sheet==='seance'?S.gym.cur?.i:'');document.body.style.overflow='hidden';$('.sh',L).scrollTop=y;
  if(U.sheet==='seance')drawTim();
  if(U.sheet==='page'){const j=S.journal.find(x=>x.id===U.sd.id),b=$('#phs');if(b)Promise.all(j.ph.map(p=>Ph.get(p))).then(a=>{const g=a.filter(Boolean);b.innerHTML='';g.forEach(x=>{const i=new Image();i.src=URL.createObjectURL(x);i.onload=()=>URL.revokeObjectURL(i.src);i.alt='Page de journal';b.append(i)});if(!g.length)b.innerHTML='<p class="mu sm">Photos restées sur un autre appareil.</p>'}).catch(()=>{})}
}

// ── Outils guidés : minuteur, respiration calme, Wim Hof
let TO=null;
const garde=T=>{try{T?localStorage.setItem('lifeos_tool',JSON.stringify(T)):localStorage.removeItem('lifeos_tool')}catch(e){}};
// Séance Wim Hof quittée en route : les rétentions déjà faites sont gardées
function stopTool(){if(TO){clearInterval(TO.iv);garde(null);if(TO.ret.length&&!TO.saved&&editable(TO.k)){const d=day(TO.k);d.r=[...(d.r||[]),...TO.ret];save()}TO=null;if(!S.gym.cur)awake(false)}}
function shOutil(){
  const h=S.habits.find(x=>x.id===U.sd.id);
  if(!TO)return hd(h.n)+(h.tool==='wim'?`<div class="tip al"><b>À faire assis ou allongé, au sec.</b> Jamais dans l'eau, dans la douche ou en conduisant : cette respiration peut faire perdre connaissance. Attends d'avoir retrouvé une respiration normale, au moins quelques minutes, avant le bain glacé. Arrête si tu as un malaise. Demande d'abord à un médecin si tu as un problème cardiaque, une épilepsie ou de la tension.</div><ol class="mt"><li>30 respirations amples, sans forcer</li><li>Expire et retiens tant que c'est confortable</li><li>Inspire à fond et tiens 15 secondes</li><li>3 tours en tout</li></ol>`:h.tool==='pace'?`<p>Inspire 5 secondes, expire 5 secondes, pendant ${h.min} minutes. Suis le cercle.</p>`:`${h.note?`<p class="tip cold">${esc(h.note)}</p>`:''}<div class="big" style="min-height:30dvh"><div class="num" style="font-size:80px">${h.min}:00</div></div>`)+`<button class="b go mt2" data-a="toolgo">Commencer</button><button class="b mt" data-a="toolok">Cocher sans minuteur</button>`;
  return hd(h.n)+`<div class="big"><p class="f" id="tl" style="font-size:22px"></p><div class="orb" id="orb"><span class="num" id="tv"></span></div><p class="mu" id="ts" style="min-height:26px"></p></div><div id="tb"></div>`;
}
function toolGo(rep){
  const h=S.habits.find(x=>x.id===U.sd.id);const lib=libre(h);if(!rep?.t0)beep(SFX.go);awake(true);TO={h,k:rep?.k||curK(),ret:[],t0:rep?.t0||Date.now(),ph:'r',n:0,round:1,p0:Date.now(),last:-1};if(lib)garde({id:h.id,k:TO.k,t0:TO.t0});layer();
  const orb=(s,d)=>{const o=$('#orb');if(o){o.style.transitionDuration=d+'s';o.style.transform=`scale(${s})`}};
  const btn=(a,t)=>{const b=$('#tb');if(b&&b.dataset.k!==t){b.dataset.k=t;b.innerHTML=`<button class="b go" data-a="${a}">${t}</button>`}};
  const set=(l,v,s='')=>{if($('#tl')){$('#tl').textContent=l;$('#tv').textContent=v;$('#ts').textContent=s}};
  const tick=()=>{const T=TO;if(!T||!$('#orb'))return;const e=(Date.now()-T.t0)/1000,p=(Date.now()-T.p0)/1000;
   if(T.over)return;
   if(h.tool==='wim'){
    if(T.ph==='r'){const c=Math.floor(p/3.4);if(c>=30){T.ph='h';T.p0=Date.now();T.last=-1;beep(SFX.rep);vib(200);orb(.6,1.5);return}
      const half=Math.floor((p%3.4)/1.7),kk=c*2+half;if(kk!==T.last){T.last=kk;orb(half?.62:1.05,1.6)}set(half?'Expire':'Inspire',c+1,`Tour ${T.round} sur 3, respiration ${c+1} sur 30`);btn('toolskip','Passer à la rétention')}
    else if(T.ph==='h'){set('Poumons vides, retiens',mmss(Math.floor(p)),`Tour ${T.round} sur 3. Ne force jamais.`);btn('toolskip','Je respire')}
    else{const r=Math.ceil(15-p);if(r<=0){if(T.round>=3){fin();return}T.round++;T.ph='r';T.p0=Date.now();T.last=-1;beep(SFX.go);return}if(T.last!==1){T.last=1;orb(1.05,1)}set('Inspire et tiens',r,T.der?`Tu as retenu ${mmss(T.der)}`:`Tour ${T.round} sur 3`);const b=$('#tb');if(b&&b.dataset.k){b.dataset.k='';b.innerHTML=''}}
   }else{const tot=h.min*60,r=Math.max(0,Math.ceil(tot-e));
    if(h.tool==='pace'){const s=Math.floor(e/5)%2;if(Math.floor(e/5)!==T.last){T.last=Math.floor(e/5);orb(s?.6:1.05,5)}set(s?'Expire':'Inspire',5-Math.floor(e%5),'Reste '+mmss(r))}else if(lib&&!r){if(!T.bip){T.bip=1;if(e<tot+5){beep(SFX.fin);vib([200,100,200])}}set(`${h.min} min atteintes, continue si tu veux`,mmss(Math.floor(e)),'+'+mmss(Math.floor(e-tot))+' au-delà de ton objectif')}else set('',mmss(r));
    btn('toolok','Terminer et cocher');if(!r&&!lib)fin()}
  };
  const fin=()=>{TO.over=1;TO.t1=Date.now();beep(SFX.fin);vib([200,100,200]);set('Terminé','OK');orb(1,.5);btn('toolok','Cocher')};
  TO.skip=()=>{if(TO.ph==='h'){const s=Math.round((Date.now()-TO.p0)/1000);TO.der=s>=5?s:0;if(s>=5)TO.ret.push(s)}TO.ph=TO.ph==='r'?'h':'f';TO.p0=Date.now();TO.last=-1;if(TO.ph==='h')orb(.6,1);beep(SFX.rep)};
  tick();TO.iv=setInterval(tick,200);
}

// ── Réglages
function shReglages(){
  const st=S.gym.step,c=Cloud.code,sel=(id,o,v,x='')=>`<select id="${id}" ${x}>${o.map(([a,n])=>`<option value="${a}" ${String(a)===String(v)?'selected':''}>${n}</option>`).join('')}</select>`;
  return hd('Réglages')+`
  <div class="pan"><h3>Mes routines</h3><p class="mu sm">Ajouter, retirer, réordonner, changer les durées.</p><button class="b mt" data-a="habs">Modifier mes routines</button><label for="goal">Objectif pour valider une journée</label>${sel('goal',[[50,'50 %'],[60,'60 %'],[70,'70 %'],[80,'80 %'],[90,'90 %'],[100,'100 %']],S.goal,'data-c="goal"')}<label for="fast">Fenêtre de repas (jeûne de 16 h)</label>${sel('fast',[8,9,10,11,12,13,14].map(n=>[n,`${hh(n)} à ${hh(n+8)}`]),S.fast,'data-c="fast"')}</div>
  <div class="pan"><h3>Réveil progressif</h3><label class="ck"><input type="checkbox" data-c="won" ${wakeOn()?'checked':''}>Avancer l'heure par paliers de 15 minutes</label>${wakeOn()?`<p class="mu sm">3 matins tenus d'affilée font avancer l'heure. 3 matins manqués la font reculer d'un cran. Règle aussi l'alarme de ton téléphone.</p><label for="wcur">Réveil actuel</label>${sel('wcur',[...Array(21)].map((_,i)=>[240+i*15,hm2(240+i*15)]),S.wake.cur,'data-c="wcur"')}<label for="wgoal">Objectif final</label>${sel('wgoal',[...Array(17)].map((_,i)=>[240+i*15,hm2(240+i*15)]),S.wake.goal,'data-c="wgoal"')}<p class="mu sm mt">Coucher conseillé : ${hm2(bedOf())} au plus tard.</p>`:''}</div>
  <div class="pan" id="s-ia"><h3>Claude</h3>${Lien.on()?`<label for="mia">Qui lit et analyse</label>${sel('mia',[['abo','Mon abonnement, via le connecteur'],['api','Ma clé API, automatiquement']],modeIA(),'data-c="mia"')}<p class="mu sm" style="margin-top:6px">Avec l'abonnement, la clé API ne sert que si tu appuies sur un bouton « clé API ».</p>`:''}<label for="cle">Clé API ${IA.key?'(enregistrée)':''}</label><input id="cle" type="password" autocomplete="off" placeholder="${IA.key?'•••••••• '+esc(IA.key.slice(-4)):'sk-ant-…'}"><p class="mu sm" style="margin-top:6px">La clé suit sur tes appareils reliés, chiffrée avec ta sauvegarde. Elle n'est jamais dans les fichiers exportés. Tes pages de journal sont envoyées à Anthropic pour être lues.</p><button class="b gold mt" data-a="savecle" ${U.busy.cle?'disabled':''}>${U.busy.cle?'Vérification…':'Enregistrer et tester'}</button>${IA.key?'<button class="lk" data-a="supcle">Retirer la clé</button>':''}<label for="mod">Modèle</label>${sel('mod',[['claude-haiku-5-5','Haiku 5.5, le moins cher'],['claude-sonnet-5-6','Sonnet 5.6, équilibré'],['claude-opus-5-6','Opus 5.6, le plus fin']],S.set.model,'data-c="model"')}</div>
  ${CLOUD.url?`<div class="pan" id="s-mic"><h3>Connecteur Claude</h3>${Lien.on()?`<p class="mu sm">Adresse de ton connecteur. Garde-la pour toi : elle ouvre ton journal et toutes les données de l'app, comme un mot de passe.</p><p class="mt" style="font:600 13.5px/1.5 ui-monospace,monospace;user-select:all;overflow-wrap:anywhere">${Lien.url()}</p><button class="b gold mt" data-a="copmic">Copier l'adresse</button><p class="mt" style="font-weight:650">À faire une seule fois</p><ol class="sm"><li>Ouvre claude.ai dans Chrome, puis la page Connecteurs</li><li>Ajoute un connecteur personnalisé nommé « Life OS »</li><li>Colle l'adresse, choisis « sans connexion » si on te le demande, puis valide</li></ol><p class="mu sm">Ensuite, dis à Claude : « Note dans mon journal… »</p><div class="row mt"><button class="b" data-a="micnew">Changer l'adresse</button><button class="b" data-a="micoff">Couper le lien</button></div>`:`<p class="mu sm">Raconte ta journée à Claude, à la voix, quand tu veux. Tes entrées arrivent ici et se regroupent avec tes pages manuscrites. Le texte du journal est chiffré dans la base.</p><button class="b gold mt" data-a="micon" ${U.busy.mic?'disabled':''}>${U.busy.mic?'Création…':'Créer mon connecteur'}</button>`}</div>`:''}
  <div class="pan" id="s-svg"><h3>Sauvegarde</h3>${CLOUD.url?(c?`<p>${Cloud.last?'Automatique, après chaque changement. Dernière : '+new Date(Cloud.last).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'}):'Pas encore envoyée.'}</p><p class="mu sm mt">Ton code de récupération. Garde-le hors du téléphone : sans lui, personne ne peut déchiffrer tes données, toi compris.</p><p class="mt" style="font:700 17px/1.6 ui-monospace,monospace;user-select:all;overflow-wrap:anywhere">${Cloud.show(c)}</p><div class="row mt"><button class="b" data-a="copcode">Copier</button><button class="b" data-a="sync">Synchroniser</button></div>${S.codeok?'':'<button class="b gold mt" data-a="codeok">J\'ai noté mon code</button>'}<button class="lk mt" data-a="versions">Revenir à une date précédente</button>`:`<p class="mu sm">Sauvegarde chiffrée automatique : routines, gym, texte du journal, bilans. Elle garde aussi tes appareils synchronisés. Les photos restent sur l'appareil qui les a prises.</p><button class="b gold mt" data-a="cloudon">Activer la sauvegarde</button>`)+`<label for="rc">Relier cet appareil avec le code d'un autre</label><input id="rc" autocomplete="off" autocapitalize="characters" placeholder="XXXX-XXXX-…"><button class="b mt" data-a="pull">Relier cet appareil</button>`:'<p class="mu sm">La sauvegarde en ligne n\'est pas encore branchée. Exporte un fichier de temps en temps.</p>'}
  <div class="row mt"><button class="b" data-a="export">Exporter</button><label class="b" style="margin:0;font-size:16px">Importer<input type="file" accept="application/json,.json" data-c="import" style="position:absolute;opacity:0;width:1px;height:1px"></label></div></div>
  <div class="pan"><h3>Gym</h3>${[1,2,3,4,5,6,7].map(d=>`<div class="row"><span style="width:44px;font-weight:600">${JL[d]}</span>${sel('pl'+d,[['','Repos'],...Object.entries(S.gym.sess).map(([i,x])=>[i,x.n])],S.gym.plan[d]||'',`data-c="plan" data-d="${d}" aria-label="${JL[d]}"`)}</div>`).join('<div style="height:6px"></div>')}
   ${[['db','Écart entre deux haltères (kg)'],['max','Haltère le plus lourd (kg)'],['cable','Poids d\'une plaque de la poulie (kg)'],['cmax','Poids maximum de la poulie (kg)']].map(([i,n])=>`<label for="st${i}">${n}</label><input id="st${i}" inputmode="decimal" value="${st[i]}" data-c="step" data-k="${i}">`).join('')}</div>
  <div class="pan"><label class="ck"><input type="checkbox" data-c="son" ${S.set.son?'checked':''}>Sons</label></div><div style="height:30px"></div>`;
}
function shHabs(){return hd('Mes routines')+['m','s'].map(rt=>{const L=S.habits.filter(h=>h.rt===rt&&!h.qw);return`<h3 class="mt2">${rt==='m'?'Matin':'Soir'}</h3><div class="pan mt">${L.map((h,i)=>`<div class="exl">${ico(h.ic,24)}<button class="gr" style="min-height:44px" data-a="hab" data-id="${h.id}"><b>${esc(hn(h))}</b><br><span class="mu sm">${h.min||0} min${h.bonus?', bonus':''}</span></button><button class="ib" data-a="hmove" data-id="${h.id}" data-d="-1" ${i?'':'disabled style="opacity:.3"'} aria-label="Monter">▲</button><button class="ib" data-a="hmove" data-id="${h.id}" data-d="1" ${i<L.length-1?'':'disabled style="opacity:.3"'} aria-label="Descendre">▼</button></div>`).join('')}</div><button class="b mt" data-a="hab" data-rt="${rt}">Ajouter une habitude</button>`}).join('')}
function shHab(){const h=S.habits.find(x=>x.id===U.sd.id)||{rt:U.sd.rt,n:'',ic:'star',min:10};
  const ic=U.sd.ic||(U.sd.ic=h.ic);
  return hd(h.id?'Modifier':'Nouvelle habitude')+`<label for="hnm">Nom</label><input id="hnm" value="${esc(h.n)}" maxlength="50"><label>Icône</label><div class="chips">${['sun','lotus','wind','ice','cup','pen','book','bell','leaf','moon','bed','heart','star','bike'].map(i=>`<button class="ib" style="background:${i===ic?'var(--gold)':'var(--pan)'}" data-a="hic" data-i="${i}" aria-pressed="${i===ic}" aria-label="Icône ${i}">${ico(i,26)}</button>`).join('')}</div>
  <label for="hmi">Durée en minutes</label><input id="hmi" inputmode="numeric" value="${h.min||0}">
  ${h.auto==='gym'?'<p class="mu mt">Les jours suivent ton programme de gym.</p>':`<label>Jours</label><div class="chips">${[1,2,3,4,5,6,7].map(d=>`<label class="ck" style="margin:0"><input type="checkbox" data-day="${d}" ${!h.days||h.days.includes(d)?'checked':''}>${JL[d]}</label>`).join('')}</div>`}
  <label class="ck mt"><input type="checkbox" id="hbo" ${h.bonus?'checked':''}>Bonus : rapporte des XP sans compter dans la journée</label>
  <label for="hno">Note</label><textarea id="hno" style="min-height:90px">${esc(h.note||'')}</textarea><button class="b go mt" data-a="habsave">Enregistrer</button>${h.id?'<button class="lk mt" style="color:var(--red)" data-a="habdel">Retirer de ma routine</button>':''}`}

const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:null};
const A={
 tab(d){U.tab=d.t;U.k=null;if(d.t!=='jour')guard();render();scrollTo(0,0)},
 rt(d){U.rt=d.r;render()},voirjour(d){U.k=d.k===today()?null:d.k;render()},
 cocher(d,el){const k=curK();if(!editable(k))return;const h=S.habits.find(x=>x.id===d.id),t=now().getHours();if(h.fx==='open'&&k===today()&&!isDone(k,h.id)&&t>=3&&t<S.fast)return toast(`Tu es encore en jeûne. La boisson, c'est à partir de ${hh(S.fast)}.`);gain(()=>setHab(k,d.id,!isDone(k,d.id)),el)},
 leverfix(){open_('lever')},leverh(){const v=$('#lh').value;if(!/^\d\d:\d\d$/.test(v))return toast('Choisis une heure.');const k=curK();close_();setLever(k,+v.slice(0,2)*60+ +v.slice(3))},
 async claude(d){Lien.sync().catch(()=>{});let ok=true;try{await navigator.clipboard.writeText(d.p)}catch(e){ok=false}toast(ok?'Demande copiée. Colle-la dans Claude.':'Dis à Claude : « '+d.p+' »');setTimeout(()=>window.open('https://claude.ai/new','_blank'),ok?900:2600)},
 obj(d){open_('obj',{id:d.id})},objsave(){const t=$('#ot').value.trim();if(!t)return toast('Écris ton objectif.');S.objs=S.objs||[];let o=S.objs.find(x=>x.id===U.sd.id);if(!o){o={id:'o'+uid(),st:'en_cours'};S.objs.push(o)}Object.assign(o,{t,p:$('#op').value.trim(),e:$('#oe').value,a:$('#oa').value.trim(),u:Date.now()});if($('#os'))o.st=$('#os').value;save();close_()},objdel(){const id=U.sd.id;confirm_('Supprimer l\'objectif','Il disparaît de l\'app et des analyses de Claude.','Supprimer',()=>{const o=S.objs.find(x=>x.id===id);o.st='supprime';o.u=Date.now();save();close_()})},
 conseilvu(){for(const d of[today(),plus(today(),-1)])if(S.conseils?.[d])S.conseils[d].vu=true;save();render()},
 quete(d,el){const q=questsOf(monday(today())).find(x=>x.id===d.id),t=today();q.d=q.d||[];if(q.d.includes(t))gain(()=>{q.d=q.d.filter(x=>x!==t)},el);else{const f=q.d.length>=q.x;if(f)return toast('Quête déjà accomplie.');gain(()=>q.d.push(t),el);if(q.d.length<q.x)toast('Noté pour aujourd\'hui. Touche encore pour annuler.')}},
 outil(d){const h=S.habits.find(x=>x.id===d.id);if(h.auto==='gym'){U.tab='gym';guard();render();scrollTo(0,0)}else if(h.auto==='journal'){U.tab='journal';guard();render();scrollTo(0,0)}else open_('outil',{id:h.id})},
 toolgo(){toolGo()},toolskip(){TO&&TO.skip()},toolok(){const id=U.sd.id,T=TO,k=T?.k||curK(),s=T&&T.h.tool==='timer'?Math.round(((T.t1||Date.now())-T.t0)/1000):0,ret=T?.ret||[];if(T)T.saved=1;close_();if(!editable(k))return;
  gain(()=>{const d=day(k);if(s>=30){d.t=d.t||{};d.t[id]=(d.t[id]||0)+s}if(ret.length)d.r=[...(d.r||[]),...ret];if(!isDone(k,id))setHab(k,id,true);xpTemps(k,id)});
  if(!U.sheet&&T&&(ret.length||(libre(T.h)&&s>=30)))open_('finoutil',{id,k})},
 tpsfix(){const{id,k}=U.sd,v=Math.round(+$('#ft').value);if(!(v>=1&&v<=600))return toast('Écris une durée entre 1 et 600 minutes.');const d=day(k);d.t={...d.t,[id]:v*60};xpTemps(k,id);save();layer();toast('Durée corrigée.')},
 note(d){open_('note',{id:d.id})},savenote(){S.habits.find(x=>x.id===U.sd.id).note=$('#hn').value.trim();save();close_()},
 fermer(){if(U.sheet==='seance'){close_();return}if(['exo','remplacer','finir'].includes(U.sheet)&&S.gym.cur&&U.sd.ret){U.sheet='seance';U.sd={};layer();return}if(U.sheet==='page'&&U.sd.ret){U.sheet='jourj';U.sd={id:U.sd.ret};layer();return}if(U.sheet==='hab'){U.sheet='habs';U.sd={};layer();return}if(U.sheet==='habs'){open_('reglages');return}close_();if(!S.onb)open_('onb')},
 fond(d,el,e){if(e.target===el)A.fermer()},
 onbok(){S.onb=true;save();close_();navigator.storage?.persist?.()},
 sess(d){U.sess=d.s;render()},demarrer(d){startSess(d.s)},reprendre(){awake(true);open_('seance')},
 exo(d){open_('exo',{id:d.id,ret:U.sheet==='seance'})},depart(){open_('depart')},
 xw(d){const e=EX[d.id],w=S.gym.w[d.id];if(w?.cur==null)setW(d.id,e.t==='cable'?S.gym.step.cable*4:S.gym.step.db*2);else{const init=!S.gym.log.some(l=>l.ex[d.id]);setW(d.id,w.cur+d.d*stepOf(e));if(init){w.start=w.cur;w.d=today()}}if(S.gym.cur){const x=S.gym.cur.ex.find(y=>y.id===d.id);if(x)x.w=S.gym.w[d.id].cur}save();layer()},
 w(d){const x=curE();A.xw({id:x.id,d:d.d})},appliquer(d){const x=curE();x.w=setW(x.id,+d.w);beep(SFX.ok);save();layer()},
 r(d){const s=curE().sets[d.i],st=EX[curE().id].u==='s'?5:1;const v=Math.max(st,s.r+d.d*st);for(let i=+d.i;i<curE().sets.length;i++)if(i===+d.i||!curE().sets[i].ok)curE().sets[i].r=v;save();layer()},
 valider(d){const x=curE();if(EX[x.id].t!=='bw'&&x.w==null)return toast('Choisis d\'abord ton poids avec + et −.');S.gym.cur.tim=null;validSet(+d.i)},
 feel(d){curE().f=d.v;save();const c=S.gym.cur;if(c.i<c.ex.length-1){c.i++;save()}layer()},
 nav(d){const c=S.gym.cur;c.i=Math.max(0,Math.min(c.ex.length-1,c.i+ +d.d));c.auto=false;if(c.tim?.ph==='work')c.tim=null;save();layer()},
 passer(){timEnd()},plus15(){const t=S.gym.cur.tim;if(t){t.end+=15000;drawTim()}},stopauto(){S.gym.cur.auto=false;S.gym.cur.tim=null;layer()},
 auto(){const x=curE();if(EX[x.id].t!=='bw'&&x.w==null)return toast('Choisis d\'abord ton poids avec + et −.');S.gym.cur.auto=true;beep(SFX.go);startTim('work',EX[x.id].work);layer()},
 remplacer(){open_('remplacer',{ret:1})},remp(d){const c=S.gym.cur,o=curE().id;c.ex[c.i]=mkEx(d.id);c.tim=null;c.auto=false;const l=S.gym.sess[c.s].ex;l[l.indexOf(o)]=d.id;save();U.sheet='seance';U.sd={};layer()},
 finir(){open_('finir',{ret:1})},finirok(){endSess({bike:$('[data-f=bike]').checked,run:$('[data-f=run]').checked})},
 duree(){const l=S.gym.log.find(x=>x.id===U.sd.id),v=Math.round(+$('#ld').value);if(!l||!(v>=1&&v<=300))return toast('Écris une durée entre 1 et 300 minutes.');l.min=v;l.mok=true;save();layer();toast('Durée corrigée.')},
 logv(d){open_('logv',{id:d.id})},supl(){const id=U.sd.id;confirm_('Supprimer la séance','Ses XP et ses charges disparaissent de tes progrès.','Supprimer',()=>{S.gym.log=S.gym.log.filter(l=>l.id!==id);save();close_()})},
 ecrire(){open_('ecrire');$('#et').focus()},saveecrit(){const t=$('#et').value.trim();if(!t)return toast('Écris au moins une phrase.');close_();const j=newEntry(t,[]);if(autoAPI())lire(j.id)},
 page(d){open_('page',{id:d.id,ret:d.ret})},jourj(d){open_('jourj',{id:d.id})},regrouper(){Jour.make(U.sd.id)},plusj(){U.jmax=(U.jmax||30)+60;render()},jmo(d){S.journal.find(x=>x.id===U.sd.id).mo=d.v;save();layer()},lire(){lire(U.sd.id)},
 async toutlire(){U.busy.all=1;render();try{for(const j of S.journal.filter(x=>!x.ai&&x.via!=='chat'))await lire(j.id,true).catch(e=>{if(!/autre appareil/.test(e.message))throw e});if(S.journal.some(x=>!x.ai&&x.ph?.length&&x.via!=='chat'))toast('Les pages restantes se lisent sur l\'appareil qui a pris les photos.')}catch(e){toast(e.message)}delete U.busy.all;refresh()},
 supj(){const id=U.sd.id;confirm_('Supprimer la page','Le texte et les photos seront effacés pour de bon.','Supprimer',()=>{const j=S.journal.find(x=>x.id===id);j.ph.forEach(p=>Ph.del(p).catch(()=>{}));S.journal=S.journal.filter(x=>x.id!==id);save();close_()})},
 bilan(d){open_('bilan',{w:d.w,id:d.w})},genbilan(){genBilan(U.sd.w)},
 accq(){const w=U.sd.w,r=S.reports[w],t=monday(today()),n=t>w?t:plus(w,7),old=S.quests[n];const nq=[JSON.parse(JSON.stringify(Q0[0])),JSON.parse(JSON.stringify(Q0[1])),...r.quetes.map((q,i)=>lier({id:'c'+i+uid(),t:q.t,p:q.p,x:q.x,l:q.l||'',k:'main',d:[]},n))];S.quests[n]=[...nq,...(old||[]).filter(q=>q.k==='main'&&(q.d||[]).length)];r.acc=true;save();beep(SFX.ok);layer();toast(n===t?'Quêtes ajoutées à cette semaine.':'Quêtes prêtes pour lundi.')},
 peser(){const v=num($('#bk').value);if(!v||v<30||v>300)return toast('Entre un poids entre 30 et 300 kg.');const t=today();S.gym.body=S.gym.body.filter(b=>b.d!==t);S.gym.body.push({d:t,kg:v});save();render()},
 cible(){const v=num($('#bt').value);if(v&&(v<30||v>300))return toast('Entre un objectif entre 30 et 300 kg.');S.gym.target=v||null;save();render()},
 reglages(d){open_('reglages');if(d&&d.s)$('#s-'+d.s)?.scrollIntoView()},
 async savecle(){const v=$('#cle').value.trim();if(v)localStorage.setItem('lifeos_cle',v);if(!IA.key)return toast('Colle ta clé dans le champ.');U.busy.cle=1;layer();try{await IA.test();Cloud.dirty();toast(Cloud.on()?'Clé enregistrée, elle arrive sur tes autres appareils.':'Clé enregistrée. Claude répond.');Jour.pages()}catch(e){toast(e.message)}delete U.busy.cle;if(U.sheet==='reglages')layer()},
 supcle(){localStorage.removeItem('lifeos_cle');Cloud.sync().catch(()=>{});layer()},
 habs(){open_('habs')},hab(d){open_('hab',{id:d.id,rt:d.rt})},
 hic(d){const keep={n:$('#hnm').value,m:$('#hmi').value,t:$('#hno').value,b:$('#hbo').checked,j:[...document.querySelectorAll('[data-day]')].map(x=>x.checked)};U.sd.ic=d.i;layer();$('#hnm').value=keep.n;$('#hmi').value=keep.m;$('#hno').value=keep.t;$('#hbo').checked=keep.b;document.querySelectorAll('[data-day]').forEach((x,i)=>x.checked=keep.j[i])},
 habsave(){const n=$('#hnm').value.trim();if(!n)return toast('Donne un nom à cette habitude.');let h=S.habits.find(x=>x.id===U.sd.id);if(!h){h={id:uid(),rt:U.sd.rt};S.habits.push(h)}const nw=!h.n;h.n=n;h.ic=U.sd.ic;h.min=Math.max(0,Math.min(600,Math.round(num($('#hmi').value)||0)));h.bonus=$('#hbo').checked;h.note=$('#hno').value.trim();if(nw&&h.min)h.tool='timer';if(h.tool&&!h.min&&h.tool!=='wim')delete h.tool;
  if(h.auto!=='gym'){const j=[...document.querySelectorAll('[data-day]')].filter(x=>x.checked).map(x=>+x.dataset.day);if(!j.length)return toast('Choisis au moins un jour.');if(j.length===7)delete h.days;else h.days=j}recalc(today());save();U.sheet='habs';U.sd={};layer()},
 habdel(){const id=U.sd.id;S.habits=S.habits.filter(x=>x.id!==id);recalc(today());save();U.sheet='habs';U.sd={};layer();toast('Habitude retirée. Tes XP passés restent.')},
 hmove(d){const L=S.habits,h=L.find(x=>x.id===d.id),g=L.filter(x=>x.rt===h.rt),o=g[g.indexOf(h)+ +d.d];if(!o)return;const i=L.indexOf(h),j=L.indexOf(o);[L[i],L[j]]=[L[j],L[i]];save();layer()},
 async cloudon(){localStorage.setItem('lifeos_code',Cloud.make());try{await Cloud.sync();toast('Sauvegarde activée. Note bien ton code.')}catch(e){localStorage.removeItem('lifeos_code');toast('Sauvegarde impossible. Vérifie ta connexion.')}layer()},
 async copcode(){try{await navigator.clipboard.writeText(Cloud.show(Cloud.code));toast('Code copié.')}catch(e){toast('Appuie longuement sur le code pour le copier.')}},
 codeok(){S.codeok=true;save();layer();toast('Parfait, tu n\'as plus rien à faire.')},
 async versions(){open_('versions');try{const l=await Cloud.versions();if(U.sheet==='versions'){U.sd.l=l;layer()}}catch(e){close_();toast('Liste indisponible. Vérifie ta connexion.')}},
 revenir(d){confirm_('Revenir à cette date','Tout ce que tu as fait après le '+fdate(d.j)+' sera retiré de l\'app, sur tous tes appareils. Tu ne pourras pas annuler ce retour.','Revenir',async()=>{try{await Cloud.revenir(d.j);close_();toast('Retour effectué.')}catch(e){close_();toast('Retour impossible. Vérifie ta connexion.')}})},
 async sync(){try{await Cloud.sync();toast('Synchronisé.')}catch(e){toast('Sauvegarde impossible. Vérifie ta connexion.')}layer()},
 async micon(){U.busy.mic=1;layer();try{await Lien.start();toast('Connecteur créé. Copie son adresse.')}catch(e){delete S.conn;toast('Création impossible. Vérifie ta connexion.')}delete U.busy.mic;if(U.sheet==='reglages')layer()},
 async copmic(){try{await navigator.clipboard.writeText(Lien.url());toast('Adresse copiée.')}catch(e){toast('Appuie longuement sur l\'adresse pour la copier.')}},
 micoff(){confirm_('Couper le lien','Claude n\'aura plus accès à ton journal et la copie en ligne sera effacée. Tes entrées restent dans l\'app.','Couper',async()=>{try{await Lien.sync().catch(()=>{});await Lien.stop();toast('Lien coupé.')}catch(e){toast('Impossible pour le moment. Vérifie ta connexion.')}A.reglages({s:'mic'})})},
 micnew(){confirm_('Changer l\'adresse','L\'ancienne adresse ne marchera plus. Il faudra coller la nouvelle dans Claude.','Changer',async()=>{try{await Lien.sync().catch(()=>{});await Lien.stop();await Lien.start();toast('Nouvelle adresse prête.')}catch(e){toast('Impossible pour le moment. Vérifie ta connexion.')}A.reglages({s:'mic'})})},
 pull(){const c=Cloud.clean($('#rc').value);if(c.length!==24)return toast('Le code compte 24 caractères.');confirm_('Relier cet appareil',S.onb?'Les données de tes appareils seront réunies, rien n\'est effacé. Ils resteront ensuite synchronisés.':'Tes données vont arriver ici et rester synchronisées avec tes autres appareils.','Relier',async()=>{const o=Cloud.code;try{await Cloud.link(c);S.onb=true;save();close_();toast('Appareil relié. Tes données sont réunies.');Lien.sync().catch(()=>{})}catch(e){if(Cloud.code!==o&&o)localStorage.setItem('lifeos_code',o);else if(!o)localStorage.removeItem('lifeos_code');close_();toast(/^Aucune|^Sauvegarde/.test(e.message)?e.message:'Liaison impossible. Vérifie le code et ta connexion.');if(!S.onb)open_('onb')}})},
 confok(){const f=confFn;confFn=null;f&&f()},
 export(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`life-os-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||!el.dataset.a||el.disabled)return;A[el.dataset.a]?.({...el.dataset},el,e)});
document.addEventListener('change',async e=>{const el=e.target,c=el.dataset?.c;if(!c)return;
  if(c==='photos'){const f=[...el.files];el.value='';await addPhotos(f)}
  else if(c==='jtext'){const j=S.journal.find(x=>x.id===U.sd.id);if(j){j.text=el.value.trim();save();leversJournal()}}
  else if(c==='goal'){S.goal=+el.value;save()}else if(c==='fast'){S.fast=+el.value;save()}else if(c==='mia'){S.set.ia=el.value;save();layer()}else if(c==='won'){S.wake={cur:420,start:420,goal:300,...S.wake,on:el.checked,since:today()};save();layer()}else if(c==='wcur'){S.wake.cur=+el.value;S.wake.start=Math.max(S.wake.start,+el.value);S.wake.goal=Math.min(S.wake.goal,+el.value);S.wake.since=today();save();layer()}else if(c==='wgoal'){S.wake.goal=Math.min(+el.value,S.wake.cur);save();layer()}else if(c==='model'){S.set.model=el.value;save()}else if(c==='son'){S.set.son=el.checked;save()}
  else if(c==='plan'){setPlan(+el.dataset.d,el.value);save()}
  else if(c==='step'){const v=num(el.value);if(v>0){S.gym.step[el.dataset.k]=v;save()}else{el.value=S.gym.step[el.dataset.k];toast('Entre un nombre plus grand que 0.')}}
  else if(c==='import'){const f=el.files[0];el.value='';if(!f)return;try{const r=JSON.parse(await f.text());if(!r.v||!r.days||!r.habits)throw 0;confirm_('Importer ce fichier','Les données actuelles de ce téléphone seront remplacées.','Importer',()=>{S=norm(r);localStorage.removeItem('lifeos_lien');save();close_();toast('Données importées.')})}catch(x){toast('Ce fichier ne vient pas de Life OS.')}}
});
document.addEventListener('input',e=>{if(e.target.dataset?.c==='jtext'){const j=S.journal.find(x=>x.id===U.sd.id);if(j)j.text=e.target.value}});
setInterval(()=>{const c=S.gym.cur;if(!c?.tim)return;if(Date.now()>=c.tim.end){if(U.sheet==='seance')timEnd();else if(c.tim.ph==='rest'&&!c.auto){c.tim=null;beep(SFX.go);vib([200,80,200]);save()}}else if(U.sheet==='seance')drawTim()},250);
setInterval(()=>{if(document.hidden)return;if(!U.sheet&&U.tab==='jour')render();Lien.sync().catch(()=>{});if(++U.min%2===0)Cloud.sync().catch(()=>{})},60000);
let jourVu;document.addEventListener('visibilitychange',()=>{if(document.hidden){save_()}else{if(U.sheet==='seance'){awake(true);layer()}if(jourVu!==today()){jourVu=today();U.k=null;U.rt=null}if(!U.sheet)render();Lien.sync().catch(()=>{});(Cloud.code?Cloud.sync():Cloud.auto()).catch(()=>{}).finally(wakeStep)}});
function save_(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(Cloud.stale())Cloud.sync().catch(()=>{})}
addEventListener('resize',()=>drawScene());
addEventListener('online',()=>{Lien.sync().catch(()=>{});if(Cloud.stale())Cloud.sync().catch(()=>{})});

function rappel(){if(!Cloud.on()||S.codeok)return'';return`<div class="tip mt" style="margin-bottom:12px">Tout est sauvegardé automatiquement. Il reste à noter ton code, au cas où tu changes de téléphone. <button class="lk" data-a="reglages" data-s="svg">Voir mon code</button></div>`}
load();leversJournal();routinesJournal();S.habits.filter(h=>h.id==='boisson'||h.id==='repas').length&&recalc(today());jourVu=today();if(S.v>=2)try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
render();if(!S.onb)open_('onb');else try{const t=JSON.parse(localStorage.getItem('lifeos_tool'));if(t&&Date.now()-t.t0<108e5&&S.habits.some(h=>h.id===t.id)){open_('outil',{id:t.id});toolGo(t)}else garde(null)}catch(e){}(Cloud.code?Cloud.sync():Cloud.auto()).catch(()=>{}).finally(()=>{wakeStep();Jour.pages()});Lien.on()?Lien.sync().catch(()=>{}):Jour.auto();
if('serviceWorker'in navigator&&location.protocol!=='file:'){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!U.sheet)location.reload()})}
