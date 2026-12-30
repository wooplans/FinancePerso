// Données, règles du jeu, sauvegarde
const KEY='lifeos_v1';
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const kg=n=>n==null?'—':String(Math.round(n*100)/100).replace('.',',')+' kg';
const nb=n=>Math.round(n).toLocaleString('fr-FR');

// ── Dates. La journée de l'app se termine à 3 h du matin.
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const now=()=>new Date();
const today=()=>ymd(new Date(now()-3*36e5));
const D=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12)};
const plus=(k,n)=>{const d=D(k);d.setDate(d.getDate()+n);return ymd(d)};
const dow=k=>D(k).getDay()||7;
const monday=k=>plus(k,1-dow(k));
const diff=(a,b)=>Math.round((D(b)-D(a))/864e5);
const JL=['','Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
const fdate=(k,o={weekday:'long',day:'numeric',month:'long'})=>D(k).toLocaleDateString('fr-FR',o);

const SESS0={
 push:{n:'Push',sub:'Pecs, épaules, triceps',ex:['devIncline','devCouche','devMil','elevLat','triPoulie','extTri']},
 pull:{n:'Pull',sub:'Dos et biceps',ex:['tirage','rowingUni','rowingPenche','pullBras','curlAlterne','curlMarteau']},
 legs:{n:'Jambes',sub:'Cuisses, mollets, abdos',ex:['gobletSquat','rdl','fenteBulgare','mollets','crunchPoulie','planche']}};
const RECETTE="Un repas léger, à prendre quand la fenêtre s'ouvre :\n- 1 cuillère à soupe rase de cacao pur sans sucre\n- 1 cuillère à soupe de poudre de baobab\n- 1/2 cuillère à café de moringa la première semaine, puis 1\n- 1 banane ou 2 dattes pour sucrer\n- 300 ml de lait ou d'eau tiède\nMixe le tout. Si tu prends un traitement (tension, diabète, thyroïde, anticoagulant), demande à ton médecin avant le moringa.";
const BOISSON={id:'boisson',rt:'m',n:'Boisson cacao, moringa, baobab',ic:'cup',min:5,fx:'open',note:RECETTE};
const REPAS={id:'repas',rt:'s',n:'Dernier repas à l\'heure',ic:'leaf',min:0,fx:'close',note:'Après cette heure : eau, tisane ou thé sans sucre seulement.'};
const NREV='Pied par terre dès la sonnerie, lumière tout de suite. Dis ton heure de lever dans ton journal : tu as 20 minutes de marge. 3 matins tenus d\'affilée et l\'heure avance de 15 minutes.';
const HAB0=[
 {id:'reveil',rt:'m',n:'Réveil à 5h00',ic:'sun',min:0,note:NREV},
 {id:'medit',rt:'m',n:'Méditation',ic:'lotus',min:10,tool:'timer'},
 {id:'wim',rt:'m',n:'Respiration Wim Hof',ic:'wind',min:12,tool:'wim'},
 {id:'froid',rt:'m',n:'Bain glacé',ic:'ice',min:3,tool:'timer',note:'Respire normalement dans l\'eau. Garde toujours plusieurs minutes entre la respiration Wim Hof et le bain, et sors si tu te sens mal.'},
 {id:'jm',rt:'m',n:'Journal du matin',ic:'pen',min:10,auto:'journal'},
 {id:'lm',rt:'m',n:'Lecture',ic:'book',min:15,tool:'timer'},
 {id:'sport',rt:'m',n:'Séance de gym',ic:'bell',min:60,auto:'gym',days:[1,2,3]},
 {id:'soleil',rt:'m',n:'Bain de soleil',ic:'leaf',min:30,tool:'timer',bonus:true},
 {...BOISSON},
 {...REPAS},
 {id:'js',rt:'s',n:'Journal du soir',ic:'pen',min:10,auto:'journal'},
 {id:'ls',rt:'s',n:'Lecture',ic:'book',min:20,tool:'timer'},
 {id:'resp',rt:'s',n:'Respiration calme',ic:'wind',min:5,tool:'pace'},
 {id:'dodo',rt:'s',n:'Au lit à 22h30 max',ic:'bed',min:0}];
// Socle : les seules routines qui comptent pour valider la journée. Le reste est en bonus.
const SOCLE=['reveil','medit','jm','dodo'];
const socle=L=>L.forEach(h=>h.bonus=!SOCLE.includes(h.id));
HAB0.forEach(h=>h.bonus=!SOCLE.includes(h.id));
const fresh=()=>({v:5,fast:11,wake:{on:true,cur:420,start:420,goal:300,since:today()},objs:[],conseils:{},created:today(),upd:0,name:'',onb:false,habits:JSON.parse(JSON.stringify(HAB0)),days:{},goal:70,
 gym:{plan:{1:'push',2:'pull',3:'legs'},sess:JSON.parse(JSON.stringify(SESS0)),step:{db:2.5,max:25,cable:5,cmax:100},w:{},log:[],cur:null,body:[],target:null},
 journal:[],jours:{},reports:{},quests:{},set:{model:'claude-sonnet-5-6',son:true}});
let S;
function load(){try{const r=JSON.parse(localStorage.getItem(KEY));S=r&&r.v?norm(r):fresh()}catch(e){S=fresh()}}
function norm(r){const f=fresh();const o={...f,...r};o.gym={...f.gym,...r.gym};o.gym.step={...f.gym.step,...(r.gym||{}).step};o.set={...f.set,...r.set};
 if(r.v<2){o.v=2;const i=o.habits.findIndex(h=>h.id==='boisson');
  if(i>=0){const h=o.habits.splice(i,1)[0];h.fx='open';if(h.n==='Boisson du matin')h.n=BOISSON.n;if(!h.note||h.note.startsWith('Cacao, moringa, baobab. Écris ici'))h.note=RECETTE;let j=o.habits.length;while(j&&o.habits[j-1].rt!=='m')j--;o.habits.splice(j,0,h)}
  if(!o.habits.some(h=>h.id==='repas')){const j=o.habits.findIndex(h=>h.rt==='s');o.habits.splice(j<0?o.habits.length:j,0,{...REPAS})}}
 if(r.v<3){o.v=3;const h=o.habits.find(h=>h.id==='reveil');if(h&&(!h.note||h.note.startsWith('Pied par terre dès la sonnerie. Coche avant')))h.note=NREV;o.wake={on:!!h,cur:420,start:420,goal:300,since:today()}}
 if(r.v<4){o.v=4;socle(o.habits);const k=today(),d=o.days[k];
  if(d){const l=o.habits.filter(h=>!h.bonus&&(!h.days||h.days.includes(dow(k))));d.p=l.length?Math.round(l.filter(h=>d.c[h.id]).length/l.length*100):0}}
 // Séances regroupées lundi, mardi, mercredi ; un programme déjà personnalisé n'est pas touché
 if(r.v<5){o.v=5;const g=o.gym.plan;if(Object.keys(g).length===3&&g[1]==='push'&&g[3]==='pull'&&g[5]==='legs'){o.gym.plan={1:'push',2:'pull',3:'legs'};const h=o.habits.find(h=>h.auto==='gym');if(h)h.days=[1,2,3]}
  const h=o.habits.find(h=>h.id==='reveil');if(h&&h.note)h.note=h.note.replace('Coche en te levant : tu as','Dis ton heure de lever dans ton journal : tu as')}
 return o}
// ── Jeûne 16 h : fenêtre de repas de 8 h à partir de S.fast
const hh=n=>pad(n%24)+'h00';
function fasting(){const d=now(),m=d.getHours()*60+d.getMinutes(),a=S.fast*60,b=a+480;
 if(m>=a&&m<b)return{eat:true,left:b-m,p:(m-a)/480};const l=((a-m)+1440)%1440;return{eat:false,left:l,p:(960-l)/960}}
const dur=m=>m>=60?Math.floor(m/60)+' h '+pad(m%60):m+' min';
let saveFail=false;
function save(){S.upd=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));saveFail=false}catch(e){saveFail=true;toast('Mémoire du téléphone pleine : exporte tes données dans les réglages.')}Cloud.dirty();Lien.dirty()}

// ── Photos (restent sur le téléphone)
const Ph={db:null,open(){return this.db||(this.db=new Promise((ok,ko)=>{const r=indexedDB.open('lifeos',1);r.onupgradeneeded=()=>r.result.createObjectStore('ph');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}))},
 async tx(m,f){const d=await this.open();return new Promise((ok,ko)=>{const t=d.transaction('ph',m),q=f(t.objectStore('ph'));t.oncomplete=()=>ok(q.result);t.onerror=()=>ko(t.error);t.onabort=()=>ko(t.error)})},
 put(k,v){return this.tx('readwrite',s=>s.put(v,k))},get(k){return this.tx('readonly',s=>s.get(k))},del(k){return this.tx('readwrite',s=>s.delete(k))}};

// ── Habitudes et journées
const applies=(h,k)=>(!h.days||h.days.includes(dow(k)))&&(!h.qw||(k>=h.qw&&k<=plus(h.qw,6)));
const habOf=(k,rt)=>S.habits.filter(h=>(!rt||h.rt===rt)&&applies(h,k));
const day=k=>S.days[k]||(S.days[k]={c:{}});
const isDone=(k,id)=>!!(S.days[k]&&S.days[k].c[id]);
function recalc(k){
  const d=S.days[k];if(!d)return;
  const f=rt=>{const l=habOf(k,rt).filter(h=>!h.bonus);return[l.filter(h=>d.c[h.id]).length,l.length]};
  const[a,A]=f('m'),[b,B]=f('s');
  d.p=A+B?Math.round((a+b)/(A+B)*100):0;d.fm=A>0&&a===A;d.fs=B>0&&b===B;
}
function setHab(k,id,on){
  const d=day(k),h=S.habits.find(x=>x.id===id);if(!h)return 0;
  if(on){let xp=10;if(id==='reveil')xp=15;d.c[id]=[Date.now(),xp];recalc(k);return xp}
  delete d.c[id];recalc(k);return 0;
}
const autoHab=(k,kind,rt)=>{const h=S.habits.find(x=>x.auto===kind&&(!rt||x.rt===rt));if(h&&!isDone(k,h.id)){setHab(k,h.id,true)}};

// ── Séries et jokers : recalculés depuis l'historique
function streak(){
  let n=0,jk=1,best=0,run=0;const st={},t=today();
  for(let k=S.created;k<=t;k=plus(k,1)){
    const ok=(S.days[k]?.p||0)>=S.goal;
    if(ok){n++;run++;st[k]='ok';if(run%7===0)jk=Math.min(3,jk+1)}
    else if(k===t)st[k]='now';
    else if(k===S.created)st[k]='rate';
    else if(jk>0&&n>0){jk--;run=0;st[k]='joker'}
    else{n=0;run=0;st[k]='rate'}
    best=Math.max(best,n);
  }
  return{n,jk,best,st,toJoker:7-run%7};
}
// ── XP
// 10 XP par entrée de journal, 5 entrées par jour au plus
function jxp(){const c={};S.journal.forEach(j=>c[j.date]=(c[j.date]||0)+1);return Object.values(c).reduce((a,n)=>a+Math.min(5,n)*10,0)}
const need=n=>150+(n-1)*75;
function xp(){
  let x=0;for(const k in S.days){const d=S.days[k];for(const i in d.c)x+=d.c[i][1]||10;if(d.fm)x+=20;if(d.fs)x+=15}
  S.gym.log.forEach(l=>x+=l.xp||60);x+=jxp()+Object.keys(S.reports).length*40;
  for(const w in S.quests)S.quests[w].forEach(q=>{if(qDone(q,w)>=q.x)x+=40});
  return x;
}
function level(x=xp()){let n=1;while(x>=need(n)){x-=need(n);n++}return{n,in:x,of:need(n),r:[...RANGS].reverse().find(r=>n>=r[0])[1]}}
const RANGS=[[1,'Éveillé'],[3,'Marcheur'],[6,'Éclaireur'],[10,'Forgeron'],[15,'Guerrier'],[20,'Champion'],[30,'Maître'],[40,'Légende']];
// ── Quêtes de la semaine
// Chaque quête est reliée à une routine (ou à la gym, au journal) : elle se coche toute seule quand la routine est cochée.
// Une quête sans routine correspondante devient une routine bonus du soir, visible seulement pendant sa semaine.
const Q0=[{id:'g',t:'3 séances de gym',x:3,k:'gym'},{id:'j',t:'8 pages de journal',x:8,k:'journal'},{id:'n',t:'Une randonnée ou une grande marche',x:1,k:'main',d:[]}];
const QLIEN=[[/\b(lit|couch|dodo|dormi)/i,'dodo'],[/m[ée]dit/i,'medit'],[/r[ée]veil|\blev(er|é)|debout/i,'reveil'],[/glac|froid/i,'froid'],[/wim\s*hof/i,'wim'],[/soleil/i,'soleil'],[/repas|manger|je[ûu]ne|d[îi]ner/i,'repas'],[/cacao|moringa|baobab|boisson/i,'boisson'],[/respir/i,'resp'],[/\blire\b|lecture|livre/i,'lire']];
function lier(q,w){
  if(q.k!=='main')return q;
  const t=q.t||'',l=String(q.l||'').toLowerCase(),ok=id=>id==='lire'?S.habits.some(h=>h.id==='lm'||h.id==='ls'):S.habits.some(h=>h.id===id&&!h.qw);
  if(l==='gym'||l==='journal'){q.k=l;return q}
  const byL=l&&S.habits.find(h=>!h.qw&&(h.id===l||h.n.toLowerCase()===l));if(byL){q.k='hab';q.h=byL.id;return q}
  const g=t.match(/(gym|s[ée]ance|muscu|salle).*avant\s*(\d{1,2})\s*h\s*(\d{2})?/i);if(g){q.k='gymh';q.m=+g[2]*60+(+g[3]||0);return q}
  if(/\b(gym|muscu|s[ée]ances?\b)/i.test(t)){q.k='gym';return q}
  if(/journal|[ée]cri(re|s)/i.test(t)){q.k='journal';return q}
  for(const[re,id]of QLIEN)if(re.test(t)&&ok(id)){q.k='hab';q.h=id;return q}
  const id='q_'+q.id;if(!S.habits.some(h=>h.id===id))S.habits.push({id,rt:'s',n:t,ic:'star',min:0,bonus:true,qw:w,note:q.p||''});
  q.k='hab';q.h=id;return q;
}
const questsOf=w=>{if(!S.quests[w])S.quests[w]=JSON.parse(JSON.stringify(Q0));S.quests[w].forEach(q=>lier(q,w));return S.quests[w]};
const inWeek=(k,w)=>k>=w&&k<=plus(w,6);
const qJours=w=>[...Array(7)].map((_,i)=>plus(w,i));
const finMin=l=>{const d=new Date(l.fin);return d.getHours()*60+d.getMinutes()};
function qDone(q,w){
  const m=new Set(q.d||[]);
  if(q.k==='gym')return S.gym.log.filter(l=>inWeek(l.date,w)).length;
  if(q.k==='journal')return S.journal.filter(j=>inWeek(j.date,w)).length;
  if(q.k==='hab')return qJours(w).filter(k=>m.has(k)||(q.h==='lire'?isDone(k,'lm')||isDone(k,'ls'):isDone(k,q.h))).length;
  if(q.k==='gymh')return qJours(w).filter(k=>m.has(k)||S.gym.log.some(l=>l.date===k&&l.fin&&finMin(l)<=q.m)).length;
  return m.size;
}
const qLien=q=>q.k==='gym'?'Se coche à chaque séance de gym terminée':q.k==='journal'?'Se compte à chaque page de journal':q.k==='gymh'?`Se coche quand tu termines ta séance avant ${hm2(q.m)}`:q.k==='hab'?(h=>h?(h.qw?'Coche-la dans ta routine du soir':`Se coche avec « ${hn(h)} »`):q.h==='lire'?'Se coche avec ta lecture du matin ou du soir':'')(S.habits.find(x=>x.id===q.h)):'';
// ── Badges
function badges(){
  const s=streak(),L=S.gym.log,gain=Object.values(S.gym.w).reduce((a,w)=>a+Math.max(0,(w.cur||0)-(w.start||0)),0),cnt=id=>Object.values(S.days).filter(d=>d.c[id]).length;
  return[['fire','Première flamme','3 jours de série',s.best,3],['fire','Semaine parfaite','7 jours de série',s.best,7],['fire','Inarrêtable','30 jours de série',s.best,30],
  ['sun','Lève-tôt','10 réveils à l\'heure',cnt('reveil'),10],['ice','Sang froid','10 bains glacés',cnt('froid'),10],['lotus','Esprit calme','20 méditations',cnt('medit'),20],
  ['book','Grand lecteur','10 heures de lecture',Math.floor(totAll(LIRE)/3600),10],['lotus','Esprit profond','5 heures de méditation',Math.floor(totAll(MED)/3600),5],['wind','Souffle régulier','20 séances Wim Hof mesurées',wims().length,20],
  ['bell','Premier fer','1 séance de gym',L.length,1],['bell','Force de frappe','12 séances de gym',L.length,12],['bars','Surcharge','+20 kg cumulés',gain,20],
  ['pen','Plume','10 pages de journal',S.journal.length,10],['map','Stratège','4 bilans de semaine',Object.keys(S.reports).length,4],['bike','Deux roues','10 trajets à vélo',L.filter(l=>l.bike).length,10]].map(b=>({ic:b[0],n:b[1],d:b[2],v:Math.min(b[3],b[4]),x:b[4],ok:b[3]>=b[4]}));
}
// ── Gym
const stepOf=e=>e.t==='cable'?S.gym.step.cable:S.gym.step.db;
const maxOf=e=>e.t==='cable'?S.gym.step.cmax:S.gym.step.max;
const lastOf=id=>{for(let i=S.gym.log.length-1;i>=0;i--){const x=S.gym.log[i].ex[id];if(x&&x.r.length)return{...x,date:S.gym.log[i].date}}return null};
function advice(id){
  const e=EX[id],l=lastOf(id),w=S.gym.w[id];if(!l||e.t==='bw'||!w||w.cur==null)return null;
  if(l.w!==w.cur)return null;
  const full=l.r.length>=e.s,top=full&&l.r.every(r=>r>=e.hi),low=full&&l.r.every(r=>r>=e.lo),st=stepOf(e);
  if((top&&l.f!=='dur')||(low&&l.f==='facile')){
    if(w.cur+st>maxOf(e))return{max:true,t:'Tu es au maximum du matériel. Ralentis la descente à 3 secondes ou ajoute des répétitions.'};
    return{w:Math.round((w.cur+st)*100)/100,t:top?`Tu as atteint ${e.hi} ${e.u} partout la dernière fois.`:'Tu as trouvé ça facile la dernière fois.'};
  }
  if(l.f==='dur'&&l.r.some(r=>r<e.lo)&&w.cur-st>0)return{w:Math.round((w.cur-st)*100)/100,down:true,t:`Tu es passé sous ${e.lo} ${e.u} la dernière fois.`};
  return null;
}
const nextSess=()=>{const t=today(),done=S.gym.log.some(l=>l.date===t);for(let i=done?1:0;i<8;i++){const k=plus(t,i),s=S.gym.plan[dow(k)];if(s)return{k,s}}return null};
function setPlan(d,s){if(s)S.gym.plan[d]=s;else delete S.gym.plan[d];const h=S.habits.find(x=>x.auto==='gym');if(h)h.days=Object.keys(S.gym.plan).map(Number).sort();recalc(today())}

// ── Fusion de deux appareils : b = dernier état commun, l = ici, r = en ligne
const isO=x=>x&&typeof x==='object'&&!Array.isArray(x);
const same=(a,b)=>{if(a===b)return true;if(Array.isArray(a))return Array.isArray(b)&&a.length===b.length&&a.every((x,i)=>same(x,b[i]));if(!isO(a)||!isO(b))return false;const k=new Set([...Object.keys(a),...Object.keys(b)]);for(const x of k)if(!same(a[x],b[x]))return false;return true};
const cleOf=a=>a.every(x=>isO(x)&&x.id)?'id':a.every(x=>isO(x)&&x.d&&'kg'in x)?'d':null;
function fuse(b,l,r,near,nom){
 if(same(l,r))return l;if(b!==undefined){if(same(l,b))return r;if(same(r,b))return l}
 if(l===undefined)return r;if(r===undefined)return l;
 if(isO(l)&&isO(r)){const o={};for(const k of new Set([...Object.keys(near?l:r),...Object.keys(near?r:l)])){const v=fuse(isO(b)?b[k]:undefined,l[k],r[k],near,k);if(v!==undefined)o[k]=v}return o}
 if(Array.isArray(l)&&Array.isArray(r)){
  const B=Array.isArray(b)?b:[];
  if(nom==='d'){const u=[...new Set([...l,...r])];return u.filter(x=>!(B.includes(x)&&!(l.includes(x)&&r.includes(x)))).sort()}
  const c=cleOf([...l,...r,...B]);
  if(c){const g=(a,k)=>a.find(x=>x[c]===k),o=[];for(const k of new Set([...(near?l:r),...(near?r:l)].map(x=>x[c]))){const v=fuse(g(B,k),g(l,k),g(r,k),near);if(v!==undefined)o.push(v)}
   if(nom==='log')o.sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:0);if(nom==='body')o.sort((x,y)=>x.d<y.d?-1:1);if(nom==='journal')o.sort((x,y)=>x.ts-y.ts);return o}
 }
 return near?l:r;
}
// ── Sauvegarde en ligne chiffrée
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const zip=async(u,C)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(C)).arrayBuffer());
const Cloud={t:null,busy:false,
 get code(){return localStorage.getItem('lifeos_code')||''},get last(){return+localStorage.getItem('lifeos_sync')||0},
 on(){return!!(CLOUD.url&&this.code)},
 clean:s=>s.toUpperCase().replace(/[^A-Z2-7]/g,''),show:c=>c.match(/.{1,4}/g).join('-'),
 make(){const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';return[...crypto.getRandomValues(new Uint8Array(24))].map(b=>A[b&31]).join('')},
 async keys(code){const e=new TextEncoder(),h=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',e.encode(t+':'+code)))].map(b=>b.toString(16).padStart(2,'0')).join('');
  const k=await crypto.subtle.digest('SHA-256',e.encode('cle:'+code));return{id:await h('id'),tok:await h('jeton'),key:await crypto.subtle.importKey('raw',k,'AES-GCM',false,['encrypt','decrypt'])}},
 async rpc(f,b){const r=await fetch(CLOUD.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:CLOUD.key,'content-type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw new Error('Sauvegarde refusée ('+r.status+')');return r.status===204?null:r.json()},
 dirty(){if(!this.on())return;clearTimeout(this.t);this.t=setTimeout(()=>this.sync().catch(()=>{}),6000)},
 stale(){return this.on()&&S.upd>(+localStorage.getItem('lifeos_syncupd')||0)},
 // Ce qui voyage entre appareils : tout, sauf la séance en cours et les photos
 pack(){const o=JSON.parse(JSON.stringify(S));delete o.gym.cur;return{f:2,S:o,cle:localStorage.getItem('lifeos_cle')||''}},
 async seal(k,o){const iv=crypto.getRandomValues(new Uint8Array(12)),z=await zip(new TextEncoder().encode(JSON.stringify(o)),new CompressionStream('gzip'));return b64(iv)+'.'+b64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k.key,z)))},
 async open(k,d){const[i,c]=d.split('.'),z=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(i)},k.key,ub64(c))),o=JSON.parse(new TextDecoder().decode(await zip(z,new DecompressionStream('gzip'))));
  const p=o.f===2?o:{f:1,S:o,cle:''};p.S=norm(p.S);delete p.S.gym.cur;return p},
 base(){try{const b=JSON.parse(localStorage.getItem('lifeos_base'));return b&&b.code===this.code?b.o:null}catch(e){return null}},
 // Réunit l'état distant et l'état local. Rend true si l'écran doit changer.
 apply(R){
  let B=this.base();const L=this.pack();
  if(!B&&R.S.upd&&R.S.upd===+localStorage.getItem('lifeos_syncupd'))B=R;
  if(R.f===1&&B&&B!==R)B=null; // écrit par une ancienne version de l'app : on additionne, sans rien supprimer
  const vierge=!S.onb&&!Object.keys(S.days).length&&!S.journal.length,near=!vierge&&S.upd>=(R.S.upd||0);
  const cur=S.gym.cur,av=JSON.stringify({...L.S,upd:0}),M=vierge?JSON.parse(JSON.stringify(R.S)):fuse(B?.S,L.S,R.S,near);
  M.created=[L.S.created,R.S.created].sort()[vierge?1:0];if(vierge)M.created=R.S.created;M.onb=true;M.upd=Math.max(S.upd,R.S.upd||0);M.v=Math.max(L.S.v,R.S.v);
  const ap=JSON.stringify({...M,upd:0}),ch=!same(JSON.parse(av),JSON.parse(ap)),P=S;
  S=norm(M);S.gym.cur=cur||null;
  if(ch)for(const d in S.days){const x=P.days[d]?.p||0,y=R.S.days[d]?.p||0;recalc(d);if(d<today())S.days[d].p=Math.max(S.days[d].p,x,y)}
  const c0=L.cle,c=vierge?R.cle||c0:R.f===1?c0:B&&B.f===2?(c0===B.cle?R.cle:c0):c0||R.cle;
  if(c!==c0){c?localStorage.setItem('lifeos_cle',c):localStorage.removeItem('lifeos_cle')}
  return ch||c!==c0;
 },
 async sync(){
  if(!this.on()||!navigator.onLine)return;if(this.busy){this.again=true;return}this.busy=true;clearTimeout(this.t);let vu=false;
  try{const code=this.code,k=await this.keys(code);
   for(let n=0;n<4;n++){
    const d=await this.rpc('lifeos_load',{p_id:k.id,p_token:k.tok}),h=d?await this.hash(d):null;let R=null;
    if(d&&h!==localStorage.getItem('lifeos_svgh')){R=await this.open(k,d);if(this.code!==code)return;if(this.apply(R))vu=true;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
    const P=this.pack(),B=R||(d?this.base():null),stamp=S.upd;
    const keep=(o,x)=>{localStorage.setItem('lifeos_base',JSON.stringify({code,o}));localStorage.setItem('lifeos_svgh',x);localStorage.setItem('lifeos_sync',Date.now());localStorage.setItem('lifeos_syncupd',stamp)};
    if(B&&B.f===2&&B.cle===P.cle&&same({...B.S,upd:0},{...P.S,upd:0})){keep(P,h);break}
    const e=await this.seal(k,P);
    if(await this.rpc('lifeos_sync',{p_id:k.id,p_token:k.tok,p_data:e,p_avant:h})){if(this.code!==code)return;keep(P,await this.hash(e));break}
    localStorage.removeItem('lifeos_svgh');if(n===3)throw new Error('Sauvegarde occupée');
   }
   if(vu){Lien.dirty();if(!U.sheet)render();else if(['reglages','jourj','bilan'].includes(U.sheet)&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))layer()}
   Jour.pages();
  }finally{this.busy=false;if(this.again){this.again=false;this.dirty()}}
 },
 async hash(t){return[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('')},
 // Active la sauvegarde toute seule dès qu'il y a quelque chose à protéger
 async auto(){if(!CLOUD.url||this.code||!S.onb||!navigator.onLine||!Object.keys(S.days).length)return;localStorage.setItem('lifeos_code',this.make());try{await this.sync();if(!this.last)throw 0;toast('Sauvegarde automatique activée.');if(!U.sheet)render()}catch(e){if(!this.last)localStorage.removeItem('lifeos_code')}},
 async versions(){const k=await this.keys(this.code);return(await this.rpc('lifeos_versions_liste',{p_id:k.id,p_token:k.tok})).map(x=>x.jour)},
 async revenir(j){await this.sync();const k=await this.keys(this.code),d=await this.rpc('lifeos_version',{p_id:k.id,p_token:k.tok,p_jour:j});if(!d)throw new Error('Version introuvable');
  const v=(await this.open(k,d)).S,c=S.conn,cur=S.gym.cur;S=v;S.onb=true;S.gym.cur=cur||null;if(c)S.conn=c;else delete S.conn;save();await this.sync()},
 async link(code){const k=await this.keys(code),d=await this.rpc('lifeos_load',{p_id:k.id,p_token:k.tok});if(!d)throw new Error('Aucune sauvegarde pour ce code. Vérifie les caractères.');await this.open(k,d);
  ['lifeos_base','lifeos_svgh','lifeos_syncupd'].forEach(x=>localStorage.removeItem(x));localStorage.setItem('lifeos_code',code);await this.sync()}
};
