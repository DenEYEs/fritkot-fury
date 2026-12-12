/* Fritkot Fury · 3 emplacements de sauvegarde, score + top 10, frites dorées */
let SLOT=-1,runMB=0,runGold=0,SC={e:0,t:0,b:0,n:0,g:0},bossHit=0,TM='slots',TMa=0,secret=null;
const lsG=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const lsS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function saves(){let s=lsG('ff-saves',null);if(!Array.isArray(s)){s=[null,null,null];let u=0,m=0;try{u=+localStorage.getItem('ff-unl')||0;m=+localStorage.getItem('ff-mb')||0}catch(e){}
  if(u>0||m)s[0]={id:Date.now(),hero:0,ini:'---',lvl:Math.min(8,u),mb:m,gold:0,cs:[0,0,0,0,0,0,0,0],date:Date.now()};lsS('ff-saves',s)}return s}
const SL=()=>SLOT>=0?saves()[SLOT]:null;
const MBv=()=>((SL()||{}).mb||0)|runMB;
const bits=m=>{let n=0;while(m){n+=m&1;m>>=1}return n};
const MULT=()=>[1,1.5,2][HEROES[hero].r];
const scRaw=()=>SC.e+SC.t+SC.b+SC.n+SC.g,scTot=()=>Math.round(scRaw()*MULT());
const MBT={queen:1,nan:1,champ:1,lw:1,cond:1,chef:1};
function scKill(e){if(state!=='play'||e.dead||HARMLESS[e.type])return;SC.e+=MBT[e.type]?1000:(e.mh>=2)?200:100}
function scReset(){SC={e:0,t:0,b:0,n:0,g:0};runMB=0;runGold=0;bossHit=0}
/* fin de ville : sauvegarde automatique + top 10 */
function saveWin(L){const tot=scTot(),s=SL();if(!s)return{tot,all:tot};const all=saves();const o=all[SLOT];o.lvl=Math.max(o.lvl,L+1);o.mb|=runMB;o.gold|=runGold;o.cs[L]=Math.max(o.cs[L]||0,tot);o.date=Date.now();lsS('ff-saves',all);
 const sum=o.cs.reduce((a,b)=>a+b,0);let top=lsG('ff-top',[]).filter(r=>r.id!==o.id);top.push({id:o.id,ini:o.ini,h:o.hero,sc:sum,c:Math.min(7,o.lvl),fin:o.lvl>=8,d:Date.now()});top.sort((a,b)=>b.sc-a.sc);lsS('ff-top',top.slice(0,10));return{tot,all:sum}}
function recap(){const p=n=>String(n);return[t('scE')+' '+p(SC.e)+' · '+t('scT')+' '+p(SC.t)+' · '+t('scB')+' '+p(SC.b),t('scN')+' '+p(SC.n)+' · '+t('scG')+' '+p(SC.g)+' · ×'+String(MULT()).replace('.',lang==='fr'||lang==='de'?',':'.')]}
/* frites dorées : une par ville, derrière un faux mur en hauteur */
const GOLD=[[155,0],[37,1],[206,2],[276,3],[165,4],[158,5],[245,6],[306,7]];
const GWC=[['#5a6a5a','#3a4a3a','#7ab0c8'],['#9a5a44','#6a3a2a','#c8a080'],['#7a5030','#4a2e18','#a87040'],['#7a7a70','#4a4a44','#a0a090'],['#6a3a2a','#3a2018','#a86a4a'],['#5a6070','#30343e','#c8d0e0'],['#2a2a30','#141418','#4a4a52'],['#5a5a54','#34342e','#7a7a70']];
const BRK={};
function addSecret(){secret=null;for(const k in BRK)delete BRK[k];if(!GOLD[lvl])return;const [x,l]=GOLD[lvl];if(l!==lvl)return;let g=-99;for(let y=-RT;y<ROWS;y++)if(tiles[TI(x,y)]===1){g=y;break}if(g<-90)return;
 const st=(tx,ty,v,k)=>{if(ty>=-RT&&ty<ROWS){tiles[TI(tx,ty)]=v;kinds[TI(tx,ty)]=k}};for(let i=0;i<3;i++){st(x+i,g-3,2,24);st(x+3+i,g-6,1,26)}
 st(x+4,g-7,1,25);st(x+5,g-7,1,25);
 secret={fx:x+5,fy:g-7,done:!!((SL()||{}).gold&(1<<lvl))}}
function brkHit(s){const bx=Math.floor((s.x+3)/T),by=Math.floor((s.y+3)/T);if(tileAt(bx,by)!==1||kinds[TI(bx,by)]!==25)return 0;s.dead=1;const k=TI(bx,by);BRK[k]=(BRK[k]||0)+DMG[s.k];
 puff(bx*T+8,by*T+8,['#fff','#8a7a6a'],5,50);tone(260,.05,'square',.05);
 if(BRK[k]>=3){tiles[k]=0;kinds[k]=0;puff(bx*T+8,by*T+8,['#8a7a6a','#5a4a3a','#fff'],16,90);noise(.25,.08);shake=.15;
  if(secret&&secret.fx===bx&&secret.fy===by&&!secret.done){secret.done=1;items.push({k:'gold',x:bx*T+2,y:by*T+1,taken:0,mt:0});tone(1046,.15,'square',.05,0,.1)}}return 1}
function drawSecret(){}
function takeGold(it){it.taken=1;runGold|=1<<lvl;SC.g=500;P.hp=MXH();banner={a:t('goldA'),b:t('goldB'),t:3};sfx.win();puff(it.x+6,it.y+6,['#ffd23f','#fff','#ffe880'],18,90)}
SP.gold=pol(mk(12,14,p=>{p(2,5,8,9,'#ffb020');p(3,6,6,7,'#ffd23f');p(2,5,8,1,'#fff0a0');for(let i=0;i<4;i++)p(2+i*2,0+(i%2),2,6,'#fff070');p(3,1,1,4,'#ffffff');p(5,9,2,2,'#c87a10')}),'#5a3a00');
/* écran titre : cases de sauvegarde, héros, initiales, top 10 */
function el(tag,cls,txt_){const e=document.createElement(tag);if(cls)e.className=cls;if(txt_!=null)e.textContent=txt_;return e}
function btn(lbl,fn,cls){const b=el('button',cls||'big alt',lbl);b.style.padding='8px 10px';b.style.fontSize='9px';b.style.minHeight='36px';b.onclick=e=>{e.stopPropagation();audioInit();fn()};return b}
function cityN(i){return CITIES[Math.min(7,i)].n[LI()]}
function heroCv(i){const cc=el('canvas');cc.width=20;cc.height=26;cc.getContext('2d').drawImage(HF[i][0],0,0);cc.style.width='30px';cc.style.height='39px';cc.style.imageRendering='pixelated';return cc}
function buildCards(){const box=$('#cards');box.innerHTML='';box.style.gridTemplateColumns='';const pk=$('#pick');
 if(TM==='heroes'){pk.textContent=t('pick');buildHeroes();box.append(backRow());return}
 if(TM==='ini'){pk.textContent=t('iniAsk');box.style.gridTemplateColumns='1fr';const c=el('div','card');c.style.display='flex';c.style.gap='8px';c.style.justifyContent='center';c.style.alignItems='center';
  const inp=el('input');inp.maxLength=3;inp.value=lsG('ff-ini','');inp.setAttribute('aria-label',t('iniAsk'));inp.style.cssText="font:16px 'Press Start 2P',monospace;width:5.5em;text-transform:uppercase;text-align:center;padding:6px;color:#1a0f08;background:#fff4d6;border:2px solid #ffd23f;border-radius:4px";
  const go=()=>{const v=(inp.value||'').toUpperCase().replace(/[^A-Z0-9ÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ]/g,'').slice(0,3)||'???';lsS('ff-ini',v);const all=saves();all[TMa.slot]={id:Date.now(),hero:TMa.hero,ini:v,lvl:0,mb:0,gold:0,cs:[0,0,0,0,0,0,0,0],date:Date.now()};lsS('ff-saves',all);SLOT=TMa.slot;hero=TMa.hero;TM='slots';showMap({kind:'intro',onEnd:startLevel})};
  inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')go()};inp.onkeyup=e=>e.stopPropagation();inp.autocapitalize='characters';inp.autocomplete='off';inp.spellcheck=false;c.append(heroCv(TMa.hero),inp,btn('OK',go,'big'));box.append(c,backRow());setTimeout(()=>inp.focus(),50);return}
 if(TM==='top'){pk.textContent=t('top');box.style.gridTemplateColumns='1fr';const c=el('div','card');const L=lsG('ff-top',[]);if(!L.length)c.append(el('p',null,t('topEmpty')));
  L.forEach((r,i)=>{const row=el('div');row.style.cssText='display:flex;gap:8px;align-items:center;font-size:clamp(7px,1.2vw,10px);padding:2px 4px'+(i%2?'':';background:#ffffff10');const dt=new Date(r.d);
   [String(i+1)+'.',r.ini,HEROES[r.h].n,String(r.sc),r.fin?t('topFin'):cityN(r.c),String(dt.getDate()).padStart(2,'0')+'/'+String(dt.getMonth()+1).padStart(2,'0')+'/'+String(dt.getFullYear()).slice(2)].forEach((s,k)=>{const sp=el('span',null,s);sp.style.flex=['0 0 2.2em','0 0 3.4em','1 1 0','0 0 6em','1 1 0','0 0 6em'][k];if(k===3){sp.style.color='#ffd23f';sp.style.textAlign='right'}row.append(sp)});c.append(row)});box.append(c,backRow());return}
 pk.textContent=t('slotPick');const all=saves();
 all.forEach((s,i)=>{const c=el('div','card');c.style.cursor='pointer';c.style.display='flex';c.style.flexDirection='column';c.style.alignItems='center';c.style.gap='4px';c.style.fontSize='clamp(7px,1.15vw,10px)';c.append(el('h2',null,t('slot').replace('{n}',i+1)));c.tabIndex=0;c.setAttribute('role','button');
  if(TM==='erase'&&TMa===i){c.append(el('p',null,t('slotSure')));const r=el('div');r.style.cssText='display:flex;gap:6px';r.append(btn(t('yes'),()=>{const a=saves();a[i]=null;lsS('ff-saves',a);TM='slots';buildCards()},'big'),btn(t('no'),()=>{TM='slots';buildCards()}));c.append(r);c.style.cursor='default';c.removeAttribute('role');box.append(c);return}
  if(!s){c.append(el('p',null,'+'),el('p',null,t('slotNew')));c.onclick=()=>{audioInit();TM='heroes';TMa={slot:i};buildCards()}}
  else{const top=el('div');top.style.cssText='display:flex;gap:6px;align-items:center';const inf=el('div');inf.style.cssText='display:flex;flex-direction:column;gap:3px';
   inf.append(el('span',null,s.ini+' · '+HEROES[s.hero].n),el('span',null,s.lvl>=8?t('topFin'):cityN(s.lvl)),el('span',null,'+'+bits(s.mb)+' '+t('heartS')),el('span',null,bits(s.gold)+'/8 '+t('goldS')),el('span',null,t('slotBest')+' '+s.cs.reduce((a,b)=>a+b,0)));top.append(heroCv(s.hero),inf);c.append(top,btn(t('slotErase'),()=>{TM='erase';TMa=i;buildCards()},'big alt'));
   c.onclick=()=>{audioInit();SLOT=i;hero=s.hero;if(s.lvl>=1)levelPick();else showMap({kind:'intro',onEnd:startLevel})}}
  c.onkeydown=e=>{if(e.key==='Enter'&&e.target===c)c.onclick()};box.append(c)});
 const r=el('div');r.style.cssText='grid-column:1/-1;display:flex;justify-content:center';r.append(btn(t('top'),()=>{TM='top';buildCards()}));box.append(r)}
function backRow(){const r=el('div');r.style.cssText='grid-column:1/-1;display:flex;justify-content:center;margin-top:6px';r.append(btn(t('back'),()=>{TM='slots';buildCards()}));return r}
/* textes */
Object.assign(STR.fr,{slotPick:"Choisis une partie",slot:"Partie {n}",slotNew:"Nouvelle partie",slotErase:"Effacer",slotSure:"Effacer cette partie ?",yes:"Oui",no:"Non",back:"Retour",top:"Meilleurs scores",topEmpty:"Aucun score pour l'instant. À toi de jouer !",topFin:"Belgique libérée",iniAsk:"Tes initiales (3 lettres)",slotBest:"Score",heartS:"cœurs bonus",goldS:"frites dorées",
 scE:"Ennemis",scT:"Chrono",scB:"Boss",scN:"Sans dégât",scG:"Frite dorée",scLvl:"Score de la ville",scAll:"Score de la partie",drvS:["Allez, avance !","Encore des travaux ?!","Je suis là depuis ce matin !","Peï, klaxonne pas, toi !"],goldA:"Frite dorée !",goldB:"PV au max ! +500"});
Object.assign(STR.nl,{slotPick:"Kies een spel",slot:"Spel {n}",slotNew:"Nieuw spel",slotErase:"Wissen",slotSure:"Dit spel wissen?",yes:"Ja",no:"Nee",back:"Terug",top:"Topscores",topEmpty:"Nog geen scores. Aan jou!",topFin:"België bevrijd",iniAsk:"Je initialen (3 letters)",slotBest:"Score",heartS:"extra harten",goldS:"gouden frieten",
 scE:"Vijanden",scT:"Tijd",scB:"Baas",scN:"Zonder schade",scG:"Gouden friet",scLvl:"Score van de stad",scAll:"Totale score",drvS:["Kom op, rijden!","Alweer werken?!","Ik sta hier al sinds vanochtend!","Peï, niet toeteren!"],goldA:"Gouden friet!",goldB:"LP vol! +500"});
Object.assign(STR.de,{slotPick:"Wähle ein Spiel",slot:"Spiel {n}",slotNew:"Neues Spiel",slotErase:"Löschen",slotSure:"Dieses Spiel löschen?",yes:"Ja",no:"Nein",back:"Zurück",top:"Bestenliste",topEmpty:"Noch keine Punkte. Du bist dran!",topFin:"Belgien befreit",iniAsk:"Deine Initialen (3 Buchstaben)",slotBest:"Punkte",heartS:"Bonusherzen",goldS:"goldene Pommes",
 scE:"Gegner",scT:"Zeit",scB:"Boss",scN:"Ohne Schaden",scG:"Goldene Pommes",scLvl:"Punkte der Stadt",scAll:"Gesamtpunkte",drvS:["Los, fahr weiter!","Schon wieder Baustelle?!","Ich stehe hier seit heute früh!","Peï, nicht hupen!"],goldA:"Goldene Pommes!",goldB:"LP voll! +500"});
