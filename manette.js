/* Fritkot Fury · Manette (Gamepad API du navigateur, disposition « standard » type Xbox)
   Jeu : stick gauche ou croix = marcher, bas = s'accroupir, A (ou croix haut) = sauter,
         X ou B = lancer, Y, LB ou RB = changer de munition, Start = pause, Select/Back = son.
   Menus : stick ou croix = se déplacer entre les boutons, A = valider, B = retour, Start = reprendre.
   Initiales : haut/bas change la lettre, gauche/droite choisit la lettre, A = OK.
   Carte : n'importe quel bouton = passer (ou ouvrir le niveau bonus pendant un trajet en train).
   Le clavier et le tactile continuent de marcher : la manette n'écrit dans K que quand son état change. */
const GP={on:0,prev:{},held:{},rep:{},pos:0,keysSet:{},nav:0};
const GP_PLAY={play:1,cut:1,dying:1};
Object.assign(STR.fr,{padKeys:"Manette : stick ou croix pour marcher · A pour sauter · X ou B pour lancer · Y, LB ou RB change de munition · bas pour s'accroupir · Start pause"});
Object.assign(STR.nl,{padKeys:"Controller: stick of kruis om te lopen · A om te springen · X of B om te gooien · Y, LB of RB wisselt munitie · omlaag om te bukken · Start pauze"});
Object.assign(STR.de,{padKeys:"Controller: Stick oder Steuerkreuz laufen · A springen · X oder B werfen · Y, LB oder RB Munition wechseln · runter ducken · Start Pause"});
const gpStyle=document.createElement('style');gpStyle.textContent='.gpf{outline:3px solid #ffd23f!important;outline-offset:2px}.hero.gpf{border-color:#ffd23f;background:#ffd23f22}';document.head.append(gpStyle);

/* lit toutes les manettes branchées et fusionne leurs boutons */
function gpRead(){let pads=[];try{pads=navigator.getGamepads?[...navigator.getGamepads()]:[]}catch(e){}
 const s={l:0,r:0,u:0,d:0,a:0,b:0,x:0,y:0,lb:0,rb:0,st:0,sel:0,any:0,n:0};
 pads.forEach(p=>{if(!p||!p.connected)return;s.n++;const B=i=>{const b=p.buttons[i];return b?(b.pressed||b.value>.5?1:0):0},ax=p.axes[0]||0,ay=p.axes[1]||0;
  s.l|=B(14)|(ax<-.45?1:0);s.r|=B(15)|(ax>.45?1:0);s.u|=B(12)|(ay<-.6?1:0);s.d|=B(13)|(ay>.6?1:0);
  s.a|=B(0);s.b|=B(1);s.x|=B(2);s.y|=B(3);s.lb|=B(4);s.rb|=B(5);s.sel|=B(8);s.st|=B(9);
  for(let i=0;i<p.buttons.length;i++)if(i<12||i>15)s.any|=B(i)});
 return s}

/* éléments navigables à l'écran (menu courant) */
function gpRoot(){const ov=$('#ov');if(ov.classList.contains('on'))return ov;const ti=$('#title');if(ti.style.display!=='none'&&getComputedStyle(ti).display!=='none')return ti;return null}
function gpItems(root){return [...root.querySelectorAll('button,[tabindex="0"],input')].filter(e=>!e.disabled&&e.offsetParent!==null&&e.getBoundingClientRect().width>0)}
function gpFocus(e){document.querySelectorAll('.gpf').forEach(o=>o.classList.remove('gpf'));if(!e)return;try{e.focus({preventScroll:false,focusVisible:true})}catch(_){e.focus()}e.classList.add('gpf');try{e.scrollIntoView({block:'nearest'})}catch(_){}
 if(e.tagName==='INPUT'){let v=(e.value||'').toUpperCase().replace(/[^A-Z0-9]/g,'');while(v.length<3)v+='A';e.value=v.slice(0,3);GP.pos=Math.min(GP.pos,2);gpSel(e)}}
function gpSel(e){try{e.setSelectionRange(GP.pos,GP.pos+1)}catch(_){}}
function gpMove(root,dx,dy){const it=gpItems(root);if(!it.length)return;const cur=document.activeElement;
 if(!cur||!root.contains(cur)||!it.includes(cur)){gpFocus(it.find(e=>e.classList.contains('big')&&!e.classList.contains('alt'))||it.find(e=>e.classList.contains('hero')||e.classList.contains('card'))||it[0]);return}
 const c=cur.getBoundingClientRect(),cx=c.left+c.width/2,cy=c.top+c.height/2;let best=null,bs=1e9;
 it.forEach(e=>{if(e===cur||e.contains(cur))return;const r=e.getBoundingClientRect(),ex=r.left+r.width/2,ey=r.top+r.height/2,px=(ex-cx)*dx+(ey-cy)*dy;if(px<=4)return;const o=Math.abs(dx?ey-cy:ex-cx),sc=px+o*2.5;if(sc<bs){bs=sc;best=e}});
 if(best)gpFocus(best)}
function gpBack(){const bk=gpItems($('#title')).find(e=>e.tagName==='BUTTON'&&e.textContent===t('back'));if(bk)bk.click()}

/* répétition auto quand on garde une direction enfoncée dans les menus */
function gpEdge(k,v,dt){if(!v){GP.held[k]=0;return 0}if(!GP.held[k]){GP.held[k]=1;GP.rep[k]=.38;return 1}GP.rep[k]-=dt;if(GP.rep[k]<=0){GP.rep[k]=.13;return 1}return 0}

function gpMenu(s,dt,root){const P0=GP.prev,cur=document.activeElement,inInp=cur&&cur.tagName==='INPUT'&&root.contains(cur);
 const L=gpEdge('l',s.l,dt),R=gpEdge('r',s.r,dt),U=gpEdge('u',s.u,dt),D=gpEdge('d',s.d,dt),A=s.a&&!P0.a,Bb=s.b&&!P0.b,St=s.st&&!P0.st;
 if(inInp){const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';if(GP.inp!==cur){GP.inp=cur;GP.pos=0;gpFocus(cur)}
  if(U||D){const v=cur.value.split('');let i=CH.indexOf(v[GP.pos]);if(i<0)i=0;v[GP.pos]=CH[(i+(U?1:-1)+CH.length)%CH.length];cur.value=v.join('');gpSel(cur);tone(660,.04,'square',.03)}
  if(L){if(GP.pos>0){GP.pos--;gpSel(cur)}}
  if(R){if(GP.pos<2){GP.pos++;gpSel(cur)}else gpMove(root,1,0)}
  if(A||St)cur.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
  if(Bb)gpBack();return}
 if(L)gpMove(root,-1,0);if(R)gpMove(root,1,0);if(U)gpMove(root,0,-1);if(D)gpMove(root,0,1);
 if(A){const it=gpItems(root);if(cur&&root.contains(cur)&&it.includes(cur)){audioInit();if(cur.tagName==='INPUT')GP.pos=0;cur.click()}else gpMove(root,0,0)}
 if(St&&state==='pause')resume();
 if(Bb){if(state==='pause')resume();else if(root.id==='title')gpBack()}}

function gpTick(dt){const s=gpRead();
 if(s.n&&!GP.on){GP.on=1}if(!s.n&&GP.on){GP.on=0}
 if(GP.on){const kz=$('#keys');if(kz&&kz.textContent!==t('padKeys'))kz.textContent=t('padKeys')}
 if(!s.n){GP.prev=s;return}
 const P0=GP.prev,press=k=>s[k]&&!P0[k];
 if(press('sel')){audioInit();setMute(!muted)}
 if(state==='zone'){gpRelease();if(press('a')||press('b')||press('x')||press('y')||press('st')||press('lb')||press('rb'))zoneGo()}
 else if(state==='map'){if(press('a')||press('b')||press('x')||press('y')||press('st')||(s.any&&!P0.any)){audioInit();mapSkip()}}
 else if(GP_PLAY[state]){
  if(press('st')){if(state==='play'){pause();GP.prev=s;gpRelease();return}}
  const want={l:s.l,r:s.r,d:s.d,j:s.a|s.u,t:s.x|s.b,s:s.y|s.lb|s.rb};
  for(const k in want){const v=want[k]?1:0;if(v!==(GP.keysSet[k]||0)){K[k]=v;GP.keysSet[k]=v;if(v)audioInit()}}
 }else{gpRelease();const root=gpRoot();if(root)gpMenu(s,dt,root)}
 GP.prev=s}
/* relâche les touches tenues par la manette quand on quitte le jeu (pause, menu…) */
function gpRelease(){for(const k in GP.keysSet){if(GP.keysSet[k])K[k]=0;GP.keysSet[k]=0}}
/* la souris ou le clavier reprend la main : on retire le cadre jaune */
addEventListener('pointerdown',()=>gpFocus(null),true);
addEventListener('gamepadconnected',()=>{GP.on=1});
addEventListener('gamepaddisconnected',()=>{gpRelease();const k=$('#keys');if(k&&!gpRead().n)k.textContent=t('keys')});
(()=>{let last=performance.now();const f=n=>{const d=Math.min(.1,(n-last)/1000);last=n;try{gpTick(d)}catch(e){console.error(e)}requestAnimationFrame(f)};requestAnimationFrame(f)})();
