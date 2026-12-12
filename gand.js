/* Fritkot Fury · Niveau 4 Gand */
/* --- sprites Gand --- */
SP.cyc=[0,1].map(f=>mk(26,24,p=>{const F='#2a2a30',W='#d8d8d8',J='#2a8ac8',sk='#f0c8a0';
 for(const wx of [5,20]){p(wx-4,15,8,1,F);p(wx-4,22,8,1,F);p(wx-5,16,1,6,F);p(wx+3,16,1,6,F);p(wx-1,18,2,2,'#888');if(f)p(wx-3,16,1,1,W);else p(wx+1,21,1,1,W)}
 p(5,18,8,1,'#c83a2a');p(12,13,1,6,'#c83a2a');p(12,18,8,1,'#c83a2a');p(18,12,1,7,'#c83a2a');p(17,11,4,1,F);p(10,12,5,1,F);
 p(10,5,5,7,J);p(11,6,3,1,'#ffd23f');p(13,6,4,2,J);p(16,8,2,4,sk);p(11,12,2,3,'#1a1a22');p(f?10:12,14,3,2,'#1a1a22');
 p(12,1,4,4,sk);p(11,0,6,2,'#e0302a');p(15,2,1,1,'#222');p(20,10,2,1,'#ffd23f')}));
SP.knight=[0,1].map(f=>mk(22,26,p=>{const o=4,A='#a8b0bc',D='#6a7280',L='#dde4ee';
 if(f){p(o+1,19,3,5,D);p(o+7,19,3,5,D)}else{p(o+3,19,3,5,D);p(o+6,19,3,5,D)}p(o+1,24,4,2,'#3a3a44');p(o+6,24,4,2,'#3a3a44');
 p(o+1,10,9,9,A);p(o+2,10,7,1,L);p(o+3,12,5,5,'#c83a2a');p(o+5,12,1,5,'#ffd23f');p(o+3,14,5,1,'#ffd23f');
 p(o+2,1,7,9,A);p(o+2,1,7,1,L);p(o+3,5,6,1,'#1a1a1a');p(o+5,0,2,1,'#e0302a');
 p(o-2,11,4,8,'#3a5aa8');p(o-1,12,2,6,'#ffd23f');
 p(o+10,12,2,2,A);p(o+12,f?5:3,1,10,L);p(o+11,13,3,1,'#8a6a2a')}));
SP.stud=[0,1].map(f=>mk(18,24,p=>{const o=3,sk='#f0c8a0',C='#5a4a3a';
 p(o+3,17,2,5,'#3a3a4a');p(o+6,17,2,5,'#3a3a4a');p(o+2,22,3,2,'#2a1a10');p(o+6,22,3,2,'#2a1a10');
 p(o+2,9,7,8,C);p(o+2,9,7,2,'#e8e0d0');p(o+4,9,3,1,'#c83a2a');p(o+1,10,1,5,C);
 p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+6,7,2,1,'#9a4a3a');p(o+2,1,8,2,'#2a2a3a');p(o+3,0,6,1,'#2a2a3a');p(o+9,2,2,1,'#2a2a3a');
 if(f){p(o+9,4,2,6,C);p(o+9,1,3,3,'#c83a2a')}else{p(o+8,10,3,3,C);p(o+10,11,3,3,'#c83a2a')}}));
SP.pop=[0,1].map(f=>mk(20,28,p=>{const o=3,sk='#f2c8a8',J='#e03a8a';
 p(o+3,21,2,5,'#1a1a22');p(o+6,21,2,5,'#1a1a22');p(o+2,26,3,2,'#fff');p(o+6,26,3,2,'#fff');
 p(o+2,12,7,9,J);p(o+3,14,1,1,'#fff');p(o+6,16,1,1,'#fff');p(o+4,18,1,1,'#ffd23f');p(o+1,13,1,6,J);
 p(o+4,11,3,1,sk);p(o+3,5,6,6,sk);p(o+2,3,8,3,'#ffd860');p(o+2,5,1,6,'#ffd860');p(o+5,7,4,1,'#111');p(o+6,9,2,1,'#c03050');
 p(o+8,12,2,2,J);p(o+10,f?4:7,1,7,'#888');p(o+9,f?1:4,4,3,'#222');if(f)p(o+13,1,2,2,'#fff')}));
SP.strop=[0,1].map(f=>mk(18,24,p=>{const o=3,sk='#e8b890',S='#ece6d6',R='#b8904a';
 if(f){p(o+1,17,2,5,'#4a3a2a');p(o+7,17,2,5,'#4a3a2a')}else{p(o+3,17,2,5,'#4a3a2a');p(o+6,17,2,5,'#4a3a2a')}p(o+2,22,3,2,'#2a1a10');p(o+6,22,3,2,'#2a1a10');
 p(o+2,9,7,9,S);p(o+2,17,7,1,'#c8c0b0');p(o+1,10,1,6,S);p(o+8,10,2,5,S);p(o+9,15,1,1,sk);
 p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+6,7,2,1,'#8a4a3a');p(o+3,2,6,2,'#6a4a2a');
 p(o+3,9,6,1,R);p(o+5,10,1,6,R);p(o+4,15,3,1,R)}));
function charlesSp(f,m){const s=2;return mk(24*s,28*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,y*s,w*s,h*s,c);
 const sk=m===2?'#f0a890':'#f0c8a0',R='#a81e2a',R2='#6a0e18',G='#ffd23f',G2='#c89a20',E='#f4f0e8';
 const lg=f===1?[[7,1],[12,-1]]:[[8,0],[11,0]];for(const [x] of lg){p(x,23,3,3,'#1a1a22');p(x-1,26,4,2,'#2a1a10')}
 p(4,13,15,10,R);p(4,21,15,2,R2);p(5,14,2,7,'#c83a3a');p(17,14,2,7,R2);
 p(3,12,17,3,E);for(const x of [5,9,13,17])p(x,13,1,1,'#1a1a1a');
 p(9,15,5,1,G);p(11,16,1,2,G);p(10,18,3,2,G2);
 p(7,4,9,8,sk);p(15,8,3,3,sk);p(14,11,4,2,sk);p(14,10,4,1,'#6a4a2a');p(15,12,3,1,'#6a4a2a');p(13,6,2,1,m===2?'#ff2a2a':'#222');p(12,5,4,1,'#5a3a22');p(16,7,1,2,'#d8a080');
 p(6,4,2,7,'#6a4a2a');p(7,3,8,1,'#6a4a2a');
 p(6,1,11,3,G);p(6,0,1,1,G);p(11,0,1,1,G);p(16,0,1,1,G);p(8,2,2,1,'#e0302a');p(12,2,2,1,'#3a6ad0');p(6,3,11,1,G2);
 if(f===2){p(18,6,3,7,R);p(18,4,3,2,sk)}else{p(18,14,3,5,R);p(18,19,3,1,sk);p(19,15,4,4,G);p(20,15,1,1,'#fff');p(20,12,1,3,G2);p(19,13,3,1,G2)}})}
SP.charles=[1,2].map(m=>[0,1,2].map(f=>pol(charlesSp(f,m))));
SP.tomato=pol(mk(6,6,p=>{p(1,1,4,5,'#c83a2a');p(0,2,6,3,'#c83a2a');p(2,0,2,2,'#3a8a2a');p(1,2,1,1,'#ff8a7a');p(4,4,1,1,'#6a8a2a')}));
SP.orb=pol(mk(8,10,p=>{p(3,0,2,1,'#c89a20');p(3,0,1,3,'#c89a20');p(2,1,3,1,'#c89a20');p(1,3,6,6,'#ffd23f');p(0,4,8,4,'#ffd23f');p(2,4,2,2,'#fff6c0');p(0,6,8,1,'#c89a20');p(3,3,1,6,'#c89a20')}));
['cyc','knight','stud','pop','strop'].forEach(k=>SP[k]=SP[k].map(c=>pol(c)));
const SONG_G=mkSong(156,"D5 . F5 G5 A5 . G5 F5 E5 . C5 D5 E5 . . . F5 . A5 C6 A5 . G5 F5 G5 . E5 C5 D5 . . .","D3 . A2 . D3 . A2 . C3 . G2 . C3 . G2 . F2 . C3 . F2 . C3 . A2 . E3 . D3 . A2 .");
const SONG_K=mkSong(176,"D5 D5 A4 D5 F5 E5 D5 C5 A#4 . A4 . G4 A4 A#4 C5 D5 D5 A4 D5 G5 F5 E5 D5 C#5 . E5 . A5 . . .","D2 . D3 . D2 . D3 . A#1 . A#2 . G2 . A2 . D2 . D3 . G2 . A#2 . A2 . E2 . A2 . A2 .");
function buildG(set,G,S,Pl,E,ST,I,SG,FL,PD){
 // 1 · Graslei / Korenlei
 G(0,22,9);G(30,46,9);G(56,80,9);deco.push({k:'town',x:3*T,s:'town4'});
 movers.push({k:'boat',x:23*T,y:GY+2,w:48,h:6,a:22*T+2,b:30*T-50,v:30,dx:0,dy:0});
 movers.push({k:'barge',x:47*T,y:GY+2,w:56,h:6,a:46*T+2,b:56*T-58,v:32,dx:0,dy:0});
 Pl(12,7,3,6);S(38,8,2,2,9);Pl(64,7,4,6);Pl(72,6,3,6);
 ST(0,4,8,6,8,'crate');I('waf',38.5,8*T-22);I('a1',65,7*T-16);I('a2',73,6*T-16);
 E('cyc',16,10,{x0:9*T,x1:21*T-22});E('cyc',41,10,{x0:31*T,x1:45*T-22});E('pig',27,5,{fly:1});E('gull',51,3,{fly:1});E('ctrl',68,10,{x0:58*T,x1:78*T,g:0});E('pig',76,4,{fly:1});
 [10,34,60].forEach(x=>deco.push({k:'lamp',x:x*T,y:GY}));
 SG(2,'g1');SG(18,'g2');FL(1);
 // 2 · Patershol
 G(80,160,2);Pl(90,7,3,8);Pl(118,7,4,8);Pl(146,7,3,8);
 [95,113,137].forEach(x=>holes.push({x:x*T,k:'pave',t:0,cd:0,pop:0}));
 deco.push({k:'fritkot',x:101*T,y:GY});I('fri',104.5,GY-34);deco.push({k:'waffle',x:140*T});I('waf',142,GY-34);
 E('cyc',110,10,{wr:1});E('cyc',130,10,{wr:1,gt:GI[5]});E('cyc',156,10,{wr:1});
 E('ctrl',122,10,{x0:116*T,x1:132*T,g:1});E('pig',98,5,{fly:1});E('pig',134,4,{fly:1});
 ST(1,84,88,5,10,'spec');I('a1',119,7*T-16);I('a2',147,7*T-16);
 [89,116,134,152].forEach(x=>deco.push({k:'lamp',x:x*T,y:GY}));
 SG(82,'g3');SG(97,'g4');FL(81);
 // 3 · Vrijdagmarkt
 G(160,240,2);[168,184,226].forEach((x,i)=>{deco.push({k:'stall',x:x*T,v:3+i%2});Pl(x,7,4,8)});
 S(198,8,2,2,9);deco.push({k:'statue',x:198*T});
 deco.push({k:'stage',x:206*T});E('pop',208,10);deco.push({k:'terrace',x:214*T,w:8*T});I('bier',218,GY-40);
 E('cyc',176,10,{x0:162*T,x1:196*T-22});E('tour',193,10);E('pig',180,5,{fly:1});E('champ',235,10,{st:'wait',x0:222*T,x1:240*T});
 ST(2,163,167,3,12,'choco');I('a1',185,7*T-16);I('waf',227,7*T-20);
 SG(162,'g5');SG(204,'g6');FL(161);
 // 4 · Gravensteen
 G(240,316,9);S(252,8,4,2,9);S(256,6,4,4,9);S(260,4,4,6,9);S(264,2,32,8,9);S(272,0,2,2,9);S(286,0,2,2,9);
 deco.push({k:'cren',x:264*T,w:32*T,y:2*T});deco.push({k:'gate',x:306*T,w:112});
 E('stud',272.2,0);E('stud',286.2,0);
 E('knight',247,10,{x0:242*T,x1:251*T});E('knight',268,2,{x0:265*T,x1:271*T,gt:GI[4]});E('knight',280,2,{x0:275*T,x1:285*T});E('knight',302,10,{x0:298*T,x1:306*T});E('pig',258,2,{fly:1});
 ST(0,242,246,6,8,'crate');I('fri',279,2*T-30);I('waf',292,2*T-22);I('a2',272.6,-16);I('a1',286.6,-16);ST(1,298,302,5,10,'spec');
 SG(243,'g7');SG(266,'g8',2);FL(241);FL(297);
 // 5 · la cour (arène)
 G(316,LW,9);FL(315,10,1);ST(0,319,322,6,4,'crate');
}
/* ---------- Boss 4 : Charles Quint ---------- */
function startCharles(){bossOn=1;arena=1;camX=AX;ents.forEach(e=>{if(!e.dead&&e.x>AX-60)e.dead=1});const b={x:AX+VW+10,y:GY-50,w:32,h:50,hp:BHP4,max:BHP4,st:'intro',t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,insT:3,giftT:5,thr:0,dcd:0};boss=b;
 items.push({k:'a1',x:AX+40,y:GY-16,taken:0,mt:0,ar:1},{k:'a2',x:AX+80,y:GY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),4.4);state='cut';cutT=4.4;P.vx=0;shots=[];eshots=[];playSong(SONG_K);[392,523,659,784].forEach((q,i)=>tone(q,.22,'square',.06,0,i*.16))}
function updCharles(dt){const b=boss;if(!b)return;const bm=R().bm,aL=AX+4,aR=AX+VW-4;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;b.insT-=dt;if(b.sayT>0)b.sayT-=dt;if(b.thr>0)b.thr-=dt;b.an+=dt*(Math.abs(b.vx)>1?8:2);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};const idle=d=>{b.st='idle';b.t=d/bm;b.vx=0};
 const grav=()=>{if(b.y<GY-b.h||b.vy<0){b.vy+=950*dt;b.y+=b.vy*dt;if(b.y>=GY-b.h){b.y=GY-b.h;b.vy=0;return 1}}return 0};
 if(b.st==='intro'){if(b.x>aR-b.w-40){b.vx=-60;b.x+=b.vx*dt}else b.vx=0;if(state==='play')idle(.8);return}
 if(b.st==='wait'){grav();b.vx=0;return}
 if(b.st==='flee'){b.vx=110;b.dir=1;b.x+=b.vx*dt;grav();winT+=dt;if(winT>2.6&&state==='play')victory();return}
 b.giftT-=dt;if(ammo[0]+ammo[1]+ammo[2]<4)b.giftT=Math.min(b.giftT,1.5);if(b.giftT<=0&&state==='play'){b.giftT=rnd(4,5.5);if(items.filter(i=>i.ar&&!i.taken).length<3){const x=rnd(aL+12,aR-60);items.push({k:Math.random()<.65?'a1':'a2',x,y:GY-16,taken:0,mt:0,ar:1});puff(x+6,GY-6,['#ffd23f','#fff'],10,60);tone(880,.08,'square',.04)}}
 const ins=()=>{if(b.insT<=0&&b.sayT<=0&&Math.random()<.6){const L=tk('insults');say(b,L[Math.floor(Math.random()*L.length)],1.4);b.insT=rnd(4.5,6.5)}};
 switch(b.st){
 case 'idle':face();b.t-=dt;if(b.t<=0&&state==='play'){const r=Math.random(),ns=ents.filter(e=>e.type==='strop'&&!e.dead).length;
   if(r<.42){b.st='throw';b.shots=b.ph===2?2:1;b.t=.35}else if(r<.75||ns>0){b.st='crouch';b.t=b.ph===2?.45:.6}else{b.st='summon';b.t=.9;b.thr=.9;sfx.roar()}}break;
 case 'throw':face();b.t-=dt;if(b.t<=0){if(b.shots>0){b.thr=.35;const sx=b.dir>0?b.x+b.w:b.x-8,sy=b.y+10,tx=P.x+P.w/2+rnd(-20,20),ty=P.y+8,Tt=rnd(.85,1.1),g=480;eshots.push({k:8,x:sx,y:sy,w:8,h:9,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});b.shots--;b.t=.75/bm;tone(330,.15,'triangle',.06,200);ins()}else idle(1.3)}break;
 case 'crouch':face();b.t-=dt;if(Math.random()<.3)puff(b.x+b.w/2,GY-2,['#9a9aa2','#6a6a72'],1,40);if(b.t<=0){const tx=Math.max(aL,Math.min(aR-b.w,P.x+P.w/2-b.w/2)),Tf=2*400/950;b.st='leap';b.vy=-400;b.vx=(tx-b.x)/Tf;b.y-=1;tone(200,.2,'square',.06,300);ins()}break;
 case 'leap':b.x+=b.vx*dt;b.x=Math.max(aL,Math.min(aR-b.w,b.x));if(grav()){b.vx=0;shake=.4;puff(b.x+b.w/2,GY-2,['#9a9aa2','#6a6a72'],16,110);tone(90,.25,'square',.08);if(P.ground&&Math.abs(P.x+P.w/2-(b.x+b.w/2))<b.w/2+22&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2);b.st='stun';b.t=.7}break;
 case 'stun':b.t-=dt;if(b.t<=0)idle(1);break;
 case 'summon':b.t-=dt;if(b.t<=0){const n=ents.filter(e=>e.type==='strop'&&!e.dead).length;for(let i=0;i<2-n;i++)ents.push({type:'strop',w:10,h:20,hp:1,x:aR-14-i*26,y:GY-20,vx:0,vy:0,dir:-1,t:0,fl:0,dead:0,st:'',cd:0});tone(523,.15,'square',.05);tone(659,.15,'square',.05,0,.15);idle(1.2)}break;
 case 'dodge':if(grav())idle(.5);break;
 case 'rage':b.t-=dt;if(Math.random()<.5)shake=Math.max(shake,.1);if(b.t<=0)idle(.8);break}
 b.dcd-=dt;if((b.st==='idle'||b.st==='throw'||b.st==='summon')&&b.dcd<=0&&b.y>=GY-b.h&&shots.some(s=>Math.sign((b.x+b.w/2)-s.x)===Math.sign(s.vx)&&Math.abs((b.x+b.w/2)-s.x)<90&&s.y>b.y)){b.dcd=.45;if(Math.random()<.5+.3*(bm-.68)/.72+(b.ph===2?.1:0)){b.st='dodge';b.vy=-360;b.y-=1;sfx.jump()}}
 if(b.st!=='leap'&&b.st!=='dodge')grav();
 b.x=Math.max(aL,Math.min(aR-b.w,b.x));
 if(state==='play'&&ov2(P,{x:b.x+6,y:b.y+8,w:b.w-12,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}
function gandTowers(x,b,s,c){spire(x,b,14*s,70*s,0,c);for(const a of [-2,12])spire(x+a*s,b-70*s,4*s,6*s,10*s,c);spire(x+3*s,b-70*s,8*s,4*s,16*s,c);
 spire(x+40*s,b,12*s,92*s,0,c);spire(x+38*s,b-92*s,16*s,8*s,0,c);spire(x+41*s,b-100*s,10*s,10*s,24*s,c);R_(x+45*s,b-130*s,2*s,6*s,c);
 spire(x+80*s,b,20*s,80*s,0,c);for(const a of [0,8,16])spire(x+(80+a)*s,b-80*s,4*s,6*s,0,c)}
function castleG(x,b,s,c,dk){R_(x,b-50*s,160*s,50*s,c);for(let k=0;k<160;k+=8)R_(x+k*s,b-54*s,5*s,4*s,c);
 R_(x+60*s,b-90*s,40*s,90*s,c);for(let k=0;k<40;k+=8)R_(x+(60+k)*s,b-95*s,5*s,5*s,c);for(const a of [56,96])R_(x+a*s,b-100*s,8*s,24*s,c);
 for(const a of [10,140]){R_(x+a*s,b-66*s,16*s,66*s,c);for(let k=0;k<16;k+=6)R_(x+(a+k)*s,b-70*s,4*s,4*s,c)}
 for(const a of [20,70,88,120])R_(x+a*s,b-40*s,2*s,7*s,dk);R_(x+72*s,b-70*s,3*s,9*s,dk);R_(x+84*s,b-70*s,3*s,9*s,dk)}
function bgG(z,cx,cy){const SK=[['#6cb0e8','#d8ecf8'],['#7a9ab8','#d0dce6'],['#64ace8','#d4ecfa'],['#7aa0c8','#dce6f0'],['#8aa8c8','#e4ecf4']][z],g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,SK[0]);g.addColorStop(1,SK[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 const oy=Math.round(-cy*.3);
 for(let i=0;i<4;i++){const x=((hs(i)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60;cloud(x,14+hs(i+3)*30+oy,'#fff','#7a9ac0',hs(i+7)<.4?1.3:1)}
 if(z===0){gandTowers(Math.round(VW*.55-(cx-ZB[0])*.05),VH-60+oy,.8,'#8a98aa');rowHouses(cx,.35,46,['#c86a4a','#e0c080','#a8b8a0','#d89a6a','#e8e0c8'],21);R_(0,VH-46,VW,46,'#3a6a7a');for(let i=0;i<24;i++)R_(((hs(i)*VW*2-cx*.35)%VW+VW)%VW,VH-40+hs(i+1)*30,8,1,'#8ab8c8')}
 if(z===1)rowHouses(cx,.5,24,['#9a5a40','#8a4a38','#b07050','#7a4a3a'],5);
 if(z===2){gandTowers(Math.round(VW*.4-(cx-ZB[2])*.08),VH-48+oy,1,'#8a98aa');rowHouses(cx,.4,30,['#e0c080','#c8d0d8','#d8a080','#b0c8b0','#e8d8c0'],13)}
 if(z===3){castleG(Math.round(VW*.2-(cx-ZB[3])*.12),VH-30+oy,1.1,'#7a8290','#3a404c');R_(0,VH-30+oy,VW,60,'#6a7280')}
 if(z===4){R_(0,40+oy,VW,VH,'#7a8290');for(let x=((-cx*.5)%24+24)%24-24;x<VW;x+=24)R_(x,34+oy,14,8,'#7a8290');for(let i=0;i<4;i++){const x=((i*110+30-cx*.5)%(VW+110)+VW+110)%(VW+110)-40;R_(x,80+oy,4,14,'#3a404c')}R_(0,VH-24,VW,24,'#5a6270')}}
