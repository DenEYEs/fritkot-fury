/* Fritkot Fury · Niveau 8 Bruxelles : sprites, musiques, parcours, décor, boss Ministre-formateur */
/* --- sprites Bruxelles --- */
SP.euro=[0,1].map(f=>pol(mk(20,24,p=>{const o=3,sk='#f0c8a8',C='#1e2a4a';
 if(f){p(o,17,2,5,C);p(o+8,17,2,5,C);p(o-1,22,4,2,'#111');p(o+8,22,4,2,'#111')}else{p(o+3,17,2,5,C);p(o+6,17,2,5,C);p(o+2,22,3,2,'#111');p(o+6,22,3,2,'#111')}
 p(o+2,9,7,8,C);p(o+4,9,3,6,'#fff');p(o+5,10,1,5,'#c83a2a');p(o+1,10,1,6,C);
 p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+6,7,2,1,'#9a5a4a');p(o+2,1,8,2,'#6a5a4a');p(o+2,3,1,2,'#6a5a4a');p(o+8,4,1,3,'#2a2a30');
 p(o+8,11,3,3,C);p(o+9,14,6,5,'#5a3a1e');p(o+11,13,2,1,'#c8a040')})));
SP.deal=[0,1].map(f=>pol(mk(18,24,p=>{const o=3,H='#3a3a44',D='#24242c';
 p(o+3,17,2,5,'#1a1a22');p(o+6,17,2,5,'#1a1a22');p(o+2,22,3,2,'#e8e8e8');p(o+6,22,3,2,'#e8e8e8');
 p(o+2,9,7,8,H);p(o+3,13,5,2,D);p(o+1,10,1,6,H);
 p(o+2,2,8,7,H);p(o+3,1,6,1,H);p(o+4,4,5,4,D);p(o+5,5,4,1,'#111');p(o+6,5,1,1,'#5a8ab8');
 if(f){p(o+8,6,3,4,H);p(o+10,3,4,4,'#e8e0c0');p(o+11,4,2,1,'#c83a2a')}else{p(o+8,10,2,5,H)}})));
SP.broc=[0,1].map(f=>pol(mk(18,24,p=>{const o=3,sk='#f0c0a0',C='#6a5a3a';
 p(o+3,17,2,5,'#3a3a44');p(o+6,17,2,5,'#3a3a44');p(o+2,22,3,2,'#2a1a10');p(o+6,22,3,2,'#2a1a10');
 p(o+2,9,7,8,C);p(o+3,11,5,6,'#a8906a');p(o+1,10,1,5,C);
 p(o+3,3,6,6,sk);p(o+7,5,1,1,'#222');p(o+5,7,4,1,'#b8b8b8');p(o+2,1,8,2,'#3a4a3a');p(o+7,2,4,1,'#3a4a3a');
 if(f){p(o+8,5,2,5,C);p(o+9,1,4,5,'#4a7ab0');p(o+10,0,2,1,'#4a7ab0')}else{p(o+8,10,2,5,C);p(o+9,15,2,2,sk)}})));
SP.chef=[0,1].map(f=>pol(mk(22,26,p=>{const o=4,sk='#e8b890',V='#f08a20';
 p(o+3,19,3,5,'#3a4a6a');p(o+7,19,3,5,'#3a4a6a');p(o+2,24,4,2,'#3a2a1a');p(o+7,24,4,2,'#3a2a1a');
 p(o+1,10,11,10,'#3a4a6a');p(o+1,10,3,10,V);p(o+9,10,3,10,V);p(o+1,15,11,1,'#e8e8a0');p(o,11,1,7,V);
 p(o+3,3,7,7,sk);p(o+8,5,1,1,'#222');p(o+5,8,4,1,'#6a3a2a');p(o+4,7,5,1,'#8a6a5a');p(o+2,1,9,3,'#f4f4f0');p(o+3,0,7,1,'#f4f4f0');
 if(f){p(o+12,4,2,8,V);p(o+12,0,8,6,'#e8f0f8');p(o+13,1,6,1,'#3a5aa8');p(o+13,3,5,1,'#3a5aa8')}else{p(o+12,11,2,7,V);p(o+12,18,2,2,sk)}})));
SP.zinn=[0,1].map(f=>pol(mk(16,12,p=>{const C='#c8a878',D='#8a6a48';p(2,4,10,5,C);p(11,1,4,5,C);p(13,2,1,1,'#222');p(15,3,1,1,'#3a2a2a');p(10,0,2,3,D);p(0,f?2:4,3,2,C);
 p(3,9,2,3,D);p(9,9,2,3,D);p(4,4,3,1,D);p(7,6,2,1,'#e8d8b8');if(f)p(14,5,2,1,'#c83a3a')})));
SP.statu=mk(10,16,p=>{const B='#8a7a5a',L='#b8a878';p(3,0,4,4,B);p(4,1,1,1,L);p(3,4,4,6,B);p(4,5,2,4,L);p(3,10,2,6,B);p(5,10,2,6,B)});
SP.wafB=pol(mk(14,10,p=>{p(0,0,14,10,'#e8b860');for(let i=0;i<5;i++)p(i*3+1,0,1,10,'#b88030');for(let j=0;j<3;j++)p(0,j*3+1,14,1,'#b88030');p(1,0,12,1,'#fff8f0');p(3,2,2,1,'#fff');p(9,5,2,1,'#fff')}));
SP.sachet=pol(mk(7,7,p=>{p(1,1,5,6,'#e8e0c0');p(2,0,3,1,'#c8c0a0');p(2,3,3,1,'#c83a2a');p(1,5,5,1,'#d8d0b0')}));
SP.junk=pol(mk(7,7,p=>{p(2,0,3,1,'#4a7ab0');p(1,1,5,5,'#4a7ab0');p(2,2,1,3,'#8ab0e0');p(2,6,3,1,'#2a4a80')}));
SP.conet=pol(mk(8,9,p=>{p(3,0,2,2,'#f47a20');p(2,2,4,3,'#f47a20');p(2,4,4,1,'#fff');p(1,5,6,2,'#f47a20');p(0,7,8,2,'#3a3a3a')}));
SP.memo=pol(mk(8,8,p=>{p(0,0,8,8,'#f8f4e8');p(1,2,6,1,'#7a7a8a');p(1,4,5,1,'#7a7a8a');p(1,6,4,1,'#7a7a8a');p(6,0,2,2,'#d8d0c0')}));
function minSp(f,m){const s=2;return mk(22*s,30*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,(y+2)*s,w*s,h*s,c);
 const sk=m===2?'#f0a090':'#f0c8a8',C='#2a2a3a',C2='#3a3a4e';
 const lg=f===1?[[6,1],[12,-1]]:[[7,0],[11,0]];for(const [x] of lg){p(x,20,3,6,C);p(x-1,26,5,2,'#111')}
 p(4,10,14,11,C);p(5,10,3,9,C2);p(9,10,4,5,'#fff');p(10,10,2,8,'#c8202a');p(4,19,14,2,'#1a1a28');
 p(6,2,10,8,sk);p(6,1,10,2,'#8a8a92');p(6,2,1,3,'#8a8a92');p(13,4,1,1,m===2?'#c82020':'#222');p(10,4,1,1,m===2?'#c82020':'#222');p(10,7,5,1,'#fff');p(10,8,5,1,'#8a2a2a');p(15,5,2,2,sk);
 if(f===2){p(17,3,3,8,C);p(17,0,5,4,'#f8f4e8');p(18,1,3,1,'#7a7a8a')}else{p(17,11,3,8,C);p(17,19,3,2,sk);p(16,20,5,4,'#c8a040')}
 p(1,11,3,8,C);p(1,19,3,2,sk)})}
SP.min=[1,2].map(m=>[0,1,2].map(f=>pol(minSp(f,m))));
/* --- musiques --- */
const SONG_BX=mkSong(164,"G4 C5 E5 G5 F5 E5 D5 . E5 F5 G5 A5 G5 F5 E5 . F5 E5 D5 C5 D5 E5 F5 D5 E5 D5 C5 B4 C5 . . .","C3 . G2 . C3 . G2 . F2 . C3 . G2 . D3 . F2 . C3 . G2 . D3 . A2 . G2 . C3 . G2 .");
const SONG_MI=mkSong(184,"E5 G5 E5 C5 D5 E5 F5 D5 E5 . C5 . G4 A4 B4 . C5 E5 G5 C6 B5 A5 G5 F5 E5 . D5 . C5 . . .","C2 . C3 . A1 . A2 . F1 . F2 . G1 . G2 . C2 . C3 . A1 . A2 . G1 . G2 . C2 . . .");
/* --- parcours --- */
function buildB(set,G,S,Pl,E,ST,I,SG,FL,PD){const r=HEROES[hero].r;
 // 1 · le Ring
 G(0,85,10);deco.push({k:'town',x:2*T,s:'town8'});deco.push({k:'gantry',x:20*T});deco.push({k:'gantry',x:62*T});
 [[12,1],[19,1],[24,0],[33,1],[46,0],[55,1],[68,0],[77,1],[82,1]].forEach(([x,lo],i)=>{const row=lo?8:7,h=lo?2:3;S(x,row,4,h,22);if(i%2===0||r>=1)E('drv',x+1,row,{fly:1,cd:rnd(0,2)});deco.push({k:'car',x:x*T,y:row*T,w:4*T,h:h*T,c:['#c83a2a','#2a6ab0','#e8e8e8','#3a8a4a','#e8a020'][i%5]})});
 [17,30,51,73].forEach(x=>E('cone',x,10));deco.push({k:'devi',x:29*T});deco.push({k:'devi',x:60*T});
 ST(0,3,7,6,8,'crate');I('a1',25,7*T-16);I('waf',56,8*T-20);I('a2',69,7*T-16);
 E('ctrl',40,10,{x0:37*T+2,x1:45*T,g:0,gt:'Ket !'});E('pig',44,4,{fly:1});E('ctrl',63,10,{x0:59*T,x1:67*T,g:1});E('pig',80,4,{fly:1});
 SG(4,'b1');SG(42,'b2');FL(1);FL(43);
 // 2 · le Heysel (molécule géante)
 G(85,100,1);G(114,124,1);G(140,150,1);G(160,170,1);deco.push({k:'mol',x:118*T});
 [[101,8],[105,7],[109,8],[125,8],[129,7],[133,7],[137,8],[151,8],[155,7]].forEach(([x,row])=>{deco.push({k:'sph',x:x*T,y:row*T});Pl(x,row,3,23)});
 ST(1,86,90,5,10,'spec');I('a1',106,7*T-16);I('a2',130,7*T-16);I('fri',145,GY-34);
 E('pig',107,2,{fly:1});E('gull',132,2,{fly:1});E('ctrl',118,10,{x0:114*T,x1:123*T,g:0,gt:'Peï !'});E('pig',158,3,{fly:1});E('ctrl',165,10,{x0:160*T,x1:169*T,g:1});
 SG(87,'b3');FL(86);
 // 3 · quartier européen
 G(170,255,2);Pl(186,7,4,8);Pl(214,7,4,8);Pl(238,7,4,8);
 [[180,0],[196,1],[206,0],[222,1],[232,0],[246,1]].concat(r>=1?[[201,1],[228,0]]:[]).concat(r===2?[[190,0],[242,1]]:[]).forEach(([x,d],i)=>E('euro',x,10,{x0:(x-9)*T,x1:(x+9)*T,dir:d?1:-1,gt:i%3===0?t('euroY'):''}));
 ST(2,172,176,3,12,'choco');I('a1',187,7*T-16);I('waf',215,7*T-20);I('a2',239,7*T-16);E('pig',225,4,{fly:1});
 SG(171,'b4');SG(200,'b5');FL(171);FL(213);
 // 4 · gare du Midi + chantier du métro 3
 G(255,340,9);deco.push({k:'neon',x:262*T});deco.push({k:'neon',x:300*T});deco.push({k:'tag',x:290*T});deco.push({k:'tag',x:322*T});E('zinn',258,10);deco.push({k:'crane',x:276*T});deco.push({k:'crane',x:316*T});
 S(268,8,2,2,9);S(272,6,2,4,9);E('chef',284,10,{st:'wait',x0:274*T,x1:292*T});
 ST(1,256,260,5,10,'spec');I('a1',272.5,6*T-16);I('bier',296,GY-30);
 [[298,0],[312,0],[326,0]].forEach(([x])=>E('deal',x,10));if(r>=1)E('deal',334,10);
 [[304,1],[318,0],[330,1]].concat(r===2?[[308,1]]:[]).forEach(([x])=>E('pick',x,10,{x0:(x-4)*T,x1:(x+5)*T,gt:x===318?'Ket !':''}));
 I('a2',314,GY-30);SG(256,'b6');SG(294,'b7');FL(256);FL(295);
 // 5 · Marolles / place du Jeu de Balle
 G(340,425,2);[350,366,382].forEach((x,i)=>{deco.push({k:'brocS',x:x*T,v:i%2+3});Pl(x,7,4,8)});
 [[356,0],[374,1],[392,0],[410,1]].forEach(([x])=>E('broc',x,10));E('jean',396,10);
 deco.push({k:'terrace',x:400*T,w:8*T});I('bier',404,GY-40);I('waf',367,7*T-20);I('a1',351,7*T-16);ST(2,342,346,3,12,'choco');ST(0,386,390,5,8,'crate');
 E('ctrl',362,10,{x0:358*T,x1:365*T,g:0,gt:'Non, peut-être !'});E('pig',388,4,{fly:1});E('ctrl',418,10,{x0:412*T,x1:424*T,g:1,gt:'Peï !'});
 SG(341,'b8');SG(398,'b9');FL(341);FL(397);
 // 6 · Grand-Place (arène)
 G(425,LW,2);FL(426,10,1);ST(0,431,434,6,4,'crate');
}
/* --- décor --- */
function scaff(x,b,w,h,c){for(let i=0;i<=w;i+=16)R_(x+i,b-h,2,h,c);for(let j=0;j<=h;j+=14)R_(x,b-j,w+2,2,c);for(let i=0;i<w;i+=16)if(((i/16)|0)%2===0){X.strokeStyle=c;X.lineWidth=1;X.beginPath();X.moveTo(x+i,b);X.lineTo(x+i+16,b-14);X.stroke()}}
function moleculeBG(x,y,s,c){const P_=[[0,0],[-40,30],[40,30],[-26,-36],[26,-36],[0,70]];X.strokeStyle=c;X.lineWidth=5*s;X.beginPath();for(const [a,b] of P_.slice(1)){X.moveTo(x,y);X.lineTo(x+a*s,y+b*s)}X.stroke();for(const [a,b] of P_){disc(x+a*s,y+b*s,13*s,c);disc(x+a*s-4*s,y+b*s-4*s,4*s,'#ffffff60')}}
function bgB(z,cx,cy){const SK=[['#3a9ae8','#c8ecff'],['#5aa8e0','#d8ecf8'],['#8aa0b8','#d0d8e0'],['#2a2440','#4a405a'],['#4a5468','#8a909c'],['#14141e','#3a3a4e']][z],g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,SK[0]);g.addColorStop(1,SK[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 const oy=Math.round(-cy*.3);
 if(z!==3)for(let i=0;i<4;i++){const x=((hs(i+41)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60;cloud(x,14+hs(i+3)*30+oy,['#fff','#fff','#e0e4ea','#fff','#8a8e9a','#4a4a58'][z],['#7a8aa0','#7a8aa0','#8a92a0','#7a8aa0','#4a4e5a','#22222c'][z],z>=4?1.8:hs(i+7)<.4?1.3:1)}
 {const dk=z===3||z===5,cc=dk?'#2a2438':['#d8a030','#d8a030','#b89040','','#a88a48'][z];for(let i=-1;i<4;i++){const x=Math.round(i*260+90-((cx*.12)%260));craneBG(x,VH-22,120+hs(i+Math.floor(cx*.12/260)+5)*40,cc,hs(i+Math.floor(cx*.12/260))<.5)}}
 const sc=(f,base,c)=>{for(let i=-1;i<4;i++){const x=Math.round(i*190-((cx*f)%190));scaff(x,VH-base,64,60+((hs(i+Math.floor(cx*f/190))*3)|0)*14,c)}};
 if(z===0){rowHouses(cx,.25,40,['#a8a8b0','#b8b0a8','#9aa0a8'],111);sc(.35,40,'#7a8088');for(let i=0;i<14;i++){const x=((i*44-cx*.6)%(VW+44)+VW+44)%(VW+44)-22;RO(x,VH-46,28,10,['#c83a2a','#2a6ab0','#e8e8e8','#3a3a44'][i%4]);R_(x+6,VH-50,14,4,'#5a7a9a')}R_(0,VH-36,VW,36,'#5a5a60')}
 if(z===1){moleculeBG(Math.round(VW*.6-(cx-ZB[1])*.06),VH-120+oy,1.1,'#b8c0cc');for(let i=-1;i<12;i++){const x=Math.round(i*40-((cx*.4)%40));disc(x+20,VH-40,16,'#3a8a3a');R_(x+19,VH-30,3,10,'#5a3a22')}R_(0,VH-26,VW,26,'#4a9a4a')}
 if(z===2){const bx=Math.round(VW*.55-(cx-ZB[2])*.08),by=VH-30+oy;X.fillStyle='#9ab4c8';for(const a of [-.5,.5]){X.save();X.translate(bx,by-50);X.rotate(a);X.fillRect(-80,-12,160,24);X.restore()}RO(bx-18,by-110,36,80,'#a8c0d4');for(let k=0;k<8;k++)R_(bx-16,by-104+k*10,32,2,'#7a94a8');
  for(let i=-1;i<5;i++){const x=Math.round(i*120-((cx*.3)%120)),h=70+hs(i+Math.floor(cx*.3/120))*40;R_(x,VH-24-h,50,h,'#7a9ab0');for(let r=0;r<h-8;r+=8)R_(x+4,VH-20-h+r,42,3,'#b8d4e8')}sc(.3,24,'#6a7a88');R_(0,VH-24,VW,24,'#6a7080')}
 if(z===3){for(let i=-1;i<4;i++){const x=Math.round(i*160-((cx*.2)%160));R_(x,VH-120,4,100,'#3a3048');R_(x-30,VH-120,90,4,'#3a3048')}sc(.3,30,'#4a405a');R_(0,VH-30,VW,30,'#2a2434');
  for(let i=0;i<6;i++){const x=((i*80-cx*.5)%(VW+80)+VW+80)%(VW+80)-40;if(((time*3+i*7)|0)%7)R_(x,VH-80,30,3,i%2?'#c8f0ff':'#ff8ad8')}}
 if(z===4){const dx=Math.round(VW*.7-(cx-ZB[4])*.06);R_(dx-34,VH-90+oy,68,60,'#9a9080');disc(dx,VH-96+oy,30,'#a8a090');R_(dx-2,VH-140+oy,4,20,'#a8a090');scaff(dx-40,VH-30+oy,80,120,'#6a6458');rowHouses(cx,.45,24,['#b8604a','#a85a44','#c87a5a','#9a5a4a'],121)}
 if(z===5){if(flash>0){X.strokeStyle='#fff8d0';X.lineWidth=2;X.beginPath();let lx=VW*.7,ly=0;X.moveTo(lx,ly);while(ly<VH-90){lx+=rnd(-14,14);ly+=rnd(10,18);X.lineTo(lx,ly)}X.stroke()}const tx=Math.round(VW*.3-(cx-ZB[5])*.05);R_(tx,VH-150+oy,20,120,'#c8a878');for(let k=0;k<6;k++)R_(tx+k*2,VH-150+oy-(k+1)*8,20-k*4,8,'#c8a878');R_(tx+9,VH-210+oy,2,14,'#e8c040');R_(tx-60,VH-80+oy,140,50,'#c8a878');
  for(let i=-1;i<9;i++){const x=Math.round(i*50-((cx*.3)%50)),h=70+hs(i)*20;RO(x,VH-24-h,44,h,['#8a6a3a','#6a5a4a','#9a7a4a'][((i%3)+3)%3],'#2a1a0a');for(let k=0;k<5;k++)R_(x+(k*4),VH-24-h-k*5,44-k*8,5,'#a88a30');for(let k=0;k<3;k++)for(let m=0;m<3;m++)R_(x+6+m*13,VH-24-h+10+k*18,6,10,'#2a1a0a');R_(x+18,VH-30-h-28,8,4,'#ffd23f')}}
 {const dk=z===3||z===5;for(let i=-1;i<4;i++){const k=i+Math.floor(cx*.5/230),x=Math.round(i*230+60-((cx*.5)%230));worksSign(x,VH-18,k%2?'WERKEN':'TRAVAUX',dk)}}}

/* grue de chantier en silhouette (arrière-plan) */
function craneBG(x,b,h,c,fl){const tw=6,d=fl?-1:1,jl=80,cl=26,jy=b-h-4;X.strokeStyle=c;X.lineWidth=1;
 R_(x,b-h,2,h,c);R_(x+tw,b-h,2,h,c);for(let y=b-h;y<b;y+=8){R_(x,y,tw+2,1,c);X.beginPath();X.moveTo(x+1,y);X.lineTo(x+tw+1,y+8);X.stroke()}
 R_(d>0?x+4:x+4-jl,jy,jl,3,c);R_(d>0?x+4-cl:x+4,jy,cl,3,c);R_(x+2,jy-10,4,10,c);
 X.beginPath();X.moveTo(x+4,jy-10);X.lineTo(x+4+d*jl,jy);X.moveTo(x+4,jy-10);X.lineTo(x+4-d*cl,jy);X.stroke();
 R_(d>0?x+4-cl:x+4+cl-8,jy+3,8,6,c);R_(d>0?x+6:x-4,jy+3,6,6,c);
 const hx=Math.round(x+4+d*jl*.65),hl=Math.round(20+Math.sin(time*.6+x*.01)*6);R_(hx,jy+3,1,hl,c);R_(hx-2,jy+3+hl,5,3,c)}
/* panneau triangulaire « TRAVAUX » / « WERKEN » : bord jaune, triangle rouge, ouvrier à la pelle, plaque jaune */
function worksSign(x,b,word,dk){const pc=dk?'#6a6a74':'#8a8a92';R_(x+11,b-44,2,44,pc);
 const tri=(o,c)=>{X.fillStyle=c;X.beginPath();X.moveTo(x+12,b-70+o*1.6);X.lineTo(x+24-o*1.4,b-49-o*.8);X.lineTo(x+o*1.4,b-49-o*.8);X.closePath();X.fill()};
 tri(0,'#ffd23f');tri(1.6,'#e0302a');tri(4.2,dk?'#d8c070':'#fff4c8');
 const k='#1a1a1a';R_(x+10,b-62,2,2,k);R_(x+9,b-60,3,4,k);R_(x+8,b-56,2,3,k);R_(x+11,b-56,2,3,k);R_(x+12,b-60,3,1,k);R_(x+14,b-61,1,6,k);R_(x+13,b-55,3,1,k);R_(x+5,b-54,4,2,k);R_(x+4,b-53,6,1,k);
 R_(x-4,b-48,32,9,'#1a1a1a');R_(x-3,b-47,30,7,dk?'#c8a830':'#ffd23f');X.font="4px 'Press Start 2P', monospace";X.textAlign='center';X.textBaseline='top';X.fillStyle='#1a1a1a';X.fillText(word,x+12,b-45.5)}
/* --- boss : le Ministre-formateur --- */
function startMin(){bossOn=1;arena=1;camX=AX;ents.forEach(e=>{if(!e.dead&&e.x>AX-60)e.dead=1});const b={x:AX+VW+10,y:GY-48,w:28,h:48,hp:BHP8,max:BHP8,st:'intro',t:0,dir:-1,ph:1,fl:0,shT:0,vx:0,vy:0,an:0,shots:0,insT:3,giftT:5,thr:0,dcd:0,mp:4};boss=b;
 items.push({k:'a1',x:AX+60,y:GY-16,taken:0,mt:0,ar:1},{k:'a2',x:AX+100,y:GY-16,taken:0,mt:0,ar:1});say(b,tk('bossIn'),3.8);state='cut';cutT=3.8;P.vx=0;shots=[];eshots=[];playSong(SONG_MI);[523,659,784,1046].forEach((q,i)=>tone(q,.2,'square',.06,0,i*.15))}
function updMin(dt){const b=boss;if(!b)return;const bm0=R().bm,bm=bm0*(b.ph===2?1.12:1),aL=AX+4,aR=AX+VW-4;b.fl=Math.max(0,b.fl-dt);b.shT-=dt;b.insT-=dt;if(b.sayT>0)b.sayT-=dt;if(b.thr>0)b.thr-=dt;b.an+=dt*(Math.abs(b.vx)>1?9:2);
 const face=()=>{b.dir=P.x+P.w/2<b.x+b.w/2?-1:1};const idle=d=>{b.st='idle';b.t=d/bm;b.vx=0};
 const grav=()=>{if(b.y<GY-b.h||b.vy<0){b.vy+=950*dt;b.y+=b.vy*dt;if(b.y>=GY-b.h){b.y=GY-b.h;b.vy=0;return 1}}return 0};
 b.mp-=dt;if(b.mp<-1.6)b.mp=rnd(4,5.5);
 if(b.st==='intro'){if(b.x>aR-b.w-40){b.vx=-60;b.x+=b.vx*dt}else b.vx=0;if(state==='play')idle(.8);return}
 if(b.st==='wait'){grav();b.vx=0;return}
 if(b.st==='flee'){b.vx=110;b.dir=1;b.x+=b.vx*dt;grav();winT+=dt;if(winT>2.8&&state==='play')victory();return}
 b.giftT-=dt;if(ammo[0]+ammo[1]+ammo[2]<4)b.giftT=Math.min(b.giftT,1.5);if(b.giftT<=0&&state==='play'){b.giftT=rnd(4,5.5);if(items.filter(i=>i.ar&&!i.taken).length<3){const x=rnd(aL+40,aR-60);items.push({k:Math.random()<.6?'a1':'a2',x,y:GY-16,taken:0,mt:0,ar:1});puff(x+6,GY-6,['#ffd23f','#fff'],10,60);tone(880,.08,'square',.04)}}
 const ins=()=>{if(b.insT<=0&&b.sayT<=0&&Math.random()<.6){const L=tk('insults');say(b,L[Math.floor(Math.random()*L.length)],1.4);b.insT=rnd(4.5,6.5)}};
 if(b.mp<0&&b.y>=GY-b.h&&b.x<AX+96&&b.st!=='stun'&&b.st!=='rage'){b.st='stun';b.t=.9;b.vx=0;say(b,t('minWet'),1);tone(900,.2,'triangle',.05,-500)}
 switch(b.st){
 case 'idle':face();b.t-=dt;if(b.t<=0&&state==='play'){const r=Math.random();if(r<.45){b.st='throw';b.shots=b.ph===2?3:2;b.t=.35}else if(r<.75){b.st='grab';b.t=1.1;face();say(b,t('sous'),1.2);tone(1200,.1,'square',.05);tone(1500,.1,'square',.05,0,.1)}else{b.st='walk';b.t=1.4;face()}}break;
 case 'throw':face();b.t-=dt;if(b.t<=0){if(b.shots>0){b.thr=.35;const sx=b.dir>0?b.x+b.w:b.x-6,sy=b.y+6,tx=P.x+P.w/2+rnd(-30,30),ty=P.y+6,Tt=rnd(1,1.3),g=300;eshots.push({k:18,x:sx,y:sy,w:8,h:8,g,vx:(tx-sx)/Tt,vy:(ty-sy-.5*g*Tt*Tt)/Tt});b.shots--;b.t=.45/bm;tone(1600,.05,'square',.03);ins()}else idle(1)}break;
 case 'grab':b.t-=dt;b.vx=b.dir*150*bm;b.x+=b.vx*dt;if(state==='play'&&ov2(P,b,2)&&P.inv<=0&&P.burn<=0){let k=ammo[sel]>0?sel:[2,1,0].find(i=>ammo[i]>0);if(k!=null){const n=Math.min(3,ammo[k]);ammo[k]-=n;flo(P.x-2,P.y-12,'-'+n,'#ffb0a0',k);if(ammo[sel]<=0)cycleAmmo();updAmmoIc()}hurt(b.x+b.w/2);say(b,t('minMerci'),1);idle(1);break}if(b.t<=0||b.x<=aL||b.x+b.w>=aR)idle(.8);break;
 case 'walk':b.t-=dt;b.vx=b.dir*50*bm;b.x+=b.vx*dt;if(b.t<=0||b.x<=aL||b.x+b.w>=aR||Math.abs(P.x+P.w/2-b.x-b.w/2)<24)idle(.6);break;
 case 'stun':b.t-=dt;b.vx=0;if(b.t<=0)idle(.6);break;
 case 'dodge':if(grav())idle(.5);break;
 case 'rage':b.t-=dt;if(Math.random()<.5)shake=Math.max(shake,.1);if(b.t<=0)idle(.8);break}
 b.dcd-=dt;if((b.st==='idle'||b.st==='walk'||b.st==='throw')&&b.dcd<=0&&b.y>=GY-b.h&&shots.some(s=>Math.sign((b.x+b.w/2)-s.x)===Math.sign(s.vx)&&Math.abs((b.x+b.w/2)-s.x)<95&&s.y>b.y)){b.dcd=.7;if(Math.random()<.4+.3*(bm0-.68)/.72+(b.ph===2?.1:0)){b.vx=0;b.st='dodge';b.vy=-340;b.y-=1;sfx.jump()}}
 if(b.st!=='dodge')grav();
 b.x=Math.max(aL,Math.min(aR-b.w,b.x));
 if(b.st!=='grab'&&state==='play'&&ov2(P,{x:b.x+4,y:b.y+8,w:b.w-8,h:b.h-8})&&P.inv<=0&&P.burn<=0)hurtB(b.x+b.w/2)}
function drawManneken(){const x=AX+14,y=GY;RO(x-6,y-26,20,26,'#8a8a92','#3a3a40');R_(x-8,y-28,24,3,'#a8a8b0');spr(SP.statu,x-1,y-44,0);
 const b=boss;if(b&&b.mp<0){const k=Math.min(1,-b.mp*3),f=u=>[x+8+u*80,y-36-40*u+70*u*u];X.strokeStyle='#8ac8f0a0';X.lineWidth=2;X.beginPath();for(let i=0;i<=20;i++){const [px,py]=f(i/20*k);i?X.lineTo(px,py):X.moveTo(px,py)}X.stroke();for(let i=0;i<8;i++){const u=((time*.9+i/8)%1)*k,[px,py]=f(u);R_(px-1,py-1,3,3,'#d8f0ff')}}}
