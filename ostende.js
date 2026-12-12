/* Fritkot Fury · Niveau 3 Ostende */
/* --- sprites Ostende --- */
SP.crab=[0,1].map(f=>mk(16,10,p=>{const C='#e0502a',D='#9a2a14',L='#ff8a5a';p(3,4,10,4,C);p(4,3,8,1,C);p(5,4,4,1,L);p(5,2,1,2,D);p(10,2,1,2,D);p(5,1,1,1,'#111');p(10,1,1,1,'#111');
 if(f){p(0,0,3,3,C);p(13,0,3,3,C);p(0,0,1,1,D);p(15,0,1,1,D)}else{p(0,3,3,3,C);p(13,3,3,3,C);p(1,3,1,1,D);p(14,3,1,1,D)}p(2,6,1,1,C);p(13,6,1,1,C);
 [3,5,10,12].forEach((x,i)=>p(x+((i+f)%2),8,1,2,D))}));
SP.cuis=[0,1].map(f=>mk(30,22,p=>{const R='#e0302a',Y='#ffd23f';p(2,0,26,2,Y);for(let i=0;i<26;i+=4)p(2+i,2,2,1,R);p(4,2,1,10,'#888');p(25,2,1,10,'#888');
 p(1,12,28,5,R);p(1,12,28,1,'#ff7a6a');p(3,17,24,1,'#7a1a14');p(8,7,6,5,'#2a6aa8');p(9,4,4,3,'#f0c8a0');p(9,3,4,1,'#5a3a22');p(12,5,1,1,'#222');p(16,7,6,5,'#3aa060');p(17,4,4,3,'#e8b890');p(17,3,4,1,'#c8a040');p(20,5,1,1,'#222');
 for(const wx of [5,22]){p(wx-1,17,6,5,'#1a1a1a');p(wx,18,4,3,'#666');p(wx+1+(f?1:0),19,1,1,'#ddd')}}));
SP.mask=[0,1].map(f=>mk(18,26,p=>{const o=3;p(o+3,19,2,5,'#2a2a6a');p(o+6,19,2,5,'#2a2a6a');p(o+2,24,3,2,'#111');p(o+6,24,3,2,'#111');
 p(o+1,11,9,8,'#7a3aa8');p(o+1,11,9,1,'#ffd23f');p(o+3,13,1,1,'#ffd23f');p(o+6,15,1,1,'#ffd23f');p(o+8,12,1,1,'#ffd23f');p(o,12,1,6,'#5a2a88');p(o+10,12,1,6,'#5a2a88');
 p(o+1,1,10,10,'#b8d878');p(o+1,1,10,1,'#e03a8a');p(o+2,0,8,1,'#e03a8a');p(o+2,3,3,2,'#fff');p(o+7,3,3,2,'#fff');p(o+3,4,1,1,'#111');p(o+8,4,1,1,'#111');p(o+5,4,2,4,'#e86a5a');p(o+11,5,2,2,'#e86a5a');
 p(o+3,8,6,2,'#3a1a1a');p(o+4,8,1,1,'#fff');p(o+7,8,1,1,'#fff');if(f){p(o-1,0,2,3,'#ffd23f');p(o+11,0,2,3,'#3ac0e0')}else{p(o,0,2,2,'#3ac0e0');p(o+10,0,2,2,'#ffd23f')}}));
SP.queen=[0,1].map(f=>mk(30,18,p=>{const W='#f6f6f6',G='#9aa4ad';p(2,9,5,3,'#dcdcdc');p(6,8,14,6,W);p(18,5,6,6,W);p(24,7,4,2,'#f0c020');p(27,8,1,1,'#d03030');p(21,6,1,1,'#222');p(20,4,1,1,'#222');
 p(18,1,6,3,'#ffd23f');p(18,0,1,1,'#ffd23f');p(20,0,1,1,'#ffd23f');p(23,0,1,1,'#ffd23f');p(19,2,1,1,'#e0302a');p(22,2,1,1,'#3a6ad0');
 if(f){p(6,1,6,7,G);p(12,2,5,6,G);p(6,1,3,1,'#222')}else{p(6,12,6,5,G);p(12,12,5,4,G);p(6,16,3,1,'#222')}p(12,14,1,3,'#f0c020');p(15,14,1,3,'#f0c020')}));
function heapSp(m){const s=2;return mk(36*s,26*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,y*s,w*s,h*s,c);
 const sh=(x,y)=>{p(x+1,y,4,1,'#0e1424');p(x,y+1,6,3,'#1e2a44');p(x+1,y+4,4,1,'#0e1424');p(x+1,y+1,2,1,'#5a7aaa');p(x+4,y+2,1,2,'#121a30')};
 [[2,18],[8,19],[14,19],[20,19],[26,19],[30,18],[5,14],[11,14],[19,14],[25,14],[29,13],[8,10],[14,9],[22,10],[27,9],[11,5],[19,5],[16,2]].forEach(([x,y])=>sh(x,y));
 p(0,23,36,3,'#c8b078');p(3,21,2,3,'#2a8a3a');p(31,20,2,4,'#2a8a3a');p(17,16,1,4,'#2a8a3a');
 const E=m===2?'#ff2a2a':'#111';p(12,0,1,4,'#2a3a5a');p(22,0,1,4,'#2a3a5a');p(10,-1+1,4,3,'#fff');p(20,0,4,3,'#fff');p(11,1,2,1,E);p(21,1,2,1,E);
 if(m===0){p(9,14,18,8,'#0e1424');p(10,15,16,6,'#24345a');p(10,18,16,1,'#0e1424');p(11,15,4,1,'#6a8aba')}
 else{p(8,9,20,4,'#24345a');p(9,10,6,1,'#6a8aba');p(9,13,18,6,'#f0a040');p(11,14,14,4,'#e06a3a');p(13,15,10,2,'#ff9aa0');for(let i=0;i<6;i++)p(10+i*3,13,1,1,'#fff');p(8,19,20,3,'#24345a');p(9,19,18,1,'#0e1424')}})}
SP.heap=[0,1,2].map(m=>pol(heapSp(m)));
SP.poop=pol(mk(6,6,p=>{p(1,0,3,2,'#fff');p(0,2,6,3,'#f4f4ec');p(1,5,4,1,'#d8d8c8');p(2,1,1,1,'#c8c8b8');p(1,3,1,1,'#7a7a6a')}));
SP.shell=pol(mk(7,6,p=>{p(1,0,5,6,'#1e2a44');p(0,1,7,4,'#1e2a44');p(2,1,2,1,'#6a8aba');p(3,3,3,1,'#0e1424')}));
['crab','cuis','mask','queen'].forEach(k=>SP[k]=SP[k].map(c=>pol(c)));
const SONG_O=mkSong(168,"D5 . A4 D5 F5 . E5 D5 C5 . A4 C5 E5 . D5 C5 A#4 . G4 A#4 D5 . C5 A#4 A4 . F4 A4 D5 . . .","D3 . A2 . D3 . A2 . C3 . G2 . C3 . A2 . A#2 . F2 . A#2 . G2 . A2 . E2 . D3 . . .");
const SONG_M=mkSong(184,"A4 A4 C5 A4 D5 C5 A4 G4 A4 A4 C5 A4 E5 D5 C5 . F5 E5 D5 C5 D5 C5 A4 G4 A4 . E4 . A4 . . .","A2 . A2 E3 A2 . A2 E3 F2 . F2 C3 G2 . G2 D3 A2 . A2 E3 A2 . A2 E3 E2 . E2 B2 A2 . . .");
function buildO(set,G,S,Pl,E,ST,I,SG,FL,PD){
 // 1 · gare + port de pêche
 G(0,27,11);G(30,44,11);G(47,56,11);G(63,70,11);deco.push({k:'town',x:3*T,s:'town3'});E('spk',8,10);
 S(20,9,2,1,12);S(21,8,1,1,12);S(38,9,3,1,12);S(52,8,2,2,12);deco.push({k:'nets',x:11*T});deco.push({k:'nets',x:33*T});
 movers.push({k:'boat',x:57*T,y:GY+2,w:48,h:6,a:56*T+2,b:63*T-50,v:30,dx:0,dy:0});
 ST(0,3,7,6,8,'crate');I('waf',39,9*T-22);
 E('crab',16,10,{x0:12*T,x1:26*T});E('crab',36,10,{x0:31*T,x1:43*T});E('crab',50,10,{x0:47*T,x1:55*T});E('gull',24,3,{fly:1});E('gull',46,2,{fly:1});E('gull',60,3,{fly:1});E('pick',66,10,{x0:64*T,x1:69*T});
 SG(3,'o1');SG(14,'o2');FL(1);
 // 2 · marché aux poissons
 G(70,140,2);[76,92,110,126].forEach((x,i)=>{deco.push({k:'stall',x:x*T,v:i%2});Pl(x,7,4,8)});
 ST(3,82,86,6,6,'mussel');ST(3,118,122,6,7,'mussel');deco.push({k:'stall',x:100*T,v:2});Pl(100,7,4,8);I('fri',101.5,7*T-24);I('a3',93.5,7*T-16);
 E('crab',88,10,{x0:86*T,x1:96*T});E('crab',106,10,{x0:104*T,x1:116*T});E('ctrl',113,10,{x0:108*T,x1:117*T,g:0});E('gull',95,2,{fly:1});E('gull',125,3,{fly:1});E('pig',100,4,{fly:1});E('crab',134,10,{x0:128*T,x1:139*T});holes.push({x:98*T});
 SG(79,'o3');FL(71);
 // 3 · le trois-mâts
 G(140,146,11);Pl(146,9,4,6);S(150,8,52,4,16);deco.push({k:'ship',x:150*T,w:52*T});
 S(166,6,2,2,12);S(184,7,1,1,12);S(198,6,2,2,12);
 [160,176,192].forEach((m,i)=>{deco.push({k:'mast',x:m*T});Pl(m-5,6,2,6);Pl(m-3,4,7,6);Pl(m+3,2,2,6);Pl(m-3,0,7,6);Pl(m-1,-3,3,6);if(i<2)Pl(m+4,0,9,17)});
 I('bier',176,-3*T-28);I('a3',168,-16);I('waf',185,-20);I('a2',160,-3*T-16);
 E('crab',169,8,{x0:168*T,x1:174*T});E('crab',188,8,{x0:180*T,x1:196*T});E('gull',166,-2,{fly:1});E('gull',184,-3,{fly:1});E('gull',198,1,{fly:1});E('gull',172,4,{fly:1});
 G(205,215,11);SG(142,'o4');FL(141);
 // 4 · la digue
 G(215,300,13);movers.push({k:'tram',x:222*T,y:GY-30,w:96,h:6,a:222*T,b:252*T-96,v:42,dx:0,dy:0});
 E('cuis',232,10,{x0:224*T,x1:252*T});E('cuis',282,10,{x0:270*T,x1:298*T});ST(1,218,222,5,10,'spec');
 deco.push({k:'fritkot',x:242*T,y:GY});I('fri',245.5,GY-34);I('a3',236,GY-72);I('a1',246,GY-74);
 E('queen',264,4,{fly:1,st:'wait'});E('ctrl',256,10,{x0:253*T,x1:261*T,g:1});E('mask',272,10);
 deco.push({k:'terrace',x:284*T,w:8*T});I('bier',288,GY-40);E('pig',290,4,{fly:1});
 [226,250,266,298].forEach(x=>deco.push({k:'lamp',x:x*T,y:GY}));SG(217,'o5');SG(269,'o6');FL(216);
 // 5 · plage et brise-lames
 G(300,375,14);for(const [a,b] of [[312,317],[330,336],[352,357]]){for(let x=a;x<b;x++)set(x,10,0,0);pools.push({x:a*T,w:(b-a)*T})}
 S(310,9,9,1,15);S(329,9,8,1,15);
 for(const [tx,ty] of [[322,8],[342,7],[354,8]]){Pl(tx,ty,2,14);const c={tx,ty,w:2,t:0,gone:0,rt:0};crums.push(c);deco.push({k:'castle',x:tx*T,y:ty*T,c})}
 I('a3',322.5,7*T-16);I('a2',342.5,6*T-16);I('waf',354.5,7*T-20);I('a1',314,11*T-16);
 E('crab',306,10,{x0:303*T,x1:311*T});E('crab',326,10,{x0:319*T,x1:329*T});E('crab',346,10,{x0:338*T,x1:351*T});E('crab',366,10,{x0:358*T,x1:372*T});
 E('gull',320,3,{fly:1});E('gull',344,2,{fly:1});E('ctrl',361,10,{x0:358*T,x1:371*T,g:0});
 ST(3,303,307,6,6,'mussel');ST(0,362,366,6,8,'crate');SG(302,'o7');SG(319,'o8');SG(339,'o9');FL(301);
 // 6 · arène marée basse
 G(375,LW,14);FL(372,10,1);ST(0,377,380,6,4,'crate');ST(3,380,383,6,5,'mussel');
}
/* ---------- Boss 3 : le tas de moules ---------- */
function tideX(b){const aL=AX+4,aR=AX+VW-4,W=aR-aL,v=.5-.5*Math.cos(b.tideT*Math.PI*2/13);return aR-W*.2-W*.36*v}
function startHeap(){bossOn=1;arena=1;camX=AX;const aL=AX+4,b={x:AX+VW-80,y:GY+14,w:60,h:40,hp:BHP3,max:BHP3,st:'emerge',t:0,st_t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,open:0,tideT:0,giftT:3,sc:0,hi:0};boss=b;
 items.push({k:'a3',x:aL+40,y:GY-16,taken:0,mt:0,ar:1},{k:'a1',x:aL+80,y:GY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),3.6);state='cut';cutT=3.6;P.vx=0;shots=[];playSong(SONG_M);sfx.roar()}
function updHeap(dt){const b=boss;if(!b)return;const bm=R().bm,aL=AX+4;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;if(b.sayT>0)b.sayT-=dt;b.t+=dt;
 if(b.st==='emerge'){b.y=appr(b.y,GY-b.h,36*dt);if(b.t>.5&&Math.random()<dt*10)puff(b.x+rnd(0,b.w),GY-4,['#8ac8f0','#fff'],2,50);if(state==='play'){b.st='closed';b.st_t=1}return}
 if(b.st==='wait')return;
 if(b.st==='flee'){b.y+=30*dt;b.x+=70*dt;winT+=dt;if(winT>2.6&&state==='play')victory();return}
 if(state==='play')b.tideT+=dt;const tx=tideX(b);b.x=appr(b.x,tx-10,50*dt);b.y=GY-b.h;
 const hi=b.tideT%13>4&&b.tideT%13<6.5;if(hi&&!b.hi&&state==='play')flo(P.x-30,P.y-16,t('tideW'),'#d8f0ff');b.hi=hi;
 if(state==='play'&&P.x+P.w>tx+8){if(P.inv<=0&&P.burn<=0)hurt(P.x+P.w+30);P.x=Math.min(P.x,tx+8-P.w)}
 b.giftT-=dt;if(b.giftT<=0&&state==='play'){b.giftT=rnd(4.5,6.5);if(items.filter(i=>i.ar&&!i.taken).length<3){const x=rnd(aL+12,Math.max(aL+20,tx-40));items.push({k:['a1','a2','a3','a3'][Math.floor(Math.random()*4)],x,y:GY-16,taken:0,mt:0,ar:1});puff(x+6,GY-6,['#8ac8f0','#fff'],10,60);noise(.3,.05)}}
 b.st_t-=dt;
 switch(b.st){
 case 'rage':b.open=0;if(Math.random()<.5)shake=Math.max(shake,.1);if(b.st_t<=0){b.st='closed';b.st_t=.4}break;
 case 'closed':b.open=0;if(b.st_t<=0&&state==='play'){b.st='open';b.st_t=b.ph===2?1.9:2.5;b.shots=b.ph===2?4:3;b.sc=.45;tone(300,.2,'triangle',.06,300)}break;
 case 'open':b.open=1;b.sc-=dt;if(b.sc<=0&&b.shots>0&&state==='play'){const sx=b.x+10,sy=b.y+18,tX=P.x+P.w/2+rnd(-26,26),tY=P.y+8,Tt=rnd(.7,1.05),g=460;
   eshots.push({k:5,x:sx,y:sy,w:7,h:6,g,vx:(tX-sx)/Tt,vy:(tY-sy-.5*g*Tt*Tt)/Tt});b.shots--;b.sc=.42/bm;tone(220,.1,'square',.05);if(b.sayT<=0&&Math.random()<.4){const L=tk('insults');say(b,L[Math.floor(Math.random()*L.length)],1.3)}}
  if(b.st_t<=0){b.st='closed';b.st_t=rnd(1.3,2)/bm*(b.ph===2?.8:1);tone(160,.15,'square',.06);if(b.ph===2)for(const d of [-1])eshots.push({k:5,x:b.x-4,y:GY-8,w:7,h:6,g:0,vx:d*125*bm,vy:0})}break}
 if(state==='play'&&ov2(P,{x:b.x+6,y:b.y+8,w:b.w-12,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}
function turbine(x,y,s){R_(x,y,1,30*s,'#e8eef4');const a=time*1.6+x;for(let k=0;k<3;k++){const an=a+k*2.094;for(let r=0;r<12*s;r+=1)R_(x+Math.cos(an)*r,y+Math.sin(an)*r,1,1,'#f4f8fc')}}
function bgO(z,cx,cy){const SK=[['#5ab4f0','#d8f0ff'],['#6cbcf0','#e0f4ff'],['#4aa8ec','#d0ecff'],['#58b0ee','#e4f4ff'],['#7ac4f4','#f0f8ff'],['#3a3070','#f0a060']][z],g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,SK[0]);g.addColorStop(1,SK[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 const oy=Math.round(-cy*.3);if(z===5){disc(VW*.7,VH-74+oy,14,'#ffb860');disc(VW*.7,VH-74+oy,11,'#ffe0a0')}else{disc(VW-44,26+oy,12,'#ffd040');disc(VW-44,26+oy,9,'#fff3b0')}
 for(let i=0;i<5;i++){const x=((hs(i)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60;cloud(x,14+hs(i+3)*30+oy,z===5?'#f8c0a0':'#fff',z===5?'#a0604a':'#6a9ac8',hs(i+7)<.4?1.4:1)}
 const hz=VH-62+oy;R_(0,hz,VW,VH-hz,z===5?'#4a5a8a':'#3a8ac0');for(let i=0;i<40;i++)R_(((hs(i)*VW*2-cx*.05)%VW+VW)%VW,hz+3+hs(i+1)*30,6,1,'#a8d8f0');
 for(let i=0;i<6;i++){const x=((i*90+40-cx*.04)%(VW+90)+VW+90)%(VW+90)-30;turbine(x,hz-20,.6)}
 if(z<=1){const lx=Math.round(VW*.8-cx*.05)%(VW+200);RO(lx,hz-50,10,50,'#f4f0e8');for(let k=0;k<5;k++)R_(lx,hz-46+k*10,10,4,'#e0302a');RO(lx-2,hz-58,14,8,'#2a2a30');R_(lx+2,hz-56,6,4,'#ffe880')}
 if(z===0||z===2){const o=cx*.4;for(let i=Math.floor(o/90)-1;i<=Math.floor((o+VW)/90)+1;i++){const x=i*90-o;RO(x,hz+14,50,10,hs(i)<.5?'#2a6ab0':'#c83a2a','#0e2440');R_(x+30,hz-14,1,28,'#6a4a2a');R_(x+8,hz+6,12,8,'#e8e0d0')}}
 if(z===0){const o=cx*.3;for(let i=Math.floor(o/320)-1;i<=Math.floor((o+VW)/320)+1;i++){const x=i*320-o+150;RO(x,VH-120,140,72,'#c8b090','#4a3a2a');for(let k=0;k<4;k++){RO(x+10+k*32,VH-104,20,34,'#e8d8a0','#4a3a2a')}RO(x+56,VH-150,28,30,'#c8b090','#4a3a2a');disc(x+70,VH-138,8,'#f4ecd8');R_(x+70,VH-143,1,5,'#222')}}
 if(z===1){const o=cx*.45;for(let i=Math.floor(o/110)-1;i<=Math.floor((o+VW)/110)+1;i++){const x=i*110-o;RO(x,VH-96,100,60,'#d8d0c0','#5a4a40');for(let k=0;k<10;k++)R_(x+k*10,VH-104,10,8,k%2?'#fff':'#2a6ab0');R_(x+40,VH-70,20,34,'#5a4a40')}}
 if(z===3){const o=cx*.35;for(let i=Math.floor(o/58)-1;i<=Math.floor((o+VW)/58)+1;i++){const x=i*58-o,h=80+Math.round(hs(i)*50),c=hs(i+2)<.5?'#ece6da':'#d8d0c4';RO(x,VH-30-h,52,h,c,'#6a6058');for(let r=0;r<h-10;r+=10){R_(x+2,VH-30-h+6+r,48,4,'#8ab0c8');R_(x,VH-30-h+10+r,52,1,'#6a6058')}}}
 if(z===4){const o=cx*.6;for(let i=Math.floor(o/40)-1;i<=Math.floor((o+VW)/40)+1;i++){const x=i*40-o;RO(x,VH-56,18,18,['#e0302a','#2a6ab0','#ffd23f','#3aa060'][Math.abs(i)%4],'#3a2a20');R_(x-1,VH-60,20,4,'#fff');R_(x+6,VH-48,6,10,'#3a2a20')}R_(0,VH-38,VW,38,'#e2c884')}
 if(z===5){R_(0,VH-40,VW,40,'#b09a6a');for(let i=0;i<20;i++)R_(hs(i)*VW,VH-36+hs(i+2)*30,8,1,'#d8c890')}}
