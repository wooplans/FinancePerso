// Lien entre l'app et le connecteur Claude. Chaque entrée est chiffrée avant de partir.
const SRCN={audio:'Audio',manuscrit:'Page manuscrite',ecrit:'Texte'},srcOf=j=>j.src||(j.ph&&j.ph.length?'manuscrit':'ecrit');
const Lien={t:null,busy:false,again:false,err:'',
 get tok(){return S.conn?.tok||''},on(){return!!(CLOUD.url&&this.tok)},
 url(){return CLOUD.url+'/functions/v1/journal/'+this.tok.toLowerCase()},
 mem(){try{const m=JSON.parse(localStorage.getItem('lifeos_lien'));if(m&&m.tok===this.tok)return m}catch(e){}return{tok:this.tok,rev:0,m:{}}},
 async keys(tok=this.tok){const h=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
  return{id:[...await h('jid:'+tok)].map(b=>b.toString(16).padStart(2,'0')).join(''),key:await crypto.subtle.importKey('raw',await h('jcle:'+tok),'AES-GCM',false,['encrypt','decrypt'])}},
 pack:j=>({date:j.date,ts:j.ts,mo:j.mo,src:srcOf(j),text:j.text,ai:j.ai||null,via:j.via||'app',...(j.lv?{lv:j.lv}:{}),...(j.fr?.length?{fr:j.fr}:{})}),
 packD:(d,g)=>({date:d,ts:g.ts,text:g.text,ai:g.ai||null,via:g.via||'app',n:g.n}),
 all(){const o={};S.journal.forEach(j=>o[j.id]=this.pack(j));for(const d in S.jours)o['jour-'+d]=this.packD(d,S.jours[d]);return o},
 // empreinte stable, quel que soit l'ordre des champs
 fp:o=>{const s=JSON.stringify([o.date,o.ts,o.mo||'',o.src||'',o.text,o.ai?[o.ai.h,o.ai.e,o.ai.th,o.ai.n,!!o.ai.al]:0,o.n||0,...(o.lv?[o.lv]:[]),...(o.fr?.length?[o.fr.map(x=>[x.i,x.m||0,x.r||[],x.j||''])]:[])]);let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31^c}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length},
 async start(){const tok=[...crypto.getRandomValues(new Uint8Array(32))].map(b=>'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[b&31]).join('');await Cloud.rpc('lifeos_j_ouvrir',{p_id:(await this.keys(tok)).id});S.conn={tok};save();await this.sync()},
 async stop(){const id=(await this.keys()).id;await Cloud.rpc('lifeos_j_fermer',{p_id:id});delete S.conn;localStorage.removeItem('lifeos_lien');save()},
 dirty(){if(!this.on())return;clearTimeout(this.t);this.t=setTimeout(()=>this.sync().catch(()=>{}),4000)},
 async sync(){
  if(!this.on()||!navigator.onLine)return;if(this.busy){this.again=true;return}this.busy=true;clearTimeout(this.t);
  try{
   const k=await this.keys(),tok=this.tok,M=this.mem(),got=[];
   for(;;){const r=await Cloud.rpc('lifeos_j_lire',{p_id:k.id,p_depuis:M.rev});if(!r.length){this.err='ferme';throw new Error('Connecteur fermé')}
    const l=r.filter(x=>x.id);for(const x of l){let o=null;if(!x.suppr){const[i,c]=x.data.split('.');o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(i)},k.key,ub64(c))))}got.push([x.id,o])}
    if(l.length)M.rev=l.at(-1).rev;if(l.length<300)break}
   if(this.tok!==tok)return;
   // 1. ce qui arrive du chat
   const cur=this.all(),neuf=[];let ch=false;
   for(const[id,o]of got){const mine=cur[id],changed=mine&&this.fp(mine)!==M.m[id],gone=!mine&&M.m[id];
    if(o){const f=this.fp(o);if(mine&&this.fp(mine)===f){M.m[id]=f;continue}if(changed&&M.m[id])continue;if(gone&&M.m[id]===f)continue;
     ch=true;M.m[id]=f;
     if(id.startsWith('jour-'))S.jours[id.slice(5)]={ts:o.ts,text:o.text,ai:o.ai,via:o.via,n:o.n};
     else{const j=S.journal.find(x=>x.id===id);if(j)Object.assign(j,{date:o.date,ts:o.ts,mo:o.mo,src:o.src,text:o.text,ai:o.ai,lv:o.lv,fr:o.fr});else{const n={id,ph:[],...o};S.journal.push(n);if(o.via==='chat')neuf.push(n)}}}
    else if(mine&&!(changed&&M.m[id])){ch=true;delete M.m[id];if(id.startsWith('jour-'))delete S.jours[id.slice(5)];else{const j=S.journal.find(x=>x.id===id);(j?.ph||[]).forEach(p=>Ph.del(p).catch(()=>{}));S.journal=S.journal.filter(x=>x.id!==id)}}
    else if(!mine)delete M.m[id]}
   neuf.forEach(j=>{if((j.mo==='m'||j.mo==='s')&&j.date>=S.created){autoHab(j.date,'journal',j.mo);const h=S.habits.find(x=>x.auto==='journal'&&x.rt===j.mo),c=h&&S.days[j.date]?.c[h.id];if(c&&Date.now()-c[0]<5000)c[0]=j.ts}});
   if(ch)save();if(leversJournal())ch=true;const nr=routinesJournal();if(nr)ch=true;
   // 2. ce qui part de l'app
   const A=this.all(),L=[];
   for(const id in A){const f=this.fp(A[id]);if(f!==M.m[id])L.push([id,A[id],f])}
   for(const id in M.m)if(!A[id])L.push([id,null]);
   for(let i=0;i<L.length;i+=100){const part=L.slice(i,i+100),rows=[];
    for(const[id,o]of part){let data=null;if(o){const iv=crypto.getRandomValues(new Uint8Array(12));data=b64(iv)+'.'+b64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k.key,new TextEncoder().encode(JSON.stringify(o)))))}rows.push({id,jour:o?o.date:today(),data})}
    await Cloud.rpc('lifeos_j_ecrire',{p_id:k.id,p_lignes:rows});part.forEach(([id,o,f])=>{if(o)M.m[id]=f;else delete M.m[id]})}
   localStorage.setItem('lifeos_lien',JSON.stringify(M));this.err='';
   const vch=await Vie.sync(k,M);if(this.tok!==tok)return;localStorage.setItem('lifeos_lien',JSON.stringify(M));
   if(vch){if(!U.sheet)render();else if(U.sheet==='bilan')layer();if(vch===2)toast('Ton bilan est arrivé.')}
   if(ch){if(!U.sheet)render();else if(['jourj','bilan'].includes(U.sheet))layer();if(nr)toast(nr>1?`${nr} routines cochées depuis ton journal.`:'Une routine cochée depuis ton journal.');else if(neuf.length)toast(neuf.length>1?`${neuf.length} entrées reçues de Claude.`:'Une entrée reçue de Claude.')}
   Jour.auto();
  }finally{this.busy=false;if(this.again){this.again=false;this.dirty()}}
 }
};
// ── Journal regroupé par jour
const Jour={
 of:d=>S.journal.filter(j=>j.date===d).sort((a,b)=>a.ts-b.ts),
 stale(d){const g=S.jours[d];return!!g&&g.n!==this.of(d).length},
 async make(d,quiet){const id='j'+d;if(U.busy[id])return;U.busy[id]=1;if(!quiet)refresh();
  try{for(const j of this.of(d).filter(j=>!j.text&&j.ph.length))await lire(j.id,true).catch(e=>{if(!/autre appareil/.test(e.message))throw e});
   const L=this.of(d),T=L.filter(j=>j.text);if(!T.length)throw new Error('Aucun texte à regrouper pour ce jour.');
   const r=await IA.day(d,T);S.jours[d]={...r,ts:Date.now(),via:'app',n:L.length};save();if(!quiet)toast('Journée regroupée.')}
  catch(e){if(!quiet)toast(e.message)}finally{delete U.busy[id];refresh()}},
 // Les journées terminées se regroupent seules, une fois par ouverture
 // Lit seul les pages en attente dont les photos sont sur cet appareil
 lues:{},enc:false,async pages(){if(!autoAPI()||this.enc)return;this.enc=true;try{for(const j of S.journal.filter(j=>!j.ai&&!j.text&&j.ph?.length&&j.via!=='chat'&&!this.lues[j.id]&&!U.busy[j.id]).slice(-10)){this.lues[j.id]=1;const b=(await Promise.all(j.ph.map(p=>Ph.get(p).catch(()=>null)))).filter(Boolean);if(b.length)await lire(j.id,true)}}catch(e){toast(e.message)}finally{this.enc=false}},
 vu:{},async auto(){if(!autoAPI())return;for(let i=1;i<=3;i++){const d=plus(today(),-i),L=this.of(d);if(L.length>1&&(!S.jours[d]||this.stale(d))&&!this.vu[d+L.length]){this.vu[d+L.length]=1;await this.make(d,true)}}}
};
