/* Fritkot Fury · Niveau 5 Liège (Lièche) */
/* --- sprites Liège --- */
SP.fet=[0,1].map(f=>mk(18,24,p=>{const o=3,sk='#f2c0a0',C='#e8a020';
 if(f){p(o+1,17,2,5,'#2a3a6a');p(o+7,17,2,5,'#2a3a6a')}else{p(o+3,17,2,5,'#2a3a6a');p(o+6,17,2,5,'#2a3a6a')}p(o+1,22,4,2,'#3a2a1a');p(o+6,22,4,2,'#3a2a1a');
 p(o+2,9,7,8,C);p(o+4,9,3,3,sk);p(o+3,12,1,1,'#e0302a');p(o+6,14,1,1,'#3aa060');p(o+1,10,1,5,C);
 p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+7,7,2,1,'#e86a6a');p(o+4,6,1,1,'#ff8a8a');p(o+2,1,8,2,'#3a2a1a');p(o+3,0,3,1,'#3a2a1a');p(o+8,0,2,1,'#3a2a1a');
 p(o+8,10,3,2,C);p(o+11,8,3,5,'#ffd870');p(o+11,7,3,1,'#fff')}));
SP.trag=[0,1].map(f=>mk(18,26,p=>{const o=3,sk='#f0d8c8',J='#1a1a22';
 p(o+3,19,2,5,J);p(o+6,19,2,5,J);p(o+2,24,3,2,'#111');p(o+6,24,3,2,'#111');
 p(o+1,10,9,10,J);p(o+4,10,3,4,'#fff');p(o+5,10,1,3,'#e0302a');p(o,11,1,8,J);
 p(o+3,3,6,7,sk);p(o+2,1,8,3,'#2a2018');p(o+2,3,1,4,'#2a2018');p(o+7,5,1,1,'#222');p(o+7,6,1,1,'#8ac8f0');
 if(f){p(o+6,8,2,2,'#5a2a2a');p(o+9,9,4,2,J);p(o+13,8,2,2,sk)}else{p(o+6,8,2,1,'#8a4a3a');p(o+6,12,3,2,sk)}}));
SP.nan=[0,1].map(f=>mk(22,28,p=>{const o=4,sk='#f2c8a8';
 p(o+1,25,4,3,'#3a2a1a');p(o+7,25,4,3,'#3a2a1a');
 p(o,15,12,10,'#2a4a8a');p(o+2,15,8,9,'#f4f0e8');p(o+2,17,8,1,'#d8d0c0');
 p(o+1,10,10,6,'#7a2a6a');p(o+2,11,8,1,'#a84a8a');
 p(o+3,3,6,7,sk);p(o+7,5,1,1,'#222');p(o+6,8,3,1,'#a03a3a');p(o+8,7,2,1,'#f09090');
 p(o+1,0,10,4,'#fff');p(o+1,3,2,4,'#fff');p(o+1,0,10,1,'#d8d0c0');
 if(f){p(o+11,4,2,7,'#7a2a6a');p(o+11,1,4,4,'#7a4a2a');p(o+12,2,1,1,'#b07040')}else{p(o+11,11,2,6,'#7a2a6a');p(o+11,17,2,2,sk)}}));
function tchSp(f,m){const s=2;return mk(19*s,24*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,y*s,w*s,h*s,c);
 const sk='#f2c8a8',B='#2a5ab0',B2='#1a3a80';
 const lg=f===1?[[5,1],[10,-1]]:[[6,0],[9,0]];for(const [x] of lg){p(x,19,3,3,'#6a6a72');p(x-1,22,4,2,'#5a3a1a')}p(10,20,2,1,'#8a8a92');
 p(4,12,10,8,B);p(4,12,10,1,'#4a7ad0');p(4,19,10,1,B2);p(6,16,3,2,'#4a7ad0');p(12,13,2,6,B2);
 p(5,10,9,2,'#d02a2a');p(6,10,1,1,'#fff');p(9,11,1,1,'#fff');p(12,10,1,1,'#fff');p(12,12,2,3,'#d02a2a');
 p(5,3,8,7,sk);p(11,5,4,3,m===2?'#ff6a5a':'#e89a80');p(14,6,1,1,m===2?'#ff6a5a':'#e89a80');p(10,4,1,1,m===2?'#ff2a2a':'#222');p(7,6,2,1,'#f0a0a0');p(9,8,3,1,'#9a3a2a');
 p(4,1,10,3,'#4a4a52');p(5,0,8,1,'#5a5a62');p(11,3,5,1,'#2a2a30');p(4,3,2,4,'#6a4a2a');
 if(f===2){p(14,6,2,6,B);p(14,3,3,3,'#e8f4f8');p(15,4,1,2,'#c8e0f0')}else{p(14,12,2,5,B);p(14,17,2,1,sk)}})}
SP.tch=[1,2].map(m=>[0,1,2].map(f=>pol(tchSp(f,m))));
SP.boulet=pol(mk(8,8,p=>{p(1,0,6,8,'#7a4a2a');p(0,1,8,6,'#7a4a2a');p(2,1,3,2,'#a87040');p(1,5,6,2,'#4a2010');p(5,4,2,2,'#5a2a10')}));
SP.boul=pol(mk(12,12,p=>{p(2,0,8,12,'#7a4a2a');p(0,2,12,8,'#7a4a2a');p(1,1,10,10,'#7a4a2a');p(3,2,4,3,'#a87040');p(1,7,10,3,'#4a2010');p(7,5,3,3,'#5a2a10');p(4,8,2,1,'#2a1008')}));
SP.glass=pol(mk(6,8,p=>{p(0,0,6,1,'#e8f4f8');p(0,1,1,6,'#e8f4f8');p(5,1,1,6,'#e8f4f8');p(1,3,4,4,'#f8f0c0');p(1,7,4,1,'#c8d8e0');p(1,1,4,2,'#ffffff40')}));
['fet','trag','nan'].forEach(k=>SP[k]=SP[k].map(c=>pol(c)));
const SONG_L=mkSong(164,"G4 B4 D5 G5 F#5 D5 E5 . C5 E5 G5 E5 D5 B4 A4 . B4 D5 G5 B5 A5 G5 F#5 G5 E5 C5 A4 F#4 G4 . . .","G2 . D3 . G2 . D3 . C3 . G3 . D3 . A2 . G2 . D3 . E3 . B2 . C3 . D3 . G2 . D3 .");
const SONG_X=mkSong(182,"E5 E5 B4 E5 G5 F#5 E5 D#5 E5 . B4 . C5 D5 E5 F#5 G5 G5 E5 G5 B5 A5 G5 F#5 E5 . D#5 . E5 . . .","E2 . B2 . E2 . B2 . A2 . E3 . B2 . F#2 . E2 . B2 . C3 . G2 . A2 . B2 . E2 . B2 .");
function buildL(set,G,S,Pl,E,ST,I,SG,FL,PD){
 // 1 · Guillemins
 G(0,70,10);deco.push({k:'town',x:2*T,s:'town5'});deco.push({k:'arch',x:8*T,w:46*T});
 Pl(10,7,6,18);Pl(19,5,6,18);Pl(28,4,7,18);Pl(38,5,6,18);Pl(47,7,6,18);
 [15,34,58].forEach(x=>holes.push({x:x*T}));[13,32,56].forEach(x=>deco.push({k:'works',x:x*T}));
 ST(0,3,7,6,8,'crate');I('a1',31,4*T-16);I('a2',21,5*T-16);deco.push({k:'waffle',x:61*T});I('waf',63,GY-34);
 E('fet',24,10,{x0:18*T,x1:31*T});E('fet',31,4,{x0:28*T,x1:35*T-10});E('fet',46,10,{x0:40*T,x1:55*T});E('pig',30,4,{fly:1});E('pig',52,5,{fly:1});E('ctrl',64,10,{x0:60*T,x1:69*T,g:0});
 SG(4,'l1');SG(16,'l2');FL(1);
 // 2 · Montagne de Bueren
 G(70,140,9);for(let k=0;k<20;k++)S(80+2*k,9-k,2,k+1,3);S(120,-10,12,20,3);
 E('bsp',129,-10);E('fet',75,10,{x0:71*T,x1:79*T});
 I('waf',99,-1*T-20);I('a1',111,-6*T-16);I('bier',124,-10*T-30);I('a2',128,-10*T-16);I('fri',90,4*T-30);
 SG(72,'l3');FL(71);FL(121,-10);
 // 3 · le Carré
 G(140,210,2);Pl(155,7,3,8);Pl(196,7,3,8);[158,183].forEach(x=>holes.push({x:x*T,k:'pave',t:0,cd:0,pop:0}));
 deco.push({k:'fritkot',x:146*T,y:GY});I('fri',149.5,GY-34);deco.push({k:'stage',x:170*T});E('trag',172,10);
 deco.push({k:'terrace',x:184*T,w:8*T});I('bier',188,GY-40);I('waf',176,GY-30);
 E('fet',162,10,{x0:156*T,x1:168*T,gt:'Oufti !'});E('fet',180,10,{x0:176*T,x1:183*T});E('ctrl',166,10,{x0:160*T,x1:169*T,g:1});E('pig',178,5,{fly:1});
 E('nan',204,10,{st:'wait',x0:194*T,x1:209*T});ST(1,141,145,5,10,'spec');I('a1',156,7*T-16);I('a2',197,7*T-16);
 SG(142,'l4');SG(168,'l5');FL(141);
 // 4 · Perron, quais de Meuse et la Batte
 G(210,236,9);G(246,290,9);deco.push({k:'perron',x:214*T});
 movers.push({k:'barge',x:237*T,y:GY+2,w:56,h:6,a:236*T+2,b:246*T-58,v:30,dx:0,dy:0});
 [250,258].forEach((x,i)=>{deco.push({k:'stall',x:x*T,v:3+i});Pl(x,7,4,8)});
 movers.push({k:'tram',x:266*T,y:GY-30,w:96,h:6,a:265*T,b:285*T-96,v:40,dx:0,dy:0});
 E('fet',228,10,{x0:220*T,x1:235*T});E('ctrl',254,10,{x0:248*T,x1:263*T,g:0});E('pig',241,4,{fly:1});E('fet',279,10,{x0:266*T,x1:288*T,gt:'Pèkèt !'});E('pig',270,3,{fly:1});
 ST(2,222,226,3,12,'choco');I('a1',251,7*T-16);I('waf',259,7*T-20);I('a2',275,GY-30-16);
 SG(216,'l6');SG(224,'l7');SG(286,'l8');FL(213);
 // 5 · Outremeuse (arène)
 G(290,LW,9);FL(289,10,1);ST(0,293,296,6,4,'crate');
}
/* ---------- Boss 5 : Tchantchès ---------- */
function startTch(){bossOn=1;arena=1;camX=AX;ents.forEach(e=>{if(!e.dead&&e.x>AX-60)e.dead=1});const b={x:AX+VW+10,y:GY-40,w:28,h:40,hp:BHP5,max:BHP5,st:'intro',t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,insT:3,giftT:5,thr:0,dcd:0};boss=b;
 items.push({k:'a1',x:AX+40,y:GY-16,taken:0,mt:0,ar:1},{k:'a2',x:AX+80,y:GY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),3.8);state='cut';cutT=3.8;P.vx=0;shots=[];eshots=[];playSong(SONG_X);[330,392,494,659].forEach((q,i)=>tone(q,.2,'square',.06,0,i*.15))}
function updTch(dt){const b=boss;if(!b)return;const bm=R().bm,aL=AX+4,aR=AX+VW-4;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;b.insT-=dt;if(b.sayT>0)b.sayT-=dt;if(b.thr>0)b.thr-=dt;b.an+=dt*(Math.abs(b.vx)>1?8:2);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};const idle=d=>{b.st='idle';b.t=d/bm;b.vx=0};
 const grav=()=>{if(b.y<GY-b.h||b.vy<0){b.vy+=950*dt;b.y+=b.vy*dt;if(b.y>=GY-b.h){b.y=GY-b.h;b.vy=0;return 1}}return 0};
 if(b.st==='intro'){if(b.x>aR-b.w-40){b.vx=-55;b.x+=b.vx*dt}else b.vx=0;if(state==='play')idle(.8);return}
 if(b.st==='wait'){grav();b.vx=0;return}
 if(b.st==='flee'){b.vx=90;b.dir=1;b.x+=b.vx*dt+Math.sin(time*6)*.6;grav();winT+=dt;if(winT>2.8&&state==='play')victory();return}
 b.giftT-=dt;if(ammo[0]+ammo[1]+ammo[2]<4)b.giftT=Math.min(b.giftT,1.5);if(b.giftT<=0&&state==='play'){b.giftT=rnd(4,5.5);if(items.filter(i=>i.ar&&!i.taken).length<3){const x=rnd(aL+12,aR-60);items.push({k:Math.random()<.6?'a1':'a2',x,y:GY-16,taken:0,mt:0,ar:1});puff(x+6,GY-6,['#ffd23f','#fff'],10,60);tone(880,.08,'square',.04)}}
 const ins=()=>{if(b.insT<=0&&b.sayT<=0&&Math.random()<.6){const L=tk('insults');say(b,L[Math.floor(Math.random()*L.length)],1.4);b.insT=rnd(4.5,6.5)}};
 switch(b.st){
 case 'idle':face();b.t-=dt;if(b.t<=0&&state==='play'){const r=Math.random();if(r<.45){b.st='throw';b.shots=b.ph===2?3:2;b.t=.35}else if(r<.8){b.st='stagger';b.t=1.5;face()}else{b.st='hop';b.vy=-330;b.y-=1;face();b.vx=b.dir*85*bm;sfx.jump()}}break;
 case 'throw':face();b.t-=dt;if(b.t<=0){if(b.shots>0){b.thr=.35;const sx=b.dir>0?b.x+b.w:b.x-6,sy=b.y+8,tx=P.x+P.w/2+rnd(-26,26),ty=P.y+8,Tt=rnd(.8,1.05),g=480;eshots.push({k:10,x:sx,y:sy,w:6,h:8,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});b.shots--;b.t=.5/bm;tone(1200,.06,'square',.04);tone(900,.08,'square',.04,0,.05);ins()}else idle(1.2)}break;
 case 'stagger':b.t-=dt;b.vx=b.dir*(55+35*Math.abs(Math.sin(b.t*5)))*bm;b.x+=b.vx*dt;if(b.x<=aL||b.x+b.w>=aR){b.st='stun';b.t=.6;b.vx=0;shake=.2}else if(b.t<=0)idle(1);if(Math.random()<dt*.6)ins();break;
 case 'duck':b.t-=dt;if(b.t<=0)idle(.4);break;
 case 'hop':b.x+=b.vx*dt;if(grav()){shake=.2;puff(b.x+b.w/2,GY-2,['#9a9aa2','#6a6a72'],8,60);idle(1)}break;
 case 'stun':b.t-=dt;if(b.t<=0)idle(1);break;
 case 'dodge':if(grav())idle(.5);break;
 case 'rage':b.t-=dt;if(Math.random()<.5)shake=Math.max(shake,.1);if(b.t<=0)idle(.8);break}
 b.dcd-=dt;if((b.st==='idle'||b.st==='throw')&&b.dcd<=0&&b.y>=GY-b.h&&shots.some(s=>Math.sign((b.x+b.w/2)-s.x)===Math.sign(s.vx)&&Math.abs((b.x+b.w/2)-s.x)<90&&s.y>b.y)){b.dcd=.7;if(Math.random()<.45+.3*(bm-.68)/.72+(b.ph===2?.1:0)){b.vx=0;if(Math.random()<.5){b.st='dodge';b.vy=-340;b.y-=1;sfx.jump()}else{b.st='duck';b.t=.55;tone(300,.06,'square',.04)}}}
 if(b.st!=='hop'&&b.st!=='dodge')grav();
 b.x=Math.max(aL,Math.min(aR-b.w,b.x));
 if(state==='play'&&ov2(P,{x:b.x+4,y:b.y+8,w:b.w-8,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}
function bgL(z,cx,cy){const SK=[['#6cb0e8','#d8ecf8'],['#7aa8d8','#e0eef8'],['#4a4880','#f0a070'],['#6aaee8','#d8ecf8'],['#7a98c8','#e4e8f0']][z],g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,SK[0]);g.addColorStop(1,SK[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 const oy=Math.round(-cy*.3);
 for(let i=0;i<4;i++){const x=((hs(i+9)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60;cloud(x,14+hs(i+3)*30+oy,z===2?'#f8c8b0':'#fff',z===2?'#a0604a':'#7a9ac0',hs(i+7)<.4?1.3:1)}
 if(z===0){rowHouses(cx,.3,40,['#b8b8c0','#a8a8b4','#c8c0b8'],31)}
 if(z===1){const o=cx*.15;X.fillStyle='#5a9a4a';for(let x=0;x<VW;x+=4){const h=70+Math.sin((x+o)*.01)*16;R_(x,VH-h-30+oy,4,h+60,'#5a9a4a')}R_(0,VH-120+oy,VW,6,'#8a8070');rowHouses(cx,.35,28,['#e8e0d0','#c8a880','#d8c0a0'],17)}
 if(z===2){rowHouses(cx,.5,24,['#7a5a6a','#8a6a5a','#6a5a7a','#9a7a6a'],23);for(let i=0;i<10;i++){const x=((i*47-cx*.5)%(VW+40)+VW+40)%(VW+40)-20;R_(x,VH-24-30-hs(i)*30,3,3,'#ffe080')}}
 if(z===3){rowHouses(cx,.3,50,['#d8c8a8','#c8b8a0','#e0d0b8'],41);R_(0,VH-50,VW,50,'#4a7a8a');for(let i=0;i<24;i++)R_(((hs(i)*VW*2-cx*.3)%VW+VW)%VW,VH-44+hs(i+1)*34,8,1,'#9ac0c8')}
 if(z===4){rowHouses(cx,.4,24,['#c8a888','#b89878','#d8b898'],51)}}
