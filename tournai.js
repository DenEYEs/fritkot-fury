/* Fritkot Fury · Niveau 2 Tournai */
/* --- sprites Tournai --- */
SP.pick=[0,1].map(f=>mk(18,24,p=>{const o=3,H='#3e4a3a',H2='#262e24',sk='#e8b890',J='#2a2a44';
 if(f){p(o+1,17,2,5,J);p(o+7,17,2,5,J);p(o,22,3,2,'#e8e8e8');p(o+7,22,3,2,'#e8e8e8')}else{p(o+3,17,2,5,J);p(o+6,17,2,5,J);p(o+3,22,3,2,'#e8e8e8');p(o+6,22,3,2,'#e8e8e8')}
 p(o+2,9,7,8,H);p(o+2,9,7,1,H2);p(o+3,13,5,2,H2);p(o+1,10,1,5,H2);p(o+8,11,4,2,H);p(o+12,11,2,2,sk);p(o+13,10,1,1,sk);
 p(o+3,3,6,5,sk);p(o+2,1,8,3,H);p(o+2,3,1,6,H);p(o+9,2,1,3,H);p(o+3,4,7,2,'#141414');p(o+6,4,1,1,'#fff');p(o+8,4,1,1,'#fff');p(o+6,7,3,1,'#8a4a3a')}));
SP.tour=[0,1].map(f=>mk(18,24,p=>{const o=3,sk='#f2c8a8',S='#2aa0c0';
 p(o+3,17,2,5,sk);p(o+6,17,2,5,sk);p(o+2,22,3,1,'#8a5a30');p(o+6,22,3,1,'#8a5a30');p(o+2,23,4,1,'#5a3a20');p(o+6,23,4,1,'#5a3a20');
 p(o+2,14,7,4,'#c8a060');p(o+2,9,7,6,S);p(o+3,10,1,1,'#ffd23f');p(o+6,12,1,1,'#ff6a8a');p(o+4,13,1,1,'#fff');p(o+7,10,1,1,'#fff');p(o+4,10,3,2,'#333');p(o+5,10,1,1,'#9ad');
 p(o+1,10,1,4,S);p(o+1,14,1,1,sk);p(o+8,8,2,2,S);p(o+10,6,1,3,sk);p(o+11,1,1,6,'#777');p(o+10,0,4,3,'#222');if(f){p(o+13,0,2,2,'#fff');p(o+14,2,1,1,'#ffe080')}else p(o+12,1,1,1,'#6af');
 p(o+3,3,6,5,sk);p(o+5,4,5,1,'#111');p(o+6,7,2,1,'#c06050');p(o+1,2,10,1,'#f0e0a0');p(o+3,0,6,2,'#f0e0a0');p(o+3,1,6,1,'#e0302a')}));
SP.gsp=[0,1].map(f=>mk(16,12,p=>{const S='#8a8e96',D='#5a5e66',L='#b4b8c0';
 p(0,2,3,9,D);p(3,4,8,5,S);p(4,4,6,1,L);p(4,2,4,2,D);p(10,2,5,5,S);p(11,2,3,1,L);p(10,0,1,2,D);p(13,0,1,2,D);p(12,3,1,1,'#ffd23f');
 if(f){p(13,5,3,3,'#1a1a1a');p(14,5,1,1,'#f0f0e0')}else{p(13,6,3,1,D)}p(5,9,1,2,D);p(8,9,1,2,D)}));
SP.croon=[0,1].map(f=>mk(18,26,p=>{const o=3,sk='#f0c8a0',J='#7a1a2a',J2='#5a0f1c';
 p(o+3,19,2,5,'#1a1a22');p(o+6,19,2,5,'#1a1a22');p(o+2,24,3,2,'#111');p(o+6,24,3,2,'#111');
 p(o+2,11,7,8,J);p(o+2,17,7,2,J2);p(o+5,11,1,5,'#fff');p(o+4,11,1,2,'#fff');p(o+3,12,2,2,'#e0302a');p(o+3,14,1,1,'#2a8a2a');p(o+1,12,1,6,J2);
 p(o+4,10,3,1,sk);p(o+3,4,6,6,sk);p(o+2,2,7,3,'#2a1a10');p(o+6+(f?1:0),0,4,3,'#2a1a10');p(o+7,6,1,1,'#222');p(o+6,8,3,1,'#9a3a2a');
 const ay=f?6:8;p(o+8,11,2,3,J);p(o+9,ay,1,5,sk);p(o+9,ay-3,2,3,'#9a9aa4');p(o+10,ay-3,1,1,'#ddd')}));
SP.bat=[0,1,2].map(f=>mk(14,10,p=>{const B='#3a2a4a',D='#241830';if(f===2){p(4,0,6,3,D);p(5,3,4,6,B);p(3,2,2,6,D);p(9,2,2,6,D);p(5,7,1,1,'#ff4a4a');p(8,7,1,1,'#ff4a4a');p(6,9,2,1,B)}else{p(5,3,4,5,B);p(5,1,1,2,B);p(8,1,1,2,B);p(5,4,1,1,'#ff4a4a');p(8,4,1,1,'#ff4a4a');p(6,6,2,1,'#f0f0e0');if(f){p(0,1,5,3,D);p(9,1,5,3,D);p(0,1,1,1,B);p(13,1,1,1,B)}else{p(0,5,5,3,D);p(9,5,5,3,D);p(1,8,2,1,D);p(11,8,2,1,D)}}}));
SP.note=mk(5,7,p=>{p(3,0,2,1,'#ff6a8a');p(3,0,1,5,'#ff6a8a');p(0,4,3,3,'#ff6a8a');p(1,4,1,1,'#ffd0dc')});
SP.drop=mk(6,7,p=>{p(2,0,2,2,'#5ab0e8');p(1,2,4,2,'#5ab0e8');p(0,4,6,2,'#3a90d0');p(1,6,4,1,'#3a90d0');p(1,3,1,2,'#d0f0ff')});
SP.stone=mk(7,7,p=>{p(1,0,5,7,'#8a8a92');p(0,1,7,5,'#8a8a92');p(1,1,3,2,'#b4b4bc');p(4,4,2,2,'#5a5a62')});
function gargSp(f,m){const s=2;return mk(26*s,22*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,y*s,w*s,h*s,c);
 const st=m===0||m===3,S=st?'#8a8a90':m===2?'#6e6474':'#7a828c',D=st?'#5a5a60':m===2?'#3e3446':'#48505a',L=st?'#b0b0b6':'#a8b0ba';
 if(f===0&&!st){p(1,0,8,3,D);p(0,3,9,4,D);p(2,7,5,2,D);p(17,0,8,3,D);p(17,3,9,4,D);p(19,7,5,2,D);p(2,2,6,1,S);p(18,2,6,1,S);p(1,5,6,1,S);p(19,5,6,1,S)}
 else{p(0,7,9,3,D);p(1,10,7,3,D);p(3,13,4,2,D);p(17,7,9,3,D);p(18,10,7,3,D);p(19,13,4,2,D);p(1,9,6,1,S);p(19,9,6,1,S)}
 p(19,15,4,1,D);p(22,13,1,3,D);p(23,12,1,1,D);
 p(7,7,12,10,S);p(8,7,10,1,L);p(10,11,6,5,L);p(11,12,4,1,S);p(11,14,4,1,S);
 p(7,16,4,4,D);p(15,16,4,4,D);p(6,20,2,1,D);p(9,20,2,1,D);p(15,20,2,1,D);p(18,20,2,1,D);
 p(6,10,2,6,D);p(18,10,2,6,D);p(5,16,2,1,D);p(19,16,2,1,D);
 p(9,2,9,7,S);p(10,2,7,1,L);p(9,0,2,2,D);p(16,0,2,2,D);p(8,0,1,1,D);p(18,0,1,1,D);p(10,4,7,1,D);p(13,5,2,2,L);
 const E=m===0?'#3a3a40':m===2?'#ff2a2a':'#ffd23f';p(11,5,2,1,E);p(15,5,2,1,E);if(m===1||m===3){p(11,5,1,1,'#fff8c0');p(15,5,1,1,'#fff8c0')}
 p(11,7,6,2,'#2a1a1a');p(11,7,1,1,'#f0f0e0');p(13,7,1,1,'#f0f0e0');p(16,7,1,1,'#f0f0e0');p(12,8,1,1,'#f0f0e0');p(15,8,1,1,'#f0f0e0');
 if(st){p(12,9,1,3,'#3a3a40');p(13,11,2,1,'#3a3a40');p(9,4,1,2,'#3a3a40');p(16,14,1,2,'#3a3a40')}})}
['pick','tour','gsp','croon','bat'].forEach(k=>SP[k]=SP[k].map(c=>pol(c)));['note','drop','stone'].forEach(k=>SP[k]=pol(SP[k]));
SP.garg=[0,1,2,3].map(m=>[0,1].map(f=>pol(gargSp(f,m))));

const SONG_T=mkSong(152,"G4 B4 D5 B4 C5 E5 D5 . B4 D5 G5 F#5 E5 D5 B4 . A4 C5 E5 C5 D5 C5 A4 . B4 A4 G4 F#4 G4 . . .","G2 . D3 . C3 . G2 . G2 . D3 . C3 . E3 . A2 . A2 . D3 . D3 . G2 . D3 . G2 . G2 .");
const SONG_C=Object.assign(mkSong(132,"E5 . B4 . E5 G5 F#5 E5 D5 . A4 . D5 F#5 E5 D5 C5 . G4 . C5 E5 D5 C5 B4 . F#4 . B4 D#5 E5 .","E3 . . . B2 . . . D3 . . . A2 . . . C3 . . . G2 . . . B2 . . . E3 . . ."),{inst:'bell'});
function buildT(set,G,S,Pl,E,ST,I,SG,FL,PD){const c=i=>C0+1+i;
 // 1 · la gare
 G(0,78,10);Pl(13,9,3,6);Pl(45,9,3,6);Pl(24,7,4,8);Pl(56,7,4,8);S(34,9,2,1,9);S(66,8,2,2,9);
 ST(0,4,8,6,8,'crate');deco.push({k:'town',x:1*T,s:'town2'});deco.push({k:'board',x:19*T});deco.push({k:'board',x:50*T});deco.push({k:'waffle',x:61*T});I('waf',63,GY-34);
 E('spk',30,10);E('pick',22,10,{x0:18*T,x1:28*T});E('pick',40,10,{x0:37*T,x1:48*T});E('pick',70,10,{x0:62*T,x1:76*T});
 E('pig',36,5,{fly:1});E('pig',58,4,{fly:1});E('ctrl',52,10,{x0:48*T,x1:60*T,g:0,cd:3});holes.push({x:74*T});
 SG(3,'t1');SG(16,'t2');FL(1);ST(1,32,36,4,10,'spec');I('a2',57,7*T-16);
 // 2 · Escaut + Pont des Trous
 G(78,96,9);Pl(92,8,2,6);Pl(106,9,2,6);
 movers.push({k:'barge',x:96*T+2,y:GY+2,w:56,h:6,a:96*T+2,b:106*T-58,v:30,dx:0,dy:0});
 S(108,7,2,5,9);for(let x=110;x<134;x++)if(![114,115,121,122,128,129].includes(x))set(x,7,1,9);
 [112,118,125,131].forEach(x=>S(x,8,1,4,9));S(134,7,2,5,9);deco.push({k:'bridge',x:108*T,w:28*T,p:[109,112,118,125,131,134]});
 G(136,142,9);G(154,165,9);
 movers.push({k:'barge',x:146*T,y:GY+2,w:56,h:6,a:142*T+2,b:154*T-58,v:34,dx:0,dy:0});
 I('waf',125,7*T-24);I('bier',100,9*T-30);
 PD(82,84);PD(87,89);PD(138,140);PD(157,159);ST(1,158,163,5,10,'spec');
 E('gull',100,3,{fly:1});E('gull',117,2,{fly:1});E('gull',132,2,{fly:1});E('gull',148,3,{fly:1});E('pig',88,5,{fly:1});
 E('ctrl',124,7,{x0:123*T,x1:127*T-10,g:1});E('pick',139,10,{x0:136*T,x1:141*T});
 SG(80,'t3');SG(103,'t4');FL(80);ST(0,84,87,5,8,'crate');I('a1',117,7*T-16);I('a2',146,GY-40);
 // 3 · ruelles de la cathédrale
 G(165,250,2);G(198,208,2,9);Pl(178,7,4,8);Pl(214,7,3,8);Pl(232,7,4,8);
 [184,192,212,222,240].forEach(x=>holes.push({x:x*T,k:'pave',t:0,cd:0,pop:0}));
 E('tour',188,10);E('tour',218,10);E('tour',245,10);E('ctrl',203,9,{x0:199*T,x1:207*T-10,g:0});E('ctrl',228,10,{x0:224*T,x1:238*T,g:1});
 E('pig',182,5,{fly:1});E('pig',226,4,{fly:1});E('gspit',236,4,{fly:1,dir:-1});E('pick',172,10,{x0:168*T,x1:176*T});
 deco.push({k:'gwall',x:236*T,y:4*T});deco.push({k:'waffle',x:167*T});I('waf',169,GY-34);deco.push({k:'fritkot',x:200*T,y:9*T});I('fri',203.5,9*T-34);
 ST(0,193,197,5,8,'crate');[176,196,210,230,248].forEach(x=>deco.push({k:'lamp',x:x*T,y:x>=198&&x<208?9*T:GY}));
 SG(168,'t5');SG(185,'t6');FL(166);ST(2,240,244,3,12,'choco');I('a1',180,7*T-16);I('a2',234,7*T-16);
 // 4 · Grand-Place
 G(250,334,2);S(270,8,2,2,9);deco.push({k:'statue',x:270*T});deco.push({k:'terrace',x:278*T,w:8*T});I('bier',282,GY-40);
 deco.push({k:'stage',x:297*T});E('croon',299,10);Pl(258,7,3,8);Pl(290,7,3,8);
 [264,318].forEach(x=>holes.push({x:x*T,k:'pave',t:0,cd:0,pop:0}));
 E('tour',262,10);E('pick',294,10,{x0:289*T,x1:296*T});E('ctrl',308,10,{x0:304*T,x1:316*T,g:0});E('ctrl',324,10,{x0:320*T,x1:331*T,g:1});
 E('pig',276,5,{fly:1});E('pig',306,4,{fly:1});E('pig',318,5,{fly:1});E('tour',328,10);
 ST(2,312,316,3,12,'choco');deco.push({k:'facade',x:(C0-5)*T});
 SG(252,'t8');SG(290,'t7');FL(251);ST(0,256,260,5,8,'crate');I('a1',291,7*T-16);
 // 5 · montée dans la cathédrale
 G(C0,LW,9);S(C0,-RT,1,RT+8,9);S(C0+25,-RT,1,RT+10,9);S(c(0),-34,24,1,9);
 Pl(c(2),8,4,9);Pl(c(7),6,4,9);Pl(c(12),4,4,9);Pl(c(17),2,4,9);Pl(c(18),-1,6,9);
 Pl(c(13),-4,5,6);Pl(c(6),-7,5,6);
 movers.push({sw:1,k:'bell',cx:c(3)*T+8,y0:-10*T+8,amp:34,sp:1.5,ph:0,x:0,y:-10*T,w:30,h:6,dx:0,dy:0});
 Pl(c(0),-13,6,9);Pl(c(5),-16,5,6);
 movers.push({sw:1,k:'bell',cx:c(15)*T,y0:-19*T+8,amp:42,sp:1.8,ph:1,x:0,y:-19*T,w:30,h:6,dx:0,dy:0});
 Pl(c(17),-22,7,9);
 E('gspit',(C0+25)*T/T-.9,-6,{fly:1,dir:-1});E('gspit',(C0+25)*T/T-.9,-14,{fly:1,dir:-1});E('gspit',c(0),-10,{fly:1,dir:1});E('gspit',c(0),-20,{fly:1,dir:1});
 I('fri',c(21),-1*T-30);I('waf',c(7),-16*T-24);
 {const r=HEROES[hero].r,B=[[10,3],[4,-5],[18,-11],[10,-18]],B2=[[16,-2],[2,-9],[12,-14],[6,-20],[20,-17]];if(r>=1)B.concat(r===2?B2:[]).forEach(([i,row])=>E('bat',c(i),row,{fly:1,st:'hang'}))}
 FL(c(1),10);FL(c(22),-22,1);ST(1,c(7),c(11),5,8,'spec');ST(2,c(17),c(21),3,10,'choco');I('a1',c(14),-4*T-16);I('a2',c(1),-13*T-16);I('a1',c(21),-22*T-16);I('a2',c(22),-22*T-16);SG(c(4),'t9',10);
 // 6 · le clocher (arène)
 Pl(c(0),-24,24,9);Pl(c(1),-27,4,6);Pl(c(19),-27,4,6);ST(0,c(0)+.5,c(3),6,4,'crate',AGY);
}

/* ---------- Boss 2 : la gargouille ---------- */
function startGarg(){bossOn=1;arena=1;const b={x:(C0+13)*T-22,y:-27*T-34,w:44,h:34,hp:BHP2,max:BHP2,st:'stone',t:0,st_t:0,dir:1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,tx:0,ty:0,dcd:0,bell:{t:3.2,warn:0,ring:0}};boss=b;
 items.push({k:'a1',x:(C0+3)*T,y:AGY-16,taken:0,mt:0,ar:1},{k:'a2',x:(C0+22)*T,y:AGY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),3.8);state='cut';cutT=3.8;P.vx=0;shots=[];eshots=[];playSong(SONG_C);bellT(110,2.5,.2)}
function gPick(b){const aL=(C0+1)*T,aR=(C0+25)*T,px=P.x+P.w/2;let x;do{x=rnd(aL+8,aR-b.w-8)}while(Math.abs(x+b.w/2-px)<50&&Math.random()<.8);b.tx=x;b.ty=AGY-b.h-(Math.random()<.65?rnd(2,22):rnd(30,60))}
function updBell(dt){const b=boss,B=b.bell;if(B.ring>0)B.ring-=dt;if(state!=='play')return;B.t-=dt;const per=(b.ph===2?3.7:4.8)/Math.sqrt(R().bm);
 if(B.t<=1.1&&!B.warn){B.warn=1;tone(220,.9,'sine',.05,90)}
 if(B.t<=0){B.t=per;B.warn=0;B.ring=.7;shake=.5;bellT(73,3,.32);bellT(110,2,.12);for(let i=0;i<14;i++)puff((C0+1)*T+rnd(0,24*T),AGY-1,['#8a7a6a','#b4a48a'],1,50);
  const c=i=>(C0+1+i)*T,sp=[[c(0)+4,AGY-16],[c(22)+2,AGY-16],[c(2),-27*T-16],[c(20),-27*T-16]].filter(([x,y])=>!items.some(it=>!it.taken&&it.x===x&&it.y===y));
  if(items.filter(it=>it.ar&&!it.taken).length<3&&sp.length){const [x,y]=sp[Math.floor(Math.random()*sp.length)];items.push({k:Math.random()<.6?'a1':'a2',x,y,taken:0,mt:0,ar:1});puff(x+6,y+6,['#ffd23f','#fff'],10,60)}
  if(HEROES[hero].r>=1&&P.ground&&P.inv<=0&&P.burn<=0){hurt(null);if(state==='play'){P.vy=-200;P.ground=0}}}}
function updGarg(dt){const b=boss;if(!b)return;const bm=R().bm,aL=(C0+1)*T,aR=(C0+25)*T;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;if(b.sayT>0)b.sayT-=dt;b.t+=dt;b.an+=dt*(b.ph===2?13:9);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};
 if(b.st==='stone'){if(b.t>.3&&Math.random()<dt*(4+b.t*6))puff(b.x+rnd(4,b.w-4),b.y+rnd(4,b.h-4),['#9a9aa2','#6a6a72'],2,30);if(b.t>1.3&&!b.lit){b.lit=1;bellT(660,.8,.08);shake=.2}
  if(b.t>2.5&&b.y>-27*T-44)b.y-=30*dt;if(state==='play'){b.st='fly';b.st_t=.8;gPick(b)}return}
 if(b.st==='wait')return;
 if(b.st==='flee'){b.y-=95*dt;b.x+=40*dt;winT+=dt;if(winT>2.6&&state==='play')victory();return}
 updBell(dt);b.st_t-=dt;b.dcd-=dt;const sp=(b.ph===2?100:72)*bm;
 const mv=(k=1)=>{b.x=appr(b.x,b.tx,sp*k*dt);b.y=appr(b.y,b.ty+Math.sin(b.t*3)*5,sp*.8*k*dt)};
 switch(b.st){
 case 'rage':if(Math.random()<.5)shake=Math.max(shake,.1);if(b.st_t<=0){b.st='fly';b.st_t=.5;gPick(b)}break;
 case 'fly':mv();face();if(b.st_t<=0&&state==='play'){const r=Math.random();
   if(r<.45){b.st='spit';b.shots=b.ph===2?5:3;b.st_t=.35}else if(r<.65){b.st='drop';b.shots=b.ph===2?4:3;b.st_t=2.4}else if(b.ph===2&&r<.9){b.st='swoop';b.st_t=.55;face();const px=P.x+P.w/2-b.w/2,py=P.y-8,d=Math.hypot(px-b.x,py-b.y)||1;b.vx=(px-b.x)/d*200*bm;b.vy=(py-b.y)/d*200*bm;sfx.roar()}else{b.st='fly';b.st_t=rnd(.8,1.4)/bm;gPick(b)}}break;
 case 'spit':mv(.4);face();if(b.st_t<=0){if(b.shots>0){const sx=b.x+b.w/2+b.dir*14-3,sy=b.y+16,tx=P.x+P.w/2+rnd(-24,24),ty=P.y+10,Tt=rnd(.7,1),g=420;
    eshots.push({k:3,x:sx,y:sy,w:6,h:6,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});b.shots--;b.st_t=.34/bm;tone(260,.18,'triangle',.06,-120)}else{b.st='fly';b.st_t=1.2/bm;gPick(b)}}break;
 case 'drop':b.tx=Math.max(aL,Math.min(aR-b.w,P.x+P.w/2-b.w/2));b.ty=AGY-150+8;mv(1.5);if(Math.abs(b.x-b.tx)<14&&b.y<AGY-112&&b.st_t<2.6){b.cdd=(b.cdd||0)-dt;if(b.cdd<=0&&b.shots>0){eshots.push({k:4,x:b.x+b.w/2-3,y:b.y+b.h-4,w:7,h:7,g:620,vx:0,vy:20});b.shots--;b.cdd=.32/bm;tone(140,.1,'square',.05)}}
   if(b.shots<=0||b.st_t<=0){b.st='fly';b.st_t=1/bm;gPick(b)}break;
 case 'swoop':b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y+b.h>AGY-2){b.y=AGY-2-b.h;b.vy=0}if(b.st_t<=0){b.st='fly';b.st_t=.9/bm;gPick(b)}break}
 if(b.st!=='swoop'&&b.dcd<=0&&b.y+b.h>AGY-80&&shots.some(s=>Math.abs((s.x+3)-(b.x+b.w/2))<b.w/2+60&&Math.sign((b.x+b.w/2)-s.x)===Math.sign(s.vx)&&s.y>b.y-4&&s.y<b.y+b.h)){b.dcd=.8;if(Math.random()<.35+.3*(bm-.68)/.72+(b.ph===2?.1:0)){b.ty=Math.max(AGY-140,b.y-56);b.y-=6;b.st='fly';b.st_t=.5;sfx.jump()}}
 b.x=Math.max(aL,Math.min(aR-b.w,b.x));b.y=Math.max(AGY-146,Math.min(AGY-2-b.h,b.y));
 if(state==='play'&&ov2(P,{x:b.x+6,y:b.y+6,w:b.w-12,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}

const SKYT=[['#7c8ca4','#d0d8e2'],['#5e6e82','#aeb8c6'],['#8aa4c0','#e2eaf2'],['#4fa8ec','#cdeeff'],['#141020','#2e2236'],['#2a2858','#f08a4a']];
function spire(x,b,w,h,sh,c){R_(x,b-h,w,h,c);for(let k=0;k<sh;k+=2){const ww=Math.max(1,w*(1-k/sh));R_(x+(w-ww)/2,b-h-k-2,ww,2,c)}}
function cath5(x,b,s,c,hl){R_(x,b-30*s,150*s,30*s,c);for(let k=0;k<14;k++)R_(x+(2+k*10)*s,b-24*s,3*s,10*s,hl);R_(x+150*s,b-24*s,30*s,24*s,c);disc(x+180*s,b-12*s,12*s,c);
 [[40,12,66,26],[56,11,60,24],[70,18,82,30],[90,11,60,24],[103,12,66,26]].forEach(([a,w,h,sh])=>{spire(x+a*s,b,w*s,h*s,sh*s,c);R_(x+(a+w/2-1)*s,b-(h-10)*s,2*s,6*s,hl)})}
function belfry(x,b,s,c,hl,dk){spire(x,b,26*s,86*s,0,c);R_(x+20*s,b-86*s,6*s,86*s,dk);RO(x-3*s,b-100*s,32*s,16*s,c,dk);for(const a of [-4,24])spire(x+a*s,b-100*s,6*s,8*s,12*s,dk);spire(x+8*s,b-100*s,10*s,6*s,30*s,c);
 disc(x+13*s,b-70*s,5*s,'#f4ecd8');R_(x+13*s,b-73*s,1,3*s,'#222');R_(x+13*s,b-70*s,3*s,1,'#222');for(let k=0;k<3;k++)R_(x+(5+k*7)*s,b-94*s,3*s,7*s,hl)}
function bgT(z,cx,cy){const s=SKYT[z],g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,s[0]);g.addColorStop(1,s[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 if(z===3){disc(VW-44,28,12,'#ffd040');disc(VW-44,28,9,'#fff3b0')}
 if(z<4)for(let i=0;i<5;i++){const x=((hs(i)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60,y=16+hs(i+3)*34,gr=z===1;cloud(x,y,gr?'#98a2ae':'#fff',gr?'#56606c':'#6a8aa8',hs(i+7)<.4?1.4:1)}
 if(z===0){const o=cx*.25;for(let i=Math.floor(o/300)-1;i<=Math.floor((o+VW)/300)+1;i++){const x=i*300-o;RO(x,VH-120,220,96,'#a8584a','#4a2420');for(let k=0;k<3;k++){const wx=x+20+k*68;RO(wx,VH-100,44,56,'#e8d8a0','#4a2420');for(let j=0;j<6;j++)R_(wx+3+j*7,VH-100,1,56,'#8a6a40');R_(wx,VH-80,44,1,'#8a6a40');for(let j=0;j<6;j++)R_(wx+j*3,VH-106+j,44-j*6,1,'#a8584a')}
   RO(x+95,VH-160,30,40,'#a8584a','#4a2420');disc(x+110,VH-146,9,'#f4ecd8');R_(x+110,VH-152,1,6,'#222');R_(x+110,VH-146,5,1,'#222');for(let k=0;k<8;k+=2)R_(x+93+k*2,VH-162-k,34-k*4,2,'#5a3a3a')}
  const o2=cx*.6;R_(0,VH-116,VW,6,'#2a4a3a');R_(0,VH-110,VW,2,'#a8c8d0');for(let i=Math.floor(o2/64)-1;i<=Math.floor((o2+VW)/64)+1;i++){const x=i*64-o2;R_(x,VH-110,3,90,'#2a4a3a');R_(x-3,VH-108,9,3,'#2a4a3a')}
  for(let i=Math.floor(o2/118)-1;i<=Math.floor((o2+VW)/118)+1;i++){const x=i*118-o2+20;RO(x,VH-62,110,36,'#c8ccd0','#2a2e34');R_(x,VH-44,110,4,'#2a5aa8');for(let k=0;k<6;k++)R_(x+6+k*17,VH-58,11,9,'#2a3440');RO(x+48,VH-56,10,26,'#e8c020','#2a2e34');R_(x+10,VH-26,12,4,'#222');R_(x+88,VH-26,12,4,'#222')}
  R_(0,VH-24,VW,24,'#4a4a4a');R_(0,VH-26,VW,2,'#8a8a8a')}
 if(z===1){cath5(Math.round(VW*.5-(cx-ZB[1])*.06),VH-58,.8,'#7a8496','#8a94a6');rowHouses(cx,.25,44,['#7a8494','#6e7888','#848c9a'],3);R_(0,VH-44,VW,44,'#55606a');R_(0,VH-44,VW,2,'#3a424a')}
 if(z===2){cath5(Math.round(VW*.45-(cx-ZB[2])*.15),VH-32,1.25,'#5e6878','#7a8496');rowHouses(cx,.5,24,['#9a9488','#8a8a8e','#b0a48a','#7e8694'],7)}
 if(z===3){belfry(Math.round(VW*.4-(cx-ZB[3])*.2+40),VH-26,1.15,'#8a8070','#a89a84','#5a5246');cath5(Math.round(VW*.9-(cx-ZB[3])*.1),VH-40,.6,'#9aa4b4','#aab4c4');rowHouses(cx,.5,24,['#e8d0a0','#c8a080','#d0b8c8','#b8c8a0','#e0b090'],11)}
 if(z>=4){for(let i=0;i<4;i++){const x=((i*110-cx*.3)%(VW+110)+VW+110)%(VW+110)-40;R_(x,0,16,VH,'#241c30');R_(x+2,0,3,VH,'#30283e')}}}
function cathBack(cx,cy){const x0=(C0+1)*T,x1=(C0+25)*T;if(cx+VW<x0||cx>x1)return;const yT=Math.max(cy-4,-34*T),yB=Math.min(cy+VH+4,GY);if(yB<=yT)return;
 const yC=Math.max(yT,AGY);if(yC<yB){R_(x0,yC,x1-x0,yB-yC,'#3a3448');for(let y=Math.floor(yC/16)*16;y<yB;y+=16){R_(x0,y,x1-x0,1,'#2c2638');for(let x=x0+((y/16)&1)*16;x<x1;x+=32)R_(x,y,1,16,'#2c2638')}
  for(const px of [x0+2*T,x1-3*T]){R_(px,yC,18,yB-yC,'#4a4258');R_(px+2,yC,3,yB-yC,'#5e5470');R_(px+15,yC,3,yB-yC,'#2c2638')}
  for(let r=6;r>-24;r-=9){const wy=r*T-60,wx=(C0+13)*T-14;if(wy+70<yC||wy>yB)continue;RO(wx,wy,28,60,'#1a1424','#1a1424');const cols=['#3a6ad0','#d03a4a','#e0b030','#3aa060'];for(let j=0;j<6;j++)for(let q=0;q<2;q++)R_(wx+3+q*12,wy+8+j*8,10,7,cols[(j+q+r)&3]);for(let k=0;k<7;k++)R_(wx+k*2,wy-k*2-2,28-k*4,2,'#1a1424');
   X.globalAlpha=.08;X.fillStyle='#ffe8b0';X.beginPath();X.moveTo(wx,wy+60);X.lineTo(wx+28,wy+60);X.lineTo(wx+60,wy+150);X.lineTo(wx-30,wy+150);X.fill();X.globalAlpha=1}}
 if(yT<AGY){const yE=Math.min(yB,AGY);R_(x0,yT,x1-x0,yE-yT,'#3a2618');for(let x=x0;x<x1;x+=12)R_(x,yT,1,yE-yT,'#2a1a10');
  for(const lx of [x0+3*T,x1-8*T]){const ly=AGY-128;const g=X.createLinearGradient(0,ly,0,ly+70);g.addColorStop(0,'#3a3068');g.addColorStop(1,'#f0904a');X.fillStyle=g;X.fillRect(lx,ly,5*T,70);for(let k=0;k<70;k+=7){R_(lx,ly+k,5*T,3,'#4a3020');R_(lx,ly+k+3,5*T,1,'#6a4a30')}RO(lx-3,ly-3,5*T+6,3,'#5a3a22');RO(lx-3,ly+70,5*T+6,3,'#5a3a22')}
  R_(x0,AGY-150+4,x1-x0,8,'#5a3a22');R_(x0,AGY-150+4,x1-x0,2,'#7a5a3a');R_(x0,AGY-60,x1-x0,6,'#4a3020');for(const bx of [x0+T,x1-2*T])R_(bx,AGY-146,6,146,'#4a3020');
  spr(SP.gsp[0],(C0+20)*T,-27*T-12,0);spr(SP.gsp[0],(C0+21)*T+6,-27*T-12,1);RO((C0+22)*T+4,-27*T-22,8,22,'#8a8a90','#3a3a40');disc((C0+22)*T+8,-27*T-25,4,'#8a8a90')}}
function drawBellArena(b){const px=(C0+13)*T,py=AGY-150+12,B=b&&b.bell;let ang=0;if(B&&b.st!=='wait'&&b.st!=='flee'){if(B.warn)ang=Math.sin(time*16)*.38*Math.min(1,1-B.t/1.1);if(B.ring>0)ang=Math.sin(B.ring*26)*.22*B.ring}
 X.save();X.translate(px,py);X.rotate(ang);R_(-16,-4,32,6,'#5a3a22');R_(-2,2,4,4,'#3a2414');for(let k=0;k<40;k++){const w=Math.round(20+k*.75+(k>34?6:0));R_(-w/2,6+k,w,1,k>36?'#8a5a20':'#b07a30');R_(-w/2,6+k,3,1,'#e8b060');R_(w/2-4,6+k,4,1,'#6a4418')}R_(-4,46,8,5,'#3a2a1a');X.restore();
 if(B&&B.warn&&((time*8)|0)%2&&state==='play')txt('!',px-3,py+18,'#ff3a2a','left','#000');
 if(B&&B.ring>0){const r=(.7-B.ring)*420;X.globalAlpha=Math.min(1,B.ring*2);R_(px-r,AGY-3,6,3,'#ffe0a0');R_(px+r-6,AGY-3,6,3,'#ffe0a0');R_(px-r*.6,AGY-5,4,2,'#fff4d0');R_(px+r*.6-4,AGY-5,4,2,'#fff4d0');X.globalAlpha=1}}

