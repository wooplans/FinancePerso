// Icônes et décor dessinés en pixels. '#': couleur principale, 'o': seconde couleur.
const PX={
sun:["     #     "," #   #   # ","  #     #  ","    ###    ","   #ooo#   ","## #ooo# ##","   #ooo#   ","    ###    ","  #     #  "," #   #   # ","     #     "],
lotus:["    ##     ","   #oo#    ","   #oo#    ","    ##     ","   ####    ","  #oooo#   "," # oooo #  "," # oooo #  ","  #oooo#   "," ######### ","###     ###"],
wind:["           ","    ###    ","   #   #   ","       #   ","#######    ","           ","ooooooooo  ","         o ","######  oo ","      #    ","    ##     "],
ice:["     #     ","  o  #  o  "," oo ### oo ","   o # o   ","  # o#o #  ","###########","  # o#o #  ","   o # o   "," oo ### oo ","  o  #  o  ","     #     "],
cup:["  o  o  o  ","   o  o    ","  o  o  o  ","           ","########## ","#oooooo## #","#oooooo#  #","#oooooo## #","#oooooo### "," ######    ","########## "],
pen:["        ## ","       #oo#","      #oo##","     #oo## ","    #oo##  ","   #oo##   ","  #oo##    "," ##o##     "," #o##      ","###        ","           "],
book:["           ","####   ####","#ooo# #ooo#","#ooo# #ooo#","#o o# #o o#","#ooo# #ooo#","#o o# #o o#","#ooo###ooo#","#### # ####","    ###    ","           "],
bell:["           ","           "," ##     ## ","###     ###","#o#######o#","#o#ooooo#o#","#o#######o#","###     ###"," ##     ## ","           ","           "],
moon:["    ####   ","  ##oo#    "," #ooo#     "," #oo#      ","#ooo#      ","#ooo#      ","#ooo#     #"," #ooo#   ##"," #oooo###o#","  ##ooooo# ","    ####   "],
bed:["           ","           ","#          ","#          ","# oo       ","# oooo#####","###########","###########","#         #","#         #","           "],
fire:["     #     ","    ##     ","    ###    ","  # ####   "," ## #o## # "," ####oo### ","###ooooo###","###ooooo###"," ##ooooo## ","  ##ooo##  ","   #####   "],
shield:["###########","#ooooo####","#ooooo#####","#ooooo#####","###########","#####ooooo#"," ####oooo# "," ####oooo# ","  ###ooo#  ","   ##oo#   ","     #     "],
star:["     #     ","     #     ","    #o#    ","    #o#    ","###########"," #ooooooo# ","  #ooooo#  ","  #ooooo#  "," #oo###oo# "," ###   ### "," #       # "],
gear:["    ###    "," ## # # ## "," #ooooooo# ","  oo###oo  ","##o#   #o##","# o#   #o #","##o#   #o##","  oo###oo  "," #ooooooo# "," ## # # ## ","    ###    "],
cam:["           ","   ####    ","  ######   ","###########","####ooo####","###o###o###","###o###o###","###o###o###","####ooo####","###########","           "],
bike:["           ","  ##    ## ","   #   ##  ","   ######  ","   # ## #  "," ### ## ###","#  ####   #","# o # # o #","#   # #   #"," ###   ### ","           "],
map:["           ","##   ##  ##","#o###oo##o#","#oo#ooo#oo#","#oo#ooo#oo#","#oo#o#o#oo#","#oo#ooo#oo#","#oo#ooo#oo#","#o##oo###o#","##  ##   ##","           "],
bars:["           ","        ###","        #o#","        #o#","    ### #o#","    #o# #o#","    #o# #o#","### #o# #o#","#o# #o# #o#","### ### ###","           "],
cup2:["###########","# #ooooo# #","# #ooooo# #","# #ooooo# #"," ##ooooo## ","   #ooo#   ","    #o#    ","     #     ","     #     ","   #####   ","  #######  "],
check:["           ","         ##","        ###","       ### ","##    ###  ","###  ###   "," ######    ","  ####     ","   ##      ","           ","           "],
heart:["           "," ###   ### ","#ooo# #ooo#","#oooo#oooo#","#ooooooooo#","#ooooooooo#"," #ooooooo# ","  #ooooo#  ","   #ooo#   ","    #o#    ","     #     "],
mic:["    ###    ","   #ooo#   ","   #ooo#   ","   #ooo#   ","   #ooo#   "," # #ooo# # "," #  ###  # ","  #     #  ","   #####   ","     #     ","   #####   "],
txt:["           ","###########","#ooooooooo#","#o#######o#","#ooooooooo#","#o#######o#","#ooooooooo#","#o####oooo#","#ooooooooo#","###########","           "],
leaf:["        ###","     ###oo#","   ##ooooo#","  #oooo#oo#"," #oooo#oo# "," #ooo#ooo# ","#ooo#ooo#  ","#oo#ooo#   ","#o#o###    "," ###       ","#          "]
};
const ICO={sun:['#f08a2e','#e7c36c'],lotus:['#d9b98a','#c75b3a'],wind:['#bfe3df','#5fa8a3'],ice:['#d8f3ff','#74b9d6'],cup:['#e8d9bd','#7b4a2d'],pen:['#c75b3a','#e7c36c'],book:['#e7c36c','#f6edd2'],bell:['#b7cfcc','#f08a2e'],moon:['#e7c36c','#fbeec4'],bed:['#a86d43','#eaf4ee'],fire:['#f08a2e','#e7c36c'],shield:['#74b9d6','#d8f3ff'],star:['#e7c36c','#fff3c9'],gear:['#9dbcb8','#5f8583'],cam:['#eaf4ee','#0b2529'],bike:['#7fc08a','#eaf4ee'],map:['#7fc08a','#e7c36c'],bars:['#74b9d6','#d8f3ff'],cup2:['#e7c36c','#fff3c9'],check:['#0b2529','#0b2529'],heart:['#c75b3a','#ef8f73'],mic:['#eaf4ee','#f08a2e'],txt:['#74b9d6','#12343a'],leaf:['#4f9a5f','#7fc08a']};
function ico(n,size=26,c1,c2){
  const g=PX[n]||PX.star,[a,b]=ICO[n]||ICO.star;let r='';
  g.forEach((row,y)=>{for(let x=0;x<row.length;x++){const ch=row[x];if(ch===' ')continue;let w=1;while(row[x+w]===ch)w++;r+=`<rect x="${x}" y="${y}" width="${w}" height="1" fill="${ch==='#'?(c1||a):(c2||b)}"/>`;x+=w-1;}});
  return `<svg class="px" width="${size}" height="${size}" viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
const HERO=["   rrrr   ","  rrrrrr  ","  kkkkkk  ","  ksksks  ","  ssssss  ","   ssss   ","  gttttg  "," gttttttg "," sttyytts "," stttttts ","  tttttt  ","  bb  bb  ","  bb  bb  ","  kk  kk  "];
const HC={r:'#f08a2e',k:'#2a1a14',s:'#8a5636',t:'#128079',y:'#e7c36c',g:'#e7c36c',b:'#35506b'};
const MONDES=[
 {n:'la Savane',far:'#7d5a3c',mid:'#a97b3e',gr:'#c99a4a',dk:'#8a6a34',tree:'acacia'},
 {n:'la Grande Forêt',far:'#1f5a4a',mid:'#2b7a52',gr:'#4f9a5f',dk:'#2f6b45',tree:'pin'},
 {n:'la Côte',far:'#2f7f97',mid:'#49a6b5',gr:'#e0c084',dk:'#b7935c',tree:'palmier'},
 {n:'le Volcan',far:'#5a2c2a',mid:'#7c3a30',gr:'#8b5148',dk:'#54302c',tree:'roc'},
 {n:'les Hauts Monts',far:'#6d8596',mid:'#8fa8b3',gr:'#7fa07a',dk:'#58785a',tree:'pin'}];
const SKY=[[0,['#0a1330','#122046','#1b2f58','#27406b']],[5,['#1c2550','#4a3a6b','#a4566a','#ee9a5a']],[7.5,['#4f9fc4','#79bcd2','#a7d6dc','#d8ecdf']],[17,['#4a7fb0','#8d8fae','#e08f6a','#f3bd6c']],[19,['#0f1a3c','#1a2850','#2a3b66','#3f4c78']]];
const nodePos=(i,W)=>({x:Math.round(W*(.075+i*.1417)),y:70+[4,-3,3,-4,2,-3,-6][i]});
function scene(cv,o){ // o: heure, monde, jours[{st,gym}], idx, pas, saut
  const W=cv.width,H=cv.height,c=cv.getContext('2d'),m=MONDES[o.monde%MONDES.length],R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),w,h)};
  let s=SKY[0][1];for(const[a,b]of SKY)if(o.h>=a)s=b;
  const nuit=o.h<5||o.h>=19;
  s.forEach((f,i)=>{R(0,i*15,W,16,f);if(i)for(let x=0;x<W;x+=2)R(x+(i%2),i*15-1,1,1,f)});
  if(nuit)for(let i=0;i<34;i++){const x=(i*47+13)%W,y=(i*29)%44;if((i+o.pas)%9)R(x,y,1,1,i%4?'#c9d6ee':'#fff3c9')}
  const t=nuit?((o.h+5)%24)/10:(o.h-5)/14,ax=W*.08+W*.84*Math.min(1,Math.max(0,t)),ay=34-Math.sin(Math.PI*Math.min(1,Math.max(0,t)))*24;
  if(nuit){R(ax-3,ay-4,6,8,'#fbeec4');R(ax-4,ay-3,8,6,'#fbeec4');R(ax-1,ay-3,5,5,s[1])}
  else{R(ax-4,ay-6,8,12,'#ffe9a8');R(ax-6,ay-4,12,8,'#ffe9a8');R(ax-3,ay-3,6,6,'#fff8dc')}
  const S=(o.monde+1)*3.7,ridge=(b,a1,f1,a2,f2)=>x=>b-Math.abs(Math.sin(x*f1+S))*a1-Math.sin(x*f2+S*2)*a2;
  const f1=ridge(58,24,.027,3,.11),f2=ridge(64,11,.04,2,.17);
  for(let x=0;x<W;x+=2){const y=f1(x);R(x,y,2,H-y,m.far);if(m.n==='les Hauts Monts'&&y<44)R(x,y,2,4,'#eaf4ee')}
  for(let x=0;x<W;x+=2){const y=f2(x);R(x,y,2,H-y,m.mid)}
  if(m.n==='le Volcan'){const vx=W*.72;for(let i=0;i<30;i++)R(vx-6-i,28+i,12+2*i,1,'#3f1f22');R(vx-4,28,8,2,'#f08a2e');R(vx-1,30,2,10,'#f08a2e');R(vx-3+(o.pas%2),22,3,3,'#8d7a7a')}
  for(let i=0;i<7;i++){const x=(i*61+S*20)%W,y=f2(x)+1;
    if(m.tree==='pin'){R(x,y-8,1,2,m.dk);R(x-1,y-6,3,2,m.dk);R(x-2,y-4,5,3,m.dk);R(x,y-1,1,3,'#3b2a1e')}
    else if(m.tree==='acacia'){R(x,y-6,1,7,'#4a3522');R(x-4,y-8,9,2,'#5f7336');R(x-2,y-9,5,1,'#5f7336')}
    else if(m.tree==='palmier'){R(x,y-8,1,9,'#6b4a2e');R(x-4,y-9,9,1,'#2f7a4a');R(x-3,y-10,3,1,'#2f7a4a');R(x+1,y-10,3,1,'#2f7a4a');R(x-4,y-8,1,2,'#2f7a4a');R(x+4,y-8,1,2,'#2f7a4a')}
    else R(x-2,y-3,5,4,m.dk)}
  R(0,66,W,H-66,m.gr);for(let x=0;x<W;x+=2)if((x*7)%5<2)R(x,65,2,1,m.gr);
  for(let i=0;i<40;i++)R((i*37+S*9)%W,69+(i*13)%27,2,1,m.dk);
  // chemin
  for(let i=0;i<6;i++){const a=nodePos(i,W),b=nodePos(i+1,W);for(let k=0;k<=12;k++){const x=a.x+(b.x-a.x)*k/12,y=a.y+(b.y-a.y)*k/12;R(x-1,y,3,2,i<o.idx?'#f6edd2':m.dk)}}
  o.jours.forEach((j,i)=>{const p=nodePos(i,W),col={ok:'#e7c36c',joker:'#74b9d6',rate:'#4b4a48',futur:'#f6edd2',avant:m.dk,now:'#f08a2e'}[j.st];
    if(i===6){R(p.x-8,p.y-14,16,15,'#6b7d86');for(let k=0;k<4;k++)R(p.x-8+k*5,p.y-17,3,3,'#6b7d86');R(p.x-2,p.y-6,5,7,'#23313a');R(p.x-5,p.y-11,2,3,'#ffd98a');R(p.x+4,p.y-11,2,3,'#ffd98a')}
    R(p.x-4,p.y-1,9,5,'#23313a');R(p.x-3,p.y-2,7,5,col);
    if(j.st==='ok'){R(p.x+2,p.y-13,1,12,'#23313a');R(p.x+3,p.y-13,5+(o.pas+i)%2,4,'#c75b3a')}
    if(j.gym){R(p.x-4,p.y+9,2,5,'#23313a');R(p.x+3,p.y+9,2,5,'#23313a');R(p.x-2,p.y+11,5,1,'#23313a')}});
  const p=nodePos(o.idx,W);if(o.idx===6)p.x-=14;const hx=p.x-5,hy=p.y-14-(o.saut||0)+(o.pas%2&&!o.saut?1:0);
  R(p.x-4,p.y,8,1,'#00000055');
  HERO.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(r[x]!==' ')R(hx+x,hy+y,1,1,HC[r[x]])});
}
