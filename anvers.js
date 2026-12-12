/* Fritkot Fury · Niveau 6 Anvers */
/* --- sprites Anvers --- */
SP.dock=[0,1].map(f=>mk(18,24,p=>{const o=3,sk='#e8b890',V='#f08a20';
 if(f){p(o+1,17,2,5,'#2a3a5a');p(o+7,17,2,5,'#2a3a5a')}else{p(o+3,17,2,5,'#2a3a5a');p(o+6,17,2,5,'#2a3a5a')}p(o+1,22,4,2,'#3a2a1a');p(o+6,22,4,2,'#3a2a1a');
 p(o+2,9,7,8,'#3a4a6a');p(o+2,9,2,8,V);p(o+7,9,2,8,V);p(o+2,13,7,1,'#e8e8a0');p(o+1,10,1,5,'#3a4a6a');
 p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+6,7,2,1,'#8a4a3a');p(o+2,1,8,2,'#ffd23f');p(o+3,0,6,1,'#ffd23f');p(o+2,3,8,1,'#c8a020');
 p(o+8,10,3,3,'#3a4a6a');p(o+10,12,2,2,sk)}));
SP.diam=[0,1].map(f=>mk(18,24,p=>{const o=3,sk='#f0c8a0',W='#6a6a78';
 p(o+3,17,2,5,'#2a2a34');p(o+6,17,2,5,'#2a2a34');p(o+2,22,3,2,'#111');p(o+6,22,3,2,'#111');
 p(o+2,9,7,8,'#e8e8f0');p(o+3,9,5,8,W);p(o+5,9,1,6,'#e8e8f0');p(o+4,11,1,1,'#c8a040');p(o+1,10,1,5,W);
 p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+6,7,2,1,'#8a4a3a');p(o+2,1,8,2,'#6a4a2a');p(o+2,3,1,2,'#6a4a2a');p(o+6,2,3,2,'#2a2a30');p(o+7,2,1,1,'#bff4ff');
 if(f){p(o+8,5,2,5,W);p(o+9,3,3,3,'#bff4ff');p(o+10,3,1,1,'#fff')}else{p(o+8,10,2,5,W);p(o+9,15,3,3,'#8a5a3a')}}));
SP.sing=[0,1].map(f=>mk(20,28,p=>{const o=3,sk='#f2c8a8',D='#2a9a6a',H=f?'#e0702a':'#f0c850';
 p(o+2,25,3,3,'#1a1a22');p(o+7,25,3,3,'#1a1a22');p(o+1,12,10,13,D);p(o,20,12,5,D);p(o+3,14,1,1,'#fff');p(o+7,17,1,1,'#fff');p(o+5,21,1,1,'#fff');
 p(o+3,4,6,7,sk);p(o+1,1,10,4,'#f0c850');p(o+1,4,2,8,'#f0c850');p(o+9,4,2,7,'#f0c850');p(o+7,6,1,1,'#222');
 if(f){p(o+6,8,2,2,'#8a2a3a');p(o+10,9,3,2,sk);p(o+12,6,2,3,'#2a2a30')}else{p(o+6,8,2,1,'#c03050');p(o+10,13,2,5,sk)}}));
SP.lw=[0,1].map(f=>mk(16,30,p=>{const sk='#f0c0a0',C='#8a3a2a';
 if(f){p(4,18,2,10,'#5a4a3a');p(10,18,2,10,'#5a4a3a');p(3,28,4,2,'#2a1a10');p(9,28,4,2,'#2a1a10')}else{p(6,18,2,10,'#5a4a3a');p(8,18,2,10,'#5a4a3a');p(5,28,4,2,'#2a1a10');p(8,28,4,2,'#2a1a10')}
 p(4,9,8,10,C);p(5,9,6,1,'#b85a3a');p(4,15,8,1,'#3a2410');p(7,15,2,1,'#e8c040');
 p(2,10,2,9,C);p(12,10,2,9,C);p(2,19,2,2,sk);p(12,19,2,2,sk);
 p(5,3,6,6,sk);p(7,7,4,1,'#6a1a1a');p(9,5,1,1,'#222');p(11,5,1,2,sk);p(6,4,1,1,'#222');
 p(4,1,8,2,'#2a6a3a');p(6,0,4,1,'#2a6a3a');p(11,0,3,1,'#ffd23f')}));
SP.hand=[0,1].map(f=>mk(16,12,p=>{const sk='#e8b088',D='#b87a58';
 p(3,3,9,6,sk);p(3,8,9,1,D);[2,5,8,11].forEach((x,i)=>p(x+(i===3?0:0),9,2,(i+f)%2?3:2,sk));p(12,2,3,3,sk);p(1,4,2,4,'#f4f0e8');p(1,5,2,1,'#d8d0c0');p(5,4,1,1,D);p(8,5,1,1,D)}));
SP.hnd=mk(12,12,p=>{const C='#d8a050',L='#f0c878',D='#a87030';p(3,5,6,6,C);p(3,1,1,4,C);p(5,0,1,5,C);p(7,1,1,4,C);p(9,3,1,3,C);p(1,6,2,2,C);p(4,6,3,2,L);p(3,10,6,1,D);p(5,1,1,1,L)});
SP.wafL=mk(13,10,p=>{p(1,0,11,10,'#d89a3a');p(0,1,13,8,'#d89a3a');for(let i=0;i<4;i++)p(i*3+2,1,1,8,'#a86a20');for(let j=0;j<3;j++)p(1,j*3+1,11,1,'#a86a20');[[2,2],[8,3],[5,6],[10,7],[3,8],[11,1]].forEach(([x,y])=>p(x,y,1,1,'#fff8e0'))});
SP.diamond=pol(mk(6,6,p=>{p(0,1,6,2,'#8ae0f8');p(1,0,4,1,'#dff8ff');p(1,3,4,1,'#5ac0e8');p(2,4,2,1,'#3aa0d0');p(1,1,1,1,'#fff')}));
SP.wave=mk(12,8,p=>{p(0,4,12,4,'#a89878');p(1,2,10,2,'#c8b8a0');p(3,0,6,2,'#e8dcc8');p(2,6,8,2,'#8a7a60')});
function antSp(f,m){const s=2;return mk(26*s,32*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,(y+2)*s,w*s,h*s,c);
 const sk='#e8b088',T1='#6a5a2a',T2='#4a3e1a',B='#5a3a1a';
 const lg=f===1?[[7,1],[13,-1]]:[[8,0],[12,0]];for(const [x] of lg){p(x,23,4,5,'#7a5a3a');p(x-1,27,5,3,'#3a2410')}
 p(1,13,3,8,T1);p(1,21,3,2,sk);
 p(4,12,16,12,T1);p(4,12,16,2,'#8a7a3a');p(4,22,16,2,T2);p(4,19,16,2,'#3a2410');p(11,19,2,2,'#c8a040');p(5,11,14,2,'#a89878');
 p(7,3,10,8,sk);p(6,1,12,3,B);p(6,3,2,5,B);p(14,5,1,1,m===2?'#ff2a2a':'#222');p(13,4,3,1,B);p(16,6,2,2,'#d89870');p(8,8,10,5,B);p(9,12,8,2,B);p(13,9,3,1,'#8a2a1a');
 if(m===1){if(f===2){p(19,3,3,9,T1);p(19,1,3,3,sk);p(21,-2,4,6,'#7a5a2a');p(22,-2,1,6,'#a87a4a')}else{p(19,13,3,8,T1);p(19,21,3,2,sk);p(20,20,3,8,'#7a5a2a');p(19,25,5,4,'#6a4a20');p(21,21,1,6,'#a87a4a')}}
 else{if(f===2){p(19,5,3,8,T1);p(19,3,3,2,'#f4f0e8')}else{p(19,13,3,6,T1);p(19,19,3,2,'#f4f0e8')}p(9,5,3,1,B)}})}
SP.champ=[0,1].map(f=>pol(mk(34,26,p=>{const o=6,A='#a8b0bc',D='#6a7280',L='#dde4ee';
 p(o+3,19,3,5,D);p(o+6,19,3,5,D);p(o+2,24,4,2,'#3a3a44');p(o+6,24,4,2,'#3a3a44');
 p(o+1,10,9,9,A);p(o+2,10,7,1,L);p(o+2,11,7,7,'#2a5aa8');p(o+4,12,3,5,'#ffd23f');
 p(o+2,2,7,8,A);p(o+2,2,7,1,L);p(o+3,6,6,1,'#1a1a1a');p(o+3,0,2,2,'#e0302a');p(o+1,0,2,3,'#e0302a');p(o+1,3,1,2,'#c02020');
 p(o-4,10,5,9,'#ffd23f');p(o-3,11,3,7,'#2a2a2a');p(o-2,13,1,3,'#ffd23f');
 if(f){p(o+9,13,19,2,'#c8a868');p(o+26,13,2,2,L);p(o+27,13,1,1,'#fff');p(o+10,12,3,4,L)}else{p(o+10,12,2,3,A);p(o+11,0,2,15,'#c8a868');p(o+11,0,2,2,L)}})));
SP.ant=[1,2].map(m=>[0,1,2].map(f=>pol(antSp(f,m))));
['dock','diam','sing','lw','hand'].forEach(k=>SP[k]=SP[k].map(c=>pol(c)));SP.hnd=pol(SP.hnd);SP.wafL=pol(SP.wafL);SP.wave=pol(SP.wave);

SP.clk=mk(7,7,p=>{p(1,0,5,7,'#fff');p(0,1,7,5,'#fff');p(3,1,1,3,'#222');p(3,3,2,1,'#222')});
SP.sun=mk(9,9,p=>{p(2,2,5,5,'#ffd23f');p(4,0,1,9,'#ffb020');p(0,4,9,1,'#ffb020');p(3,3,3,3,'#fff1a0')});

const SONG_AN=mkSong(160,"F4 A4 C5 F5 E5 C5 D5 . A#4 D5 F5 D5 C5 A4 G4 . A4 C5 F5 A5 G5 F5 E5 F5 D5 A#4 G4 E4 F4 . . .","F2 . C3 . F2 . C3 . A#2 . F3 . C3 . G2 . F2 . C3 . D3 . A2 . A#2 . C3 . F2 . C3 .");
const SONG_DR=mkSong(180,"D5 D5 A4 D5 F5 E5 D5 A4 A#4 . A4 . G4 F4 E4 . D5 D5 A4 D5 A5 G5 F5 E5 F5 . E5 . D5 . . .","D2 . D3 . D2 . D3 . A#1 . A#2 . A1 . A2 . D2 . D3 . F2 . F3 . A1 . A2 . D2 . . .");
function buildA(set,G,S,Pl,E,ST,I,SG,FL,PD){
 // 1 · Het Steen et les quais
 G(0,28,9);G(37,72,9);deco.push({k:'town',x:2*T,s:'town6'});deco.push({k:'steen',x:43*T,w:14*T});S(46,8,8,2,9);Pl(48,5,4,9);
 movers.push({k:'barge',x:28*T+2,y:GY+2,w:56,h:6,a:28*T+2,b:37*T-58,v:28,dx:0,dy:0});
 ST(0,3,7,6,8,'crate');I('a2',49.5,5*T-16);I('waf',63,GY-30);I('a1',40,GY-30);
 E('dock',18,10,{x0:12*T,x1:26*T});E('gull',26,3,{fly:1});E('gull',42,2,{fly:1});E('pig',58,4,{fly:1});E('ctrl',64,10,{x0:58*T,x1:70*T,g:0});
 SG(4,'n1');SG(40,'n2');FL(1);
 // 2 · le port
 G(72,90,9);G(99,104,9);G(111,142,9);S(77,8,4,2,19);S(81,6,4,4,19);S(100,8,3,2,19);S(114,8,4,2,19);S(118,6,4,4,19);S(122,8,4,2,19);
 movers.push({k:'barge',x:90*T+2,y:GY+2,w:56,h:6,a:90*T+2,b:99*T-58,v:30,dx:0,dy:0});
 movers.push({sw:1,k:'hook',cx:107.5*T,y0:8*T,amp:34,sp:1.3,ph:0,x:0,y:8*T,w:32,h:6,dx:0,dy:0});
 ST(1,73,76,5,10,'spec');I('a2',83,6*T-16);I('waf',120,6*T-20);I('a1',134,GY-30);
 E('dock',88,10,{x0:85*T,x1:89*T});E('dock',132,10,{x0:126*T,x1:141*T,gt:'Amai !'});E('gull',95,3,{fly:1});E('gull',108,2,{fly:1});E('pig',126,4,{fly:1});
 SG(74,'n3');FL(72);
 // 3 · quartier diamantaire
 G(142,214,2);deco.push({k:'fritkot',x:146*T,y:GY});I('fri',149.5,GY-34);ST(1,142,145,5,10,'spec');
 deco.push({k:'diamshop',x:155*T});deco.push({k:'diamshop',x:175*T});deco.push({k:'stage',x:166*T});E('sing',168,10);
 deco.push({k:'terrace',x:183*T,w:8*T});I('bier',187,GY-40);Pl(152,7,3,8);I('a1',153,7*T-16);ST(2,192,196,3,12,'choco');
 E('diam',159,10,{gt:'Dikke nek !'});E('diam',179,10);E('ctrl',162,10,{x0:151*T,x1:165*T,g:1});E('pig',172,5,{fly:1});
 E('lw',206,10,{st:'wait',x0:196*T,x1:213*T,sc:1.9});
 SG(143,'n4');SG(164,'n5');FL(143);
 // 4 · Grote Markt
 G(214,302,2);deco.push({k:'stadhuis',x:226*T,w:13*T});S(254,8,3,2,9);deco.push({k:'brabo',x:254*T});
 deco.push({k:'terrace',x:284*T,w:8*T});I('bier',288,GY-40);Pl(222,7,3,8);Pl(264,7,3,8);
 ST(0,216,219,5,8,'crate');ST(2,270,274,3,12,'choco');I('a2',223,7*T-16);I('waf',255,8*T-20);I('a1',265,7*T-16);
 E('diam',233,10);E('dock',246,10,{x0:240*T,x1:252*T});E('pig',236,4,{fly:1});E('diam',268,10);E('ctrl',277,10,{x0:262*T,x1:282*T,g:0});E('gull',258,2,{fly:1});E('pig',294,4,{fly:1});
 SG(216,'n6');SG(250,'n7');SG(296,'n8');FL(215);FL(259);
 // 5 · bord de l'Escaut (arène)
 G(302,LW,9);FL(301,10,1);ST(0,305,308,6,4,'crate');
}
/* ---------- Boss 6 : Druon Antigoon ---------- */
function startAnt(){bossOn=1;arena=1;camX=AX;ents.forEach(e=>{if(!e.dead&&e.x>AX-60)e.dead=1});const b={x:AX+VW+10,y:GY-52,w:34,h:52,hp:BHP6,max:BHP6,st:'intro',t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,insT:3,giftT:5,thr:0,dcd:0};boss=b;
 items.push({k:'a1',x:AX+40,y:GY-16,taken:0,mt:0,ar:1},{k:'a2',x:AX+80,y:GY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),3.8);state='cut';cutT=3.8;P.vx=0;shots=[];eshots=[];playSong(SONG_DR);sfx.roar();shake=.4}
function updAnt(dt){const b=boss;if(!b)return;const bm0=R().bm,bm=bm0*(b.ph===2?1.12:1),aL=AX+4,aR=AX+VW-4;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;b.insT-=dt;if(b.sayT>0)b.sayT-=dt;if(b.thr>0)b.thr-=dt;b.an+=dt*(Math.abs(b.vx)>1?6:2);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};const idle=d=>{b.st='idle';b.t=d/bm;b.vx=0};
 const grav=()=>{if(b.y<GY-b.h||b.vy<0){b.vy+=950*dt;b.y+=b.vy*dt;if(b.y>=GY-b.h){b.y=GY-b.h;b.vy=0;return 1}}return 0};
 if(b.st==='intro'){if(b.x>aR-b.w-40){b.vx=-50;b.x+=b.vx*dt;if(Math.random()<dt*2)shake=Math.max(shake,.12)}else b.vx=0;if(state==='play')idle(.8);return}
 if(b.st==='wait'){grav();b.vx=0;return}
 if(b.st==='flee'){b.vx=80;b.dir=1;b.x+=b.vx*dt;grav();winT+=dt;if(winT>2.8&&state==='play')victory();return}
 b.giftT-=dt;if(ammo[0]+ammo[1]+ammo[2]<4)b.giftT=Math.min(b.giftT,1.5);if(b.giftT<=0&&state==='play'){b.giftT=rnd(4,5.5);if(items.filter(i=>i.ar&&!i.taken).length<3){const x=rnd(aL+12,aR-60);items.push({k:Math.random()<.6?'a1':'a2',x,y:GY-16,taken:0,mt:0,ar:1});puff(x+6,GY-6,['#ffd23f','#fff'],10,60);tone(880,.08,'square',.04)}}
 const ins=()=>{if(b.insT<=0&&b.sayT<=0&&Math.random()<.6){const L=tk('insults');say(b,L[Math.floor(Math.random()*L.length)],1.4);b.insT=rnd(4.5,6.5)}};
 switch(b.st){
 case 'idle':face();b.t-=dt;if(b.t<=0&&state==='play'){const r=Math.random();if(r<.4){b.st='throw';b.shots=b.ph===2?3:2;b.t=.4}else if(r<.75){b.st='wind';b.t=.8/bm;face();tone(160,.5,'square',.04,120)}else{b.st='walk';b.t=1.6;face()}}break;
 case 'throw':face();b.t-=dt;if(b.t<=0){if(b.shots>0){b.thr=.4;const sx=b.dir>0?b.x+b.w:b.x-6,sy=b.y+6,tx=P.x+P.w/2+rnd(-24,24),ty=P.y+8,Tt=rnd(.85,1.1),g=480;eshots.push({k:4,x:sx,y:sy,w:6,h:6,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});b.shots--;b.t=.5/bm;tone(220,.1,'square',.05,-80);ins()}else idle(1)}break;
 case 'wind':b.t-=dt;if(b.t<=0){shake=.5;puff(b.x+b.w/2,GY-2,['#c8b8a0','#8a7a60'],14,90);tone(70,.35,'sawtooth',.1,-30);noise(.2,.12);const v=(115+(b.ph===2?25:0))*bm;for(const sd of [-1,1])eshots.push({k:12,x:b.x+b.w/2-5+sd*20,y:GY-8,w:10,h:8,g:0,vx:sd*v,vy:0});if(b.ph===2)b.w2=.45;ins();idle(.85)}break;
 case 'walk':b.t-=dt;b.vx=b.dir*42*bm;b.x+=b.vx*dt;if(Math.random()<dt*1.5)shake=Math.max(shake,.08);if(b.t<=0||b.x<=aL||b.x+b.w>=aR||Math.abs(P.x+P.w/2-b.x-b.w/2)<20)idle(.7);break;
 case 'dodge':if(grav()){shake=.25;idle(.5)}break;
 case 'rage':b.t-=dt;if(Math.random()<.5)shake=Math.max(shake,.1);if(b.t<=0)idle(.8);break}
 if(b.w2>0){b.w2-=dt;if(b.w2<=0){shake=.35;tone(70,.25,'sawtooth',.08,-30);const v=125*bm;for(const sd of [-1,1])eshots.push({k:12,x:b.x+b.w/2-5+sd*20,y:GY-8,w:10,h:8,g:0,vx:sd*v,vy:0})}}
 b.dcd-=dt;if((b.st==='idle'||b.st==='walk')&&b.dcd<=0&&b.y>=GY-b.h&&shots.some(s=>Math.sign((b.x+b.w/2)-s.x)===Math.sign(s.vx)&&Math.abs((b.x+b.w/2)-s.x)<100&&s.y>b.y)){b.dcd=.8;if(Math.random()<.35+.3*(bm0-.68)/.72+(b.ph===2?.1:0)){b.vx=0;b.st='dodge';b.vy=-320;b.y-=1;sfx.jump()}}
 if(b.st!=='dodge')grav();
 b.x=Math.max(aL,Math.min(aR-b.w,b.x));
 if(state==='play'&&ov2(P,{x:b.x+5,y:b.y+8,w:b.w-10,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}
function spireA(x,b,s,c){R_(x,b-110*s,24*s,110*s,c);for(let k=0;k<5;k++)R_(x+(k*2)*s,b-110*s-(k+1)*10*s,(24-k*4)*s,10*s,c);R_(x+11*s,b-190*s,2*s,30*s,c)}
function bgA(z,cx,cy){const SK=[['#78b4e0','#dcecf6'],['#8ab0d0','#e0e8f0'],['#7aa4cc','#dde6ee'],['#6cb0e8','#d8ecf8'],['#4a4880','#f0a070']][z],g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,SK[0]);g.addColorStop(1,SK[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 const oy=Math.round(-cy*.3);
 for(let i=0;i<4;i++){const x=((hs(i+21)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60;cloud(x,14+hs(i+3)*30+oy,z===4?'#f8c8b0':'#fff',z===4?'#a0604a':'#7a9ac0',hs(i+7)<.4?1.3:1)}
 const water=h=>{R_(0,VH-h,VW,h,'#3a6a7a');for(let i=0;i<24;i++)R_(((hs(i)*VW*2-cx*.3)%VW+VW)%VW,VH-h+4+hs(i+1)*(h-8),8,1,'#9ac0c8')};
 if(z===0){spireA(Math.round(VW*.7-(cx-ZB[0])*.05),VH-40+oy,.8,'#9aa4b4');rowHouses(cx,.3,44,['#d8c8a8','#c8a888','#e0d0b0','#b89878'],61);water(44)}
 if(z===1){for(let i=-1;i<5;i++){const x=Math.round(i*130-((cx*.3)%130)),c=i%2?'#c83a2a':'#e8a020';R_(x,VH-150+oy,5,120,c);R_(x-40,VH-150+oy,110,4,c);R_(x+58,VH-146+oy,12,10,c);R_(x+40,VH-146+oy,1,36,'#3a3a40')}
  for(let i=-1;i<9;i++){const x=Math.round(i*60-((cx*.45)%60)),h=14+((hs(i+Math.floor(cx*.45/60))*3)|0)*12;R_(x,VH-40-h,56,h,['#8a5a50','#4a6a8a','#5a7a5a','#a8885a'][(i+8+Math.floor(cx*.45/60))%4])}water(40)}
 if(z===2){for(let i=-1;i<6;i++){const x=Math.round(i*90-((cx*.25)%90)),h=70+hs(i+Math.floor(cx*.25/90))*40;R_(x,VH-30-h,60,h,'#8a96a8');for(let r=0;r<h-10;r+=10)for(let q=0;q<4;q++)R_(x+6+q*13,VH-24-h+r,8,5,'#b8d0e0')}rowHouses(cx,.5,24,['#a8a098','#9a9aa0','#b8aca0','#8e94a0'],71)}
 if(z===3){spireA(Math.round(VW*.3-(cx-ZB[3])*.08),VH-30+oy,1.1,'#9aa4b4');rowHouses(cx,.45,24,['#e8d8b0','#d8c098','#c8a878','#e0c8a0','#d0b090'],81)}
 if(z===4){disc(VW*.75,VH-60+oy,13,'#ffb860');disc(VW*.75,VH-60+oy,10,'#ffe0a0');R_(VW*.15,VH-80+oy,40,40,'#5a5468');for(let k=0;k<6;k++)R_(VW*.15-1+k*7,VH-84+oy,4,4,'#5a5468');water(46)}}
