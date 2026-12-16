/* Fritkot Fury · Moteur : entrées, construction de niveau, état, joueur, ennemis, tirs, boss (aiguillage), rendu */
/* ---------- Écran & entrées ---------- */
const cv=$('#cv'),X=cv.getContext('2d');let VW=320;const VH=180;
function resize(){const w=innerWidth,h=innerHeight;VW=Math.max(240,Math.min(400,Math.round(VH*w/h)));const mf=(typeof state!=='undefined'&&(state==='map'||state==='mapEnd'))?4:2;cv.width=VW*mf;cv.height=VH*mf;const s=Math.min(w/VW,h/VH);cv.style.width=Math.floor(VW*s)+'px';cv.style.height=Math.floor(VH*s)+'px';X.imageSmoothingEnabled=false;drawSky()}
addEventListener('resize',resize);
const K={l:0,r:0,j:0,t:0,s:0,d:0};let pj=0,pt=0,ps=0;
const KC={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'j',Space:'j',KeyW:'j',KeyX:'t',KeyK:'t',KeyJ:'t',KeyC:'s',ArrowDown:'d',KeyS:'d'};
addEventListener('keydown',e=>{if(state==='map'){audioInit();mapSkip();e.preventDefault();return}if(state==='zone'&&!e.repeat){zoneGo();if(KC[e.code])e.preventDefault()}const k=KC[e.code];if(k){K[k]=1;e.preventDefault()}const n=(e.key||'').toLowerCase();
 if(n==='p'||n==='escape'){if(state==='play')pause();else if(state==='pause')resume()}if(n==='m')setMute(!muted)});
addEventListener('keyup',e=>{const k=KC[e.code];if(k)K[k]=0});
const dp=$('#dpad');let dpId=null;
const dpSet=e=>{const r=dp.getBoundingClientRect(),q=(e.clientX-r.left)/r.width,z=q<.36?0:q<.64?1:2;K.l=z===0?1:0;K.d=z===1?1:0;K.r=z===2?1:0;['#dL','#dD','#dR'].forEach((s,i)=>$(s).classList.toggle('on',i===z))};
const dpOff=()=>{dpId=null;K.l=K.r=K.d=0;['#dL','#dD','#dR'].forEach(s=>$(s).classList.remove('on'))};
dp.addEventListener('pointerdown',e=>{e.preventDefault();dpId=e.pointerId;try{dp.setPointerCapture(e.pointerId)}catch(_){}dpSet(e)});
dp.addEventListener('pointermove',e=>{if(e.pointerId===dpId)dpSet(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(n=>dp.addEventListener(n,e=>{if(e.pointerId===dpId)dpOff()}));
function holdBtn(el,k){el.addEventListener('pointerdown',e=>{e.preventDefault();K[k]=1;el.classList.add('on');audioInit()});['pointerup','pointercancel','pointerleave'].forEach(n=>el.addEventListener(n,()=>{K[k]=0;el.classList.remove('on')}))}
holdBtn($('#bJump'),'j');holdBtn($('#bThrow'),'t');holdBtn($('#bSwap'),'s');
const showTouch=()=>$('#tc').classList.add('on');
if(matchMedia('(pointer:coarse)').matches)showTouch();
addEventListener('touchstart',showTouch,{passive:true});
document.addEventListener('contextmenu',e=>e.preventDefault());
$('#bPause').onclick=()=>{if(state==='play')pause();else if(state==='pause')resume()};
$('#bMute').onclick=()=>{audioInit();setMute(!muted)};
addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play')pause()});

/* ---------- Niveau ---------- */
const T=16,ROWS=12,GY=160;let LW=384,AX=356*T,ZB=[0,80,170,260,350].map(x=>x*T),RT=0,lvl=0,C0=0,AGY=0;
let crums=[],pools=[],wind=0,windT=0,windD=1,tiles,kinds,ents,deco,stations,items,holes,puddles,signs,flags,movers,shots,eshots,parts,floats;
const TI=(tx,ty)=>(ty+RT)*LW+tx;
const tileAt=(tx,ty)=>(tx<0||tx>=LW)?1:(ty<-RT||ty>=ROWS)?0:tiles[TI(tx,ty)];
function build(){
 if(lvl===8){LW=156;RT=0;AX=128*T;ZB=[0,42,84,126].map(x=>x*T)}else if(lvl===0){LW=384;RT=0;AX=356*T;ZB=[0,80,170,260,350].map(x=>x*T)}else if(lvl===7){LW=455;RT=10;AX=428*T;ZB=[0,85,170,255,340,425].map(x=>x*T)}else if(lvl===6){LW=330;RT=12;AX=304*T;ZB=[0,72,142,214,302].map(x=>x*T)}else if(lvl===5){LW=330;RT=10;AX=304*T;ZB=[0,72,142,214,302].map(x=>x*T)}else if(lvl===4){LW=318;RT=18;AX=292*T;ZB=[0,70,140,210,290].map(x=>x*T)}else if(lvl===3){LW=344;RT=8;AX=318*T;ZB=[0,80,160,240,316].map(x=>x*T)}else if(lvl===2){LW=402;RT=14;AX=376*T;ZB=[0,70,140,215,300,375].map(x=>x*T)}else{LW=360;RT=40;C0=334;AGY=-24*T;AX=C0*T;ZB=[0,78,165,250,334].map(x=>x*T)}
 tiles=new Uint8Array(LW*(ROWS+RT));kinds=new Uint8Array(LW*(ROWS+RT));
 ents=[];deco=[];stations=[];items=[];holes=[];puddles=[];signs=[];flags=[];movers=[];shots=[];eshots=[];parts=[];floats=[];
 const set=(x,y,v,k)=>{tiles[TI(x,y)]=v;kinds[TI(x,y)]=k};
 const G=(a,b,k,top=10)=>{for(let x=a;x<b;x++)for(let y=top;y<ROWS;y++)set(x,y,1,k)};
 const S=(x,y,w,h,k)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++)set(x+i,y+j,1,k)};
 const Pl=(x,y,w,k)=>{for(let i=0;i<w;i++)set(x+i,y,2,k)};
 const SZ={pig:[12,9,1],gull:[14,9,1],ctrl:[10,20,2],cone:[10,12,1],hog:[12,9,1],boar:[24,14,3],pick:[10,20,1],tour:[10,20,1],gspit:[14,12,3],croon:[10,22,99],spk:[10,30,99],bat:[12,8,1],crab:[14,9,2],cuis:[28,16,4],mask:[10,22,99],queen:[26,16,8],cyc:[20,18,2],knight:[12,22,2],stud:[10,20,1],pop:[10,24,99],strop:[10,20,1],fet:[10,20,2],boul:[10,10,1],bsp:[2,2,99],trag:[10,24,99],nan:[14,26,10],dock:[12,22,2],diam:[10,20,1],sing:[10,24,99],lw:[19,53,14],champ:[14,22,12],mine:[10,20,2],surr:[10,24,99],cond:[40,22,12],hand:[14,10,3],drv:[12,8,99],pax:[10,20,2],euro:[10,22,1],deal:[10,22,1],broc:[10,20,2],chef:[14,24,14],zinn:[14,10,99],jean:[10,16,99]};
 const E=(type,tx,row,o={})=>{const [w,h,hp]=SZ[type];const e=Object.assign({type,w,h,hp,mh:hp,x:tx*T,y:o.fly?row*T:row*T-h,vx:0,vy:0,dir:-1,t:Math.random()*6,fl:0,dead:0,st:'',cd:0},o);e.hx=e.x;e.hy=e.y;ents.push(e)};
 const ST=(k,a,b,amt,re,dk,y=GY)=>{stations.push({k,x:a*T,w:(b-a)*T,amt,re,cd:0,y});if(dk)deco.push({k:dk,x:a*T,w:(b-a)*T,y})};
 const I=(k,tx,y)=>items.push({k,x:tx*T,y,taken:0,mt:0});
 const SG=(tx,key,row=10)=>signs.push({x:tx*T,key,y:row*T});
 const FL=(tx,row=10,ar=0)=>flags.push({x:tx*T,y:row*T,on:0,h:0,ar});
 const PD=(a,b)=>puddles.push({x:a*T,w:(b-a)*T});
 crums=[];pools=[];wind=0;windT=0;
 if(lvl===1)return buildT(set,G,S,Pl,E,ST,I,SG,FL,PD);
 if(lvl===2)return buildO(set,G,S,Pl,E,ST,I,SG,FL,PD);
 if(lvl===3)return buildG(set,G,S,Pl,E,ST,I,SG,FL,PD);
 if(lvl===4)return buildL(set,G,S,Pl,E,ST,I,SG,FL,PD);
 if(lvl===5)return buildA(set,G,S,Pl,E,ST,I,SG,FL,PD);
 if(lvl===6)return buildC(set,G,S,Pl,E,ST,I,SG,FL,PD);
 if(lvl===7)return buildB(set,G,S,Pl,E,ST,I,SG,FL,PD);
 if(lvl===8)return buildTr(set,G,S,Pl,E,ST,I,SG,FL,PD);
 return buildD(set,G,S,Pl,E,ST,I,SG,FL,PD);
}
/* ---------- État ---------- */
let cutT=0,signK='',tl=240,why='hp',state='title',hero=0,P,ammo,sel,cp,camX=0,shake=0,time=0,playT=0,zone=0,banner=null,rain=0,drops=[],sunT=0,sunDone=0,bossOn=0,boss=null,arena=0,lastSafe,deadT=0,bgZ=0,bgPrev=0,bgFade=1,winT=0,camY=0,flash=0;
const MAXHP=10,MAXA=[15,10,6,12],DMG=[1,2,3,1],BHP=20,BHP2=22,BHP3=22,BHP4=24,BHP5=26,BHP6=28,BHP7=30,BHP8=32;const NA=()=>lvl===2?4:3;
const LVS=[{limit:240,df:1,song:SONG_A,bsong:SONG_B},{limit:300,df:1.1,song:SONG_T,bsong:SONG_C},{limit:330,df:1.2,song:SONG_O,bsong:SONG_M},{limit:360,df:1.25,song:SONG_G,bsong:SONG_K},{limit:360,df:1.25,song:SONG_L,bsong:SONG_X},{limit:360,df:1.3,song:SONG_AN,bsong:SONG_DR},{limit:360,df:1.3,song:SONG_CH,bsong:SONG_GO},{limit:420,df:1.35,song:SONG_BX,bsong:SONG_MI}];
const MXH=()=>MAXHP+bits(MBv());
function mbWin(e){const had=MBv()&(1<<lvl);runMB|=1<<lvl;P.hp=MXH();banner={a:t('mbA'),b:t(had?'mbFull':'mbBonus'),t:3};sfx.heal()}
const LV=()=>LVS[lvl];
const unl=()=>(SL()||{}).lvl||0;
function unlock(n){}
function camTarget(){if(lvl===8)return[arena?AX:Math.max(0,Math.min(LW*T-VW,P.x+P.w/2-VW*.42+P.dir*18)),22];if(lvl>=2)return[arena?AX:Math.max(0,Math.min(LW*T-VW,P.x+P.w/2-VW*.42+P.dir*18)),arena?0:Math.max(-RT*T,Math.min(0,Math.round(P.y+P.h/2-VH*.55)))];
 if(lvl===1&&(arena||P.x>(C0+.6)*T))return[VW>=26*T?C0*T+(26*T-VW)/2:Math.max(C0*T,Math.min((C0+26)*T-VW,Math.round(P.x+P.w/2-VW/2))),arena?AGY-150:Math.max(AGY-150,Math.min(0,Math.round(P.y+P.h/2-VH*.55)))];
 return[arena?AX:Math.max(0,Math.min(LW*T-VW,P.x+P.w/2-VW*.42+P.dir*18)),0]}
const R=()=>REG[HEROES[hero].r];
function newGame(h,l=0){$('#game').classList.remove('map');hero=h;lvl=l;build();scReset();addSecret();if(HEROES[hero].r>=1){let last=-1e9;for(const i of items.filter(i=>!i.ar&&(i.k==='waf'||i.k==='fri'||i.k==='bier')).sort((a,b)=>a.x-b.x)){if(i.x-last<28*T)items.splice(items.indexOf(i),1);else last=i.x}}ammo=[6,0,0,0];sel=0;tl=LV().limit;cp={x:2*T,y:GY-20,tl:LV().limit};camY=0;flash=0;bgZ=0;bgPrev=0;bgFade=1;time=0;playT=0;zone=-1;sunT=0;sunDone=0;bossOn=0;boss=null;arena=0;rain=0;camX=0;
 spawn(cp.x,cp.y,5);state='play';$('#title').style.display='none';$('#game').style.display='flex';$('#ov').className='';resize();updAmmoIc();playSong(LV().song)}
function spawn(x,y,hp){P={cr:0,sun:0,x,y,w:10,h:20,vx:0,vy:0,dir:1,ground:0,coy:0,buf:0,inv:1.2,burn:0,hp,an:0,tcd:0,mv:null};lastSafe={x,y}}
const ov=$('#ov');
function showOv(h,ps,btns){ov.innerHTML='';const H=document.createElement('h2');H.textContent=h;ov.append(H);ps.forEach(s=>{const p=document.createElement('p');p.textContent=s;ov.append(p)});const r=document.createElement('div');r.className='row';btns.forEach(([l,fn,alt])=>{const b=document.createElement('button');b.className='big'+(alt?' alt':'');b.textContent=l;b.onclick=()=>{audioInit();fn()};r.append(b)});ov.append(r);ov.className='on';setTimeout(()=>r.firstChild&&r.firstChild.focus(),50)}
function pause(){state='pause';song=null;showOv(t('pause'),[],[[t('resume'),resume],[t('menu'),toMenu,1]])}
function resume(){ov.className='';state='play';playSong(bossOn&&boss&&boss.st!=='flee'?LV().bsong:LV().song)}
function toMenu(){BON=null;TM='slots';buildCards();$('#game').classList.remove('map');signK='';$('#sign').style.display='none';state='title';song=null;ov.className='';$('#game').style.display='none';$('#title').style.display='flex';drawSky()}
function retry(){ov.className='';const inArena=cp.ar||bossOn;if(inArena){bossOn=0;boss=null;arena=0;ents=ents.filter(e=>e.type!=='marc'&&e.type!=='strop'&&e.type!=='boul'&&e.type!=='hand');eshots=[];shots=[];items=items.filter(i=>!i.ar)}
 spawn(cp.x,cp.y,5);tl=Math.max(cp.tl||LV().limit,90);ammo[0]=Math.max(ammo[0],6);state='play';const c=camTarget();camX=c[0];camY=c[1];holes.forEach(h=>{h.t=0;h.cd=0});playSong(LV().song)}
const tideV=()=>.5-.5*Math.cos(time*Math.PI*2/12),poolY=()=>GY+20-tideV()*28;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function gameOver(){if(lvl===8&&BON){state='win';banner={a:t('bonL'),b:'',t:3};const B=BON;setTimeout(()=>{if(BON===B)bonusEnd(false)},2200);return}state='over';showOv(t(why==='time'?'tout':'over'),[t(why==='time'?'toutSub':'overSub')],[[t('retry'),retry],[t('menu'),toMenu,1]])}
function victory(){if(lvl===8&&BON){state='win';song=null;sfx.win();sfx.heal();banner={a:t('bonA'),b:t('bonB'),t:3};const B=BON;setTimeout(()=>{if(BON===B)bonusEnd(true)},2800);return}state='win';song=null;sfx.win();const H=HEROES[hero],L=lvl;const W=saveWin(L);const nx=L<7?()=>showMap({kind:'trip',leg:L,onEnd:()=>startLevel(L+1)}):teaserEnd;
 const sh=()=>showOv(tk('win'),[tk('winSub'),H.n+' · '+t('reg')[H.r]+' · '+t('time')+' '+fmt(playT)].concat(recap(),[t('scLvl')+' : '+W.tot+(SL()?' · '+t('scAll')+' : '+W.all:''),tk('next')]),[[tk('goNext'),nx],[t('replay'),()=>newGame(hero,L),1],[t('menu'),toMenu,1]]);if(L===7)startFin(sh);else sh()}
function levelPick(){state='pick';song=null;$('#title').style.display='none';const g=$('#game');g.style.display='flex';g.classList.remove('map');showOv(t('lvlPick'),[],[[t('lvl'),()=>showMap({kind:'intro',onEnd:startLevel})],[t('lvl2'),()=>{ov.className='';startLevel(1)}]].concat(unl()>=2?[[t('lvl3'),()=>{ov.className='';startLevel(2)}]]:[]).concat(unl()>=3?[[t('lvl4'),()=>{ov.className='';startLevel(3)}]]:[]).concat(unl()>=4?[[t('lvl5'),()=>{ov.className='';startLevel(4)}]]:[]).concat(unl()>=5?[[t('lvl6'),()=>{ov.className='';startLevel(5)}]]:[]).concat(unl()>=6?[[t('lvl7'),()=>{ov.className='';startLevel(6)}]]:[]).concat(unl()>=7?[[t('lvl8'),()=>{ov.className='';startLevel(7)}]]:[]).concat([[t('menu'),toMenu,1]]))}

/* ---------- Outils ---------- */
const hs=n=>{const s=Math.sin(n*127.1+.3)*43758.5453;return s-Math.floor(s)};
const appr=(a,b,d)=>a<b?Math.min(a+d,b):Math.max(a-d,b);
const ov2=(a,b,m=0)=>a.x+m<b.x+b.w&&a.x+a.w-m>b.x&&a.y+m<b.y+b.h&&a.y+a.h-m>b.y;
const rnd=(a,b)=>a+Math.random()*(b-a);
function puff(x,y,cols,n=10,sp=80){for(let i=0;i<n;i++)parts.push({x,y,vx:rnd(-sp,sp),vy:rnd(-sp,sp*.4)-30,l:rnd(.3,.7),c:cols[i%cols.length],s:Math.random()<.5?2:1,g:300})}
function flo(x,y,s,c='#fff',ic=null){floats.push({x,y,s,c,l:1.4,ic})}
function say(e,s,d=1.2){e.say=s;e.sayT=d+((e===boss||MBT[e.type])&&d>=1.3?1:0)}
function moveBody(b,dt,ow=true){b.ground=0;let wall=0;
 b.x+=b.vx*dt;let t0=Math.floor(b.y/T),t1=Math.floor((b.y+b.h-.01)/T);
 if(b.vx>0){const tx=Math.floor((b.x+b.w)/T);for(let ty=t0;ty<=t1;ty++)if(tileAt(tx,ty)===1){b.x=tx*T-b.w-.01;wall=1;break}}
 else if(b.vx<0){const tx=Math.floor(b.x/T);for(let ty=t0;ty<=t1;ty++)if(tileAt(tx,ty)===1){b.x=(tx+1)*T+.01;wall=1;break}}
 const pb=b.y+b.h;b.y+=b.vy*dt;const l=Math.floor(b.x/T),r=Math.floor((b.x+b.w-.01)/T);
 if(b.vy>0){const ty=Math.floor((b.y+b.h)/T);for(let tx=l;tx<=r;tx++){const tt=tileAt(tx,ty);if(tt===1||(tt===2&&ow&&pb<=ty*T+.5)){b.y=ty*T-b.h;b.vy=0;b.ground=1;break}}}
 else if(b.vy<0){const ty=Math.floor(b.y/T);for(let tx=l;tx<=r;tx++)if(tileAt(tx,ty)===1){b.y=(ty+1)*T;b.vy=0;break}}
 return wall}
const edgeAhead=e=>{const fx=e.dir>0?e.x+e.w+1:e.x-1;return tileAt(Math.floor(fx/T),Math.floor((e.y+e.h+2)/T))===0};

/* ---------- Joueur ---------- */
function hurtB(x){const h=P.hp;hurt(x);if(HEROES[hero].r>=1&&P.hp<h&&P.hp>0&&state==='play'){P.hp--;if(P.hp<=0){why='hp';state='dying';deadT=1.6;P.vy=-260;song=null;sfx.die()}}}
const tintSp=(im,c)=>{im._t=im._t||{};if(!im._t[c]){const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;const g=cv.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=c;g.fillRect(0,0,cv.width,cv.height);cv.ol=im.ol;im._t[c]=cv}return im._t[c]};
function hurt(src,force){if(state!=='play')return;if(!force&&(P.inv>0||P.burn>0))return;P.hp--;if(bossOn)bossHit=1;P.inv=1.4;shake=.25;sfx.hurt();
 if(src!=null){P.vx=(P.x+P.w/2<src?-1:1)*140;P.vy=-180;P.ground=0}
 if(P.hp<=0){why='hp';state='dying';deadT=1.6;P.vy=-260;song=null;sfx.die()}}
function cycleAmmo(){const n=NA();for(let i=1;i<=n;i++){const k=(sel+i)%n;if(ammo[k]>0){sel=k;break}}updAmmoIc()}
function updAmmoIc(){const c=$('#amIc'),g=c.getContext('2d');g.clearRect(0,0,10,10);g.drawImage(SP.am[sel],0,0)}
function throwIt(){if(ammo[sel]<=0)cycleAmmo();if(ammo[sel]<=0){flo(P.x,P.y-6,t('noammo'),'#ffb0a0');P.tcd=.6;return}
 ammo[sel]--;const d=P.dir,k=sel;if(k===3){for(const a of [-.24,0,.24])shots.push({k,x:P.x+P.w/2+d*6-3,y:P.y+6,w:7,h:6,l:9,rot:0,g:0,vx:d*Math.cos(a)*240,vy:Math.sin(a)*240});P.tcd=.4;sfx.throw();if(ammo[sel]<=0)cycleAmmo();return}const s={k,x:P.x+P.w/2+d*6-3,y:P.y+5,w:7,h:6,l:9,rot:0,vy:0,g:0};s.vx=d*[190,235,275][k];
 shots.push(s);P.tcd=.28;sfx.throw();if(ammo[sel]<=0)cycleAmmo()}
function updPlayer(dt){const r=R();
 const jp=K.j&&!pj;pj=K.j;const tp=K.t&&!pt;pt=K.t;const sp=K.s&&!ps;ps=K.s;if(sp)cycleAmmo();
 const fk=P.ground?kinds[TI(Math.max(0,Math.min(LW-1,Math.floor((P.x+P.w/2)/T))),Math.min(ROWS-1,Math.floor((P.y+P.h+1)/T)))]:0;let slow=1;if(fk===14&&P.burn<=0)slow=.65;if(P.ground&&!r.immune&&P.burn<=0&&puddles.some(q=>P.x+P.w>q.x+3&&P.x<q.x+q.w-3&&P.y+P.h>=GY-1&&P.y+P.h<=GY+1))slow=.5;
 const wantC=K.d&&P.ground;if(wantC&&!P.cr){P.cr=1;P.y+=8;P.h=12}else if(!wantC&&P.cr){const tx0=Math.floor(P.x/T),tx1=Math.floor((P.x+P.w-.01)/T),ty=Math.floor((P.y-8)/T);if(tileAt(tx0,ty)!==1&&tileAt(tx1,ty)!==1){P.cr=0;P.y-=8;P.h=20}}
 const ax=(K.r?1:0)-(K.l?1:0);if(ax)P.dir=ax;
 P.vx=appr(P.vx,(P.cr?0:ax*r.run*slow)+wind*(P.cr?.3:1),(P.ground?900:650)*dt*(fk===15?.2:1));
 if(P.ground)P.coy=.1;else P.coy-=dt;if(jp)P.buf=.13;else P.buf-=dt;
 if(P.buf>0&&P.coy>0&&!P.cr){P.vy=-r.jump;P.buf=0;P.coy=0;P.ground=0;P.mv=null;sfx.jump()}
 P.vy+=(P.vy<0&&!K.j?2300:950)*dt;if(P.vy>420)P.vy=420;
 if(P.mv){P.x+=P.mv.dx;P.y+=P.mv.dy||0}
 const pb=P.y+P.h;moveBody(P,dt);P.mv=null;
 for(const m of movers)if(P.vy>=0&&pb<=m.y+4&&P.y+P.h>=m.y&&P.x+P.w>m.x+2&&P.x<m.x+m.w-2){P.y=m.y-P.h;P.vy=0;P.ground=1;P.mv=m}
 if(arena){const aL=lvl===1?(C0+1)*T:camX+4,aR=lvl===1?(C0+25)*T:camX+VW-4;if(P.x<aL)P.x=aL;if(P.x+P.w>aR)P.x=aR-P.w}
 if(P.ground&&!P.mv){const y=Math.floor((P.y+P.h+2)/T);if(tileAt(Math.floor((P.x-6)/T),y)&&tileAt(Math.floor((P.x+P.w+6)/T),y))lastSafe={x:P.x,y:P.y}}
 if(P.y>VH+40){hurt(null,true);if(state==='play'){P.x=lastSafe.x;P.y=lastSafe.y-4;P.vx=P.vy=0;P.inv=1.6}return}
 P.tcd-=dt;if(tp&&P.tcd<=0)throwIt();
 P.inv=Math.max(0,P.inv-dt);if(P.burn>0)P.burn-=dt;if(P.sun>0)P.sun-=dt;
 P.an+=Math.abs(P.vx)*dt;
 // trous
 if(lvl===2){const pY=poolY();for(const q of pools)if(P.x+P.w>q.x+2&&P.x<q.x+q.w-2&&P.y+P.h>pY+4&&P.inv<=0&&P.burn<=0){hurt(q.x+q.w/2);P.vy=-320;puff(P.x+5,pY,['#8ac8f0','#fff'],8,60)}
  for(const c of crums){if(c.gone){c.rt-=dt;if(c.rt<=0&&!(P.x+P.w>c.tx*T&&P.x<(c.tx+c.w)*T&&P.y+P.h>c.ty*T-4&&P.y<c.ty*T+16)){c.gone=0;c.t=0;for(let i=0;i<c.w;i++)tiles[TI(c.tx+i,c.ty)]=2}continue}
   const on=P.ground&&Math.abs(P.y+P.h-c.ty*T)<1&&P.x+P.w>c.tx*T&&P.x<(c.tx+c.w)*T;if(on)c.t+=dt;else c.t=Math.max(0,c.t-dt*.5);
   if(c.t>.55){c.gone=1;c.rt=4;for(let i=0;i<c.w;i++)tiles[TI(c.tx+i,c.ty)]=0;puff(c.tx*T+16,c.ty*T+8,['#e8d08a','#c8a860'],14,70);tone(120,.15,'square',.05)}}}
 for(const h of holes){const c=P.x+P.w/2;if(h.k==='pave'){const on=P.ground&&Math.abs(P.y+P.h-GY)<1&&c>h.x&&c<h.x+16;if(h.pop>0)h.pop-=dt;
   if(h.cd>0){h.cd-=dt;continue}if(h.t>0){h.t-=dt;if(h.t<=0){h.cd=2.4;h.pop=.5;puff(h.x+8,GY-2,['#8c8c98','#60606a','#3a2a1a'],9,80);tone(170,.09,'square',.07);if(on&&P.inv<=0&&P.burn<=0){hurt(h.x+8);P.vy=-260}}}else if(on){h.t=.35;tone(130,.05,'square',.05)}continue}
  if(P.ground&&Math.abs(P.y+P.h-GY)<1&&c>h.x+3&&c<h.x+13&&P.inv<=0&&P.burn<=0){hurt(h.x+8);P.vy=-230;puff(h.x+8,GY,['#3a2a1a','#7a6a5a'],8,60)}}
 // stations
 for(const s of stations){s.cd-=dt;if(s.cd<=0&&P.x+P.w>s.x&&P.x<s.x+s.w&&P.y+P.h>s.y-48&&P.y+P.h<=s.y+2&&ammo[s.k]<MAXA[s.k]){const n=Math.min(s.amt,MAXA[s.k]-ammo[s.k]);ammo[s.k]+=n;s.cd=s.re;if(ammo[sel]<=0||s.k>sel)sel=s.k;updAmmoIc();flo(P.x-2,P.y-8,'+'+n,'#c8f080',s.k);sfx.pick();puff(P.x+5,P.y+6,['#8ad060','#ffd23f'],8,50)}}
 for(const it of items){if(it.taken)continue;it.mt-=dt;if(ov2(P,{x:it.x,y:it.y,w:12,h:12})&&(it.k==='a1'||it.k==='a2'||it.k==='a3')){const k=+it.k[1],n=[0,4,3,6][k];if(ammo[k]<MAXA[k]){ammo[k]=Math.min(MAXA[k],ammo[k]+n);it.taken=1;if(ammo[sel]<=0||k>sel)sel=k;updAmmoIc();flo(it.x-2,it.y-8,'+'+n,'#c8f080',k);sfx.pick();puff(it.x+5,it.y+5,['#ffd23f','#fff'],8,50)}continue}if(it.k==='gold'){if(ov2(P,{x:it.x,y:it.y,w:12,h:14}))takeGold(it);continue}if(ov2(P,{x:it.x,y:it.y,w:12,h:12})){const n=it.k==='fri'?2:it.k==='bier'?3:1;if(it.k==='bier'&&P.hp>=MXH()){P.burn=10;it.taken=1;flo(it.x-30,it.y-6,t('beer'),'#ffd23f');sfx.sun()}else if(P.hp<MXH()){P.hp=Math.min(MXH(),P.hp+n);it.taken=1;flo(it.x-6,it.y-6,t('heal').replace('{n}',n),'#ffd23f');sfx.heal()}else if(it.mt<=0){flo(it.x-10,it.y-6,t('full'),'#fff');it.mt=2}}}
 for(const f of flags)if(!f.on&&P.x>f.x-8&&Math.abs(P.y+P.h-f.y)<48){f.on=1;cp={x:f.x+4,y:f.y-20,tl,ar:f.ar};sfx.pick();if(lvl===4&&f.x===213*T)flo(f.x-20,f.y-50,t('perronCp'),'#ffd23f')}
 let z=0;for(let i=0;i<ZB.length;i++)if(P.x>=ZB[i])z=i;if(lvl===1&&z===4&&P.y<-22*T)z=5;if(z!==zone){zone=z;const zn=tk('zones');banner={a:z===0?tk('lvl'):(z+1)+' / '+zn.length,b:zn[z],t:3.2};if(z>0&&state==='play'){banner.hold=1;state='zone';zoneT0=performance.now()}}
 if(lvl===8)updTr(dt);
 if(lvl===0&&!sunDone&&P.x>224*T){sunDone=1;sunT=8;sfx.sun();P.sun=8;flo(P.x-30,P.y-14,t('sun'),'#ff8a6a')}
 if(!bossOn&&!(banner&&banner.t>0)&&P.ground&&(lvl!==1?P.x>AX+40:P.y+P.h<=AGY+1&&P.x>C0*T))startBoss();
 if(K.l||K.r||K.j)K.any=1}

/* ---------- Ennemis ---------- */
/* mini-boss : des recharges de munitions tombent près du héros pendant le combat (jamais à sec) */
function mbGift(dt){for(const e of ents){if(e.dead||!MBT[e.type]||e.st==='wait')continue;e.gift=(e.gift==null?2.5:e.gift)-dt;if(ammo[0]+ammo[1]+ammo[2]+(lvl===2?ammo[3]:0)<5)e.gift=Math.min(e.gift,1.2);
 if(e.gift>0||state!=='play'||!P.ground)continue;e.gift=rnd(5,7);if(items.filter(i=>i.mb&&!i.taken).length>=2)continue;const gy=P.y+P.h;
 for(const dx of [46,-46,72,-72,28,-28]){const x=P.x+P.w/2+dx-6;if(x<camX+8||x>camX+VW-20)continue;const c=tileAt(Math.floor((x+6)/T),Math.floor((gy+2)/T));if(c!==1&&c!==2)continue;if(tileAt(Math.floor((x+6)/T),Math.floor((gy-8)/T))===1)continue;
  items.push({k:lvl===2&&Math.random()<.35?'a3':Math.random()<.6?'a1':'a2',x,y:gy-16,taken:0,mt:0,ar:1,mb:1});puff(x+6,gy-6,['#ffd23f','#fff'],10,60);tone(990,.06,'triangle',.04);break}}}
function kill(e){scKill(e);e.dead=1;if(e.type==='nan'){floats.push({x:e.x+e.w/2,y:e.y,s:t('nanOut'),c:'#fff',l:3.5,ic:null,bub:1});sfx.win();mbWin(e)}if(e.type==='queen'){floats.push({x:e.x+e.w/2,y:e.y,s:t('queenOut'),c:'#fff',l:3.5,ic:null,bub:1});sfx.win();mbWin(e)}if(e.type==='champ'){floats.push({x:e.x+e.w/2,y:e.y,s:t('champOut'),c:'#fff',l:3.5,ic:null,bub:1});sfx.win();mbWin(e)}if(e.type==='cond'){floats.push({x:e.x+e.w/2,y:e.y,s:t('condOut'),c:'#fff',l:3.5,ic:null,bub:1});sfx.win();mbWin(e)}if(e.type==='chef'){floats.push({x:e.x+e.w/2,y:e.y,s:t('chefOut'),c:'#fff',l:3.5,ic:null,bub:1});sfx.win();mbWin(e)}if(lvl===6&&zone===2&&!e.big){const W=['PAF !','BOUM !','VLAN !','SPLATCH !'];floats.push({x:e.x+e.w/2,y:e.y-14,s:W[Math.floor(Math.random()*4)],c:'#000',l:1.1,ic:null,boom:Math.random()<.65?1:2,sd:Math.random()*9})}if(e.type==='lw'){floats.push({x:e.x+e.w/2,y:e.y+e.h-30,s:t('lwOut'),c:'#fff',l:4,ic:null,bub:1});sfx.win();mbWin(e)}if(e.loot){const[k,n]=e.loot;ammo[k]=Math.min(MAXA[k],ammo[k]+n);flo(e.x-2,e.y-10,'+'+n,'#c8f080',k);updAmmoIc();e.loot=null}puff(e.x+e.w/2,e.y+e.h/2,['#fff','#ffd23f','#888'],12,90);sfx.pop()}
function swoop(e,dt,em,px,py,v){if(e.st==='drop'){e.t2+=dt;const tx=px-e.sd*115,ty=Math.min(GY-e.h-12,P.y-(P.cr?8:0));e.x=appr(e.x,tx,95*em*dt);e.y=appr(e.y,ty,85*em*dt);e.dir=e.sd;if(Math.abs(e.y-ty)<3&&Math.abs(e.x-tx)<24||e.t2>2.4){e.st='run';e.t2=0;e.ry=e.y}return 1}
 if(e.st==='run'){e.t2+=dt;e.x+=e.sd*v*em*dt;e.y=e.ry+Math.sin(e.t*8)*.6;e.dir=e.sd;if((e.x-px)*e.sd>80||e.t2>3.2){e.st='rise';e.t2=0}return 1}
 if(e.st==='rise'){e.x+=e.sd*30*dt;e.y=appr(e.y,e.hy,70*dt);e.dir=e.sd;if(Math.abs(e.y-e.hy)<2){e.st='';e.cd=1.6;e.hx=e.x}return 1}return 0}
function updEnts(dt){const em=R().em*LV().df,bm=R().bm,px=P.x+P.w/2,py=P.y+P.h/2;
 for(const e of ents){if(e.dead)continue;if(e.type!=='marc'&&e.type!=='strop'&&e.type!=='boul'&&e.type!=='bsp'&&e.type!=='hand'&&(e.x<camX-80||e.x>camX+VW+80||e.y<camY-140||e.y>camY+VH+140)&&e.st!=='flee')continue;
  e.t+=dt;e.fl=Math.max(0,e.fl-dt);if(e.sayT>0)e.sayT-=dt;const ex=e.x+e.w/2,ey=e.y+e.h/2;
  if(e.scared){e.x+=e.sd*150*dt;if(e.type==='pig'||e.type==='gull')e.y-=30*dt;if(Math.abs(e.x-P.x)>VW)e.dead=1;continue}
  if(e.sleep>0){e.sleep-=dt;if(e.type!=='pig'&&e.type!=='gull'&&e.type!=='gspit'){e.vy+=950*dt;e.vx=0;moveBody(e,dt)}continue}
  if(e.bk>0&&e.type!=='pick'){e.bk-=dt;e.vy+=950*dt;e.dir=Math.sign(px-ex)||e.dir;const bd=-e.dir;e.dir=bd;e.vx=edgeAhead(e)?0:bd*50*em;e.dir=-bd;moveBody(e,dt);continue}
  if(e.gt&&!e.gs&&state==='play'&&Math.abs(px-ex)<120&&Math.abs(py-ey)<60){e.gs=1;say(e,e.gt,1.6)}
  switch(e.type){
  case 'pig':{if(swoop(e,dt,em,px,py,70))break;const dx=px-ex,dy=py-ey;if(Math.abs(dx)<175&&Math.abs(dy)<110&&state==='play'&&(e.cd-=dt)<=0){e.st='drop';e.sd=Math.sign(dx)||1;e.t2=0;break}
   e.x=appr(e.x,e.hx,20*dt);e.y=appr(e.y,e.hy,30*dt)+Math.sin(e.t*6)*.3;if(Math.abs(e.x-e.hx)>2)e.dir=e.hx>e.x?1:-1;break}
  case 'gull':{if(swoop(e,dt,em,px,py,105))break;e.x+=Math.cos(e.t*.8)*34*dt;e.y=appr(e.y,e.hy+Math.sin(e.t*2.5)*4,30*dt);e.dir=Math.cos(e.t*.8)>0?1:-1;e.cd-=dt;
   if(e.cd<=0&&Math.abs(px-ex)<185&&py>ey&&state==='play'){e.st='drop';e.sd=Math.sign(px-ex)||1;e.t2=0}break}
  case 'ctrl':{const near=Math.abs(px-ex)<90&&Math.abs(py-ey)<26&&state==='play';if(near)e.dir=Math.sign(px-ex)||e.dir;else{if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1}
   e.cd-=dt;if(near&&e.cd<=0&&e.ground){e.cd=2.4/em;eshots.push({k:2,x:ex+e.dir*6-4,y:e.y+1,w:8,h:6,g:0,vx:e.dir*105*em,vy:0});e.thr=.3}
   e.vy+=950*dt;if(edgeAhead(e)){if(near)e.vx=0;else{e.dir*=-1;e.vx=0}}else e.vx=(near&&Math.abs(px-ex)<30?0:1)*e.dir*(near?46:22)*em;if(moveBody(e,dt))e.dir*=-1;break}
  case 'cone':break;
  case 'drv':{e.cd-=dt;if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<80&&Math.abs(py-ey)<70){const L=t('drvS');say(e,L[Math.floor(Math.random()*L.length)],1.8);e.cd=rnd(4,6);e.fx=1.8;tone(300,.25,'square',.05);tone(250,.3,'square',.05,0,.25)}if(e.fx>0)e.fx-=dt;break}
  case 'pick':{e.vy+=950*dt;if(e.y>VH+60){e.dead=1;continue}
   if(e.st==='flee'){e.vx=e.dir*130*em;if(moveBody(e,dt)&&e.ground)e.vy=-280;if(Math.abs(e.x-P.x)>VW*.9)e.dead=1;break}
   const near=Math.abs(px-ex)<110&&Math.abs(py-ey)<30&&state==='play';
   if(near){e.dir=Math.sign(px-ex)||e.dir;e.vx=edgeAhead(e)?0:e.dir*80*em}else{if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1;if(edgeAhead(e))e.dir*=-1;e.vx=e.dir*24*em}
   if(moveBody(e,dt))e.dir*=-1;
   if(state==='play'&&ov2(P,e,1)){let k=ammo[sel]>0?sel:[2,1,0].find(i=>ammo[i]>0);if(k!=null){const n=Math.min(3,ammo[k]);ammo[k]-=n;e.loot=[k,n];say(e,t('merci'),1.4);flo(P.x-2,P.y-12,'-'+n,'#ffb0a0',k);tone(900,.08,'square',.06,600);tone(1300,.08,'square',.05,0,.09);if(ammo[sel]<=0)cycleAmmo();updAmmoIc()}else say(e,t('rien'),1.4);e.st='flee';e.fl=0}
   break}
  case 'tour':{e.vy+=950*dt;if(e.st==='leave'){e.vx=e.dir*60;if(moveBody(e,dt)&&e.ground)e.vy=-200;if(Math.abs(e.x-P.x)>VW*.8)e.dead=1;break}
   e.vx=0;moveBody(e,dt);e.dir=Math.sign(px-ex)||e.dir;e.cd-=dt;if(e.fx>0)e.fx-=dt;
   if(Math.abs(px-ex)<100&&Math.abs(py-ey)<40&&e.cd<=0&&state==='play'){e.cd=2.6;e.fx=.18;flash=.14;tone(2400,.05,'square',.04);tone(1800,.08,'square',.03,0,.05)}
   if(state==='play'&&ov2(P,e,1)){P.vx=(P.x+P.w/2<ex?-1:1)*150;P.vy=Math.min(P.vy,-120);P.ground=0;P.inv=Math.max(P.inv,.9);if(e.sayT<=0){say(e,t('cheese'),1);tone(500,.08,'square',.05)}}
   break}
  case 'gspit':{e.cd-=dt;if(e.op>0)e.op-=dt;if(state==='play'&&Math.abs(px-ex)<190&&Math.abs(py-ey)<110&&(px-ex)*e.dir>-20&&e.cd<=0){e.cd=2.8/em;e.op=.35;eshots.push({k:3,x:ex+e.dir*8-3,y:e.y+6,w:6,h:6,g:380,vx:e.dir*rnd(70,115)*em,vy:-60});tone(320,.15,'triangle',.05,-160)}break}
  case 'croon':{e.cd-=dt;if(e.sing>0){e.sing-=dt;if(Math.random()<dt*5)parts.push({x:ex+rnd(-2,10),y:e.y-2,vx:rnd(-12,12),vy:-28,l:1.4,c:'note',s:1,g:-8})}
   if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.sing=4.5;say(e,t('croon'),3.2);let n=0;for(const o of ents)if(o!==e&&!o.dead&&['pick','tour','ctrl','pig','gull','gspit','hog'].includes(o.type)&&Math.abs(o.x-ex)<240){o.sleep=8;n++}
    [523,659,784,659,587,523,494,523].forEach((q,i)=>tone(q,.3,'triangle',.06,0,i*.28))}
   break}
  case 'crab':{e.vy+=950*dt;if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1;if(edgeAhead(e))e.dir*=-1;e.vx=e.dir*(Math.sin(e.t*2.2)>.2?58:18)*em;if(moveBody(e,dt))e.dir*=-1;break}
  case 'cuis':{e.vy+=950*dt;if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1;e.vx=e.dir*105*em;if(moveBody(e,dt))e.dir*=-1;e.cd-=dt;if(e.cd<=0&&Math.abs(px-ex)<170&&state==='play'){e.cd=1.8;tone(2100,.1,'triangle',.06);tone(2100,.1,'triangle',.06,0,.14)}break}
  case 'mask':{e.cd-=dt;if(e.fx>0)e.fx-=dt;if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.fx=1.2;say(e,t('bouh'),2);for(const o of ents)if(o!==e&&!o.dead&&!['mask','spk','queen'].includes(o.type)&&Math.abs(o.x-ex)<260){o.scared=1;o.sd=Math.sign(o.x-ex)||1}
    [196,185,175,165].forEach((q,i)=>tone(q,.25,'sawtooth',.05,0,i*.12));tone(880,.3,'square',.04,-500,.5)}break}
  case 'queen':{if(e.st==='wait'){if(state==='play'&&px>e.x-150){e.st='hover';e.cd=1.5;say(e,t('queenIn'),2.2);tone(1200,.2,'square',.06,-400);tone(1400,.2,'square',.06,-400,.25)}break}
   if(e.st==='hover'){if(e.side==null)e.side=px<ex?-1:1;const tx=e.side<0?camX+8:camX+VW-e.w-8,ty=camY+70+Math.sin(e.t*2)*8;e.x=appr(e.x,tx,125*em*dt);e.y=appr(e.y,ty,80*dt);e.dir=tx>e.x?1:-1;if(Math.abs(e.x-tx)<4){e.side*=-1;e.pass=(e.pass||0)+1}
   e.pc=(e.pc||1)-dt;if(e.pc<=0&&state==='play'&&Math.abs(px-ex)<90){e.pc=rnd(.45,.75)/em;eshots.push({k:6,x:ex-3,y:e.y+e.h-2,w:6,h:6,g:420,vx:e.dir*30,vy:20});tone(600,.06,'square',.04,-300)}
   e.cd-=dt;if(e.cd<=0&&e.pass>=2&&state==='play'){e.pass=0;e.st='dive';const a=Math.atan2(py-ey,px-ex);e.vx=Math.cos(a)*175*em;e.vy=Math.sin(a)*175*em;e.cd=.9;tone(900,.2,'square',.05,-500)}}
   else{e.x+=e.vx*dt;e.y+=e.vy*dt;e.cd-=dt;e.dir=e.vx>0?1:-1;if(e.cd<=0||e.y>GY-e.h-2){e.st='hover';e.cd=rnd(1.5,2.3)/em;e.side=px<ex?1:-1}}break}
  case 'bat':{const fast=HEROES[hero].r===2?1.25:1;if(e.st==='hang'){e.cd-=dt;if(e.cd<=0&&state==='play'&&Math.abs(px-ex)<100&&py-ey>-40&&py-ey<110){e.st='fly';e.t2=0;tone(1800,.06,'square',.04,600)}break}
   e.t2+=dt;if(e.st==='fly'){const a=Math.atan2(py-6-ey,px-ex),v=70*em*fast;e.vx=appr(e.vx,Math.cos(a)*v,220*dt);e.vy=appr(e.vy,Math.sin(a)*v+Math.sin(e.t*9)*40,220*dt);e.dir=e.vx>0?1:-1;if(e.t2>2.6)e.st='back'}
   else{const dx=e.hx-e.x,dy=e.hy-e.y,d=Math.hypot(dx,dy)||1;e.vx=dx/d*80;e.vy=dy/d*80;if(d<4){e.x=e.hx;e.y=e.hy;e.vx=e.vy=0;e.st='hang';e.cd=1.6/fast;break}}
   e.x+=e.vx*dt;e.y+=e.vy*dt;break}
  case 'fet':{e.vy+=950*dt;const near=Math.abs(px-ex)<110&&Math.abs(py-ey)<30&&state==='play';if(near)e.dir=Math.sign(px-ex)||e.dir;else{if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1}
   const sp=(near?46:22)*(.5+.7*Math.abs(Math.sin(e.t*2.3)))*em;if(edgeAhead(e)){e.vx=0;if(!near)e.dir*=-1}else e.vx=(near&&Math.abs(px-ex)<30?0:1)*e.dir*sp;if(moveBody(e,dt)&&!near)e.dir*=-1;break}
  case 'boul':{e.vy+=950*dt;e.vx=-95*em;if(moveBody(e,dt)||e.x<camX-40||e.y>VH+40||e.x<70*T)e.dead=1;break}
  case 'bsp':{e.cd-=dt;if(state==='play'&&px>72*T&&px<e.x-24&&e.cd<=0&&ents.filter(o=>o.type==='boul'&&!o.dead).length<3){e.cd=rnd(2.4,3.2)/em;ents.push({type:'boul',w:10,h:10,hp:1,x:e.x,y:e.y-12,vx:0,vy:0,dir:-1,t:0,fl:0,dead:0,st:'',cd:0});tone(160,.12,'square',.04)}break}
  case 'trag':{e.cd-=dt;if(e.sing>0){e.sing-=dt;if(Math.random()<dt*5)parts.push({x:ex+rnd(-2,10),y:e.y-2,vx:rnd(-12,12),vy:-28,l:1.4,c:'note',s:1,g:-8})}
   if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.sing=4.5;say(e,t('trag'),3.2);for(const o of ents)if(o!==e&&!o.dead&&!HARMLESS[o.type]&&o.type!=='nan'&&o.type!=='boul'&&Math.abs(o.x-ex)<240){o.sleep=7;puff(o.x+o.w/2,o.y+4,['#8ac8f0','#d8f0ff'],6,30)}
    [440,415,392,349,330,349,392,330].forEach((q,i)=>tone(q,.34,'triangle',.06,0,i*.3))}break}
  case 'nan':{if(e.st==='wait'){if(state==='play'&&px>e.x-170){e.st='go';e.cd=1.4;say(e,t('nanIn'),2.4);tone(700,.15,'square',.05,-200);tone(500,.2,'square',.05,-200,.18)}break}
   e.vy+=950*dt;const d=px-ex;e.dir=Math.sign(d)||e.dir;const w=Math.abs(d)<90?-e.dir:Math.abs(d)>150?e.dir:0;e.vx=w*50*em;if(e.x<e.x0&&e.vx<0||e.x>e.x1&&e.vx>0)e.vx=0;moveBody(e,dt);if(e.thr>0)e.thr-=dt;if(e.duck>0)e.duck-=dt;e.dcd=(e.dcd||0)-dt;
   if(e.ground&&e.dcd<=0&&!(e.duck>0)&&shots.some(s=>Math.sign(ex-s.x)===Math.sign(s.vx)&&Math.abs(ex-s.x)<85&&s.y>e.y-4&&s.y<e.y+e.h)){e.dcd=.7;if(Math.random()<.4+.3*(bm-.68)/.72){if(Math.random()<.5){e.vy=-330;sfx.jump()}else{e.duck=.55;tone(300,.06,'square',.04)}}}
   e.cd-=dt;if(e.cd<=0&&state==='play'&&Math.abs(d)<240){e.cd=rnd(1.5,2)/em;e.thr=.3;const sx=ex+e.dir*8-4,sy=e.y+2,tx=px+rnd(-18,18),ty=P.y+8,Tt=rnd(.8,1.05),g=460;eshots.push({k:9,x:sx,y:sy,w:8,h:8,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});tone(260,.1,'square',.05,-80)}break}
  case 'dock':{e.vy+=950*dt;const near=Math.abs(px-ex)<110&&Math.abs(py-ey)<30&&state==='play';if(near)e.dir=Math.sign(px-ex)||e.dir;else{if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1}
   if(edgeAhead(e)){e.vx=0;if(!near)e.dir*=-1}else e.vx=(near&&Math.abs(px-ex)<30?0:1)*e.dir*(near?62:26)*em;if(moveBody(e,dt)&&!near)e.dir*=-1;break}
  case 'diam':{e.vy+=950*dt;e.vx=0;moveBody(e,dt);e.dir=Math.sign(px-ex)||e.dir;e.cd-=dt;if(e.thr>0)e.thr-=dt;
   if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<170&&py-ey>-30&&py-ey<140){e.cd=rnd(2.3,2.9)/em;e.thr=.3;const sx=ex+e.dir*6-3,sy=e.y+2,tx=px+rnd(-16,16),ty=P.y+8,Tt=rnd(.75,1),g=420;eshots.push({k:11,x:sx,y:sy,w:6,h:6,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});tone(2200,.05,'square',.03);tone(2900,.05,'square',.03,0,.05)}break}
  case 'sing':{e.cd-=dt;if(e.sing>0){e.sing-=dt;if(Math.random()<dt*6)parts.push({x:ex+rnd(-2,10),y:e.y-2,vx:rnd(-14,14),vy:-30,l:1.4,c:'note',s:1,g:-8})}
   if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.sing=4.5;say(e,t('singA'),3);for(const o of ents)if(o!==e&&!o.dead&&!HARMLESS[o.type]&&o.type!=='lw'&&o.type!=='hand'&&Math.abs(o.x-ex)<240){o.sleep=7;puff(o.x+o.w/2,o.y+4,['#ffd23f','#fff'],6,30)}
    [784,988,1175,1568,1175,1319,1568,2093].forEach((q,i)=>tone(q,.22,'triangle',.05,0,i*.2))}break}
  case 'lw':{if(e.st==='wait'){if(state==='play'&&px>e.x-170){e.st='shrink';e.tg=.7;say(e,t('lwIn'),2.6);[300,400,600,900].forEach((q,i)=>tone(q,.12,'square',.05,0,i*.1))}break}
   e.vy+=950*dt;const d=px-ex;e.dir=Math.sign(d)||e.dir;e.t2=(e.t2||0)-dt;e.dcd=(e.dcd||0)-dt;
   const rs=()=>{const c=e.x+e.w/2,fb=e.y+e.h;e.w=Math.round(9*e.sc+2);e.h=Math.round(28*e.sc);e.x=c-e.w/2;e.y=fb-e.h};
   if(e.st==='shrink'||e.st==='grow'){e.vx=0;e.sc=appr(e.sc,e.tg,2*dt);rs();if(Math.random()<dt*10)puff(ex,e.y+e.h*.5,['#fff','#c8e0ff'],2,40);if(e.sc===e.tg){if(e.st==='shrink'){e.st='small';e.t2=rnd(2.6,3.3)}else{e.st='big';e.t2=rnd(3.6,4.2);e.cd=.6}}}
   else if(e.st==='small'){e.vx=e.dir*(Math.abs(d)<16?0:82)*em;if(e.ground&&Math.random()<dt*1.1){e.vy=-250;sfx.jump()}
    if(e.ground&&e.dcd<=0&&shots.some(s=>Math.sign(ex-s.x)===Math.sign(s.vx)&&Math.abs(ex-s.x)<80&&s.y>e.y-6&&s.y<e.y+e.h+4)){e.dcd=.6;if(Math.random()<.45+.3*(bm-.68)/.72){e.vy=-300;sfx.jump()}}
    if(e.t2<=0&&e.ground){e.st='grow';e.tg=1.9;tone(200,.3,'square',.05,400)}}
   else if(e.st==='big'){e.vx=e.dir*(Math.abs(d)<20?0:26)*em;e.cd-=dt;if(e.cd<=0&&e.ground&&state==='play'){e.cd=rnd(1.5,1.9)/em;shake=.3;puff(ex,GY-2,['#c8b8a0','#8a7a60'],10,70);tone(90,.25,'square',.08,-40);for(const sd of [-1,1])eshots.push({k:12,x:ex-5+sd*8,y:GY-8,w:10,h:8,g:0,vx:sd*125*em,vy:0})}
    if(e.t2<=0){e.st='shrink';e.tg=.7;tone(700,.3,'square',.05,-500)}}
   if(e.x<e.x0&&e.vx<0||e.x+e.w>e.x1&&e.vx>0)e.vx=0;moveBody(e,dt);break}
  case 'mine':case 'broc':case 'pax':{e.vy+=950*dt;e.vx=0;moveBody(e,dt);e.dir=Math.sign(px-ex)||e.dir;e.cd-=dt;if(e.thr>0)e.thr-=dt;
   if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<170&&py-ey>-60&&py-ey<140){e.cd=rnd(2.3,2.9)/em;e.thr=.3;const sx=ex+e.dir*6-3,sy=e.y+2,tx=px+rnd(-16,16),ty=P.y+8,Tt=rnd(.75,1),g=420;eshots.push({k:e.type==='broc'?16:e.type==='pax'?10:13,x:sx,y:sy,w:6,h:6,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});tone(300,.08,'square',.04,-100)}break}
  case 'surr':{e.cd-=dt;if(e.fx>0)e.fx-=dt;if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.fx=1;say(e,t('surrA'),2.6);for(const o of ents)if(o!==e&&!o.dead&&!HARMLESS[o.type]&&o.type!=='cond'&&Math.abs(o.x-ex)<240){o.sleep=7;o.apple=1}
    [523,494,523,659,523].forEach((q,i)=>tone(q,.2,'triangle',.05,0,i*.22))}break}
  case 'cond':{if(e.st==='wait'){if(state==='play'&&px>e.x-200){e.st='honk';e.t2=1.6;say(e,t('condIn'),2.6);tone(330,.3,'square',.05);tone(262,.4,'square',.05,0,.3)}break}
   e.vy+=950*dt;e.t2-=dt;
   if(e.st==='honk'){e.vx=0;e.dir=Math.sign(px-ex)||e.dir;if(e.t2<=0){e.st='rush';tone(180,.5,'sawtooth',.06,200)}}
   else if(e.st==='rush'){e.vx=e.dir*190*em;if(Math.random()<dt*20)parts.push({x:ex-e.dir*20,y:GY-3,vx:-e.dir*30,vy:-20,l:.4,c:'#ffd23f',s:1,g:0});if(e.x<=e.x0&&e.dir<0||e.x+e.w>=e.x1&&e.dir>0){e.st='stop';e.t2=1.3/em;e.vx=0;shake=.3;tone(120,.2,'square',.07)}}
   else if(e.st==='stop'){e.vx=0;if(e.t2<=0){e.st='honk';e.t2=.9/em;tone(330,.15,'square',.05)}}
   if(e.x<e.x0&&e.vx<0||e.x+e.w>e.x1&&e.vx>0)e.vx=0;moveBody(e,dt);break}
  case 'euro':{e.vy+=950*dt;if(e.cd==null||e.cd===0)e.cd=rnd(.8,2);e.cd-=dt;if(e.thr>0)e.thr-=dt;const nr=state==='play'&&Math.abs(px-ex)<150&&Math.abs(py-ey)<60;
    if(nr&&e.cd<=0&&e.ground){e.cd=rnd(1.6,2.4)/em;e.thr=.45;e.dir=Math.sign(px-ex)||e.dir;const hi=Math.random()<.5;eshots.push({k:18,x:ex+e.dir*8-4,y:hi?e.y+2:e.y+11,w:8,h:8,g:0,vx:e.dir*(115+(hi?0:15))*em,vy:0});tone(1100,.04,'square',.03);if(Math.random()<.45){const L=t('euroS');say(e,L[Math.floor(Math.random()*L.length)],1.3)}}
    if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1;if(edgeAhead(e))e.dir*=-1;e.vx=e.thr>0?0:e.dir*88*em;if(moveBody(e,dt))e.dir*=-1;break}
  case 'deal':{e.vy+=950*dt;e.vx=0;moveBody(e,dt);e.t2=(e.t2||0)-dt;if(!e.st)e.st='lurk';
   if(e.st==='lurk'){if(state==='play'&&Math.abs(px-ex)<95&&Math.abs(py-ey)<50){e.st='show';e.t2=.5;e.n=2;e.dir=Math.sign(px-ex)||-1;const W=t('dealW');say(e,W[Math.floor(Math.random()*W.length)],1.8);puff(ex,e.y+10,['#3a3a44','#24242c'],8,40)}break}
   if(e.st==='show'){e.dir=Math.sign(px-ex)||e.dir;if(e.t2<=0){if(e.n>0){e.n--;e.t2=.6/em;e.thr=.3;const sx=ex+e.dir*6-3,sy=e.y+4,tx=px+rnd(-14,14),ty=P.y+6,Tt=rnd(.7,.9),g=420;eshots.push({k:15,x:sx,y:sy,w:7,h:7,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});tone(500,.06,'triangle',.04)}else{e.st='gone';e.t2=.4}}if(e.thr>0)e.thr-=dt;break}
   if(e.st==='gone'&&e.t2<=0){puff(ex,e.y+10,['#3a3a44','#24242c','#111'],14,60);e.dead=1}break}
  case 'zinn':{e.cd-=dt;if(e.fx>0)e.fx-=dt;if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.fx=1.2;say(e,t('wouf'),1.8);for(const o of ents)if(o!==e&&!o.dead&&!HARMLESS[o.type]&&o.type!=='chef'&&Math.abs(o.x-ex)<260){o.scared=1;o.sd=Math.sign(o.x-ex)||1}
    [880,660,880].forEach((q,i)=>tone(q,.08,'square',.05,-200,i*.14))}break}
  case 'jean':{e.cd-=dt;if(e.fx>0)e.fx-=dt;if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.fx=1.5;say(e,t('jeanA'),2.4);for(const o of ents)if(o!==e&&!o.dead&&!HARMLESS[o.type]&&Math.abs(o.x-ex)<240){o.sleep=7;puff(o.x+o.w/2,o.y+4,['#8ac8f0','#d8f0ff'],6,30)}
    [659,784,659,523].forEach((q,i)=>tone(q,.15,'triangle',.05,0,i*.18))}break}
  case 'chef':{if(e.st==='wait'){if(state==='play'&&px>e.x-180){e.st='walk';e.t2=1.4;e.dcd=0;say(e,t('chefIn'),2.8);[392,330,262,196].forEach((q,i)=>tone(q,.15,'square',.05,0,i*.12))}break}
   e.vy+=950*dt;e.t2-=dt;e.dcd-=dt;if(e.scT>0)e.scT-=dt;if(e.thr>0)e.thr-=dt;e.dir=Math.sign(px-ex)||e.dir;
   if(e.st==='walk'){e.vx=(Math.abs(px-ex)<50?-1:1)*e.dir*34*em;if(e.t2<=0){const r=Math.random();if(r<.5){e.st='cone';e.n=3;e.t2=.3}else if(r<.75&&!(e.scT>0)){e.st='scaf';e.t2=.6;e.scx=ex+e.dir*30-6;e.scT=3.5;say(e,t('chefScaf'),1.4);tone(200,.1,'square',.05);tone(250,.1,'square',.05,0,.1)}else{e.st='plan';e.t2=1.2;say(e,t('chefPlan'),1.4)}}}
   else if(e.st==='cone'){e.vx=0;if(e.t2<=0){if(e.n>0){e.n--;e.t2=.45/em;e.thr=.3;const sx=ex+e.dir*8-4,sy=e.y+4,tx=px+rnd(-20,20),ty=P.y+8,Tt=rnd(.8,1),g=420;eshots.push({k:17,x:sx,y:sy,w:8,h:8,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});tone(260,.06,'square',.04)}else{e.st='walk';e.t2=rnd(1,1.6)/em}}}
   else{e.vx=0;if(e.t2<=0){e.st='walk';e.t2=rnd(.9,1.4)/em}}
   if(e.ground&&e.dcd<=0&&shots.some(s=>Math.sign(ex-s.x)===Math.sign(s.vx)&&Math.abs(ex-s.x)<80&&s.y>e.y-4)){e.dcd=.7;if(Math.random()<.3+.3*(R().bm-.68)/.72)e.vy=-300}
   if(e.x<e.x0&&e.vx<0||e.x+e.w>e.x1&&e.vx>0)e.vx=0;moveBody(e,dt);break}
  case 'champ':{if(e.st==='wait'){if(state==='play'&&px>e.x-170){e.st='walk';e.t2=1.2;say(e,t('champIn'),2.4);[392,523,659,784].forEach((q,i)=>tone(q,.12,'square',.05,0,i*.1))}break}
   e.vy+=950*dt;e.t2-=dt;e.dcd=(e.dcd||0)-dt;const d=px-ex;
   if(e.st==='walk'){e.dir=Math.sign(d)||e.dir;e.vx=Math.abs(d)<50?-e.dir*30*em:e.dir*24*em;
    if(e.ground&&e.dcd<=0&&shots.some(s=>Math.sign(ex-s.x)===Math.sign(s.vx)&&Math.abs(ex-s.x)<80&&s.y>e.y-4&&s.y<e.y+e.h)){e.dcd=.7;if(Math.random()<.3+.3*(bm-.68)/.72){e.vy=-300;sfx.jump()}}
    if(e.t2<=0&&e.ground){e.st='aim';e.t2=.75/em;e.vx=0;tone(600,.1,'square',.05);tone(800,.1,'square',.05,0,.12)}}
   else if(e.st==='aim'){e.vx=0;e.dir=Math.sign(d)||e.dir;if(e.t2<=0){e.st='charge';e.cx=px;tone(200,.4,'sawtooth',.06,300)}}
   else if(e.st==='charge'){e.vx=e.dir*175*em;if(Math.random()<dt*20)puff(ex-e.dir*6,GY-2,['#c8b8a0','#8a7a60'],1,30);if((ex-e.cx)*e.dir>70||e.x<=e.x0&&e.dir<0||e.x+e.w>=e.x1&&e.dir>0){e.st='stun';e.t2=1/em;e.vx=0;shake=.2;tone(150,.15,'square',.06)}}
   else if(e.st==='stun'){e.vx=0;if(e.t2<=0){e.st='walk';e.t2=rnd(.9,1.5)}}
   if(e.x<e.x0&&e.vx<0||e.x+e.w>e.x1&&e.vx>0)e.vx=0;moveBody(e,dt);break}
  case 'hand':{e.vy+=950*dt;const d=px-ex;if(e.ground){e.dir=Math.sign(d)||e.dir;e.vx=e.dir*58*bm;if(Math.random()<dt*.8){e.vy=-200}}moveBody(e,dt);e.x=Math.max(AX+4,Math.min(AX+VW-4-e.w,e.x));break}
  case 'cyc':{e.vy+=950*dt;if(e.wr){if(e.st===''){e.vx=0;e.dir=-1;moveBody(e,dt);if(state==='play'&&ex>px&&ex-px<210&&Math.abs(py-ey)<60){e.st='ring';e.cd=.55;if(!e.gt)say(e,t('tring'),.9);tone(2100,.1,'triangle',.06);tone(2100,.1,'triangle',.06,0,.14)}break}
    if(e.st==='ring'){e.cd-=dt;moveBody(e,dt);if(e.cd<=0)e.st='go';break}
    e.vx=-140*em;moveBody(e,dt);if(e.x<camX-40)e.dead=1;break}
   if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1;if(edgeAhead(e))e.dir*=-1;e.vx=e.dir*92*em;if(moveBody(e,dt))e.dir*=-1;e.cd-=dt;if(e.cd<=0&&Math.abs(px-ex)<150&&state==='play'){e.cd=2.4;tone(2100,.1,'triangle',.05);tone(2100,.1,'triangle',.05,0,.14)}break}
  case 'knight':{e.vy+=950*dt;const near=Math.abs(px-ex)<100&&Math.abs(py-ey)<30&&state==='play';if(near)e.dir=Math.sign(px-ex)||e.dir;else{if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1}
   if(edgeAhead(e)){e.vx=0;if(!near)e.dir*=-1}else e.vx=(near&&Math.abs(px-ex)<30?0:1)*e.dir*(near?60:24)*em;if(moveBody(e,dt)&&!near)e.dir*=-1;break}
  case 'stud':{e.vy+=950*dt;e.vx=0;moveBody(e,dt);e.dir=Math.sign(px-ex)||e.dir;e.cd-=dt;if(e.thr>0)e.thr-=dt;
   if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<170&&py-ey>-30&&py-ey<140){e.cd=rnd(2.3,2.9)/em;e.thr=.3;if(!e.said){e.said=1;say(e,t('studY'),1.8)}const sx=ex+e.dir*6-3,sy=e.y+2,tx=px+rnd(-16,16),ty=P.y+8,Tt=rnd(.75,1),g=420;eshots.push({k:7,x:sx,y:sy,w:6,h:6,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});tone(500,.08,'square',.04,-200)}break}
  case 'pop':{e.cd-=dt;if(e.fx>0)e.fx-=dt;if(state==='play'&&e.cd<=0&&Math.abs(px-ex)<110&&Math.abs(py-ey)<60){e.cd=14;e.fx=.5;flash=.22;say(e,t('selfie'),2.4);for(const o of ents)if(o!==e&&!o.dead&&!HARMLESS[o.type]&&o.type!=='strop'&&o.type!=='champ'&&Math.abs(o.x-ex)<260)o.sleep=6;
    tone(2400,.05,'square',.05);tone(1800,.1,'square',.04,0,.06);[659,784,988,784].forEach((q,i)=>tone(q,.18,'square',.04,0,.25+i*.16))}break}
  case 'strop':{e.vy+=950*dt;const b=boss;if(!b||b.st==='wait'||b.st==='flee'){e.vx=0;moveBody(e,dt);break}
   if(b.ph===2&&!e.rev&&e.t>.7){e.rev=1;say(e,t('stropRev'),1.6);tone(400,.1,'square',.05,200)}
   const tx=e.rev?b.x+b.w/2:px;e.dir=Math.sign(tx-ex)||e.dir;e.vx=e.dir*(e.rev?72:40)*bm;moveBody(e,dt);
   if(e.rev&&b.y>=GY-b.h-2&&ov2(e,b)){kill(e);hitBoss(1)}break}
  case 'spk':{if(!e.done&&Math.abs(px-ex)<70){e.done=1;say(e,t('late2'),3.6);[784,659,523].forEach((q,i)=>tone(q,.4,'triangle',.08,0,i*.38))}break}
  case 'hog':{e.vy+=950*dt;if(e.x<e.x0)e.dir=1;if(e.x>e.x1)e.dir=-1;if(edgeAhead(e))e.dir*=-1;e.vx=e.dir*18*em;if(moveBody(e,dt))e.dir*=-1;break}
  case 'boar':{if(e.st==='hide'){if(Math.abs(px-ex)<110&&Math.abs(py-ey)<56&&state==='play')reveal(e);break}
   e.vy+=950*dt;if(e.st==='out'){if(e.ground&&e.vy>=0&&e.t>.2)e.st='run'}
   else if(e.st==='run'){e.vx=e.dir*105*em;if(edgeAhead(e)){e.vx=0;e.st='wait';e.cd=.7}}
   else if(e.st==='wait'){e.vx=0;e.cd-=dt;if(e.cd<=0){e.dir=Math.sign(px-ex)||-e.dir;e.st='run';if(edgeAhead(e)){e.st='wait';e.cd=.5}}}
   if(moveBody(e,dt)&&e.st==='run'){e.st='wait';e.cd=.5;e.dir*=-1}break}
  case 'marc':{e.vy+=950*dt;e.dir=-1;e.vx=-(e.t<.6?30:95)*bm;moveBody(e,dt);if(e.x+e.w<camX-8){e.dead=1;continue}break}}
  if(e.st!=='hide'&&!HARMLESS[e.type]&&!e.rev&&!((e.type==='nan'||e.type==='lw'||e.type==='champ'||e.type==='cond'||e.type==='chef')&&e.st==='wait')&&!(e.type==='deal'&&e.st!=='show')&&state==='play'&&ov2(P,e,2)){if(P.burn>0)kill(e);else if(P.inv<=0){hurt(ex);if(['knight','dock','fet','ctrl','pick','stud','diam','mine','broc'].includes(e.type))e.bk=.9;if(e.type==='ctrl')say(e,t('amende'),1.3);if(e.type==='queen')say(e,t('miam'),1)}}}
 ents=ents.filter(e=>!e.dead||e.type!=='marc')}
const HARMLESS={drv:1,pick:1,tour:1,croon:1,spk:1,mask:1,pop:1,trag:1,bsp:1,sing:1,surr:1,zinn:1,jean:1};
function reveal(e){e.st='out';e.vy=-170;e.t=0;e.dir=Math.sign(P.x-e.x)||-1;say(e,t('grunt'),1);puff(e.x+e.w/2,e.y,['#2f7a3a','#4fa85a'],12,70);sfx.boss()}
function updShots(dt){
 for(const s of shots){s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;s.rot+=dt*12;if(brkHit(s))continue;
  if(tileAt(Math.floor((s.x+3)/T),Math.floor((s.y+3)/T))===1||s.l<=0||s.y>camY+VH+20||s.y<camY-40||s.x<camX-12||s.x>camX+VW+12){s.dead=1;puff(s.x+3,s.y+3,s.k===0?['#5aa83a','#8ad060']:['#b86a2a','#4a2a18'],5,50);continue}
  for(const e of ents){if(e.dead||HARMLESS[e.type]&&e.type!=='pick'&&e.type!=='tour'||e.rev||e.scared||(e.type==='queen'&&e.st==='wait')||(e.type==='nan'&&(e.st==='wait'||e.duck>0))||(e.type==='lw'&&(e.st==='wait'||e.st==='shrink'||e.st==='grow'))||(e.type==='champ'&&e.st==='wait')||(e.type==='cond'&&e.st==='wait')||(e.type==='chef'&&e.st==='wait')||(e.type==='deal'&&e.st==='lurk')||(e.type==='tour'&&e.st==='leave'))continue;if(ov2(s,e)){if(e.st==='hide'){reveal(e);s.dead=1;break}if(e.type==='tour'){s.dead=1;e.st='leave';e.dir=Math.sign(e.x-P.x)||1;say(e,t('he'),1);tone(700,.1,'square',.05,300);break}if(e.type==='cond'&&e.st!=='stop'){s.dead=1;puff(s.x+3,s.y+3,['#fff','#a8e0b8'],5,60);tone(1500,.05,'square',.05);break}if(e.type==='chef'&&e.scT>0&&s.x+6>e.scx&&s.x<e.scx+14){s.dead=1;puff(s.x+3,s.y+3,['#fff','#f08a20'],5,60);tone(1400,.05,'square',.05);break}if(e.type==='champ'&&(e.st==='charge'||e.st==='aim')&&Math.sign(s.vx)===-e.dir){s.dead=1;puff(s.x+3,s.y+3,['#fff','#ffd23f'],5,60);tone(1500,.05,'square',.05);break}if(e.type==='hog'){s.dead=1;puff(s.x+3,s.y+3,['#fff','#e8d8b8'],5,60);tone(1500,.05,'square',.05);e.fl=.1;break}e.hp-=e.type==='knight'?1:DMG[s.k];e.fl=.2;s.dead=1;if(e.hp<=0)kill(e);else sfx.boss();break}}
  if(!s.dead&&boss&&ov2(s,boss,2)&&!['intro','flee','wait','stone','emerge','duck'].includes(boss.st)){s.dead=1;if(lvl===2&&!boss.open){puff(s.x+3,s.y+3,['#fff','#8ac8f0'],5,60);tone(1600,.05,'square',.05);continue}if(lvl===8&&ctlBlock(s))continue;hitBoss(DMG[s.k],s.k);puff(s.x+3,s.y+3,['#fff','#ffd23f'],6,60)}}
 shots=shots.filter(s=>!s.dead);
 for(const s of eshots){s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const tt=tileAt(Math.floor((s.x+3)/T),Math.floor((s.y+s.h)/T));if(s.x<camX-30||s.x>camX+VW+30||s.y<camY-80||s.y>camY+VH+30||tileAt(Math.floor((s.x+3)/T),Math.floor((s.y+3)/T))===1){s.dead=1;continue}if(s.y>GY-s.h||(tt===2&&s.vy>0&&s.g>0)){s.dead=1;puff(s.x+3,s.y+s.h-2,EPC[s.k],6,50)}
  if(state==='play'&&ov2(s,P,1)){s.dead=1;hurt(s.x)}}
 eshots=eshots.filter(s=>!s.dead)}

const EPC=[['#b8802a','#6a4a2a'],['#5a3a1e','#7a5a3a'],['#fff','#e0302a'],['#8ac8f0','#d8f0ff'],['#8a8a92','#5a5a62'],['#1e2a44','#6a8aba'],['#fff','#d8d8c8'],['#c83a2a','#6a8a2a'],['#ffd23f','#c89a20'],['#7a4a2a','#4a2010'],['#e8f4f8','#f8f0c0'],['#bff4ff','#5ac0e8'],['#c8b8a0','#8a7a60'],['#1e1e24','#5a5a68'],['#1a1a22','#f0c8a8'],['#e8e0c0','#c83a2a'],['#4a7ab0','#8ab0e0'],['#f47a20','#fff'],['#f8f4e8','#7a7a8a']];
/* ---------- Boss ---------- */
function startBoss(){startBoss0();if(state==='cut')cutT+=1;if(lvl!==1&&P.x>AX+28){P.x=AX+28;P.vx=0;P.dir=1}}
function startBoss0(){SC.t=Math.floor(Math.max(0,tl))*10;bossHit=0;cp={x:lvl===1?(C0+21)*T:AX+50,y:lvl===1?AGY-20:GY-20,tl,ar:1};flags.forEach(f=>{if(f.ar)f.on=1});if(lvl===1)return startGarg();if(lvl===2)return startHeap();if(lvl===3)return startCharles();if(lvl===4)return startTch();if(lvl===5)return startAnt();if(lvl===6)return startGolem();if(lvl===7)return startMin();if(lvl===8)return startCtl();bossOn=1;arena=1;const b={x:AX+VW+20,y:GY-34,w:50,h:34,hp:BHP,max:BHP,st:'intro',t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0};boss=b;say(b,t('bossIn'),3.4);state='cut';cutT=3.4;P.vx=0;shots=[];playSong(SONG_B);sfx.roar()}
function hitBoss(d,k){const b=boss;b.hp-=d;b.fl=.15;if(lvl===1)bellT(880+Math.random()*300,.5,.06);else sfx.boss();if(b.shT<=0){const s=tk('shouts');say(b,lvl===4&&(k===1||k===2)?'Oufti !':s[Math.floor(Math.random()*s.length)],1.1);b.shT=.8}
 if(b.hp<=0){SC.b=5000;SC.n=bossHit?0:1000;b.st='wait';b.dir=-1;b.vx=0;b.vy=0;if(!lvl)b.y=GY-b.h;say(b,tk('flee'),4);state='cut';cutT=4;P.vx=0;shots=[];eshots=[];ents.forEach(e=>{if(e.type==='marc'||e.type==='strop'||e.type==='boul'||e.type==='hand')kill(e)});song=null;sfx.roar();winT=0;return}
 if(b.ph===1&&b.hp<=b.max/2){b.ph=2;b.st='rage';b.t=1.3;b.st_t=1.2;say(b,tk('rage'),1.6);shake=.6;sfx.roar();if(lvl===5){b.vx=0;const hx=b.dir>0?b.x+b.w-4:b.x-10;ents.push({type:'hand',w:14,h:10,hp:3,x:hx,y:b.y+22,vx:b.dir*-70,vy:-260,dir:-b.dir,t:0,fl:0,dead:0,st:'',cd:0});puff(hx+7,b.y+26,['#fff','#f4f0e8'],12,80)}}}
function bThrow(b,k){if(k===0){eshots.push({k:0,x:b.x-6,y:GY-19,w:6,h:6,g:0,vx:-Math.max(105,150*R().bm),vy:0});return}const sx=b.dir>0?b.x+b.w:b.x-6,sy=b.y+12,tx=P.x+P.w/2+rnd(-30,30),ty=P.y+10,Tt=rnd(.75,1.15),g=520;
 eshots.push({k,x:sx,y:sy,w:6,h:6,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt})}
function updBoss(dt){if(lvl===1)return updGarg(dt);if(lvl===2)return updHeap(dt);if(lvl===3)return updCharles(dt);if(lvl===4)return updTch(dt);if(lvl===5)return updAnt(dt);if(lvl===6)return updGolem(dt);if(lvl===7)return updMin(dt);if(lvl===8)return updCtl(dt);const b=boss;if(!b)return;const bm=R().bm,aL=camX+4,aR=camX+VW-4,aM=camX+VW/2;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;if(b.sayT>0)b.sayT-=dt;b.an+=dt*(Math.abs(b.vx)>1?10:3);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};
 const idle=d=>{b.st='idle';b.t=d/bm;b.vx=0};
 switch(b.st){
 case 'intro':b.vx=-55;b.x+=b.vx*dt;if(b.x<=aR-b.w-50)idle(1.4);break;
 case 'idle':face();b.t-=dt;if(b.t<=0&&state==='play'){const r=Math.random();
   if(b.ph===1){if(r<.5){b.st='wind';b.t=.55}else{b.st='throw';b.shots=3;b.t=.2}}
   else{if(r<.35){b.st='wind';b.t=.4}else if(r<.65){b.st='throw';b.shots=5;b.t=.15}else if(r<.85){b.st='hop';b.vy=-340;b.vx=(Math.random()<.5?-1:1)*80*bm}else{b.st='rage';b.t=.8;sfx.roar()}}}break;
 case 'wind':b.t-=dt;if(Math.random()<.4)puff(b.x+(b.dir>0?6:b.w-6),GY-2,['#7a5a3a','#5a3a1e'],1,40);if(b.t<=0){b.st='charge';b.vx=b.dir*(b.ph===1?135:175)*bm}break;
 case 'charge':b.x+=b.vx*dt;if(b.x<=aM){b.x=aM;b.st='stun';b.t=.6;shake=.25;b.vx=0}else if(b.x+b.w>=aR){b.x=aR-b.w;b.st='stun';b.t=.6;shake=.25;b.vx=0}break;
 case 'dodge':if(b.y>=GY-b.h&&b.vy>=0){shake=.15;idle(.5)}break;
 case 'stun':b.t-=dt;if(b.t<=0)idle(1.1);break;
 case 'throw':face();b.t-=dt;if(b.t<=0){if(b.shots>0){bThrow(b,b.shots%3===1?1:0);b.shots--;b.t=.3/bm;sfx.throw()}else idle(1.3)}break;
 case 'hop':b.vy+=950*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<aM)b.x=aM;if(b.x+b.w>aR)b.x=aR-b.w;if(b.y>=GY-b.h&&b.vy>0){b.y=GY-b.h;b.vy=0;shake=.35;puff(b.x+b.w/2,GY-2,['#7a5a3a','#5a3a1e'],16,120);
   for(const d of[-1,1])eshots.push({k:1,x:b.x+b.w/2,y:GY-20,w:6,h:6,g:520,vx:d*110,vy:-200});idle(1.1)}break;
 case 'rage':b.t-=dt;if(Math.random()<.5)shake=Math.max(shake,.1);if(b.t<=0){const n=ents.filter(e=>e.type==='marc'&&!e.dead).length;for(let i=0;i<Math.min(2,3-n);i++)ents.push({type:'marc',w:12,h:8,hp:1,x:aR-14-i*22,y:GY-30,vx:0,vy:-120,dir:-1,t:0,fl:0,dead:0});idle(.9)}break;
 case 'flee':b.vx=230;b.x+=b.vx*dt;winT+=dt;if(winT>2.4&&state==='play')victory();break}
 b.dcd=(b.dcd||0)-dt;if((b.st==='idle'||b.st==='throw'||b.st==='wind')&&b.dcd<=0&&b.y>=GY-b.h&&shots.some(s=>s.vx>0&&b.x-(s.x+7)>0&&b.x-(s.x+7)<75)){b.dcd=.7;if(Math.random()<.45+.3*(bm-.68)/.72+(b.ph===2?.1:0)){b.st='dodge';b.vy=-370;b.y-=1;sfx.jump()}}
 if(b.st!=='hop'&&b.y<GY-b.h){b.vy+=950*dt;b.y=Math.min(GY-b.h,b.y+b.vy*dt);if(b.y>=GY-b.h)b.vy=0}
 if(b.st!=='intro'&&b.st!=='flee'&&state==='play'&&ov2(P,{x:b.x+4,y:b.y+4,w:b.w-8,h:b.h-4})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}


/* ---------- Mise à jour ---------- */
function update(dt){time+=dt;
 for(const m of movers){if(m.sw){const a=Math.sin(time*m.sp+m.ph),nx=m.cx+a*m.amp-m.w/2,ny=m.y0-a*a*m.amp*.22;if(!m.init){m.init=1;m.x=nx;m.y=ny}m.dx=nx-m.x;m.dy=ny-m.y;m.x=nx;m.y=ny;m.a_=a}else{const nx=m.x+m.v*dt;if(nx<m.a||nx>m.b)m.v*=-1;m.dx=m.v*dt;m.x+=m.dx;m.dy=0}}
 if(state==='play'&&!bossOn){const pr=Math.ceil(tl);tl-=dt;if(tl<=20&&tl>0&&Math.ceil(tl)!==pr)tone(1320,.05,'square',.05);if(tl<=0){tl=0;why='time';state='dying';deadT=1.6;P.vy=-260;song=null;sfx.die()}}
 if(state==='cut'){cutT-=dt;if(cutT<=0){state='play';if(boss&&boss.st==='wait'){boss.st='flee';boss.dir=1;winT=0}}}
 if(state==='play'){playT+=dt;updPlayer(dt)}else if(state==='dying'){P.vy+=900*dt;P.y+=P.vy*dt;deadT-=dt;if(deadT<=0)gameOver()}
 updEnts(dt);mbGift(dt);updBoss(dt);updShots(dt);
 for(const p of parts){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}parts=parts.filter(p=>p.l>0);
 for(const f of floats){if(!f.bub&&!f.boom)f.y-=14*dt;f.l-=dt}floats=floats.filter(f=>f.l>0);
 for(const f of flags)if(f.on)f.h=Math.min(1,f.h+dt*2);
 if(banner){banner.t-=dt;if(banner.t<=0)banner=null}
 if(lvl===2&&(zone===2||zone===3)&&state==='play'){windT+=dt;const ph=windT%7;if(ph<dt&&windT>1){windD=Math.random()<.5?-1:1;flo(P.x-20,P.y-16,t('gust'),'#d8f0ff');noise(.9,.06)}wind=ph<2.2?windD*58*Math.min(1,ph*3,(2.2-ph)*3):0}else wind=appr(wind,0,200*dt);
 if(lvl===7&&Math.max(0,zone)>=4&&(state==='play'||state==='cut')&&Math.random()<dt*(zone===5?.3:.12)){flash=.1;noise(1.2,.07)}
 const target=lvl===7?[0,0,.15,.4,.7,1][Math.max(0,zone)]:lvl>=2?0:lvl===1?(zone===1?1:0):zone===1?1:zone===2&&!sunDone?.7:0;if(flash>0)flash-=dt;rain=appr(rain,target,dt*.5);if(sunT>0)sunT-=dt;
 const want=Math.round(rain*110);while(drops.length<want)drops.push({x:Math.random()*400,y:Math.random()*VH,s:rnd(220,320)});if(drops.length>want)drops.length=want;
 for(const d of drops){d.y+=d.s*dt;d.x-=d.s*.25*dt;if(d.y>VH){d.y=-6;d.x=Math.random()*(VW+60)}}
 const bz=Math.max(0,zone);if(bz!==bgZ){bgPrev=bgZ;bgZ=bz;bgFade=0}bgFade=Math.min(1,bgFade+dt*.8);
 const [tx,ty]=camTarget();camX+=(tx-camX)*Math.min(1,dt*(arena?3:6));camY+=(ty-camY)*Math.min(1,dt*(arena?3:7));if(Math.abs(ty-camY)<.5)camY=ty;
 shake=Math.max(0,shake-dt)}

/* ---------- Rendu ---------- */
function txt(s,x,y,col='#fff',al='left',sh='#000'){X.font="8px 'Press Start 2P', monospace";X.textAlign=al;X.textBaseline='top';if(sh){X.fillStyle=sh;X.fillText(s,x+1,y+1)}X.fillStyle=col;X.fillText(s,x,y)}
function wrap(s,n){const w=s.split(' '),L=[];let c='';for(const x of w){if((c+' '+x).trim().length>n){if(c)L.push(c);c=x}else c=(c+' '+x).trim()}if(c)L.push(c);return L}
function bubble(s,x,y){X.font="4px 'Press Start 2P', monospace";X.textAlign='left';X.textBaseline='top';const L=wrap(s,Math.min(26,Math.floor((VW-16)/4))),w=Math.ceil(Math.max(...L.map(l=>X.measureText(l).width)))+6,h=L.length*6+3,scr=state==='fin',ox=scr?0:camX,oy=scr?0:camY,top=oy+(scr?3:bossOn?47:31);let bx=Math.round(Math.max(ox+3,Math.min(ox+VW-w-3,x-w/2))),by=Math.round(Math.min(oy+VH-h-6,Math.max(top,y-5-h))),tx=Math.round(Math.max(bx+3,Math.min(bx+w-5,x-1))),tail=by+h+4<=y+2;
 R_(bx-1,by+1,w+2,h-2,'#1a0f08');R_(bx+1,by-1,w-2,h+2,'#1a0f08');R_(bx,by,w,h,'#1a0f08');R_(bx,by+1,w,h-2,'#fff');R_(bx+1,by,w-2,h,'#fff');if(tail){R_(tx-1,by+h,4,2,'#1a0f08');R_(tx-1,by+h+2,2,2,'#1a0f08');R_(tx,by+h-1,2,2,'#fff');R_(tx,by+h+1,1,1,'#fff')}
 X.fillStyle='#1a0f08';L.forEach((l,i)=>X.fillText(l,bx+3,by+2+i*6))}
function squash(img,x,yb,flip,k){X.save();X.translate(Math.round(x)+(flip?img.width:0),Math.round(yb));X.scale(flip?-1:1,k);X.drawImage(img,0,-img.height);X.restore()}
function spr(img,x,y,flip){if(img.ol){x--;y--}x=Math.round(x);y=Math.round(y);if(flip){X.save();X.translate(x+img.width,y);X.scale(-1,1);X.drawImage(img,0,0);X.restore()}else X.drawImage(img,x,y)}
const R_=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),w,h)};
const SKY=[['#4fb0f4','#c8ecff'],['#66788c','#b4c0cc'],['#7e8ea2','#c3ccd6'],['#58b6f0','#d8f2ff'],['#2a2858','#f08a4a']];
const OL='#1a1010';
function disc(cx,cy,r,col){X.fillStyle=col;for(let dy=-r;dy<r;dy+=2){const m=dy+1,hw=Math.sqrt(Math.max(0,r*r-m*m));X.fillRect(Math.round(cx-hw),Math.round(cy+dy),Math.round(hw*2),2)}}
function hil(cx,cy,r,col){X.fillStyle=col;for(let dy=-r+3;dy<-r*.35;dy+=2){const hw=Math.sqrt(Math.max(0,r*r-dy*dy))*.45;X.fillRect(Math.round(cx-r*.55),Math.round(cy+dy),Math.round(hw),2)}}
const RO=(x,y,w,h,c,o=OL)=>{R_(x-1,y-1,w+2,h+2,o);R_(x,y,w,h,c)};
function domes(cx,f,base,seed,col,ol,hl,sp,r0,r1,band){const o=cx*f,y=VH-base;for(let i=Math.floor((o-r1)/sp)-1;i<=Math.floor((o+VW+r1)/sp)+1;i++){const r=Math.round(r0+hs(i*3+seed)*(r1-r0)),x=i*sp-o+hs(i+seed)*sp*.3;disc(x,y,r+1,ol);disc(x,y,r,col);hil(x,y,r,hl);}R_(0,y,VW,base,band||col);R_(0,y,VW,1,ol)}
function cloud(x,y,c,o,s=1){const P_=[[0,0,6],[9,-4,8],[18,0,6],[9,2,6]];P_.forEach(([a,b,r])=>disc(x+a*s,y+b*s,r*s+1,o));P_.forEach(([a,b,r])=>disc(x+a*s,y+b*s,r*s,c));R_(x+3*s,y-8*s,4,2,'#ffffffb0')}
function trees(cx,f,base,sp,seed,col,ol,hl,trunk){const o=cx*f,y=VH-base;for(let i=Math.floor(o/sp)-1;i<=Math.floor((o+VW)/sp)+1;i++){const x=i*sp-o+hs(i+seed)*sp*.4,r=9+Math.round(hs(i*2+seed)*5);RO(x-2,y-14,4,14,trunk);R_(x-1,y-14,1,14,'#8a6040');disc(x,y-18-r*.5,r+1,ol);disc(x,y-18-r*.5,r,col);hil(x,y-18-r*.5,r,hl)}}
function pines(cx,f,base,sp,seed,col,ol,hl){const o=cx*f,y=VH-base;for(let i=Math.floor(o/sp)-1;i<=Math.floor((o+VW)/sp)+1;i++){const x=i*sp-o,h=28+hs(i+seed)*26;R_(x-2,y-8,4,8,'#3a2414');for(let k=0;k<h;k+=2){const w=2+(h-k)*.42;R_(x-w-1,y-8-k,w*2+2,2,ol)}for(let k=0;k<h-1;k+=2){const w=1+(h-k)*.42;R_(x-w,y-8-k,w*2,2,(k%8<4)?col:hl)}}}
function tile(x,y,k,top,tx,ty,v){const h=hs(tx*13+ty*7),h2=hs(tx*7+ty*13+1),L=tileAt(tx-1,ty)===0,Rt=tileAt(tx+1,ty)===0;
 switch(k){
 case 1:case 7:{if(k===1){R_(x,y,16,16,'#a86a38');R_(x+((h*10)|0),y+6+((h2*5)|0),4,3,'#8a522a');R_(x+((h2*11)|0)+1,y+12,3,2,'#8a522a');R_(x+((h*13)|0),y+10,1,1,'#d09858');R_(x+((h2*9)|0)+4,y+4+((h*4)|0),2,1,'#d09858')}
  else{R_(x,y,16,16,'#a6967c');R_(x,y+7,16,1,'#6a5c4a');R_(x,y+15,16,1,'#6a5c4a');R_(x+(tx%2)*8,y,1,7,'#6a5c4a');R_(x+((tx+1)%2)*8,y+8,1,8,'#6a5c4a');R_(x+1+(tx%2)*8,y+1,6,1,'#c8baa2');R_(x+1+((tx+1)%2)*8,y+9,6,1,'#c8baa2')}
  if(L)R_(x,y,1,16,'#3a2414');if(Rt)R_(x+15,y,1,16,'#3a2414');
  if(top){R_(x,y,16,7,'#48a832');R_(x,y+1,16,2,'#80dc5c');R_(x,y,16,1,'#1e4a16');R_(x+((h*12)|0),y+2,2,1,'#c0f8a0');R_(x,y+6,16,1,'#2e7a22');
   for(let i=0;i<16;i+=4)R_(x+i+1,y+7,2,(i/4+tx)%2?2:1,'#2e7a22');if(L)R_(x,y,1,8,'#1e4a16');if(Rt)R_(x+15,y,1,8,'#1e4a16');if(h>.7){R_(x+5,y-2,1,2,'#2e7a22');R_(x+7,y-3,1,3,'#48a832')}}break}
 case 2:{R_(x,y,16,16,'#44444e');const st=(sx,sy,w,hh)=>{R_(x+sx,y+sy,w,hh,'#8c8c98');R_(x+sx,y+sy,w,1,'#babac6');R_(x+sx,y+sy,1,hh,'#a8a8b4');R_(x+sx,y+sy+hh-1,w,1,'#60606a');R_(x+sx+w-1,y+sy,1,hh,'#6c6c76')};
  st(1,1,6,6);st(9,1,6,6);st(4,9,7,6);st(0,9,3,6);st(12,9,4,6);if(top)R_(x,y,16,1,'#22222a');break}
 case 3:{R_(x,y,16,16,'#868a92');R_(x+1,y+1,8,5,'#a8acb4');R_(x+2,y+1,3,1,'#c8ccd4');R_(x+9,y+8,6,6,'#6a6e76');R_(x+3,y+9,4,3,'#767a82');R_(x,y+15,16,1,'#34363c');if(L)R_(x,y,1,16,'#34363c');if(Rt)R_(x+15,y,1,16,'#34363c');if(top){R_(x,y,16,1,'#34363c');R_(x+2,y+1,8,2,'#5aa83a');R_(x+3,y+1,3,1,'#8ad060')}break}
 case 5:{R_(x+1,y,14,16,'#103418');R_(x,y+1,16,14,'#103418');R_(x+1,y+1,14,14,'#2f8a3a');R_(x+2,y+2,6,3,'#4fb04a');R_(x+3,y+2,3,1,'#9ae080');R_(x+10,y+5,3,2,'#4fb04a');R_(x+2,y+11,12,3,'#226a2c');R_(x+((h*10)|0)+2,y+7,2,2,'#226a2c');break}
 case 6:{R_(x,y,16,7,'#3a2410');R_(x,y+1,16,5,'#b07a42');R_(x,y+1,16,1,'#dcaa6c');R_(x,y+5,16,1,'#7e5028');R_(x+((h*10)|0)+2,y+3,5,1,'#946234');R_(x+2,y+3,1,1,'#3a2410');R_(x+13,y+3,1,1,'#3a2410');R_(x+2,y+7,4,6,'#3a2410');R_(x+10,y+7,4,6,'#3a2410');R_(x+3,y+7,2,5,'#946234');R_(x+11,y+7,2,5,'#946234');break}
 case 9:{if(v===2){R_(x,y,16,7,'#2a2e38');R_(x,y+1,16,5,'#6a7484');R_(x,y+1,16,1,'#9aa4b4');R_(x+(tx%2)*8,y+1,1,5,'#3a404c');R_(x+3,y+7,10,2,'#4a5260');R_(x+5,y+9,6,2,'#3a404c');break}
  R_(x,y,16,16,'#5a6472');const o=(ty&1)*8;R_(x,y+7,16,1,'#3a424e');R_(x,y+15,16,1,'#3a424e');R_(x+o,y,1,7,'#3a424e');R_(x+((o+8)%16),y+8,1,7,'#3a424e');R_(x+1+o,y+1,6,1,'#7a8494');R_(x+1+(o+8)%16,y+9,6,1,'#7a8494');if(h>.75)R_(x+((h2*12)|0)+2,y+3+((h*8)|0),2,1,'#46505c');
  if(L)R_(x,y,1,16,'#262a32');if(Rt)R_(x+15,y,1,16,'#262a32');if(top){R_(x,y,16,2,'#262a32');R_(x,y+2,16,1,'#a4aebe')}break}
 case 11:{R_(x,y,16,16,'#7a4e2a');for(let i=3;i<16;i+=4)R_(x,y+i,16,1,'#5a3418');R_(x+((tx*5)%16),y,1,16,'#5a3418');R_(x+2,y+1,1,1,'#c8c8c8');R_(x+13,y+5,1,1,'#c8c8c8');if(top){R_(x,y,16,3,'#a87040');R_(x,y,16,1,'#3a2210')}if(L)R_(x,y,1,16,'#3a2210');if(Rt)R_(x+15,y,1,16,'#3a2210');break}
 case 12:{R_(x,y,16,16,'#3a2210');R_(x+1,y+1,14,14,'#b07a40');R_(x+1,y+5,14,1,'#7a4e2a');R_(x+1,y+10,14,1,'#7a4e2a');R_(x+2,y+2,12,2,'#d09a58');R_(x+4,y+6,7,3,'#8ab0c8');R_(x+11,y+6,2,3,'#8ab0c8');R_(x+5,y+7,1,1,'#222');break}
 case 13:{R_(x,y,16,16,'#a85a44');for(let j=0;j<16;j+=4){R_(x,y+j,16,1,'#7a3a2a');R_(x+((j/4+tx)%2)*8,y+j,1,4,'#7a3a2a')}if(h>.6)R_(x+((h2*12)|0)+2,y+6,3,1,'#c87a60');if(top){R_(x,y,16,3,'#e8e0d0');R_(x,y,16,1,'#5a4a40');R_(x,y+3,16,1,'#7a3a2a')}break}
 case 14:{if(v===2){R_(x,y,16,6,'#c8a860');R_(x,y,16,2,'#f0dca0');R_(x+3,y+3,2,1,'#a88a48');break}R_(x,y,16,16,'#e2c884');R_(x+((h*12)|0)+1,y+4+((h2*8)|0),2,1,'#c8a860');R_(x+((h2*12)|0)+2,y+10,1,1,'#f8e8b0');R_(x+((h*7)|0)+5,y+13,2,1,'#c8a860');if(top){R_(x,y,16,2,'#f4e2a8');R_(x,y,16,1,'#a88a48')}if(L)R_(x,y,1,16,'#a88a48');if(Rt)R_(x+15,y,1,16,'#a88a48');break}
 case 15:{R_(x,y,16,16,'#34423c');R_(x,y,16,1,'#141a18');R_(x+1,y+2,14,1,'#5a6a62');R_(x+(tx%2)*8,y+4,1,12,'#1e2824');if(top){R_(x,y,16,3,'#3a8a4a');R_(x+((h*10)|0),y+1,4,1,'#9ad0c0');R_(x+2,y+3,1,2,'#3a8a4a');R_(x+11,y+3,1,3,'#3a8a4a')}break}
 case 16:{R_(x,y,16,16,'#4a2a18');R_(x,y+5,16,1,'#2a160c');R_(x,y+11,16,1,'#2a160c');R_(x+((tx*7)%16),y,1,5,'#2a160c');if(top){R_(x,y,16,3,'#e8e0d0');R_(x,y+3,16,2,'#c83a2a');R_(x,y,16,1,'#5a4a40')}else if(ty===9&&tx%3===0){disc(x+8,y+8,4,'#1a0e06');disc(x+8,y+8,3,'#c8a040');disc(x+8,y+8,2,'#3a5a7a')}break}
 case 17:{for(let i=0;i<16;i+=2)R_(x+i,y+2+((i/2+tx)%2),2,2,'#c8a868');R_(x,y+4,16,1,'#7a5a30');break}
 case 10:{R_(x,y,16,16,'#8e8e88');R_(x,y,16,1,'#3a3a36');R_(x,y+1,16,2,'#d8d8d0');R_(x,y+4,16,2,'#e8c020');R_(x,y+6,16,1,'#a88a10');R_(x+(tx%3)*5,y+9,1,7,'#6e6e68');R_(x,y+12,16,1,'#7a7a74');if(h>.6)R_(x+((h2*10)|0)+2,y+10,3,1,'#a8a8a0');break}
 case 18:{R_(x,y,16,4,'#f4f8fc');R_(x,y,16,1,'#fff');R_(x,y+4,16,1,'#a8b8c8');R_(x+(tx%2)*8+3,y+4,2,5,'#d8e4ec');R_(x,y+5,16,3,'#bfe0f450');break}
 case 20:{R_(x,y+1,16,5,'#7a4a2a');R_(x,y+1,16,1,'#a8703a');R_(x,y+5,16,1,'#3a1a08');if(L)R_(x,y+1,1,5,'#2a1408');if(Rt){R_(x+10,y-6,6,12,'#7a4a2a');R_(x+11,y-6,4,2,'#1a0e06')}break}
 case 21:{R_(x,y,16,16,'#2e2e36');R_(x+((h*10)|0),y+5,3,2,'#46464e');R_(x+((h2*12)|0)+2,y+11,2,1,'#1a1a20');if(L)R_(x,y,1,16,'#141418');if(Rt)R_(x+15,y,1,16,'#141418');if(top){R_(x,y,16,3,'#4a7a3a');R_(x,y,16,1,'#1e3a18');R_(x+((h*12)|0),y+3,2,1,'#4a7a3a')}break}
 case 22:case 23:break;
 case 27:{if(ty>10)break;R_(x,y,16,5,'#3a3a44');R_(x,y,16,2,'#8a8a92');break}
 case 30:break;
 case 28:{RO(x,y,16,16,'#2a5a8a','#14243a');R_(x+1,y+1,14,3,'#4a7ab0');if(tileAt(tx,ty-1)!==1)R_(x+(tileAt(tx+1,ty)===1?0:12),y-10,4,12,'#2a5a8a');break}
 case 29:{R_(x,y+1,16,3,'#a8a8b0');R_(x,y+4,16,1,'#5a5a62');R_(x+7,y+4,2,6,'#8a8a92');break}
 case 25:{const C=GWC[lvl];RO(x,y,16,16,C[2],'#1a1208');R_(x+2,y+2,12,2,'#ffffff40');R_(x+4,y+5,1,5,'#1a1208');R_(x+5,y+9,4,1,'#1a1208');R_(x+9,y+4,1,4,'#1a1208');R_(x+10,y+11,3,1,'#1a1208');break}
 case 26:{const C=GWC[lvl];R_(x,y,16,16,C[1]);R_(x,y,16,1,C[0]);R_(x,y+8,16,1,'#00000040');R_(x+8,y,1,8,'#00000040');R_(x+3,y+8,1,8,'#00000040');break}
 case 24:{R_(x,y+1,16,4,'#9a6a3a');R_(x,y+1,16,1,'#c8945a');R_(x,y+4,16,1,'#4a2a10');R_(x+((tx%2)?3:11),y+2,1,1,'#4a2a10');break}
 case 19:{const g=Math.floor(tx/4)+Math.floor((ty+20)/2)*5,C=[['#c83a2a','#8a2218','#e86a5a'],['#2a6ab0','#1a4278','#5a9ad8'],['#3a8a4a','#24602e','#6ab87a'],['#e8a020','#a87010','#f8c860']][Math.floor(hs(g)*4)];R_(x,y,16,16,C[0]);for(let i=1;i<16;i+=3)R_(x+i,y+1,1,14,C[1]);R_(x,y,16,1,C[2]);if(tx%4===0)R_(x,y,1,16,'#1a1010');if(tx%4===3)R_(x+15,y,1,16,'#1a1010');if((ty+20)%2===1)R_(x,y+15,16,1,'#1a1010');if(top){R_(x,y,16,2,C[2]);R_(x,y,16,1,'#1a1010')}break}
 case 8:{R_(x,y,16,10,'#4a0e0a');for(let i=0;i<4;i++)R_(x+i*4,y+1,4,7,i%2?'#fff4e8':'#e0302a');R_(x,y+1,16,1,'#ffffff90');for(let i=0;i<16;i+=4){R_(x+i,y+8,4,1,(i/4)%2?'#fff4e8':'#e0302a');R_(x+i+1,y+9,2,1,'#4a0e0a')}break}}}
function shopSign(x,y,w,s,bg,fg){RO(x,y,w,12,bg);txt(s,x+w/2,y+2,fg,'center',null)}
function drawDeco(d){const x=d.x,y=d.y||GY;
 switch(d.k){
 case 'field':R_(x,GY-3,d.w,3,'#5a3a22');for(let i=4;i<d.w-2;i+=8){R_(x+i-3,GY-8,7,6,'#5aa83a');R_(x+i-2,GY-9,5,2,'#8ad060');R_(x+i,GY-8,1,6,'#3a7a2a')}break;
 case 'town':{const tw=Math.max(54,t(d.s||'town').length*8+8);R_(x+27,GY-26,2,26,'#888');R_(x+28-tw/2,GY-37,tw,14,'#fff');R_(x+29-tw/2,GY-36,tw-2,12,'#2050a0');txt(t(d.s||'town'),x+28,GY-34,'#fff','center',null);break}
 case 'waffle':RO(x,GY-22,64,22,'#8a5a32');R_(x+2,GY-20,60,4,'#a8743e');R_(x+2,GY-40,2,18,'#ddd');R_(x+60,GY-40,2,18,'#ddd');for(let i=0;i<8;i++)R_(x+i*8,GY-48,8,8,i%2?'#fff4e8':'#e0302a');shopSign(x+4,GY-60,56,t('waf'),'#ffd23f','#5a2a10');break;
 case 'fritkot':RO(x,y-34,72,34,'#ffd23f');R_(x+68,y-34,4,34,'#d8a820');RO(x,y-40,72,6,'#e0302a');RO(x-4,y-44,80,4,'#b01e18');R_(x+8,y-28,56,14,'#2a1a10');R_(x+10,y-26,52,10,'#ffe8a0');R_(x+6,y-14,60,3,'#e0302a');shopSign(x+8,y-58,56,'FRITKOT','#1a1a1a','#ffd23f');R_(x+64,y-10,6,10,'#888');break;
 case 'spec':RO(x,GY-56,d.w,56,'#a87a50');R_(x,GY-60,d.w,4,'#5a3a22');R_(x+6,GY-36,d.w-30,26,'#ffe8c0');R_(x+d.w-20,GY-36,14,36,'#5a3a22');for(let i=0;i<5;i++)R_(x+10+i*10,GY-22,7,5,'#b86a2a');shopSign(x+4,GY-54,d.w-8,t('spec'),'#5a3a22','#ffe8c0');break;
 case 'choco':RO(x,GY-56,d.w,56,'#3a2418');R_(x+6,GY-36,d.w-26,26,'#f4e2c8');R_(x+d.w-18,GY-36,12,36,'#1a0f08');for(let i=0;i<4;i++)R_(x+10+i*10,GY-22,6,6,'#4a2a18');R_(x+12,GY-20,2,1,'#e6c14a');shopSign(x+4,GY-54,d.w-8,t('choco'),'#e6c14a','#3a2418');break;
 case 'mussel':{for(let i=0;i<d.w-8;i+=5)for(let j=0;j<3-((i/5)%2);j++){R_(x+4+i+j,y-4-j*4,5,4,'#0e1424');R_(x+5+i+j,y-3-j*4,3,2,'#24345a');R_(x+5+i+j,y-3-j*4,1,1,'#6a8aba')}shopSign(x+d.w/2-24,y-30,48,t('moul'),'#24345a','#ffd23f');R_(x+d.w/2-1,y-18,2,14,'#6a4a2a');break}
 case 'stall':{R_(x+2,7*T+8,2,GY-7*T-8,'#6a4a2a');R_(x+58,7*T+8,2,GY-7*T-8,'#6a4a2a');RO(x+4,GY-18,56,18,'#8a5a30','#3a2210');R_(x+5,GY-20,54,3,'#e0f4ff');for(let i=0;i<5;i++){const fx=x+8+i*10;if(d.v>=3){const C=d.v===3?['#e0302a','#3aa040','#ffa020']:['#e03a8a','#ffd23f','#8a4ad0'];disc(fx+3,GY-23,3,C[i%3]);disc(fx+3,GY-23,1,'#ffffff80')}else if(d.v===2){R_(fx,GY-23,6,3,'#f0a090');R_(fx+2,GY-25,3,2,'#f0a090')}else{R_(fx,GY-23,7,3,'#a8b8c8');R_(fx+7,GY-24,2,5,'#a8b8c8');R_(fx+1,GY-23,1,1,'#222')}}if(d.v===2)shopSign(x+6,GY-44,52,t('crev'),'#fff4e8','#c83a2a');break}
 case 'nets':{R_(x,GY-50,2,50,'#6a4a2a');R_(x+40,GY-50,2,50,'#6a4a2a');for(let i=0;i<5;i++){R_(x+2,GY-48+i*7,38,1,'#a89868');R_(x+4+i*8,GY-48,1,30,'#a89868')}disc(x+12,GY-14,4,'#e0302a');disc(x+30,GY-16,4,'#ffd23f');break}
 case 'ship':{const x1=x+d.w;for(let k=0;k<4;k++)R_(x-12+k*3,8*T+k*16,12-k*3,16,'#4a2a18');R_(x-40,6*T,40,2,'#7a5a3a');R_(x-40,5*T+12,2,6,'#7a5a3a');RO(x1-30,5*T,30,3*T,'#e8e0d0','#2a160c');for(let i=0;i<3;i++)R_(x1-26+i*9,5*T+8,6,6,'#3a5a7a');RO(x1-36,8*T+20,30,10,'#e8e0d0','#2a160c');txt('LA FRITE',x1-110,10*T+2,'#ffd23f','left','#2a160c');break}
 case 'mast':{const mx=x+6;R_(mx,-7*T,5,15*T,'#8a6a40');R_(mx,-7*T,2,15*T,'#b08a58');R_(mx+5,-7*T,1,15*T,'#5a3a22');R_(mx+5,-7*T,10,6,'#e0302a');R_(mx+5,-7*T+2,10,2,'#ffd23f');
  for(const yy of [4*T+6,0*T+6]){for(let i=0;i<7;i++)disc(x-40+i*14,yy,4,'#f4f0e4');R_(x-44,yy+2,98,1,'#d8d0c0')}
  X.strokeStyle='#5a4a30';X.lineWidth=1;X.beginPath();X.moveTo(mx+2,-5*T);X.lineTo(x-80,8*T);X.moveTo(mx+2,-5*T);X.lineTo(x+90,8*T);X.stroke();break}
 case 'castle':{const c=d.c;if(c.gone)break;const w=Math.round(c.t>0?Math.sin(time*50):0),cx2=x+16+w;R_(x+2+w,d.y+6,28,GY-d.y-6,'#d8bc78');R_(x+2+w,d.y+6,28,2,'#f0dca0');for(let i=0;i<3;i++)R_(x+4+i*10+w,d.y+12,4,6,'#a88a48');R_(cx2-6,d.y-10,12,10,'#d8bc78');R_(cx2-6,d.y-12,3,2,'#d8bc78');R_(cx2+3,d.y-12,3,2,'#d8bc78');R_(cx2,d.y-20,1,10,'#6a4a2a');R_(cx2+1,d.y-20,6,4,'#e0302a');break}
 case 'crate':for(let i=0;i+16<=d.w;i+=20){RO(x+i+1,y-12,18,12,'#9a6a3a');R_(x+i+1,y-8,18,1,'#6a4424');R_(x+i+1,y-4,18,1,'#6a4424');for(let j=0;j<3;j++){disc(x+i+5+j*5,y-13,3,'#2a6a22');disc(x+i+5+j*5,y-13,2,'#6ac04a')}}break;
 case 'board':{R_(x+40,GY-36,3,36,'#3a3a44');RO(x,GY-64,88,28,'#141820','#3a3a44');txt('IC 14:07',x+4,GY-61,'#ffd23f','left',null);if(((time*2)|0)%2)txt(t('retard'),x+4,GY-50,'#ff6a3a','left',null);R_(x+2,GY-52,84,1,'#2a3040');break}
 case 'bridge':{const p=d.p;for(let i=0;i<p.length-1;i++){const x0=(p[i]+1)*T,x1=p[i+1]*T;if(x1<=x0)continue;R_(x0,8*T,x1-x0,6,'#5a6472');R_(x0,8*T,x1-x0,1,'#3a424e');for(let k=0;k<6;k++){const ins=6-k;R_(x0,8*T+6+k*2,ins,2,'#5a6472');R_(x1-ins,8*T+6+k*2,ins,2,'#5a6472')}}
  for(const tc of [p[0]+1,p[p.length-1]+1]){const c=tc*T;RO(c-18,T,36,6*T,'#6a7280','#262a32');R_(c-18,T,6,6*T,'#808898');R_(c+10,T,8,6*T,'#545c68');for(let k=0;k<30;k+=2){const w=42*(1-k/30);R_(c-w/2,T-k-2,w,2,k%6<2?'#2e3440':'#3a4250')}R_(c-1,3*T,2,9,'#1a1e26');R_(c-1,5*T,2,9,'#1a1e26');R_(c-18,4*T+4,36,2,'#545c68')}break}
 case 'gwall':RO(x-8,y-20,30,GY-y+20,'#5a6472','#262a32');R_(x-8,y-20,6,GY-y+20,'#6e7888');for(let k=0;k<12;k+=2)R_(x-8+k*1.2,y-34+k,30-k*2.4,2,'#4a5260');break;
 case 'statue':{const c=x+T;R_(c-11,126,22,2,'#2a4a40');for(let k=0;k<22;k++){const w=Math.round(8+k*.4);R_(c-w/2,104+k,w,1,k%5===0?'#2a4a40':'#4a7868')}R_(c-3,104,2,22,'#7aa898');RO(c-4,93,8,11,'#4a7868','#1e3630');disc(c,89,4,'#1e3630');disc(c,89,3,'#5a8878');R_(c-2,87,2,1,'#9ac8b8');
  R_(c+4,83,2,12,'#4a7868');R_(c+5,74,1,12,'#2a4a40');R_(c+5,74,6,4,'#2a4a40');R_(c+6,75,4,2,'#7aa898');R_(c-6,96,2,8,'#4a7868');break}
 case 'terrace':{RO(x,GY-74,d.w,74,'#c8b090','#5a4a30');R_(x,GY-74,d.w,4,'#8a7050');for(let i=0;i<3;i++){RO(x+10+i*40,GY-60,20,16,'#3a5a7a');R_(x+19+i*40,GY-60,1,16,'#e8e0d0')}RO(x+d.w/2-8,GY-30,16,30,'#5a3a22');
  for(let i=0;i<d.w;i+=8)R_(x+i,GY-40,8,6,(i/8)%2?'#fff4e8':'#2a6a3a');shopSign(x+d.w/2-28,GY-88,56,'CAFÉ','#2a1a10','#ffd23f');
  for(const tx of [x+14,x+d.w-20]){R_(tx,GY-14,2,14,'#333');R_(tx-7,GY-15,16,2,'#e8e8e8');R_(tx-11,GY-11,2,11,'#8a5a30');R_(tx-11,GY-6,6,1,'#8a5a30');R_(tx+10,GY-11,2,11,'#8a5a30');R_(tx+6,GY-6,6,1,'#8a5a30')}
  {const pp=[[x+14-12,'#c83a2a','#f0c8a0','#5a3a1a',0],[x+d.w-20+5,'#2a6ab0','#d8a888','#e8c060',1]];for(const [px,c,sk,hr,fl] of pp){R_(px,GY-12,6,2,'#2a2a3a');R_(px+(fl?0:4),GY-12,2,10,'#2a2a3a');R_(px,GY-21,6,9,c);RO(px,GY-27,6,6,sk);R_(px,GY-28,6,2,hr);R_(px+(fl?0:5),GY-25,1,1,'#222');R_(px+(fl?-3:6),GY-19,3,2,c)}for(const tx of [x+14,x+d.w-20])R_(tx-1,GY-20,3,5,'#ffd23f'),R_(tx-1,GY-21,3,1,'#fff')}break}
 case 'steen':{const c='#8a8478',dk='#5a564c';RO(x+40,GY-104,90,104,c,'#2a2620');for(let k=0;k<90;k+=12)R_(x+40+k,GY-110,8,6,c);for(const tx of [x+14,x+124]){RO(tx,GY-86,30,86,c,'#2a2620');for(let k=0;k<7;k++)R_(tx-1+k*2,GY-92-k*4,32-k*4,4,'#4a4a58')}
  R_(x+72,GY-60,26,60,'#2a2620');R_(x+76,GY-56,18,56,'#3a3228');for(const wx of [x+52,x+110,x+24,x+134])R_(wx,GY-80,6,10,'#2a2620');for(let y=GY-100;y<GY;y+=10)R_(x+41,y,88,1,dk);break}
 case 'diamshop':{RO(x,GY-62,64,62,'#3a3a48','#1a1a22');R_(x,GY-62,64,9,'#1a1a22');R_(x+28,GY-59,6,2,'#8ae0f8');R_(x+29,GY-57,4,1,'#5ac0e8');R_(x+30,GY-56,2,1,'#3aa0d0');RO(x+5,GY-46,34,28,'#bfe0f4','#1a1a22');R_(x+5,GY-46,34,2,'#fff');
  const dx=x+22,dy=GY-34;R_(dx-6,dy-3,12,3,'#8ae0f8');R_(dx-4,dy-5,8,2,'#dff8ff');R_(dx-4,dy,8,2,'#5ac0e8');R_(dx-2,dy+2,4,2,'#3aa0d0');if(((time*3+x)|0)%4===0){R_(dx+6,dy-8,1,5,'#fff');R_(dx+4,dy-6,5,1,'#fff')}R_(x+45,GY-38,13,38,'#1a1a22');R_(x+46,GY-37,11,36,'#2a2a3a');R_(x+55,GY-20,1,2,'#c8a040');break}
 case 'stadhuis':{const w=d.w,c='#e8e0cc',dk='#a89a80';RO(x,GY-120,w,120,c,'#4a4030');R_(x,GY-120,w,3,dk);R_(x,GY-82,w,2,dk);R_(x,GY-44,w,2,dk);
  for(let f=0;f<3;f++)for(let i=0;i<10;i++){const wx=x+8+i*20;if(i===4||i===5)continue;RO(wx,GY-112+f*38,10,24,'#3a4a5a','#4a4030');R_(wx+4,GY-112+f*38,2,24,c)}
  const m=x+w/2;RO(m-30,GY-170,60,170,'#f0e8d4','#4a4030');for(let k=0;k<4;k++)R_(m-30+k*6,GY-176-k*8,60-k*12,8,k%2?'#e0d4b8':'#f0e8d4');R_(m-2,GY-214,4,14,'#c8a040');disc(m,GY-198,4,'#c8a040');
  RO(m-12,GY-150,24,30,'#3a4a5a','#4a4030');R_(m-1,GY-150,2,30,'#f0e8d4');RO(m-10,GY-40,20,40,'#4a3020','#2a1a10');for(let i=0;i<5;i++){const fx=x+14+i*44;R_(fx,GY-140,1,18,'#444');R_(fx+1,GY-140,8,5,['#e0302a','#ffd23f','#2a5aa8','#fff','#e0302a'][i])}break}
 case 'mstat':{RO(x,GY-70,120,70,'#2a2a34','#101016');for(let y=GY-64;y<GY-8;y+=6)for(let i=0;i<120;i+=12)R_(x+i+((y/6)%2?6:0)%120,y,11,5,'#8a8a80');RO(x+30,GY-58,60,12,'#1a3a6a','#101016');R_(x+36,GY-54,48,4,'#e8e4d8');R_(x+52,GY-56,4,8,'#e0302a');break}
 case 'magr':{RO(x,GY-80,70,80,'#2a2a2e','#101012');for(const wx of [x+10,x+44])RO(wx,GY-66,14,18,'#ffd870','#101012');RO(x+27,GY-34,16,34,'#141416','#101012');for(let k=0;k<6;k++)R_(x-2+k*2,GY-86-k*3,74-k*4,3,'#1a1a1e');
  R_(x+86,GY-60,2,60,'#1a1a1e');R_(x+82,GY-64,10,4,'#1a1a1e');disc(x+87,GY-56,7,'#fff8c040');disc(x+87,GY-58,3,'#fff4a0');break}
 case 'pipe':{RO(x+68,GY-58,26,20,'#7a4a2a','#2a1408');R_(x+70,GY-56,22,4,'#1a0e06');R_(x+72,GY-52,3,10,'#a8703a');RO(x+66,GY-40,10,10,'#7a4a2a','#2a1408');
  R_(x+43,GY-30,3,30,'#5a3a1e');RO(x-4,GY-42,96,14,'#fff8e8','#1a1a1a');X.font="4px 'Press Start 2P', monospace";X.textAlign='center';X.textBaseline='top';X.fillStyle='#1a1a1a';X.fillText(t('pipe'),x+44,GY-37);break}
 case 'headf':headframe(x,GY,1,'#3a3a44');break
 case 'car':{const c=d.c;RO(x,d.y+6,d.w,d.h-10,c,'#1a1a22');RO(x+6,d.y,d.w-14,8,c,'#1a1a22');R_(x+8,d.y+2,d.w-18,4,'#9ac8e8');R_(x+d.w/2-1,d.y+2,2,4,c);R_(x+1,d.y+7,d.w-2,1,'#ffffff60');disc(x+9,d.y+d.h-4,4,'#1a1a22');disc(x+d.w-9,d.y+d.h-4,4,'#1a1a22');disc(x+9,d.y+d.h-4,2,'#8a8a92');disc(x+d.w-9,d.y+d.h-4,2,'#8a8a92');if(((time*2+x)|0)%3===0)R_(x+d.w-2,d.y+10,2,3,'#ff3a2a');break}
 case 'gantry':{R_(x,GY-96,3,96,'#6a7080');R_(x+120,GY-96,3,96,'#6a7080');RO(x,GY-100,124,6,'#7a8090','#3a3e48');RO(x+22,GY-95,80,16,'#2a6a3a','#e8e8e8');txt('RING R0',x+62,GY-91,'#fff','center');break}
 case 'devi':{const s_=t('devi'),w=s_.length*8+22;R_(x+w/2-1,GY-62,3,62,'#888');RO(x,GY-78,w,16,'#ffd23f','#1a1a10');txt(s_,x+6+(s_.length*8)/2,GY-74,'#000','center',null);X.fillStyle='#000';X.beginPath();X.moveTo(x+w-4,GY-70);X.lineTo(x+w-10,GY-75);X.lineTo(x+w-10,GY-65);X.fill();break}
 case 'sph':{R_(x+22,y+40,4,GY+40-y,'#8a92a0');disc(x+24,y+21,22,'#5a6270');disc(x+24,y+21,21,'#c8d0dc');disc(x+16,y+12,6,'#ffffff90');break}
 case 'mol':{moleculeBG(x,GY-110,1.5,'#9aa4b4');break}
 case 'neon':{RO(x,GY-80,60,14,'#1a1a22','#000');if(((time*5+x)|0)%9)txt(t('midi'),x+30,GY-77,'#ff6ad8');R_(x+28,GY-66,4,66,'#2a2a34');break}
 case 'tag':{R_(x,GY-50,80,40,'#5a5a64');X.strokeStyle='#4ad0a0';X.lineWidth=3;X.beginPath();X.moveTo(x+8,GY-20);X.bezierCurveTo(x+20,GY-50,x+34,GY-10,x+46,GY-38);X.lineTo(x+70,GY-22);X.stroke();X.strokeStyle='#f0a030';X.lineWidth=2;X.beginPath();X.moveTo(x+12,GY-40);X.lineTo(x+30,GY-30);X.lineTo(x+54,GY-46);X.stroke();break}
 case 'crane':{R_(x,GY-150,4,150,'#e8a020');for(let k=0;k<150;k+=10)R_(x,GY-k-5,4,1,'#8a5a10');R_(x-30,GY-152,120,4,'#e8a020');R_(x+80,GY-148,1,50,'#333');R_(x+76,GY-98,9,6,'#5a5a60');break}
 case 'brocS':{R_(x+2,7*T+8,2,GY-7*T-8,'#6a4a2a');R_(x+58,7*T+8,2,GY-7*T-8,'#6a4a2a');for(let i=0;i<7;i++)R_(x+i*9,7*T+4,9,5,i%2?'#f4f0e0':(d.v===3?'#2a6ab0':'#c83a2a'));RO(x+4,GY-14,56,14,'#a8906a','#3a2a10');R_(x+8,GY-22,4,8,'#4a7ab0');R_(x+16,GY-24,8,10,'#c8a040');R_(x+18,GY-22,4,6,'#5a3a1e');disc(x+32,GY-19,4,'#e8e0d0');R_(x+40,GY-26,2,12,'#3a3a3a');R_(x+37,GY-28,8,4,'#d8b040');R_(x+48,GY-20,8,6,'#7a4a2a');break}
 case 'seats':drawSeats(d);break;
 case 'vest':drawVest(d);break;
 case 'seat':{RO(x,GY-32,32,32,'#2a5a8a','#14243a');R_(x+2,GY-30,28,4,'#4a7ab0');R_(x,GY-42,4,12,'#2a5a8a');R_(x+28,GY-42,4,12,'#2a5a8a');R_(x+2,GY-12,28,2,'#14243a');break}
 case 'tdoor':{R_(x,GY-96,32,96,'#2a1a1a');RO(x+4,GY-80,24,80,'#8a8a92','#2a2a34');R_(x+8,GY-74,16,22,'#9ac8e8');R_(x+20,GY-44,3,6,'#ffd23f');break}
 case 'brabo':{const c=x+24;for(let i=0;i<12;i++){const a=time*4+i;R_(x+2+((i*7+a*3)%44),GY-34+((i*5+a*6)%6),1,2,'#8ac8f0')}RO(x+6,GY-44,36,12,'#6a6a70','#2a2a30');R_(x+10,GY-46,10,3,'#7a7a80');R_(x+26,GY-47,12,4,'#7a7a80');
  const B='#4a5a4a',L='#6a7a6a';R_(c-3,GY-62,3,16,B);R_(c+1,GY-62,3,16,B);RO(c-5,GY-78,10,17,B,'#1a221a');R_(c-4,GY-77,2,15,L);RO(c-3,GY-87,7,8,B,'#1a221a');R_(c+4,GY-96,3,18,B);RO(c+2,GY-102,8,7,B,'#1a221a');R_(c+3,GY-101,2,2,L);R_(c-8,GY-76,3,12,B);R_(c-12,GY-66,9,2,'#6a5a3a');break}
 case 'stage':R_(x,GY-2,48,2,'#b01e2a');for(const bx of [x+2,x+38]){RO(bx,GY-12,8,12,'#2a6a2a','#123a12');R_(bx+1,GY-13,2,2,'#e0302a');R_(bx+5,GY-11,2,2,'#e0302a');R_(bx+3,GY-7,2,2,'#ff6a8a')}break;
 case 'facade':{const w=6*T,yb=GY;RO(x,-40,w,yb+40,'#6a7282','#262a32');R_(x,-40,8,yb+40,'#7a8494');for(let i=0;i<4;i++){RO(x+8+i*20,30,12,26,'#4a5260','#262a32');R_(x+8+i*20,28,12,4,'#7a8494')}
  disc(x+w/2,10,15,'#262a32');disc(x+w/2,10,13,'#3a6ad0');for(let a=0;a<8;a++)R_(x+w/2+Math.cos(a*.785)*8-1,10+Math.sin(a*.785)*8-1,3,3,['#e0b030','#d03a4a'][a%2]);disc(x+w/2,10,3,'#ffd23f');
  const px=C0*T-36;RO(px,92,52,68,'#4a5260','#262a32');R_(px+6,104,40,56,'#1e1a24');for(let k=0;k<5;k++)R_(px+6+k*2,98+k*1.2,40-k*4,2,'#1e1a24');for(let k=0;k<4;k++)RO(px+9+k*10,72,6,16,'#8a929e','#262a32');break}
 case 'arch':{X.strokeStyle='#f4f8fc';X.lineWidth=2;for(let k=0;k<2;k++){X.beginPath();X.ellipse(x+d.w/2,GY-20,d.w/2-k*60,110-k*30,0,Math.PI,2*Math.PI);X.stroke()}X.lineWidth=1;X.globalAlpha=.18;X.fillStyle='#bfe0f4';X.beginPath();X.ellipse(x+d.w/2,GY-20,d.w/2,110,0,Math.PI,2*Math.PI);X.fill();X.globalAlpha=1;break}
 case 'works':{for(let i=0;i<4;i++)R_(x+i*6,GY-12,6,4,i%2?'#fff':'#e0302a');R_(x,GY-8,2,8,'#888');R_(x+22,GY-8,2,8,'#888');R_(x+10,GY-16,4,4,'#ffa020');break}
 case 'perron':{const c=x+8;RO(c-22,GY-6,44,6,'#8a8a92','#3a3a40');RO(c-16,GY-12,32,6,'#9a9aa2','#3a3a40');RO(c-10,GY-18,20,6,'#8a8a92','#3a3a40');RO(c-3,GY-70,6,52,'#a8a8b0','#3a3a40');R_(c-2,GY-70,2,52,'#c8c8d0');
  for(const a of [-1,1])R_(c+a*9-2,GY-32,4,14,'#6a6a72');RO(c-9,GY-74,18,4,'#8a8a92','#3a3a40');disc(c,GY-82,7,'#3a3a40');disc(c,GY-82,6,'#c8a040');R_(c-3,GY-86,6,1,'#8a6a20');R_(c-4,GY-82,8,1,'#8a6a20');R_(c-1,GY-100,2,12,'#c8a040');R_(c-4,GY-96,8,2,'#c8a040');break}
 case 'cren':for(let i=0;i<d.w;i+=16){RO(x+i+3,d.y-10,9,10,'#6a7484','#262a32');R_(x+i+3,d.y-10,9,2,'#9aa4b4')}break;
 case 'gate':{RO(x,GY-130,112,130,'#6a7282','#262a32');R_(x,GY-130,10,130,'#7a8494');for(let i=0;i<112;i+=14)RO(x+i,GY-140,9,10,'#6a7282','#262a32');R_(x+36,GY-64,40,64,'#1e1a24');for(let k=0;k<8;k++)R_(x+36+k*2,GY-70+k,40-k*4,2,'#1e1a24');for(let i=0;i<5;i++)R_(x+40+i*8,GY-62,2,20,'#4a4250');for(const a of [16,90])R_(x+a,GY-110,4,16,'#1e1a24');break}
 case 'lamp':R_(x+7,y-40,2,40,'#2a2a30');R_(x+4,y-44,8,5,'#2a2a30');R_(x+5,y-43,6,3,(rain>.2&&sunT<=0)?'#ffe8a0':'#ddd');break;
 case 'topi':if(d.v===0){R_(x+7,GY-10,2,10,'#5a3a22');R_(x+2,GY-26,12,16,'#2f7a3a');R_(x+4,GY-28,8,2,'#2f7a3a');R_(x+4,GY-24,3,2,'#4fa85a')}else if(d.v===1){for(let k=0;k<6;k++)R_(x+8-k*1.2-2,GY-6-k*6,4+k*2.4,6,k%2?'#2f7a3a':'#3f8a45')}else{R_(x,GY-16,22,12,'#2f7a3a');R_(x+16,GY-26,7,12,'#2f7a3a');R_(x+21,GY-24,4,2,'#2f7a3a');R_(x+2,GY-4,3,4,'#2f7a3a');R_(x+15,GY-4,3,4,'#2f7a3a');R_(x+19,GY-23,1,1,'#111')}break}}

function rowHouses(cx,f,base,pal,seed){for(let i=Math.floor(cx*f/46)-1;i<Math.floor((cx*f+VW)/46)+2;i++){const x=i*46-cx*f,h=Math.round(50+hs(i+seed)*30),w=42,c=pal[Math.floor(hs(i*3+seed)*pal.length)],top=VH-base-h;RO(x,top,w,h,c);R_(x+w-6,top,6,h,'#00000022');
  if(hs(i+seed+5)<.5){for(let k=0;k<5;k++)R_(x+k*4,top-(k+1)*4,w-k*8,4,c)}else for(let k=0;k<9;k++)R_(x-2+(8-k)*2,top-16+k*2,w+4-(8-k)*4,2,k===0?OL:k%2?'#4a4250':'#3a3444');
  for(let r=0;r<2;r++)for(let q=0;q<2;q++){const wx=x+8+q*18,wy=top+10+r*20;RO(wx,wy,8,11,'#2e3a4a');R_(wx,wy-2,8,2,'#e8e0d0');R_(wx+3,wy,2,11,'#e8e0d0')}}R_(0,VH-base,VW,base,'#5a5a64')}
function drawMover(m){const mx=m.x+m.w/2;
 if(m.k==='barge'){RO(m.x,m.y,m.w,6,'#6a4426','#2a1608');R_(m.x,m.y,m.w,1,'#a87a4a');R_(m.x+3,m.y+6,m.w-6,3,'#3a2414');R_(m.x+6,m.y-4,26,4,'#c8a868');R_(m.x+9,m.y-6,18,2,'#d8bc80');RO(m.x+m.w-17,m.y-11,13,11,'#e8e0d0','#2a1608');R_(m.x+m.w-14,m.y-8,4,3,'#3a5a7a');R_(m.x+m.w-3,m.y-18,1,18,'#333');R_(m.x+m.w-2,m.y-18,2,6,'#111');R_(m.x+m.w,m.y-18,2,6,'#ffd23f');R_(m.x+m.w+2,m.y-18,2,6,'#e0302a');return}
 if(m.k==='boat'){RO(m.x,m.y,m.w,7,'#2a6ab0','#0e2440');R_(m.x,m.y,m.w,1,'#e8e0d0');R_(m.x+3,m.y+7,m.w-6,2,'#1a4a80');RO(m.x+4,m.y-10,14,10,'#e8e0d0','#0e2440');R_(m.x+7,m.y-7,4,3,'#3a5a7a');R_(m.x+m.w-14,m.y-22,1,22,'#6a4a2a');R_(m.x+m.w-24,m.y-20,10,1,'#6a4a2a');for(let i=0;i<4;i++)R_(m.x+m.w-23+i*2,m.y-19,1,8,'#a89868');return}
 if(m.k==='tram'){RO(m.x,m.y,m.w,GY-m.y-4,'#f0d040','#1a2a40');R_(m.x,m.y+4,m.w,3,'#2a5aa8');for(let i=0;i<6;i++)R_(m.x+5+i*15,m.y+9,10,8,'#2a3a50');R_(m.x+m.w/2-6,m.y+9,12,15,'#2a5aa8');R_(m.x,m.y+20,m.w,2,'#2a5aa8');for(const wx of [m.x+12,m.x+m.w-20]){R_(wx,GY-5,8,5,'#1a1a1a')}R_(m.x+m.w/2,m.y-12,1,12,'#333');R_(m.x+m.w/2-8,m.y-12,16,1,'#333');R_(m.x,m.y,m.w,1,'#fff6a0');return}
 if(m.k==='rame'){X.globalAlpha=.82;RO(m.x,m.y,m.w,24,'#8ab8a0','#1a2a22');R_(m.x,m.y,m.w,2,'#c8f0d8');for(let i=6;i<m.w-8;i+=16)R_(m.x+i,m.y+5,10,8,'#2a4a3a');R_(m.x,m.y+16,m.w,2,'#5a8a70');X.globalAlpha=1;for(const wx of [m.x+8,m.x+m.w-14])disc(wx+3,m.y+26,3,'#2a2a30');return}
 if(m.k==='wagon'){R_(m.a,m.y+14,(m.b-m.a)+m.w,2,'#5a4a3a');RO(m.x,m.y,m.w,12,'#6a4a2a','#2a1408');R_(m.x+2,m.y+2,m.w-4,3,'#1e1e24');R_(m.x,m.y+6,m.w,1,'#3a2410');for(const wx of [m.x+5,m.x+m.w-9])disc(wx+2,m.y+13,3,'#2a2a30');return}
 if(m.k==='hook'){const py=m.y0-96;R_(m.cx-40,py-6,80,5,'#e8a020');R_(m.cx-40,py-6,80,1,'#fff0b0');X.strokeStyle='#3a3a40';X.lineWidth=1;X.beginPath();X.moveTo(m.cx,py);X.lineTo(mx,m.y-10);X.stroke();R_(mx-3,m.y-12,6,4,'#5a5a60');X.beginPath();X.moveTo(mx-3,m.y-8);X.lineTo(m.x+2,m.y);X.moveTo(mx+3,m.y-8);X.lineTo(m.x+m.w-2,m.y);X.stroke();RO(m.x,m.y,m.w,14,'#2a6ab0','#0e2440');for(let i=2;i<m.w;i+=3)R_(m.x+i,m.y+1,1,12,'#1a4a80');R_(m.x,m.y,m.w,1,'#8ab8e8');return}
 if(m.k==='bell'){const py=m.y0-58;R_(m.cx-22,py-4,44,5,'#5a3a22');X.strokeStyle='#8a7a5a';X.lineWidth=1;X.beginPath();X.moveTo(m.cx-4,py);X.lineTo(m.x+4,m.y);X.moveTo(m.cx+4,py);X.lineTo(m.x+m.w-4,m.y);X.stroke();
  for(let k=0;k<22;k++){const w=Math.round(18+k*.7+(k>18?4:0));R_(mx-w/2,m.y+4+k,w,1,k>19?'#8a5a20':'#b07a30');R_(mx-w/2,m.y+4+k,2,1,'#e0a850');R_(mx+w/2-3,m.y+4+k,3,1,'#6a4418')}R_(mx-2,m.y+26,4,3,'#3a2a1a');RO(m.x,m.y,m.w,4,'#7a4a1a','#2a1608');R_(m.x,m.y,m.w,1,'#b07a40')}}
function render(){X.setTransform(2,0,0,2,0,0);X.imageSmoothingEnabled=false;const sx=shake>0?Math.round(rnd(-2,2)):0,sy=shake>0?Math.round(rnd(-2,2)):0,cx=Math.round(camX),cy=Math.round(camY),BG=lvl===8?(z,c)=>bgTr(z,c,cy):lvl===7?(z,c)=>bgB(z,c,cy):lvl===6?(z,c)=>bgC(z,c,cy):lvl===5?(z,c)=>bgA(z,c,cy):lvl===4?(z,c)=>bgL(z,c,cy):lvl===3?(z,c)=>bgG(z,c,cy):lvl===2?(z,c)=>bgO(z,c,cy):lvl?(z,c)=>bgT(z,c,cy):bg;
 BG(bgPrev,cx);if(bgFade<1){X.globalAlpha=bgFade;BG(bgZ,cx);X.globalAlpha=1}else BG(bgZ,cx);
 X.save();X.translate(-cx+sx,-cy+sy);
 if(lvl===2){R_(cx-4,GY+6,VW+8,60,'#2a6a9a');for(let x=Math.floor(cx/12)*12;x<cx+VW;x+=12)R_(x+((time*14+x)%12),GY+8+((x/12)%3)*4,5,1,'#8ac8f0')}
 if(lvl===1){if(cx+VW>ZB[1]-40&&cx<ZB[2]+40){R_(ZB[1],GY+6,ZB[2]-ZB[1],30,'#2e5060');for(let x=ZB[1];x<ZB[2];x+=12)R_(x+((time*16+x)%12),GY+6+((x/12)%2?2:5),5,1,'#7aa0b0')}cathBack(cx,cy)}
 if(lvl===3&&cx<ZB[1]){R_(cx-4,GY+6,VW+8,60,'#2e5a6a');for(let x=Math.floor(cx/12)*12;x<cx+VW;x+=12)R_(x+((time*14+x)%12),GY+8+((x/12)%3)*4,5,1,'#8ab8c8')}
 if((lvl===5&&cx<ZB[2])||(lvl===6&&cx<ZB[1])){R_(cx-4,GY+6,VW+8,60,'#2e5a6a');for(let x=Math.floor(cx/12)*12;x<cx+VW;x+=12)R_(x+((time*14+x)%12),GY+8+((x/12)%3)*4,5,1,'#8ab8c8')}
 // eau de l'Ourthe
 if(lvl===0&&cx+VW>ZB[1]-40&&cx<ZB[2]+40){R_(ZB[1],GY+6,ZB[2]-ZB[1],30,'#3a6a8a');for(let x=ZB[1];x<ZB[2];x+=12)R_(x+((time*20+x)%12),GY+6+((x/12)%2?2:5),5,1,'#8ab8d0')}
 for(const d of deco)if(d.x+(d.w||80)>cx-20&&d.x<cx+VW+20)drawDeco(d);
 const t0=Math.max(0,Math.floor(cx/T)),t1=Math.min(LW-1,Math.floor((cx+VW)/T)+1);
 for(let ty=Math.max(-RT,Math.floor(cy/T));ty<=Math.min(ROWS-1,Math.floor((cy+VH)/T)+1);ty++)for(let tx=t0;tx<=t1;tx++){const v=tiles[TI(tx,ty)];if(v)tile(tx*T,ty*T,kinds[TI(tx,ty)],tileAt(tx,ty-1)===0,tx,ty,v)}
 if(lvl===2){const pY=poolY();for(const q of pools)if(q.x+q.w>cx&&q.x<cx+VW){X.globalAlpha=.8;R_(q.x,pY,q.w,GY+32-pY,'#3a8ac0');X.globalAlpha=1;for(let x=q.x;x<q.x+q.w;x+=6)R_(x,pY+Math.round(Math.sin(time*4+x)),4,1,'#d8f0ff')}}
 for(const q of puddles)if(q.x+q.w>cx&&q.x<cx+VW){R_(q.x+2,GY,q.w-4,3,'#4a7aa8');R_(q.x,GY+1,q.w,2,'#4a7aa8');R_(q.x+6,GY,6,1,'#a8d0f0');if(rain>.3&&Math.random()<.3)R_(q.x+rnd(2,q.w-4),GY-2,1,2,'#a8d0f0')}
 for(const h of holes)if(h.x>cx-20&&h.x<cx+VW){if(h.k==='pave'){if(h.cd>0){R_(h.x+2,GY,12,4,'#2a1e14');R_(h.x+3,GY+4,10,1,'#4a3a2a');if(h.pop>0){const u=.5-h.pop;RO(h.x+3+u*20,GY-8-u*60+u*u*240,8,6,'#9a9aa6','#34343c')}}else{const w=h.t>0?Math.round(Math.sin(time*60)):0;RO(h.x+2+w,GY-3,12,4,'#a4a4b0','#34343c');R_(h.x+3+w,GY-3,10,1,'#d0d0da');R_(h.x+7+w,GY-2,1,2,'#60606a')}continue}R_(h.x+2,GY,12,5,'#1a120c');R_(h.x+1,GY+1,14,3,'#1a120c');R_(h.x+3,GY+5,10,2,'#3a2a1a');R_(h.x,GY,2,1,'#888');R_(h.x+14,GY,2,1,'#888')}
 for(const s of stations){const d=s.k===0||s.k===3;if(s.cd<=0&&s.x+s.w>cx&&s.x<cx+VW&&((time*4+s.x)|0)%3===0)R_(s.x+rnd(4,s.w-4),s.y-(d?14:40)+rnd(-4,4),2,2,'#fff8b0')}
 for(const s of signs)if(s.x>cx-20&&s.x<cx+VW&&s.y>cy-20&&s.y<cy+VH+40){RO(s.x+7,s.y-20,2,20,'#6e4a26');RO(s.x,s.y-30,16,12,'#c89a5a');R_(s.x+1,s.y-29,14,1,'#e0b878');txt('!',s.x+5,s.y-28,'#3a2410','left',null)}
 for(const f of flags)if(f.x>cx-20&&f.x<cx+VW){R_(f.x,f.y-40,2,40,'#ddd');const fy=f.y-12-f.h*24;R_(f.x+2,fy,5,9,'#111');R_(f.x+7,fy,5,9,'#ffd23f');R_(f.x+12,fy,5,9,'#e0302a')}
 for(const it of items)if(!it.taken){const b=Math.sin(time*4+it.x)*2;if(it.k[0]==='a'&&it.k.length===2){if(((time*6+it.x)|0)%4===0)R_(it.x+rnd(0,10),it.y+b+rnd(0,10),2,2,'#fff8b0');R_(it.x-1,it.y+b-1,12,12,'#ffd23f40');spr(SP.am[+it.k[1]],it.x+2,it.y+b+2)}else if(it.k==='gold'){if(((time*5)|0)%3===0)R_(it.x+rnd(0,12),it.y+b+rnd(0,14),2,2,'#fff8b0');spr(SP.gold,it.x,it.y+b)}else spr(it.k==='fri'?SP.fri:it.k==='bier'?SP.bier:lvl===4?SP.wafL:lvl===5?SP.hnd:lvl===6?SP.boud:lvl===7?SP.wafB:SP.waf,it.x,it.y+b)}
 for(const m of movers){if(m.k){drawMover(m);continue}RO(m.x,m.y,m.w,4,m.c);R_(m.x,m.y,m.w,1,'#ffffff70');R_(m.x+3,m.y+4,m.w-6,2,m.c);R_(m.x+14,m.y-1,12,2,'#222');R_(m.x-2,m.y+1,3,2,m.c);R_(m.x+m.w-1,m.y+1,3,2,m.c)}
 for(const e of ents){if(e.dead||e.x<cx-40||e.x>cx+VW+40||e.y<cy-60||e.y>cy+VH+40)continue;if(e.fl>0&&((time*30)|0)%2)continue;const fl=e.dir<0,a=e.sleep>0?0:((e.t*8)|0)%2;
  switch(e.type){
  case 'pick':spr(SP.pick[Math.abs(e.vx)>1?((e.t*(e.st==='flee'?12:7))|0)%2:0],e.x+e.w/2-9,e.y+e.h-24,fl);if(e.loot)R_(e.x+(fl?8:-2),e.y+8,4,4,'#c8a060');break;
  case 'tour':spr(SP.tour[e.fx>0?1:0],e.x+e.w/2-9,e.y+e.h-24,fl);if(e.fx>0){X.globalAlpha=.8;disc(e.x+e.w/2+(fl?-9:9),e.y-1,6,'#fff');X.globalAlpha=1}break;
  case 'gspit':spr(SP.gsp[e.op>0?1:0],e.x,e.y,fl);break;
  case 'croon':spr(SP.croon[e.sing>0?((e.t*3)|0)%2:0],e.x+e.w/2-9,e.y+e.h-26,fl);break;
  case 'crab':spr(SP.crab[((e.t*6)|0)%2],e.x-1,e.y-1);break;
  case 'cuis':spr(SP.cuis[((e.t*10)|0)%2],e.x-1,e.y-6,fl);break;
  case 'mask':spr(SP.mask[e.fx>0?((time*8)|0)%2:0],e.x+e.w/2-9,e.y+e.h-26,fl);break;
  case 'queen':spr(SP.queen[e.st==='wait'?1:((e.t*(e.st==='dive'?4:7))|0)%2],e.x-2,e.y-2,fl);break;
  case 'bat':if(e.st==='hang'){R_(e.x+5,e.y-4,1,4,'#2a2030');spr(SP.bat[2],e.x-1,e.y-1)}else spr(SP.bat[((e.t*12)|0)%2],e.x-1,e.y-1,fl);break;
  case 'fet':spr(SP.fet[Math.abs(e.vx)>1?((e.t*6)|0)%2:0],e.x+e.w/2-9,e.y+e.h-24+Math.round(Math.sin(e.t*3)),fl);break;
  case 'boul':{X.save();X.translate(Math.round(e.x+5),Math.round(e.y+5));X.rotate(-e.t*9);X.drawImage(SP.boul,-7,-7);X.restore();break}
  case 'bsp':break;
  case 'trag':spr(SP.trag[e.sing>0?((e.t*3)|0)%2:0],e.x+e.w/2-9,e.y+e.h-26,fl);break;
  case 'nan':if(e.duck>0)squash(SP.nan[0],e.x+e.w/2-11,e.y+e.h,fl,.6);else spr(SP.nan[e.thr>0?1:0],e.x+e.w/2-11,e.y+e.h-28,fl);break;
  case 'dock':spr(SP.dock[Math.abs(e.vx)>1?((e.t*7)|0)%2:0],e.x+e.w/2-9,e.y+e.h-24,fl);break;
  case 'diam':spr(SP.diam[e.thr>0?1:0],e.x+e.w/2-9,e.y+e.h-24,fl);if(((time*3+e.x)|0)%5===0)R_(e.x+(fl?-2:12),e.y+14,1,1,'#fff');break;
  case 'sing':spr(SP.sing[e.sing>0?((e.t*3)|0)%2:0],e.x+e.w/2-10,e.y+e.h-28,fl);break;
  case 'lw':{const img=SP.lw[Math.abs(e.vx)>1?((e.t*(e.st==='small'?10:4))|0)%2:0],sc=e.sc||1;X.save();X.translate(Math.round(e.x+e.w/2),Math.round(e.y+e.h));X.scale(fl?-sc:sc,sc);X.drawImage(img,-img.width/2,-img.height+1);X.restore();break}
  case 'pax':spr(SP.pax[e.thr>0?1:0],e.x+e.w/2-9,e.y+e.h-24,fl);break;
  case 'mine':spr(SP.mine[e.thr>0?1:0],e.x+e.w/2-9,e.y+e.h-24,fl);break;
  case 'surr':spr(SP.surr[e.fx>0?1:0],e.x+e.w/2-9,e.y+e.h-26,fl);break;
  case 'cond':{const x=e.x,y=e.y,w=e.w,f=e.dir<0;X.globalAlpha=.88;RO(x,y,w,16,'#8ab8a0','#1a2a22');R_(x,y,w,2,'#c8f0d8');R_(x+(f?2:w-14),y+3,12,7,'#1a2a22');R_(x+(f?6:w-26),y+3,10,7,'#3a5a4a');R_(x+(f?20:8),y+3,10,7,'#3a5a4a');
   const hx=x+(f?4:w-12);R_(hx+2,y+4,5,5,e.st==='stop'?'#e8f0e0':'#c8e0d0');R_(hx+1,y+3,7,2,'#2a4a8a');R_(hx+(f?2:5),y+6,1,1,'#222');X.globalAlpha=1;
   for(const wx of [x+6,x+w-12])disc(wx+3,y+19,3,'#2a2a30');const lx=f?x-1:x+w-2;R_(lx,y+11,3,3,e.st==='honk'&&((time*10)|0)%2?'#fff':'#ffe880');if(e.st==='honk'&&((time*8)|0)%2)txt('!',x+w/2-3,y-14,'#ff3a2a','left','#000');if(e.st==='stop'){const k=((time*6)|0)%3;R_(hx+k*3,y-6,2,2,'#ffd23f')}break}
  case 'drv':{disc(e.x+6,e.y+3,4,'#f0c0a0');R_(e.x+3,e.y-2,7,2,'#4a3a2a');R_(e.x+7,e.y+2,1,1,'#000');R_(e.x+5,e.y+5,3,1,e.fx>0?'#6a1a1a':'#8a4a3a');if(e.fx>0){R_(e.x+10,e.y-6+((time*10|0)%2)*2,3,8,'#f0c0a0');R_(e.x+9,e.y-8+((time*10|0)%2)*2,5,4,'#f0c0a0')}break}
  case 'euro':spr(SP.euro[e.thr>0?0:((e.t*12)|0)%2],e.x+e.w/2-10,e.y+e.h-24,fl);break;
  case 'deal':if(e.st==='lurk'){if(((time*2+e.x)|0)%5===0){R_(e.x+3,e.y+6,2,1,'#5a8ab8');R_(e.x+6,e.y+6,2,1,'#5a8ab8')}}else{if(e.st==='gone')X.globalAlpha=Math.max(0,e.t2/.4);spr(SP.deal[e.thr>0?1:0],e.x+e.w/2-9,e.y+e.h-24,fl);X.globalAlpha=1}break;
  case 'broc':spr(SP.broc[e.thr>0?1:0],e.x+e.w/2-9,e.y+e.h-24,fl);break;
  case 'zinn':spr(SP.zinn[e.fx>0?((time*8)|0)%2:0],e.x-1,e.y-3,fl);break;
  case 'jean':{spr(SP.statu,e.x,e.y,0);RO(e.x-3,e.y+14,16,4,'#8a8a92');if(e.fx>0)for(let i=0;i<5;i++)R_(e.x+5,e.y+12+i*1,1,1,'#8ac8f0');break}
  case 'chef':{if(e.scT>0){const sx=e.scx,h=Math.min(44,(3.5-e.scT)*160);scaff(sx,GY,12,h,'#c8a040');R_(sx,GY-h,14,2,'#f08a20')}spr(SP.chef[e.st==='plan'||e.thr>0?1:0],e.x+e.w/2-11,e.y+e.h-26,fl);if(e.st==='plan')txt('2032',e.x+e.w/2+(fl?-26:10),e.y-8,'#3a5aa8','left','#fff');break}
  case 'champ':spr(SP.champ[e.st==='aim'||e.st==='charge'?1:0],e.x+e.w/2-12,e.y+e.h-26,fl);if(e.st==='aim'&&((time*8)|0)%2)txt('!',e.x+e.w/2-3,e.y-14,'#ff3a2a','left','#000');if(e.st==='stun'){const k=((time*6)|0)%3;R_(e.x+2+k*4,e.y-6,2,2,'#ffd23f')}break;
  case 'hand':spr(SP.hand[((e.t*8)|0)%2],e.x-1,e.y-2,e.dir<0);break;
  case 'cyc':spr(SP.cyc[Math.abs(e.vx)>1?((e.t*10)|0)%2:0],e.x+e.w/2-13,e.y+e.h-24,fl);break;
  case 'knight':spr(SP.knight[Math.abs(e.vx)>1?((e.t*6)|0)%2:0],e.x+e.w/2-11,e.y+e.h-26,fl);break;
  case 'stud':spr(SP.stud[e.thr>0?1:0],e.x+e.w/2-9,e.y+e.h-24,fl);break;
  case 'pop':spr(SP.pop[e.fx>0?1:0],e.x+e.w/2-10,e.y+e.h-28,fl);if(e.fx>0){X.globalAlpha=.85;disc(e.x+e.w/2+(fl?-11:11),e.y-6,7,'#fff');X.globalAlpha=1}break;
  case 'strop':spr(SP.strop[Math.abs(e.vx)>1?((e.t*7)|0)%2:0],e.x+e.w/2-9,e.y+e.h-24,fl);break;
  case 'spk':R_(e.x+4,e.y,2,e.h,'#3a3a44');RO(e.x-1,e.y-2,12,8,'#d8d8d0','#2a2a30');R_(e.x+1,e.y,4,4,'#2a2a30');R_(e.x+7,e.y+1,2,2,e.sayT>0&&((time*8)|0)%2?'#ffd23f':'#888');break;
  case 'pig':spr(SP.pig[((e.t*10)|0)%2],e.x-1,e.y-1,fl);break;
  case 'gull':spr(SP.gull[e.st==='run'?1:((e.t*6)|0)%2],e.x-1,e.y-1,fl);break;
  case 'ctrl':spr(SP.ctrl[e.g?1:0][Math.abs(e.vx)>1?((e.t*6)|0)%2:0],e.x+e.w/2-9,e.y+e.h-24,fl);break;
  case 'cone':spr(SP.cone,e.x,e.y);break;
  case 'hog':spr(SP.hog[((e.t*5)|0)%2],e.x-1,e.y-1,fl);break;
  case 'boar':if(e.st==='hide'){R_(e.x-6,e.y-10,36,24,'#2f7a3a');R_(e.x-3,e.y-13,30,4,'#2f7a3a');R_(e.x,e.y-8,6,3,'#4fa85a');R_(e.x+14,e.y-4,6,2,'#4fa85a');if(((time*2+e.x)|0)%4===0){R_(e.x+8,e.y+2,2,2,'#fff');R_(e.x+14,e.y+2,2,2,'#fff')}}else spr(SP.boar[e.st==='run'?a:0],e.x-2,e.y-4,fl);break;
  case 'marc':spr(SP.marc[a],e.x-1,e.y-1,fl);break}
  if(e.sleep>0&&e.apple){disc(e.x+e.w/2,e.y+5,4,'#6ac03a');R_(e.x+e.w/2,e.y,1,2,'#3a6a1a');R_(e.x+e.w/2+1,e.y,2,1,'#3a8a2a')}else if(e.sleep>0){const k=((time*2+e.x)|0)%3;for(let i=0;i<=k;i++)txt('z',e.x+e.w/2+2+i*5,e.y-8-i*6,'#cfe0ff')}
  if(e.sayT>0)bubble(e.say,e.x+e.w/2,e.y-4)}
 const b=boss;if(lvl===1)drawBellArena(b);if(b&&lvl===1){if(!(b.fl>0&&((time*30)|0)%2)){const m=b.st==='stone'?(b.t<1.3?0:3):b.ph===2?2:1;spr(SP.garg[m][b.st==='stone'?1:Math.floor(b.an)%2],b.x-4,b.y-8,b.dir<0)}if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-8)}
 else if(b&&lvl===2){if(!(b.fl>0&&((time*30)|0)%2))spr(SP.heap[b.open?(b.ph===2?2:1):0],b.x-6,b.y-12+(b.open?0:Math.round(Math.sin(time*3))),0);if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-12)}
 else if(lvl===8&&b)drawCtl(b,cx);
 else if(lvl===7&&arena){drawManneken();if(b&&b.x<cx+VW+80&&!(b.fl>0&&((time*30)|0)%2)){const fr=b.thr>0?2:Math.abs(b.vx)>1?1+(Math.floor(b.an)%2)-1:0;spr(SP.min[b.ph-1][b.st==='grab'?1:fr],b.x-9,b.y-9,b.dir<0);if(b.st==='stun'){const k=((time*6)|0)%3;txt('*',b.x+4+k*8,b.y-12,'#8ac8f0')}}if(b&&b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-14)}
 else if(b&&lvl===6){if(b.x<cx+VW+80&&!(b.fl>0&&((time*30)|0)%2)){const fr=b.thr>0||b.st==='wind'?2:Math.abs(b.vx)>1&&b.y>=GY-b.h-1?Math.floor(b.an)%2:0;spr(SP.golem[b.ph-1][fr],b.x-6,b.y-8+(b.st==='wind'?Math.round(Math.sin(time*30)):0),b.dir<0);if(b.st==='wind'&&((time*8)|0)%2)txt('!',b.x+b.w/2-3,b.y-22,'#ff3a2a','left','#000')}if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-14)}
 else if(b&&lvl===5){if(b.x<cx+VW+80&&!(b.fl>0&&((time*30)|0)%2)){const fr=b.thr>0||b.st==='wind'?2:Math.abs(b.vx)>1&&b.y>=GY-b.h-1?Math.floor(b.an)%2:0;spr(SP.ant[b.ph-1][fr],b.x-9,b.y-12+(b.st==='wind'?Math.round(Math.sin(time*30)):0),b.dir<0);if(b.st==='wind'&&((time*8)|0)%2)txt('!',b.x+b.w/2-3,b.y-22,'#ff3a2a','left','#000')}if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-14)}
 else if(b&&lvl===4){if(b.x<cx+VW+80&&!(b.fl>0&&((time*30)|0)%2)){const fr=b.thr>0?2:Math.abs(b.vx)>1&&b.y>=GY-b.h-1?Math.floor(b.an)%2:0;if(b.st==='duck')squash(SP.tch[b.ph-1][0],b.x-4,b.y+b.h,b.dir<0,.6);else spr(SP.tch[b.ph-1][fr],b.x-4,b.y-8+(b.st==='stagger'?Math.round(Math.sin(time*10)):0),b.dir<0)}if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-10)}
 else if(b&&lvl===3){if(b.x<cx+VW+80&&!(b.fl>0&&((time*30)|0)%2)){const fr=b.thr>0?2:Math.abs(b.vx)>1&&b.y>=GY-b.h-1?Math.floor(b.an)%2:0;spr(SP.charles[b.ph-1][fr],b.x-8,b.y-6,b.dir<0)}if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-8)}
 else if(b&&b.x<cx+VW+80){if(!(b.fl>0&&((time*30)|0)%2))spr(SP.boss[b.ph-1][Math.floor(b.an)%2],b.x-3,b.y-2,b.dir<0);if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-2)}
 if(lvl===2&&b&&b.st!=='emerge'||lvl===2&&b){const tx=b.st==='flee'||b.st==='wait'?b.x+10:tideX(b);X.globalAlpha=.78;R_(tx,GY-8,cx+VW-tx+4,60,'#3a8ac0');X.globalAlpha=1;for(let y=0;y<3;y++)for(let x=tx;x<cx+VW;x+=8)R_(x+Math.round(Math.sin(time*3+x*.1+y)*2),GY-8+y*6,5,1,y?'#8ac8f0':'#fff')}
 for(const s of eshots)spr([SP.acorn,SP.mud,SP.tick,SP.drop,SP.stone,SP.shell,SP.poop,SP.tomato,SP.orb,SP.boulet,SP.glass,SP.diamond,SP.wave,SP.coal,SP.bowl,SP.sachet,SP.junk,SP.conet,SP.memo][s.k],s.x,s.y,s.vx>0&&s.k===0);
 if(P&&(state!=='play'||P.inv<=0||((time*20)|0)%2)){const r=HEROES[hero].r;let f=P.cr?4:!P.ground?3:Math.abs(P.vx)>8?1+((P.an/10)|0)%2:0;const set=P.sun>0?HB:HF,im=set[hero][f];spr(im,P.x+P.w/2-9,P.y+P.h-24,P.dir<0);if(P.burn>0&&!(P.burn<1.5&&((time*10)|0)%2)){X.globalAlpha=.6;spr(tintSp(im,['#111111','#ffd23f','#e0302a'][((time*9)|0)%3]),P.x+P.w/2-9,P.y+P.h-24,P.dir<0);X.globalAlpha=1}}
 drawSecret();
 for(const s of shots){X.save();X.translate(Math.round(s.x+3),Math.round(s.y+3));if(s.k===1)X.rotate(Math.round(s.rot)%4*Math.PI/2);X.drawImage(SP.am[s.k],-4,-4);X.restore()}
 for(const p of parts)if(p.c==='note')spr(SP.note,p.x,p.y);else R_(p.x,p.y,p.s,p.s,p.c);
 for(const f of floats){if(f.bub){bubble(f.s,f.x,f.y);continue}if(f.boom){boomBub(f);continue}if(f.ic==null){txt(f.s,f.x,f.y,f.c);continue}X.font="4px 'Press Start 2P', monospace";X.textAlign='left';X.textBaseline='top';const fx=Math.round(f.x),fy=Math.round(f.y);X.fillStyle='#1a0f08';for(const [ox,oy] of [[-.5,0],[.5,0],[0,-.5],[0,.5],[.5,.5]])X.fillText(f.s,fx+ox,fy+oy);X.fillStyle=f.c;X.fillText(f.s,fx,fy);spr(SP.am[f.ic],fx+X.measureText(f.s).width+1,fy-2)}
 X.restore();
 if(sunT>0){X.globalAlpha=Math.min(.35,sunT*.1);X.fillStyle='#fff3b0';for(let i=0;i<4;i++){const x=(i*110+time*6)%(VW+80)-40;X.beginPath();X.moveTo(x,0);X.lineTo(x+40,0);X.lineTo(x+90,VH);X.lineTo(x+60,VH);X.fill()}X.globalAlpha=1}
 if(Math.abs(wind)>4){X.globalAlpha=Math.min(.6,Math.abs(wind)/60);X.fillStyle='#ffffff';for(let i=0;i<26;i++){const y=(hs(i)*VH)|0,x=((hs(i+3)*VW+time*wind*6)%(VW+40)+VW+40)%(VW+40)-20;X.fillRect(Math.round(x),y,10+((hs(i+7)*14)|0),1)}X.globalAlpha=1}
 if(drops.length){X.fillStyle='#c0d4ecb0';for(const d of drops){X.fillRect(Math.round(d.x),Math.round(d.y),1,5)}X.fillStyle='#20304020';X.fillRect(0,0,VW,VH)}
 if(flash>0){X.globalAlpha=Math.min(.7,flash*5);X.fillStyle='#fff';X.fillRect(0,0,VW,VH);X.globalAlpha=1}
 // HUD
 {const mh=MXH(),sp=mh>10?8:9;for(let i=0;i<mh;i++)X.drawImage(i<P.hp?SP.hf:SP.he,5+i*sp,4)}
 for(let k=0;k<NA();k++){const x=6+k*34;if(k===sel){R_(x-2,16,32,12,'#ffd23f')}R_(x-1,17,30,10,'#000a');X.drawImage(SP.am[k],x+1,18);txt(String(ammo[k]),x+11,19,ammo[k]?'#fff':'#777','left',null)}
 if(P.burn>0){const bx=6+NA()*34;spr(SP.bier,bx,17);R_(bx+11,22,Math.max(0,P.burn)*5,3,'#ffd23f')}
 if(!bossOn){const tc=Math.ceil(tl),warn=tc<=20;X.drawImage(SP.clk,VW/2-24,5);txt(fmt(tc),VW/2-14,5,warn&&((time*4)|0)%2?'#ff4a3a':warn?'#ffd23f':'#fff')}
 txt(String(scTot()).padStart(6,'0'),VW/2+(bossOn?-24:30),5,'#ffd23f');
 if(b&&!['flee','intro','wait','stone'].includes(b.st)){const w=Math.min(120,VW-60);X.font="4px 'Press Start 2P', monospace";X.textAlign='left';X.fillStyle='#000';X.fillText(tk('boss'),6,33);X.fillStyle='#ffd23f';X.fillText(tk('boss'),5,32);R_(4,38,w+2,6,'#000');R_(5,39,w*Math.max(0,b.hp)/b.max,4,b.ph===2?'#ff3a2a':'#e0a030')}
 let sk='';if(!banner&&state==='play')for(const s of signs)if(Math.abs(P.x-s.x)<40&&Math.abs(P.y+P.h-s.y)<70){sk=s.key;break}
 if(sk!==signK){signK=sk;const el=$('#sign');if(sk){el.textContent=t(sk);el.style.top=Math.round(cv.offsetTop+(cv.clientHeight/VH)*31)+'px';el.style.display='block'}else el.style.display='none'}
 if(banner){X.globalAlpha=Math.min(1,banner.t*2);const hd=banner.hold&&state==='zone';R_(0,58,VW,hd?50:36,'#000a');txtFit(banner.a,64,'#ffd23f',banner.sm);txtFit(banner.b,78,'#fff',banner.sm);if(hd&&((performance.now()/400)|0)%3<2){X.font="4px 'Press Start 2P', monospace";X.textAlign='center';X.textBaseline='top';X.fillStyle='#000';X.fillText(t(GP.on?'zoneGoPad':'zoneGo'),VW/2+.5,97.5);X.fillStyle='#ffd23f';X.fillText(t(GP.on?'zoneGoPad':'zoneGo'),VW/2,97)}X.globalAlpha=1}}
/* texte centré qui rétrécit et passe à la ligne s'il est plus large que l'écran */
function txtFit(s,y,col,sm){if(!s)return;X.font="8px 'Press Start 2P', monospace";if(!sm&&X.measureText(s).width<=VW-10){txt(s,VW/2,y,col,'center');return}X.font="4px 'Press Start 2P', monospace";X.textAlign='center';X.textBaseline='top';const L=wrap(s,Math.floor((VW-10)/4)).slice(0,2);L.forEach((l,i)=>{const yy=y+(L.length>1?i*6-1:3);X.fillStyle='#000';X.fillText(l,VW/2+.5,yy+.5);X.fillStyle=col;X.fillText(l,VW/2,yy)})}
let zoneT0=0;function zoneGo(){if(state!=='zone'||performance.now()-zoneT0<350)return;state='play';banner=null;tone(880,.05,'square',.04)}
function loop(){let last=performance.now(),acc=0;const f=n=>{const d=Math.min(.1,(n-last)/1000);last=n;if(state==='map')updMap(d);if(state==='play'||state==='dying'||state==='cut'){acc+=d;while(acc>=1/60){update(1/60);acc-=1/60}}else acc=0;if(state==='fin'){updFin(d);renderFin()}else if(state==='map'||state==='mapEnd')renderMap();else if(state!=='title'&&P)render();requestAnimationFrame(f)};requestAnimationFrame(f)}

