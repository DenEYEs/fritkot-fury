/* Fritkot Fury · Niveau 7 Charleroi : sprites, musiques, parcours, décor, boss golem */
/* --- sprites Charleroi --- */
SP.mine=[0,1].map(f=>pol(mk(18,24,p=>{const o=3,sk='#e8b890',C='#3a4a5a';
 if(f){p(o+1,17,2,5,'#2a2a30');p(o+7,17,2,5,'#2a2a30')}else{p(o+3,17,2,5,'#2a2a30');p(o+6,17,2,5,'#2a2a30')}p(o+1,22,4,2,'#1a1a1a');p(o+6,22,4,2,'#1a1a1a');
 p(o+2,9,7,8,C);p(o+2,13,7,1,'#e8c020');p(o+1,10,1,5,C);p(o+3,10,1,1,'#5a6a7a');
 p(o+3,3,6,6,sk);p(o+4,7,4,1,'#5a4a4a');p(o+7,5,1,1,'#222');p(o+5,4,1,1,'#4a4a4a');p(o+2,1,8,3,'#e8e0c0');p(o+3,0,6,1,'#e8e0c0');p(o+7,1,2,2,'#fff8a0');
 if(f){p(o+8,5,2,5,C);p(o+9,2,4,4,'#1a1a20');p(o+10,3,1,1,'#4a4a58')}else{p(o+8,10,2,5,C);p(o+9,15,2,2,sk)}})));
SP.surr=[0,1].map(f=>pol(mk(18,26,p=>{const o=3,sk='#f0c8a8',C='#3a3a48';
 p(o+3,19,2,5,'#2a2a34');p(o+6,19,2,5,'#2a2a34');p(o+2,24,3,2,'#111');p(o+6,24,3,2,'#111');
 p(o+1,10,9,10,C);p(o+4,10,3,5,'#fff');p(o+5,11,1,4,'#c83a2a');p(o,11,1,8,C);
 p(o+3,4,6,6,sk);p(o+7,6,1,1,'#222');p(o+1,2,10,2,'#1a1a22');p(o+3,0,6,3,'#1a1a22');
 if(f){p(o+9,7,2,4,C);p(o+10,4,4,4,'#6ac03a');p(o+11,3,1,1,'#3a6a1a')}else{p(o+9,11,2,6,C);p(o+9,17,2,2,sk)}})));
SP.boud=pol(mk(13,9,p=>{p(1,2,11,5,'#3a1a1e');p(0,3,13,3,'#3a1a1e');p(2,2,4,1,'#6a2a30');p(0,4,1,1,'#e8d8b0');p(12,4,1,1,'#e8d8b0');p(4,6,2,1,'#5a2a2a');p(8,3,1,1,'#7a3a40')}));
SP.coal=pol(mk(7,6,p=>{p(1,0,5,6,'#1e1e24');p(0,1,7,4,'#1e1e24');p(1,1,2,1,'#5a5a68');p(4,3,1,1,'#3a3a44')}));
SP.bowl=pol(mk(8,12,p=>{p(1,0,6,2,'#1a1a22');p(0,2,8,1,'#1a1a22');p(2,3,4,3,'#f0c8a8');p(1,6,6,5,'#3a3a48');p(3,6,2,3,'#fff');p(2,11,1,1,'#111');p(5,11,1,1,'#111');p(0,7,1,3,'#3a3a48');p(7,7,1,3,'#3a3a48')}));
function golemSp(f,m){const s=2;return mk(26*s,32*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,(y+2)*s,w*s,h*s,c);
 const R='#2a2a30',R2='#44444e',G='#3a7a3a',E=m===2?'#ff5a2a':'#ffb030';
 const lg=f===1?[[6,1],[14,-1]]:[[7,0],[13,0]];for(const [x] of lg){p(x,22,5,6,R);p(x-1,27,7,3,'#1a1a1e');p(x+1,23,2,2,R2)}
 p(3,9,20,14,R);p(4,10,6,4,R2);p(14,15,5,4,R2);p(6,18,3,2,G);p(16,11,3,1,G);p(9,21,8,2,'#1a1a1e');
 p(7,2,12,8,R);p(8,3,4,2,R2);p(9,5,2,2,E);p(15,5,2,2,E);p(11,8,4,1,'#1a1a1e');
 p(6,0,14,2,'#111116');p(8,-2,10,3,'#111116');p(8,-1,10,1,'#3a3a44');
 if(f===2){p(0,1,4,9,R);p(22,1,4,9,R);p(0,0,4,2,R2);p(22,0,4,2,R2)}else{p(0,10,4,10,R);p(22,10,4,10,R);p(0,19,4,3,R2);p(22,19,4,3,R2)}})}
SP.golem=[1,2].map(m=>[0,1,2].map(f=>pol(golemSp(f,m))));
/* --- musiques --- */
const SONG_CH=mkSong(158,"C5 . G4 C5 D#5 . D5 C5 A#4 . G4 A#4 D5 . C5 A#4 G#4 . F4 G#4 C5 . A#4 G#4 G4 . D#4 F4 G4 . . .","C3 . G2 . C3 . G2 . A#2 . F2 . A#2 . F2 . G#2 . D#3 . G#2 . D#3 . G2 . D3 . G2 . G2 .");
const SONG_GO=mkSong(178,"C5 C5 G4 C5 D#5 D5 C5 G4 G#4 . G4 . F4 D#4 D4 . C5 C5 G4 C5 G5 F5 D#5 D5 D#5 . D5 . C5 . . .","C2 . C3 . C2 . C3 . G#1 . G#2 . G1 . G2 . C2 . C3 . D#2 . D#3 . G1 . G2 . C2 . . .");
/* --- parcours --- */
function buildC(set,G,S,Pl,E,ST,I,SG,FL,PD){
 // 1 · gare + Sambre
 G(0,30,9);G(38,72,9);deco.push({k:'town',x:2*T,s:'town7'});
 movers.push({k:'barge',x:30*T+2,y:GY+2,w:56,h:6,a:30*T+2,b:38*T-58,v:28,dx:0,dy:0});
 Pl(16,7,4,6);Pl(50,7,3,6);Pl(56,5,3,6);
 ST(0,3,7,6,8,'crate');I('a1',17,7*T-16);I('waf',57,5*T-20);I('a2',44,GY-30);
 E('mine',22,10,{gt:'Hè, valèt !'});E('pig',34,4,{fly:1});E('mine',62,10);E('ctrl',46,10,{x0:40*T,x1:54*T,g:0});
 SG(4,'c1');SG(40,'c2');FL(1);
 // 2 · métro fantôme
 G(72,96,9);G(112,142,9);deco.push({k:'mstat',x:76*T});deco.push({k:'mstat',x:114*T});
 movers.push({k:'rame',x:96*T,y:GY-14,w:80,h:6,a:96*T,b:112*T-80,v:34,dx:0,dy:0});
 ST(1,73,76,5,10,'spec');I('a1',86,GY-30);I('a2',118,GY-30);
 E('mine',84,10);E('ctrl',90,10,{x0:80*T,x1:95*T,g:1});E('mine',120,10);
 {const r=HEROES[hero].r;[[102,4],[108,3],[96,3],[112,4]].slice(0,r===0?1:r===1?2:4).forEach(([x,row])=>E('bat',x,row,{fly:1,st:'hang'}))}
 E('cond',138,10,{st:'wait',x0:125*T,x1:142*T});
 SG(74,'c3');SG(113,'c4');FL(73);FL(113);
 // 3 · ville haute (cases de BD, Magritte)
 G(142,214,2);deco.push({k:'fritkot',x:146*T,y:GY});I('fri',149.5,GY-34);ST(2,152,156,3,12,'choco');
 deco.push({k:'magr',x:160*T});deco.push({k:'pipe',x:172*T});Pl(172,7,5,20);I('a1',174,7*T-16);
 deco.push({k:'stage',x:182*T});E('surr',184,10);
 deco.push({k:'terrace',x:196*T,w:8*T});I('bier',200,GY-40);I('waf',207,GY-30);
 E('mine',168,10);E('ctrl',190,10,{x0:186*T,x1:195*T,g:0});E('pig',178,4,{fly:1});E('mine',210,10);
 SG(143,'c5');SG(170,'c6');FL(143);
 // 4 · terrils
 G(214,302,21);for(let k=0;k<7;k++)S(222+3*k,9-k,3,k+1,21);S(243,3,14,7,21);
 movers.push({k:'wagon',x:257*T,y:3*T,w:32,h:6,a:257*T,b:268*T-32,v:36,dx:0,dy:0});
 S(268,3,10,7,21);S(258,7,2,3,21);S(262,5,2,5,21);for(let k=0;k<6;k++)S(278+3*k,4+k,3,6-k,21);
 ST(0,216,219,5,8,'crate');I('a2',246,3*T-16);I('waf',272,3*T-20);I('a1',290,8*T-16);ST(2,296,300,3,12,'choco');
 E('mine',235,5,{gt:'Hè, valèt !'});E('mine',250,3);E('mine',274,3);E('pig',262,0,{fly:1});E('ctrl',299,10,{x0:296*T+4,x1:301*T,g:1});
 deco.push({k:'headf',x:230*T});
 SG(216,'c7');SG(298,'c8');FL(215);FL(250,3);
 // 5 · sommet (arène)
 G(302,LW,21);FL(301,10,1);ST(0,305,308,6,4,'crate');
}
/* --- décor --- */
function terril(x,b,w,h,c,g){for(let k=0;k<h;k+=2){const ww=w*(1-k/h);R_(x+(w-ww)/2,b-k-2,ww,2,c)}if(g)for(let i=0;i<6;i++)R_(x+w*.2+hs(i+x)*w*.6,b-h*.35-hs(i+3)*h*.3,3,2,g)}
function headframe(x,b,s,c){R_(x,b-70*s,3*s,70*s,c);R_(x+24*s,b-70*s,3*s,70*s,c);for(let k=0;k<70;k+=14)R_(x,b-(k+7)*s,27*s,2*s,c);disc(x+13*s,b-74*s,8*s,c);R_(x+12*s,b-74*s,3*s,74*s,c)}
function bgC(z,cx,cy){const SK=[['#8a98a8','#d8dce2'],['#101016','#22222c'],['#5ab0f0','#d8f0ff'],['#9aa0a8','#e0d8c8'],['#4a3a70','#f0a060']][z],g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,SK[0]);g.addColorStop(1,SK[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 const oy=Math.round(-cy*.3);
 if(z!==1)for(let i=0;i<4;i++){const x=((hs(i+31)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60;cloud(x,14+hs(i+3)*30+oy,z===4?'#f8c8b0':'#fff',z===4?'#a0604a':'#7a8aa0',hs(i+7)<.4?1.3:1)}
 if(z===0){for(let i=-1;i<4;i++){const x=Math.round(i*170-((cx*.1)%170));terril(x,VH-40+oy,150,70,'#3a3a44','#5a8a4a')}headframe(Math.round(VW*.6-(cx-ZB[0])*.12),VH-40+oy,.9,'#5a5a64');rowHouses(cx,.35,40,['#9a4a3a','#8a3a2a','#a85a44','#7a4a3a'],91);R_(0,VH-40,VW,40,'#4a5a5a');for(let i=0;i<20;i++)R_(((hs(i)*VW*2-cx*.3)%VW+VW)%VW,VH-36+hs(i+1)*30,8,1,'#8a9a9a')}
 if(z===1){const o=cx*.5;for(let i=Math.floor(o/96)-1;i<=Math.floor((o+VW)/96)+1;i++){const x=i*96-o;R_(x,20,4,VH,'#2a2a34');X.fillStyle='#1a1a22';X.beginPath();X.ellipse(x+48,40,46,26,0,Math.PI,2*Math.PI);X.fill();R_(x+40,60,16,4,hs(i)<.5?'#a8e0b8':'#3a3a44')}
  for(let y=VH-70;y<VH-20;y+=6)for(let x=((-cx*.5)%12+12)%12-12;x<VW;x+=12)R_(x,y,11,5,'#e8e4d8');X.globalAlpha=.75;R_(0,VH-70,VW,50,'#22222c');X.globalAlpha=1}
 if(z===2){rowHouses(cx,.4,24,['#c88a6a','#a8b0b8','#d8c8a8','#9aa8b8'],101);const o=cx*.4;X.fillStyle='#fff';for(let i=Math.floor(o/150)-1;i<=Math.floor((o+VW)/150)+1;i++){const x=Math.round(i*150-o);R_(x,0,5,VH-24,'#fff');R_(x+1,0,1,VH-24,'#1a1a1a');R_(x+4,0,1,VH-24,'#1a1a1a')}R_(0,8,VW,4,'#fff');R_(0,8,VW,1,'#1a1a1a');R_(0,11,VW,1,'#1a1a1a')}
 if(z===3){for(let i=-1;i<4;i++){const x=Math.round(i*150-((cx*.15)%150));terril(x,VH-24+oy,170,110,'#2e2e36','#4a7a3a')}for(let i=-1;i<4;i++)headframe(Math.round(i*210+60-((cx*.25)%210)),VH-24+oy,.7,'#4a4a54')}
 if(z===4){disc(VW*.78,VH-70+oy,13,'#ffb860');disc(VW*.78,VH-70+oy,10,'#ffe0a0');for(let i=0;i<14;i++)R_(i*30+((hs(i)*20)|0),VH-30+oy,22,8+((hs(i+2)*10)|0),'#5a4a5a');terril(VW*.05,VH-26+oy,120,60,'#3a3048',null)}}
/* --- boss : golem du terril --- */
function startGolem(){bossOn=1;arena=1;camX=AX;ents.forEach(e=>{if(!e.dead&&e.x>AX-60)e.dead=1});const b={x:AX+VW+10,y:GY-56,w:40,h:56,hp:BHP7,max:BHP7,st:'intro',t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,insT:3,giftT:5,thr:0,dcd:0,rain:3};boss=b;
 items.push({k:'a1',x:AX+40,y:GY-16,taken:0,mt:0,ar:1},{k:'a2',x:AX+80,y:GY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),3.8);state='cut';cutT=3.8;P.vx=0;shots=[];eshots=[];playSong(SONG_GO);sfx.roar();shake=.4}
function updGolem(dt){const b=boss;if(!b)return;const bm0=R().bm,bm=bm0*(b.ph===2?1.1:1),aL=AX+4,aR=AX+VW-4;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;b.insT-=dt;if(b.sayT>0)b.sayT-=dt;if(b.thr>0)b.thr-=dt;b.an+=dt*(Math.abs(b.vx)>1?5:2);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};const idle=d=>{b.st='idle';b.t=d/bm;b.vx=0};
 const grav=()=>{if(b.y<GY-b.h||b.vy<0){b.vy+=950*dt;b.y+=b.vy*dt;if(b.y>=GY-b.h){b.y=GY-b.h;b.vy=0;return 1}}return 0};
 if(b.st==='intro'){if(b.x>aR-b.w-40){b.vx=-45;b.x+=b.vx*dt;if(Math.random()<dt*2)shake=Math.max(shake,.12)}else b.vx=0;if(state==='play')idle(.8);return}
 if(b.st==='wait'){grav();b.vx=0;return}
 if(b.st==='flee'){b.vx=70;b.dir=1;b.x+=b.vx*dt;grav();winT+=dt;if(Math.random()<dt*8)puff(b.x+b.w/2+rnd(-20,20),GY-2,['#2a2a30','#5a5a64'],3,50);if(winT>2.8&&state==='play')victory();return}
 b.giftT-=dt;if(ammo[0]+ammo[1]+ammo[2]<4)b.giftT=Math.min(b.giftT,1.5);if(b.giftT<=0&&state==='play'){b.giftT=rnd(4,5.5);if(items.filter(i=>i.ar&&!i.taken).length<3){const x=rnd(aL+12,aR-60);items.push({k:Math.random()<.6?'a1':'a2',x,y:GY-16,taken:0,mt:0,ar:1});puff(x+6,GY-6,['#ffd23f','#fff'],10,60);tone(880,.08,'square',.04)}}
 const ins=()=>{if(b.insT<=0&&b.sayT<=0&&Math.random()<.6){const L=tk('insults');say(b,L[Math.floor(Math.random()*L.length)],1.4);b.insT=rnd(4.5,6.5)}};
 if(b.ph===2&&state==='play'&&b.st!=='rage'){b.rain-=dt;if(b.rain<=0){b.rain=rnd(2.6,3.4)/bm;for(let i=0;i<3;i++){const x=rnd(aL+8,aR-16);eshots.push({k:14,x,y:camY-20-i*30,w:8,h:12,g:160,vx:0,vy:20})}tone(1200,.1,'triangle',.04,-600)}}
 switch(b.st){
 case 'idle':face();b.t-=dt;if(b.t<=0&&state==='play'){const r=Math.random();if(r<.42){b.st='throw';b.shots=b.ph===2?3:2;b.t=.4}else if(r<.78){b.st='wind';b.t=.85/bm;tone(140,.5,'square',.04,100)}else{b.st='walk';b.t=1.6;face()}}break;
 case 'throw':face();b.t-=dt;if(b.t<=0){if(b.shots>0){b.thr=.4;const sx=b.dir>0?b.x+b.w:b.x-6,sy=b.y+6,tx=P.x+P.w/2+rnd(-24,24),ty=P.y+8,Tt=rnd(.85,1.1),g=480;eshots.push({k:13,x:sx,y:sy,w:6,h:6,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});b.shots--;b.t=.5/bm;tone(200,.1,'square',.05,-80);ins()}else idle(1)}break;
 case 'wind':b.t-=dt;if(b.t<=0){shake=.5;puff(b.x+b.w/2,GY-2,['#2a2a30','#5a5a64'],14,90);tone(70,.35,'sawtooth',.1,-30);noise(.2,.12);const v=(115+(b.ph===2?20:0))*bm;for(const sd of [-1,1])eshots.push({k:12,x:b.x+b.w/2-5+sd*22,y:GY-8,w:10,h:8,g:0,vx:sd*v,vy:0});ins();idle(.9)}break;
 case 'walk':b.t-=dt;b.vx=b.dir*40*bm;b.x+=b.vx*dt;if(Math.random()<dt*1.5)shake=Math.max(shake,.08);if(b.t<=0||b.x<=aL||b.x+b.w>=aR||Math.abs(P.x+P.w/2-b.x-b.w/2)<22)idle(.7);break;
 case 'dodge':if(grav()){shake=.25;idle(.5)}break;
 case 'rage':b.t-=dt;if(Math.random()<.5)shake=Math.max(shake,.1);if(b.t<=0){idle(.8);b.rain=.6}break}
 b.dcd-=dt;if((b.st==='idle'||b.st==='walk')&&b.dcd<=0&&b.y>=GY-b.h&&shots.some(s=>Math.sign((b.x+b.w/2)-s.x)===Math.sign(s.vx)&&Math.abs((b.x+b.w/2)-s.x)<100&&s.y>b.y)){b.dcd=.8;if(Math.random()<.35+.3*(bm0-.68)/.72+(b.ph===2?.1:0)){b.vx=0;b.st='dodge';b.vy=-310;b.y-=1;sfx.jump()}}
 if(b.st!=='dodge')grav();
 b.x=Math.max(aL,Math.min(aR-b.w,b.x));
 if(state==='play'&&ov2(P,{x:b.x+6,y:b.y+8,w:b.w-12,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}
/* --- bulles BD « explosives » pour les onomatopées --- */
function boomBub(f){const w=f.s.length*8,cx=Math.round(f.x),cy=Math.round(f.y),sc=Math.min(1,(1.1-f.l)*9+.3),rx=(w/2+12)*sc,ry=15*sc;
 const star=(k,c)=>{X.fillStyle=c;X.beginPath();for(let i=0;i<24;i++){const a=i/24*Math.PI*2,j=i%2?.62:1+.12*Math.sin(i*1.7+f.sd);X.lineTo(cx+Math.cos(a)*(rx*j+k),cy+Math.sin(a)*(ry*j+k*.6))}X.closePath();X.fill()};
 const blob=(k,c)=>{X.fillStyle=c;X.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2;X.moveTo(cx+Math.cos(a)*rx*.78,cy+Math.sin(a)*ry*.78);X.ellipse(cx+Math.cos(a)*rx*.78,cy+Math.sin(a)*ry*.78,rx*.34+k,ry*.5+k*.6,0,0,Math.PI*2)}X.ellipse(cx,cy,rx*.85+k,ry*.85+k,0,0,Math.PI*2);X.fill()};
 X.save();if(f.boom===1){star(2.5,'#000');star(0,'#ffd23f');X.save();X.translate(cx,cy);X.scale(.72,.72);X.translate(-cx,-cy);star(0,'#e8302a');X.restore();X.save();star(0,'#0000');X.clip();X.fillStyle='#c8102080';for(let y=cy-ry;y<cy+ry;y+=4)for(let x=cx-rx+((y/4)%2)*2;x<cx+rx;x+=4)X.fillRect(x,y,1.2,1.2);X.restore()}
 else{blob(2.5,'#000');blob(0,'#5ab0f0');X.save();blob(0,'#0000');X.clip();X.fillStyle='#ffffff70';for(let y=cy-ry;y<cy+ry;y+=4)for(let x=cx-rx+((y/4)%2)*2;x<cx+rx;x+=4)X.fillRect(x,y,1.2,1.2);X.restore()}
 X.restore();if(sc>.8)txt(f.s,cx,cy-4,f.boom===1?'#fff':'#ffd23f','center','#000')}
