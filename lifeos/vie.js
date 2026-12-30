// ── Réveil progressif (S.wake : cur, goal, start en minutes ; since = début du palier)
const hm2=m=>Math.floor(((m+1440)%1440)/60)+'h'+pad(((m%60)+60)%60);
const TOL=20,PALIER=3;
const wakeOn=()=>!!S.wake?.on;
const bedOf=()=>Math.min(22*60+30,S.wake.cur+1440-450);
function hn(h){if(wakeOn()){if(h.id==='reveil')return'Réveil à '+hm2(S.wake.cur);if(h.id==='dodo')return'Au lit à '+hm2(bedOf())+' max'}return h.n}
const held=w=>w!=null&&w<=S.wake.cur+TOL;
const wakeRec=()=>{const L=[];for(let k=S.wake.since;k<=today();k=plus(k,1))if(S.days[k]?.w!=null)L.push([k,S.days[k].w]);return L};
const wakeCount=()=>{let n=0;for(const[,w]of wakeRec().reverse()){if(!held(w))break;n++}return Math.min(n,PALIER)};
function wakeStep(){ // au changement de jour : avance, recule ou garde le palier
 if(!wakeOn())return;const W=S.wake,L=wakeRec().filter(([k])=>k<today()).slice(-PALIER);if(L.length<PALIER)return;
 const a=L.every(([,w])=>held(w)),b=L.every(([,w])=>!held(w));
 if(a&&W.cur>W.goal){W.cur=Math.max(W.goal,W.cur-15);W.since=today();save();beep(SFX.fin);toast(`Palier réussi. Nouveau réveil : ${hm2(W.cur)}. Pense à régler ton alarme.`)}
 else if(b&&W.cur<W.start){W.cur=Math.min(W.start,W.cur+15);W.since=today();save();toast(`On remonte un peu : ${hm2(W.cur)}, pour repartir sur une base solide.`)}
 else return;if(!U.sheet)render()}
function setLever(k,m){const d=day(k),ok=held(m);d.w=m;d.ws='m';if(ok&&!isDone(k,'reveil'))gain(()=>setHab(k,'reveil',true));else if(!ok&&isDone(k,'reveil'))gain(()=>setHab(k,'reveil',false));else{save();render()}
 if(!ok)toast(`Noté : ${hm2(m)}. Demain, on vise ${hm2(S.wake.cur)}.`)}
// L'heure de lever vient du journal, jamais du moment où la routine est cochée.
// Champ « lever » donné par Claude, sinon phrase du type « je me suis réveillé ce matin à 5h30 ». Une heure corrigée à la main (ws 'm') reste prioritaire.
const RLEV=/(?:me suis|m['’]étais)\s+(?:r[ée]veill[ée]e?|lev[ée]e?)|j['’]étais (?:déjà )?debout/gi;
const RHEU=/^(?:[\s,]|ce matin|aujourd['’]hui|t[ôo]t|tard|pile|environ|naturellement|tout seul|spontanément|à peu près)*(?:à|vers|autour de|aux environs de|aux alentours de)\s*(\d{1,2})\s*(?:h(?:eures?)?|:)\s*(\d{2})?/i;
const enMin=v=>{const m=/^(\d\d):(\d\d)$/.exec(v||'');return m?+m[1]*60+ +m[2]:null};
function leverTexte(t){for(const x of(t||'').matchAll(RLEV)){if(/\bhier\b[^.!?\n]*$/i.test(t.slice(0,x.index)))continue;const h=RHEU.exec(t.slice(x.index+x[0].length));if(h){const m=+h[1]*60+(+h[2]||0);if(+h[1]>=3&&+h[1]<13&&(+h[2]||0)<60)return m}}return null}
function leverJour(k){const L=S.journal.filter(j=>j.date===k).sort((a,b)=>a.ts-b.ts),c=L.filter(j=>enMin(j.lv)!=null).at(-1);if(c)return enMin(c.lv);for(const j of L){const m=leverTexte(j.text);if(m!=null)return m}return null}
function leversJournal(){let ch=false;
 for(const k of new Set(S.journal.map(j=>j.date))){if(k<S.created||k>today())continue;const m=leverJour(k);if(m==null)continue;const d=day(k);if(d.ws==='m'||(d.w===m&&d.ws==='j'))continue;
  d.w=m;d.ws='j';ch=true;if(wakeOn()&&k>=S.wake.since&&held(m)!==isDone(k,'reveil'))setHab(k,'reveil',held(m))}
 if(ch)save();return ch}
const wakeTxt=()=>S.wake.cur<=S.wake.goal?'objectif atteint, on tient':`${wakeCount()}/${PALIER} matins tenus avant ${hm2(Math.max(S.wake.goal,S.wake.cur-15))}`;

// ── Qui analyse : l'abonnement Claude (via le connecteur) ou la clé API
const modeIA=()=>S.set.ia||(Lien.on()?'abo':'api');
const autoAPI=()=>!!IA.key&&navigator.onLine&&modeIA()==='api';
const PHR={pages:'Lis mes pages de journal en attente dans Life OS.',bilan:'Fais mon bilan de la semaine dans Life OS : croise mon journal et mes données, puis enregistre-le.',jour:d=>`Regroupe mon journal du ${fdate(d)} dans Life OS.`,analyse:'Analyse mes données Life OS du dernier mois : journal, routines, sommeil, gym et objectifs. Dis-moi ce qui ressort et quoi changer.'};
const btnC=(p,t,c='go')=>`<button class="b ${c} mt" data-a="claude" data-p="${esc(p)}">${t}</button>`;

// ── Échanges avec le connecteur, hors journal
const Vie={
 etat(){
  const O={},depuis=plus(today(),-400),nm=h=>hn(h)+(h.rt==='s'?' (soir)':'')+(h.bonus?' (bonus)':'');
  for(const d in S.days){if(d<depuis)continue;const x=S.days[d],L=habOf(d);O[d]={p:x.p||0,f:L.filter(h=>x.c[h.id]).map(nm),m:L.filter(h=>!x.c[h.id]&&!h.bonus).map(nm),...(x.w!=null?{w:hm2(x.w)}:{})}}
  const s=streak(),l=level(),st={en_cours:'en cours',atteint:'atteint',abandonne:'abandonné'};
  return{general:[`Commencé le ${S.created}`,`Niveau ${l.n} (${l.r}), ${xp()} XP`,`Série : ${s.n} jours, record ${s.best}, ${s.jk} joker(s)`,`Une journée est validée à ${S.goal} %`,`Jeûne : repas de ${hh(S.fast)} à ${hh(S.fast+8)}`,
    ...(wakeOn()?[`Réveil progressif : palier actuel ${hm2(S.wake.cur)}, objectif ${hm2(S.wake.goal)}, ${wakeTxt()} ; coucher visé ${hm2(bedOf())}`]:[]),
    `Programme de gym : ${Object.entries(S.gym.plan).map(([d,x])=>JL[d]+' '+S.gym.sess[x]?.n).join(', ')}`,...(S.gym.target?[`Poids visé : ${S.gym.target} kg`]:[]),
    `Routines (identifiant entre crochets) : ${S.habits.filter(h=>!h.qw).map(h=>nm(h)+' ['+h.id+']'+(h.min?' '+h.min+' min':'')+(h.days?' ('+h.days.map(d=>JL[d]).join(' ')+')':'')).join(' ; ')}`],
   jours:O,gym:S.gym.log.slice(-200).map(l=>({d:l.date,t:`${S.gym.sess[l.s]?.n||l.s}, ${dureeOk(l)?l.min+' min':'durée inconnue'}${l.bike?', venu à vélo':''} : ${Object.entries(l.ex).map(([i,x])=>`${EX[i]?.n||i} ${x.w?x.w+' kg ':''}${x.r.join('/')}${x.f?' ('+x.f+')':''}`).join(' ; ')}`})),
   poids:S.gym.body.map(b=>({d:b.d,kg:b.kg})),charges:Object.entries(S.gym.w).map(([i,w])=>`${EX[i]?.n||i} : départ ${w.start} kg, maintenant ${w.cur} kg`),
   objectifs:(S.objs||[]).filter(o=>o.st!=='supprime').map(o=>`[id ${o.id}] ${o.t} (${st[o.st]||'en cours'}${o.e?', échéance '+o.e:''})${o.p?' ; pourquoi : '+o.p:''}${o.a?' ; où il en est : '+o.a:''}`),
   quetes:Object.fromEntries(Object.entries(S.quests).slice(-20).map(([w,q])=>[w,q.map(x=>`${x.t} : ${qDone(x,w)}/${x.x}`)])),
   bilans:Object.fromEntries(Object.entries(S.reports).slice(-20).map(([w,r])=>[w,`${r.resume} Freins : ${r.freine.join(' ; ')||'aucun'}. Quêtes ${r.acc?'acceptées':'pas acceptées'} : ${r.quetes.map(q=>q.t).join(' ; ')}`]))}},
 // appelé à la fin de Lien.sync, avec la même clé
 async sync(k,M){
  const seal=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12));return b64(iv)+'.'+b64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k.key,new TextEncoder().encode(JSON.stringify(o)))))};
  let ch=0;
  for(;;){const r=await Cloud.rpc('lifeos_v_lire',{p_id:k.id,p_depuis:M.vr||0});
   for(const x of r){if(x.suppr)continue;const[i,c]=x.data.split('.'),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(i)},k.key,ub64(c)))),n=x.id.indexOf('-'),t=x.id.slice(0,n),id=x.id.slice(n+1);
    if(t==='bilan'){if((S.reports[id]?.ts||0)<o.ts){S.reports[id]=o;ch=2}}
    else if(t==='conseil'){S.conseils=S.conseils||{};if((S.conseils[id]?.ts||0)<o.ts){S.conseils[id]=o;ch=ch||1}}
    else if(t==='obj'){S.objs=S.objs||[];const e=S.objs.find(y=>y.id===o.id);if(!e){S.objs.push({st:'en_cours',...o});ch=ch||1}else if((e.u||0)<o.u){for(const f in o)if(o[f]!==undefined)e[f]=o[f];ch=ch||1}}}
   if(r.length)M.vr=r.at(-1).rev;if(r.length<100)break}
  if(ch){for(const d in S.conseils||{})if(d<plus(today(),-60))delete S.conseils[d];save()}
  const E=this.etat(),f=await Cloud.hash(JSON.stringify(E));
  if(f!==M.eh){await Cloud.rpc('lifeos_v_ecrire',{p_id:k.id,p_lignes:[{id:'etat',data:await seal({...E,ts:Date.now()})}]});M.eh=f}
  // photos en attente : envoyées chiffrées, effacées dès que la page est lue
  M.ph=M.ph||{};const att=modeIA()==='abo'?S.journal.filter(j=>!j.text&&!j.ai&&j.ph?.length&&j.via!=='chat'&&diff(j.date,today())<30):[];
  for(const j of att.slice(0,10)){if(M.ph[j.id])continue;const B=(await Promise.all(j.ph.slice(0,4).map(p=>Ph.get(p).catch(()=>null)))).filter(Boolean);if(!B.length)continue;
   for(let i=0;i<B.length;i++){const b=await shrink(B[i],1300,.72);await Cloud.rpc('lifeos_v_ecrire',{p_id:k.id,p_lignes:[{id:`ph-${j.id}-${i}`,data:await seal({b:b64(new Uint8Array(await b.arrayBuffer()))})}]})}M.ph[j.id]=B.length}
  for(const id in M.ph)if(!att.some(j=>j.id===id)){await Cloud.rpc('lifeos_v_ecrire',{p_id:k.id,p_lignes:[...Array(M.ph[id])].map((_,i)=>({id:`ph-${id}-${i}`,data:null}))});delete M.ph[id]}
  return ch}
};
// ── Objectifs
const OST={en_cours:'En cours',atteint:'Atteint',abandonne:'Abandonné'};
const vObjs=()=>{const L=(S.objs||[]).filter(o=>o.st!=='supprime').sort((a,b)=>(a.st!=='en_cours')-(b.st!=='en_cours'));return`<h2>Mes objectifs</h2><div class="pan">${L.map(o=>`<button class="exl" data-a="obj" data-id="${o.id}">${ico(o.st==='atteint'?'cup2':'star',22)}<span class="gr"><b>${esc(o.t)}</b><br><span class="mu sm">${[OST[o.st]||'En cours',o.e?'Pour le '+fdate(o.e,{day:'numeric',month:'long',year:'numeric'}):'',o.a?esc(o.a):''].filter(Boolean).join('. ')}</span></span></button>`).join('')||'<p class="mu">Écris ce que tu veux atteindre. Claude s\'en sert pour ses conseils et tes quêtes.</p>'}</div><button class="b mt" data-a="obj">Ajouter un objectif</button>${Lien.on()?btnC(PHR.analyse,'Demander une analyse à Claude','gold'):''}`};
const shObj=()=>{const o=(S.objs||[]).find(x=>x.id===U.sd.id)||{t:'',st:'en_cours'};return hd(o.id?'Mon objectif':'Nouvel objectif')+`<label for="ot">Objectif</label><input id="ot" maxlength="200" value="${esc(o.t)}" placeholder="Ex. : peser 85 kg"><label for="op">Pourquoi il compte</label><textarea id="op" style="min-height:80px">${esc(o.p||'')}</textarea><label for="oe">Échéance</label><input id="oe" type="date" value="${esc(o.e||'')}"><label for="oa">Où j'en suis</label><input id="oa" value="${esc(o.a||'')}">${o.id?`<label for="os">Statut</label><select id="os">${Object.entries(OST).map(([v,n])=>`<option value="${v}" ${o.st===v?'selected':''}>${n}</option>`).join('')}</select>`:''}<button class="b go mt2" data-a="objsave">Enregistrer</button>${o.id?'<button class="lk mt" style="color:var(--red)" data-a="objdel">Supprimer cet objectif</button>':''}`};
const vConseil=()=>{const c=S.conseils?.[today()]||S.conseils?.[plus(today(),-1)];return c&&!c.vu?`<div class="tip cold" style="margin-bottom:12px"><b>Conseil de Claude</b><p style="margin-top:4px">${esc(c.t)}</p><button class="lk" data-a="conseilvu">C'est noté</button></div>`:''};
const shLever=()=>hd('À quelle heure t\'es-tu levé ?')+`<p>Objectif du palier : ${hm2(S.wake.cur)}. Jusqu'à ${hm2(S.wake.cur+TOL)}, c'est tenu.</p><p class="mu sm mt">L'heure vient normalement de ton journal. Ici, tu peux la corriger.</p><label for="lh">Heure exacte</label><input id="lh" type="time" value="${(m=>pad(Math.floor(m/60))+':'+pad(m%60))(S.days[curK()]?.w??Math.min(1439,S.wake.cur+30))}"><button class="b mt" data-a="leverh">Enregistrer cette heure</button>`;
