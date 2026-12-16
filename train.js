/* Fritkot Fury · Niveau BONUS dans le train (lvl 8) : 3 wagons, passagers mécontents, contrôleur */
SP.pax=[0,1].map(f=>pol(mk(18,24,p=>{const o=3,sk='#f0c8a8',C=['#6a3a5a'][0];
 p(o+3,17,2,5,'#3a3a44');p(o+6,17,2,5,'#3a3a44');p(o+2,22,3,2,'#2a1a10');p(o+6,22,3,2,'#2a1a10');
 p(o+2,9,7,8,'#8a6a2a');p(o+2,9,7,1,'#a8884a');p(o+1,10,1,6,'#8a6a2a');p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+5,4,3,1,'#5a3a2a');p(o+5,7,3,1,'#8a2a2a');p(o+2,1,8,2,'#5a4a3a');
 if(f){p(o+8,5,2,5,'#8a6a2a');p(o+9,2,3,4,'#fff');p(o+9,3,3,1,'#6a3a1a')}else{p(o+8,10,2,5,'#8a6a2a');p(o+8,15,4,3,'#e8e0d0')}})));
function ctlSp(f,m){const s=2;return mk(20*s,30*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,(y+1)*s,w*s,h*s,c);const sk='#f0c8a8',C='#1e2a4a',C2='#2a3a62';
 const lg=f===1?[[5,1],[11,-1]]:[[6,0],[10,0]];for(const [x] of lg){p(x,20,3,6,C);p(x-1,26,5,2,'#111')}
 p(4,10,12,11,C);p(5,10,3,9,C2);p(8,10,4,4,'#e8e8e8');p(9,10,2,6,'#c8202a');p(4,15,12,1,'#ffd23f');
 p(5,2,10,8,sk);p(11,4,1,1,m===2?'#c82020':'#222');p(8,4,1,1,m===2?'#c82020':'#222');p(8,7,5,1,'#6a2a2a');p(7,8,7,1,'#7a5a4a');
 p(4,0,12,3,C);p(3,2,14,1,'#111');p(8,0,4,2,'#ffd23f');
 if(f===2){p(15,3,3,8,C);p(15,0,6,4,'#f4f4e8');p(16,1,4,1,'#c8202a')}else{p(15,11,3,8,C);p(15,19,3,2,sk);p(16,17,4,3,'#8a8a92')}
 p(1,11,3,8,C);p(1,19,3,2,sk)})}
SP.ctl=[1,2].map(m=>[0,1,2].map(f=>pol(ctlSp(f,m))));
let BON=null;
function startBonus(leg,onEnd){const dest=leg+1;BON={leg,dest,onEnd};LVS[8]={limit:150,df:LVS[dest].df,song:SONG_T,bsong:SONG_K};$('#game').classList.remove('map');newGame(hero,8)}
function bonusEnd(win){const B=BON;BON=null;ov.className='';startLevel(B.dest);if(win){P.hp=MXH();ammo=MAXA.slice();if(NA()<4)ammo[3]=0;updAmmoIc()}}
function buildTr(set,G,S,Pl,E,ST,I,SG,FL,PD){const r=HEROES[hero].r,L=t('paxS');let n=0;const px=(x,o={})=>E('pax',x,10,Object.assign({gt:n++%2===0?L[(n>>1)%L.length]:''},o));
 G(0,LW,27);S(0,3,LW,1,30);TRS={v:1,d:0,stop:0,done:0};
 for(let w=0;w<3;w++){const a=w*42,sx=(a+4)*T;deco.push({k:'seats',x:sx,w:30*T,seed:w*17+3});deco.push({k:'vest',x:(a+35)*T,w:6*T});deco.push({k:'tdoor',x:(a+40)*T});
  [w%2?1:2,w%2?4:5].forEach((u,i)=>items.push({k:i?'a2':'a1',x:sx+u*80+18,y:GY-31,taken:0,mt:0}));
  [10,26].forEach(s=>Pl(a+s,6,4,29));
  if(w===0){ST(0,a+1,a+4,6,8,'crate');px(a+12);px(a+26);if(r>=1)px(a+33);E('pick',a+20,10,{x0:(a+16)*T,x1:(a+24)*T})}
  if(w===1){px(a+11);px(a+20);px(a+28);if(r===2)px(a+33);E('pick',a+15,10,{x0:(a+12)*T,x1:(a+18)*T});E('pick',a+31,10,{x0:(a+28)*T,x1:(a+34)*T})}
  if(w===2){px(a+12);px(a+27);if(r>=1)px(a+20);if(r>=1)E('pick',a+23,10,{x0:(a+21)*T,x1:(a+26)*T})}
  SG(a+2,'tr'+(w+1))}
}
/* sièges (vue de profil) : 0 libre, 1 voyageur assis, 2 dormeur */
const trSeat=(seed,i)=>{const h=hs(seed*31+i*7);return h<.38?1:h<.55?2:0};
function seatP(x,dir,c,c2){const bx=dir>0?x:x+12;R_(bx,GY-44,4,40,c);R_(bx,GY-44,4,2,c2);R_(x+(dir>0?2:0),GY-18,14,6,c);R_(x+(dir>0?2:0),GY-18,14,1,c2);R_(x+7,GY-12,2,12,'#8a8a92');R_(bx+(dir>0?0:0),GY-46,4,3,'#c8c8d0')}
function paxP(x,dir,st,seed){const sk=['#f0c8a8','#d8a880','#8a5a3a','#f4d0b8'][(seed*3|0)%4],cl=['#c83a2a','#3a7a4a','#5a4a8a','#d8a020','#3a5a8a','#8a3a5a'][(seed*7|0)%6],hr=['#2a1a10','#8a6a3a','#d8c070','#5a5a5a','#c8501a'][(seed*11|0)%5];
 const hx=dir>0?x+5:x+7,sleep=st===2;R_(x+(dir>0?6:2),GY-20,8,4,'#3a3a4a');R_(x+(dir>0?13:1),GY-20,3,10,'#3a3a4a');R_(hx,GY-32,6,12,cl);
 const hy=GY-40+(sleep?3:0),hxx=hx+(sleep?(dir>0?3:-3):0);R_(hxx,hy,6,7,sk);R_(hxx,hy,6,2,hr);R_(dir>0?hxx:hxx+5,hy,1,5,hr);if(!sleep)R_(dir>0?hxx+4:hxx+1,hy+3,1,1,'#222');else R_(dir>0?hxx+3:hxx+1,hy+4,2,1,'#222');
 if(sleep){const k=((time*1.5+seed*5)|0)%3;for(let i=0;i<=k;i++)R_(hxx+3+i*4,hy-6-i*5,3,1,'#cfe0ff'),R_(hxx+5+i*4,hy-5-i*5,1,1,'#cfe0ff')}}
function drawSeats(d){const C='#2a4a8a',C2='#4a6ab0';for(let u=0;u<6;u++){const ux=d.x+u*80;
  // face à face + table
  R_(ux+16,GY-22,16,3,'#5ac8c8');R_(ux+16,GY-19,16,1,'#2a8a8a');R_(ux+23,GY-19,2,19,'#8a8a92');
  [[ux,1],[ux+32,-1],[ux+48,1],[ux+64,1]].forEach(([x,dir],k)=>{seatP(x,dir,C,C2);const st=trSeat(d.seed,u*4+k);if(st)paxP(x,dir,st,hs(d.seed+u*4+k))})}}
function drawVest(d){const x=d.x;R_(x,GY-96,d.w,96,'#c8ccd4');R_(x,GY-96,d.w,4,'#8a8e98');for(let i=0;i<3;i++)disc(x+20+i*30,GY-92,2,'#fff8d0');
 // toilette entrouverte
 RO(x+44,GY-74,26,74,'#e0e4ea','#6a6e78');R_(x+46,GY-72,8,70,'#7ae09a');R_(x+47,GY-30,6,10,'#f4f4f4');R_(x+47,GY-36,6,4,'#f4f4f4');R_(x+56,GY-40,2,8,'#a8acb4');disc(x+50,GY-56,2,'#3ad06a');
 // voyageur immobile avec sa trottinette
 const px=x+14;R_(px+3,GY-20,2,18,'#2a2a3a');R_(px+6,GY-20,2,18,'#2a2a3a');R_(px+2,GY-34,7,14,'#5a8a6a');R_(px+3,GY-42,6,7,'#e8c0a0');R_(px+3,GY-42,6,2,'#3a2a1a');R_(px+7,GY-30,3,2,'#e8c0a0');
 R_(px+10,GY-36,2,34,'#3a3a44');R_(px+7,GY-36,8,2,'#3a3a44');R_(px+4,GY-4,22,3,'#3a3a44');disc(px+5,GY-2,3,'#111');disc(px+24,GY-2,3,'#111');R_(px+12,GY-26,2,2,'#3ad0f0')}
let TRS={v:1,d:0,stop:0,done:0};
function updTr(dt){if(!TRS.done&&P.x>52*T&&!banner){TRS.done=1;TRS.stop=7;banner={a:t('annA'),b:t('annB'),t:5.5,sm:1};[784,659,523].forEach((q,i)=>tone(q,.4,'sine',.09,0,i*.4))}
 if(TRS.stop>0){TRS.stop-=dt;TRS.v=Math.max(0,TRS.v-dt*.7)}else TRS.v=Math.min(1,TRS.v+dt*.35);TRS.d+=320*TRS.v*dt}
function bgTr(z,cx,cy){const o=cy,cS=64-o,fS=160-o,sp=TRS.d,gx=sp+cx;
 const g=X.createLinearGradient(0,0,0,fS);g.addColorStop(0,'#5aa8e8');g.addColorStop(1,'#cfeaff');X.fillStyle=g;X.fillRect(0,0,VW,fS);
 for(let k=0;k<5;k++){const hx=((k*130-sp*.12)%650+650)%650-80;disc(hx,cS+20,40,'#8ac0a0')}
 for(let k=0;k<7;k++){const hx=((k*95-sp*.3)%665+665)%665-60;disc(hx,cS+12,26,'#6aa84a')}
 for(let k=0;k<9;k++){const tx=((k*63-sp*.7)%567+567)%567-30;R_(tx,cS-18,3,18,'#5a3a22');disc(tx+1,cS-20,7,'#3a8a3a')}
 for(let k=0;k<5;k++){const px=((k*120-gx*.95)%600+600)%600-20;R_(px,cS-30,2,26,'#7a7a80');R_(px-4,cS-28,10,2,'#7a7a80')}R_(0,cS-27,VW,1,'#4a4a50');
 // caisse du train coupée en deux
 R_(0,cS-9,VW,9,'#b8bec8');R_(0,cS-9,VW,2,'#e0e4ea');R_(0,cS-2,VW,2,'#2a2a34');const pg=((AX*.5-cx)%1400+1400)%1400;R_(pg,cS-14,16,2,'#3a3a44');R_(pg+7,cS-26,2,12,'#3a3a44');
 X.fillStyle='#6a4a4a';X.fillRect(0,cS,VW,fS-cS);R_(0,cS,VW,3,'#fff4c8');R_(0,fS-32,VW,32,'#5a3a3a');
 const wo=((cx%72)+72)%72;for(let i=-1;i<VW/72+2;i++){const wx=Math.round(i*72-wo+10),wy=98-o;
  X.save();X.beginPath();X.rect(wx,wy,50,26);X.clip();const g2=X.createLinearGradient(0,wy,0,wy+26);g2.addColorStop(0,'#6ab8f0');g2.addColorStop(1,'#d8f0ff');X.fillStyle=g2;X.fillRect(wx,wy,50,26);
   for(let k=0;k<6;k++){const hx=((k*90-sp*.3)%540+540)%540-60;disc(hx,wy+30,20,'#6aa84a')}
   for(let k=0;k<10;k++){const tx=((k*57-sp)%570+570)%570-40;R_(tx,wy+12,3,16,'#5a3a22');disc(tx+1,wy+10,6,'#3a8a3a')}X.restore();
  R_(wx-2,wy-2,54,2,'#2a1a1a');R_(wx-2,wy+26,54,2,'#2a1a1a');R_(wx-2,wy,2,26,'#2a1a1a');R_(wx+50,wy,2,26,'#2a1a1a')}
 // dessous : châssis, roues, rails, talus
 R_(0,fS,VW,VH-fS,'#7aa84a');R_(0,fS+4,VW,10,'#2a2a30');
 for(let w=0;w<5;w++)for(const b of [5,37]){const bx=(w*42+b)*T-cx;if(bx<-40||bx>VW+40)continue;for(const q of [0,30]){disc(bx+q,fS+10,10,'#1a1a20');disc(bx+q,fS+10,7,'#4a4a52');disc(bx+q,fS+10,3,'#8a8a92');const a=-sp/40;for(const d of [0,2.09,4.19])R_(bx+q+Math.round(Math.cos(a+d)*5),fS+10+Math.round(Math.sin(a+d)*5),2,2,'#c8c8d0')}R_(bx-6,fS+8,42,4,'#3a3a44')}
 R_(0,fS+21,VW,6,'#8a7a6a');for(let x=-((gx%12+12)%12);x<VW;x+=12)R_(x,fS+22,7,3,'#5a3a22');R_(0,fS+20,VW,2,'#c8c8d0');
 for(let k=0;k<8;k++){const bx=((k*83-gx)%664+664)%664-30;disc(bx,VH-4,6+(k%3)*2,'#3a7a2a');disc(bx+7,VH-2,5,'#4a9a3a')}
 {const cxp=((900-gx)%1300+1300)%1300-60;R_(cxp,fS+28,2,VH-fS-28,'#4a4a50');for(let i=0;i<9;i++)R_(cxp+2+i*5,fS+30,5,3,i%2?'#fff':'#d82a2a');disc(cxp+1,fS+26,2,((time*4)|0)%2?'#ff3a2a':'#5a1a1a')}}
function startCtl(){bossOn=1;arena=1;camX=AX;ents.forEach(e=>{if(!e.dead&&e.x>AX-60)e.dead=1});const hp=BON&&BON.leg>=5?10:8,b={x:AX+VW+10,y:GY-48,w:26,h:48,hp,max:hp,st:'intro',t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,insT:3,giftT:4,thr:0,dcd:0};boss=b;
 items.push({k:'a1',x:AX+50,y:GY-16,taken:0,mt:0,ar:1},{k:'a2',x:AX+90,y:GY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),3.6);state='cut';cutT=3.6;P.vx=0;shots=[];eshots=[];playSong(SONG_K);[880,1175,880,1175].forEach((q,i)=>tone(q,.15,'square',.06,0,i*.2))}
function updCtl(dt){const b=boss;if(!b)return;const bm0=R().bm,bm=bm0*(b.ph===2?1.12:1),aL=AX+4,aR=AX+VW-4;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;b.insT-=dt;if(b.sayT>0)b.sayT-=dt;if(b.thr>0)b.thr-=dt;b.an+=dt*(Math.abs(b.vx)>1?9:2);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};const idle=d=>{b.st='idle';b.t=d/bm;b.vx=0};
 const grav=()=>{if(b.y<GY-b.h||b.vy<0){b.vy+=950*dt;b.y+=b.vy*dt;if(b.y>=GY-b.h){b.y=GY-b.h;b.vy=0;return 1}}return 0};
 if(b.st==='intro'){if(b.x>aR-b.w-40){b.vx=-60;b.x+=b.vx*dt}else b.vx=0;if(state==='play')idle(.8);return}
 if(b.st==='wait'){grav();b.vx=0;return}
 if(b.st==='flee'){b.vx=120;b.dir=1;b.x+=b.vx*dt;grav();winT+=dt;if(winT>2.4&&state==='play')victory();return}
 b.giftT-=dt;if(ammo[0]+ammo[1]+ammo[2]<4)b.giftT=Math.min(b.giftT,1.5);if(b.giftT<=0&&state==='play'){b.giftT=rnd(4,5.5);if(items.filter(i=>i.ar&&!i.taken).length<3){const x=rnd(aL+40,aR-60);items.push({k:Math.random()<.6?'a1':'a2',x,y:GY-16,taken:0,mt:0,ar:1});puff(x+6,GY-6,['#ffd23f','#fff'],10,60)}}
 const ins=()=>{if(b.insT<=0&&b.sayT<=0&&Math.random()<.6){const L=tk('insults');say(b,L[Math.floor(Math.random()*L.length)],1.4);b.insT=rnd(4.5,6.5)}};
 switch(b.st){
 case 'idle':face();b.t-=dt;if(b.t<=0&&state==='play'){const r=Math.random();if(r<.62){b.st='throw';b.shots=b.ph===2?4:3;b.t=.3}else if(r<.82){b.st='rush';b.t=1;face();say(b,t('ctlT'),1.2);tone(1400,.08,'square',.05)}else{b.st='walk';b.t=1.2;face()}}break;
 case 'throw':face();b.t-=dt;if(b.t<=0){if(b.shots>0){b.thr=.3;eshots.push({k:2,x:b.dir>0?b.x+b.w:b.x-8,y:P.cr?GY-14:b.y+12+(b.shots%2)*14,w:8,h:6,g:0,vx:b.dir*150*bm,vy:0});b.shots--;b.t=.42/bm;tone(1600,.05,'square',.03);ins()}else idle(1)}break;
 case 'rush':b.t-=dt;b.vx=b.dir*165*bm;b.x+=b.vx*dt;if(b.t<=0||b.x<=aL||b.x+b.w>=aR)idle(.8);break;
 case 'walk':b.t-=dt;b.vx=b.dir*55*bm;b.x+=b.vx*dt;if(b.t<=0||b.x<=aL||b.x+b.w>=aR||Math.abs(P.x+P.w/2-b.x-b.w/2)<24)idle(.6);break;
 case 'dodge':if(grav())idle(.5);break;
 case 'rage':b.t-=dt;if(b.t<=0)idle(.8);break}
 b.blk=Math.max(0,(b.blk||0)-dt);b.dcd-=dt;if((b.st==='idle'||b.st==='walk'||b.st==='throw')&&b.dcd<=0&&b.y>=GY-b.h&&shots.some(s=>Math.sign((b.x+b.w/2)-s.x)===Math.sign(s.vx)&&Math.abs((b.x+b.w/2)-s.x)<95&&s.y>b.y)){b.dcd=.7;if(Math.random()<.35+.3*(bm0-.68)/.72){b.vx=0;b.st='dodge';b.vy=-280;b.y-=1;sfx.jump()}}
 if(b.st!=='dodge')grav();b.x=Math.max(aL,Math.min(aR-b.w,b.x));
 if(state==='play'&&ov2(P,{x:b.x+4,y:b.y+8,w:b.w-8,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}
/* le contrôleur pare une partie des tirs avec sa machine à valider : 25 % Wallon, 35 % Flamand, 50 % Germanophone */
function ctlBlock(s){const b=boss;if(!b||b.st==='dodge'||Math.random()>=[.25,.35,.5][HEROES[hero].r])return 0;s.dead=1;b.blk=.35;b.dir=s.vx>0?-1:1;
 const mx=b.dir>0?b.x+b.w:b.x-6;puff(mx+3,s.y+3,['#3ad06a','#fff','#8a8a92'],6,70);tone(2093,.07,'square',.05);tone(2637,.06,'square',.04,0,.08);floats.push({x:mx-6,y:b.y-2,s:'BIP',c:'#3ad06a',l:.7,ic:null});return 1}
function drawCtl(b,cx){if(b.x<cx+VW+80&&!(b.fl>0&&((time*30)|0)%2)){const fr=b.thr>0?2:Math.abs(b.vx)>1?((b.an|0)%2):0;spr(SP.ctl[b.ph-1][b.blk>0?1:fr],b.x-7,b.y-11,b.dir<0)}
 if(b.blk>0){const mx=b.dir>0?b.x+b.w-2:b.x-6,my=b.y+12;RO(mx,my,8,12,'#8a8a92','#2a2a30');R_(mx+2,my+2,4,3,'#c8e8d0');disc(mx+4,my+8,1,((time*20)|0)%2?'#3ad06a':'#1a6a3a')}if(b.sayT>0)bubble(b.say,b.x+b.w/2,b.y-14)}
Object.assign(STR.fr,{trainHint:"Appuie : niveau bonus !",lvl9:"Bonus · Le train",zones9:["Wagon 1","Wagon 2","Wagon 3","Le contrôleur"],tr1:"Bonus ! Traverse les 3 wagons. Gagne : PV et munitions au max !",tr2:"Wagon 2 : les passagers ne sont pas contents. Le train a du retard.",tr3:"Wagon 3 : le contrôleur arrive…",
 annA:"« Ding-dong ! Mesdames et messieurs… »",annB:"« …notre train aura un retard de 10 minutes. »",paxS:["Encore du retard !","C'est ma place !","Le wifi ne marche pas !","On est où, là ?"],boss9:"CONTRÔLEUR",bossIn9:"Votre titre de transport, s'il vous plaît !",rage9:"Amende majorée !",flee9:"Bon… je descends au prochain arrêt.",
 shouts9:["Aïe, ma pince !","Ouille, mon horaire !","Mon képi !"],insults9:["Resquilleur !","Pas de ticket, pas de frites !","Klet !"],ctlT:"Contrôle !",bonA:"Bonus réussi !",bonB:"PV et munitions au max !",bonL:"Raté… on arrive quand même !"});
Object.assign(STR.nl,{annA:"« Ding-dong! Dames en heren… »",annB:"« …onze trein heeft 10 minuten vertraging. »",trainHint:"Druk: bonuslevel!",lvl9:"Bonus · De trein",zones9:["Wagon 1","Wagon 2","Wagon 3","De conducteur"],tr1:"Bonus! Doorkruis de 3 wagons. Win: LP en munitie vol!",tr2:"Wagon 2: de reizigers zijn niet blij. De trein heeft vertraging.",tr3:"Wagon 3: de conducteur komt eraan…",
 paxS:["Alweer vertraging!","Dat is mijn plaats!","De wifi werkt niet!","Waar zijn we nu?"],boss9:"CONDUCTEUR",bossIn9:"Uw vervoerbewijs, alstublieft!",rage9:"Verhoogde boete!",flee9:"Goed… ik stap af bij de volgende halte.",
 shouts9:["Au, mijn tang!","Ai, mijn dienstregeling!","Mijn pet!"],insults9:["Zwartrijder!","Geen ticket, geen friet!","Klet!"],ctlT:"Controle!",bonA:"Bonus gelukt!",bonB:"LP en munitie vol!",bonL:"Mislukt… we komen toch aan!"});
Object.assign(STR.de,{annA:"« Ding-dong! Meine Damen und Herren… »",annB:"« …unser Zug hat 10 Minuten Verspätung. »",trainHint:"Drück: Bonuslevel!",lvl9:"Bonus · Der Zug",zones9:["Wagen 1","Wagen 2","Wagen 3","Der Schaffner"],tr1:"Bonus! Durchquere 3 Wagen. Gewinn: LP und Munition voll!",tr2:"Wagen 2: Die Fahrgäste sind sauer. Der Zug hat Verspätung.",tr3:"Wagen 3: Der Schaffner kommt…",
 paxS:["Schon wieder Verspätung!","Das ist mein Platz!","Das WLAN geht nicht!","Wo sind wir denn?"],boss9:"SCHAFFNER",bossIn9:"Ihre Fahrkarte, bitte!",rage9:"Erhöhtes Bußgeld!",flee9:"Gut… ich steige an der nächsten Station aus.",
 shouts9:["Au, meine Zange!","Autsch, mein Fahrplan!","Meine Mütze!"],insults9:["Schwarzfahrer!","Kein Ticket, keine Pommes!","Klet!"],ctlT:"Kontrolle!",bonA:"Bonus geschafft!",bonB:"LP und Munition voll!",bonL:"Verpasst… wir kommen trotzdem an!"});
