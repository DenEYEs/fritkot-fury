/* Fritkot Fury · Niveau 1 Durbuy : parcours, musique, décor (boss sanglier = cas par défaut dans moteur.js) */
function buildD(set,G,S,Pl,E,ST,I,SG,FL,PD){
 // 1 · champs
 G(0,44,1);G(47,80,1);S(30,8,4,2,1);Pl(19,7,4,6);Pl(55,7,3,6);Pl(62,6,3,6);
 [14,38,66].forEach(x=>holes.push({x:x*T}));
 ST(0,22,28,6,8,'field');ST(0,51,54,4,8,'field');
 deco.push({k:'town',x:5*T});deco.push({k:'waffle',x:71*T});I('waf',73,GY-34);
 E('pig',36,6,{fly:1});E('pig',52,5,{fly:1});E('pig',76,6,{fly:1});E('ctrl',60,10,{x0:56*T,x1:68*T,g:0,cd:3});
 SG(3,'s1');SG(10,'s2');SG(19,'s3',10);SG(35,'s4');SG(69,'s5');FL(1);
 // 2 · Ourthe
 G(80,93,1);G(99,104,3,9);S(106,9,2,3,3);S(109,8,2,4,3);G(112,128,1);G(136,151,1);G(154,170,1);
 movers.push({x:93*T+2,y:GY+2,w:40,h:6,a:93*T+2,b:99*T-42,v:28,dx:0,c:'#e0302a'});
 movers.push({x:130*T,y:GY+2,w:40,h:6,a:128*T+2,b:136*T-42,v:30,dx:0,c:'#ffd23f'});
 Pl(116,7,3,6);Pl(140,7,3,6);I('waf',109.2,8*T-26);I('bier',101.5,9*T-30);
 PD(115,117);PD(122,124);PD(140,142);PD(157,159);PD(163,165);
 ST(0,144,148,5,8,'field');
 E('gull',100,3,{fly:1});E('gull',118,3,{fly:1});E('gull',132,2,{fly:1});E('gull',160,3,{fly:1});E('ctrl',120,10,{x0:113*T,x1:127*T,g:1});E('pig',147,5,{fly:1});
 SG(83,'s6');FL(81);
 // 3 · ruelles
 G(170,260,2);G(207,222,2,9);Pl(180,7,4,8);Pl(196,7,3,8);Pl(226,7,4,8);Pl(240,7,3,8);
 [184,193,228,236].forEach(x=>E('hog',x,10,{x0:(x-2)*T,x1:(x+2)*T}));[202,246].forEach(x=>holes.push({x:x*T}));
 E('ctrl',200,10,{x0:196*T,x1:206*T,g:0});E('ctrl',247,10,{x0:241*T,x1:255*T,g:1});E('pig',214,5,{fly:1});E('pig',233,5,{fly:1});
 PD(175,177);PD(183,185);
 ST(1,192,198,5,10,'spec');ST(2,250,255,3,12,'choco');deco.push({k:'fritkot',x:213*T,y:9*T});I('fri',216.5,9*T-34);I('bier',227.5,7*T-28);
 [172,188,204,224,244,258].forEach(x=>deco.push({k:'lamp',x:x*T,y:x>=207&&x<222?9*T:GY}));
 SG(173,'s7');FL(171);
 // 4 · topiaires
 G(260,280,1);G(287,312,1);G(318,326,1);G(330,350,1);G(350,LW,7);
 Pl(281,8,2,5);Pl(284,7,2,5);Pl(313,8,2,5);Pl(316,8,2,5);Pl(327,8,2,5);
 Pl(266,8,3,5);Pl(270,6,3,5);Pl(292,7,3,5);Pl(296,5,3,5);Pl(320,7,3,5);I('waf',297.2,5*T-20);I('bier',271.2,6*T-28);
 [275,300,322,341].filter(x=>!(x===322&&HEROES[hero].r===0)).forEach(x=>E('boar',x,10,{st:'hide'}));
 E('ctrl',305,10,{x0:299*T,x1:311*T,g:1});E('pig',289,5,{fly:1});E('pig',335,5,{fly:1});holes.push({x:308*T});
 ST(0,333,337,5,8,'field');
 [263,278,290,309,324,338,346].forEach((x,i)=>deco.push({k:'topi',x:x*T,v:i%3}));
 SG(263,'s8');FL(261);
 // 5 · arène
 FL(352,10,1);ST(0,357,360,4,6,'field');
}
const SONG_A=mkSong(150,"C5 E5 G5 E5 F5 A5 G5 . E5 G5 C6 G5 A5 G5 E5 . D5 F5 A5 F5 G5 F5 D5 . E5 D5 C5 D5 E5 . C5 .","C3 . C3 . F3 . F3 . C3 . C3 . G2 . G2 . D3 . D3 . G2 . G2 . C3 . G2 . C3 . C3 .");
const SONG_B=mkSong(176,"A4 C5 E5 A5 G5 E5 C5 E5 F5 A5 C6 A5 G5 E5 D5 E5 A4 C5 E5 A5 B5 G5 E5 G5 A5 E5 C5 E5 A4 . A4 .","A2 . A2 . F2 . F2 . C3 . C3 . G2 . G2 . A2 . A2 . F2 . F2 . E2 . E2 . E2 . E2 .");
function bg(z,cx){let s=SKY[z];if(z===2&&sunDone)s=sunT>0?['#6cc0f4','#fff2c0']:SKY[0];const g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,s[0]);g.addColorStop(1,s[1]);X.fillStyle=g;X.fillRect(0,0,VW,VH);
 const grey=z===1||(z===2&&!sunDone);
 if(z===4){disc(VW*.74,46,13,'#ffb860');disc(VW*.74,46,10,'#ffe0a0');for(let i=0;i<30;i++)R_(hs(i)*VW,hs(i+9)*60,1,1,'#fff8')}
 else if(!grey){disc(VW-44,28,12,'#ffd040');disc(VW-44,28,9,'#fff3b0')}
 for(let i=0;i<5;i++){const x=((hs(i)*700-cx*.08)%(VW+120)+VW+120)%(VW+120)-60,y=18+hs(i+3)*36;cloud(x,y,grey?'#a4aeba':z===4?'#f8c0a0':'#fff',grey?'#56606c':z===4?'#a0604a':'#5a8ab8',hs(i+7)<.4?1.4:1)}
 if(z===0){domes(cx,.1,62,1,'#9fd49a','#4a7a50','#c8f0c0',90,26,46,'#9fd49a');domes(cx,.25,40,3,'#5cb84a','#1e5a26','#9ae27e',64,16,30,'#5cb84a');
  trees(cx,.45,28,58,1,'#36a03c','#123e18','#7ad868','#7a4a24');
  const o=cx*.45;for(let i=Math.floor(o/170)-1;i<=Math.floor((o+VW)/170)+1;i++){if(hs(i+50)>.55)continue;const x=i*170-o+60,y=VH-28;RO(x,y-24,34,24,'#f0e6d4');R_(x+30,y-24,4,24,'#cfc2ae');for(let k=0;k<8;k++)R_(x-3+k*2,y-32+k,40-k*4,1,k%2?'#b8402a':'#d0503a');R_(x-4,y-25,42,2,OL);RO(x+6,y-16,6,7,'#3a5a80');RO(x+20,y-14,6,14,'#6a3a20');R_(x+21,y-13,1,12,'#8a5a30')}
  R_(0,VH-28,VW,28,'#5aa846');for(let x=0;x<VW;x+=6)R_(x+((cx*.45)%6),VH-27+((x/6)%3),2,1,'#7ad060')}
 if(z===1){domes(cx,.1,78,2,'#6e8a80','#34483e','#90aaa0',110,30,50,'#6e8a80');pines(cx,.3,44,20,1,'#2a6a44','#0e2a1a','#3a8a5a');R_(0,VH-44,VW,44,'#2a6a44');pines(cx,.45,30,26,4,'#2f7a4a','#0e2a1a','#46a066');R_(0,VH-30,VW,30,'#30604a')}
 if(z===2){domes(cx,.1,84,4,'#8aa08a','#4a5a4a','#aac0aa',120,30,50);
  for(let i=Math.floor(cx*.5/52)-1;i<Math.floor((cx*.5+VW)/52)+2;i++){const x=i*52-cx*.5,h=Math.round(56+hs(i)*34),w=44,c=hs(i+7)<.5?'#b0a490':'#9a8e7c',top=VH-24-h;RO(x,top,w,h,c);R_(x+w-6,top,6,h,'#00000022');
   for(let k=0;k<9;k++)R_(x-3+k*2,top-18+k*2,w+6-k*4,2,k===0?OL:k%2?'#4a5060':'#3a4050');
   if(hs(i+3)<.4){R_(x+4,top+4,2,h-8,'#5a3a22');R_(x+w-6,top+4,2,h-8,'#5a3a22');R_(x+4,top+20,w-8,2,'#5a3a22');R_(x+6,top+6,12,1,'#5a3a22')}
   for(let r=0;r<2;r++)for(let q=0;q<2;q++){const wx=x+8+q*20,wy=top+10+r*22;RO(wx,wy,8,10,sunT>0||rain>.2?'#ffe8a0':'#3a4a60');R_(wx+3,wy,1,10,'#d8ccb8');R_(wx,wy+4,8,1,'#d8ccb8');R_(wx-4,wy,3,10,'#7a3a28');R_(wx+9,wy,3,10,'#7a3a28');R_(wx,wy+10,8,1,'#d8ccb8')}
   if(hs(i+11)<.15){RO(x+18,top-50,8,40,'#8a8076');for(let k=0;k<12;k++)R_(x+22-k*.4-1,top-72+k*2,2+k*.8,2,'#3e4450')}}
  R_(0,VH-24,VW,24,'#6a6a72')}
 if(z===3){domes(cx,.12,66,5,'#7ec87a','#2e6a32','#aee8a0',90,24,40,'#7ec87a');R_(0,VH-40,VW,40,'#4f9a45');R_(0,VH-40,VW,1,'#1e5a26');
  for(let i=Math.floor(cx*.45/40)-1;i<Math.floor((cx*.45+VW)/40)+2;i++){const x=i*40-cx*.45,v=hs(i);RO(x+18,VH-48,3,8,'#6a4024');
   if(v<.33){disc(x+20,VH-58,10,'#123e18');disc(x+20,VH-58,9,'#2f8a3a');hil(x+20,VH-58,9,'#6acc5a')}else if(v<.66){for(let k=0;k<6;k++)RO(x+20-k*1.5,VH-50-k*5,3+k*3,4,k%2?'#2f8a3a':'#48a84a','#123e18')}else{RO(x+8,VH-60,24,12,'#2f8a3a','#123e18');RO(x+26,VH-68,6,10,'#2f8a3a','#123e18');R_(x+29,VH-66,1,1,OL);R_(x+10,VH-59,10,2,'#6acc5a')}}}
 if(z===4){domes(0,0,70,6,'#4a3458','#1e1028','#6a4a78',140,40,60,'#3a2a4a');const c=Math.round(VW*.5-60),B=VH-60;
  RO(c-20,B-10,160,40,'#5a4a5a');RO(c,B-50,120,50,'#8a7a8a');R_(c+92,B-50,28,50,'#6a5a6a');RO(c+40,B-80,40,40,'#9a8a9a');R_(c+68,B-80,12,40,'#7a6a7a');RO(c+8,B-70,22,30,'#9a8a9a');RO(c+92,B-66,22,26,'#7a6a7a');
  for(let k=0;k<6;k++)RO(c+40+k*7,B-86,4,5,'#9a8a9a');for(let k=0;k<3;k++){RO(c+8+k*8,B-76,4,5,'#9a8a9a');RO(c+92+k*8,B-72,4,5,'#7a6a7a')}
  for(let k=0;k<4;k++)for(let j=0;j<3;j++)R_(c+4+k*28+(j%2)*12,B-44+j*12,10,1,'#00000030');
  for(let k=0;k<5;k++)RO(c+12+k*20,B-36,4,8,'#ffd27a');RO(c+56,B-66,6,10,'#ffd27a');R_(c+59,B-66,1,10,'#c09040')}}
