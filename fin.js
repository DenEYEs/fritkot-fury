/* Fritkot Fury · FIN : poursuite du ministre, le roi, le palais royal, le balcon */
const TT=k=>STR[lang][k]??STR.fr[k];
const royal=(o)=>mk(18,28,p=>{const sk='#f0c8a8',{robe,robe2,hair,crown,gown,yawn,old}=o;
 if(gown){p(3,14,12,12,robe);p(4,14,3,12,robe2);p(2,25,14,2,robe2)}else{p(5,20,3,6,robe2);p(10,20,3,6,robe2);p(4,26,4,2,old?'#c8a0c8':'#111');p(10,26,4,2,old?'#c8a0c8':'#111');p(4,12,10,9,robe);p(4,12,10,2,robe2)}
 if(o.sash)for(let i=0;i<6;i++)p(5+i,12+i,2,1,'#c8202a');if(old){p(4,12,10,1,'#fff');p(8,13,2,8,'#e8e8f0');p(4,18,10,1,robe2)}
 p(3,13,2,7,robe);p(13,13,2,7,robe);p(3,19,2,2,sk);p(13,19,2,2,sk);
 p(5,4,8,8,sk);p(11,7,1,1,'#222');p(8,7,1,1,'#222');yawn?p(8,9,3,2,'#6a1a1a'):p(8,10,3,1,'#9a5a4a');p(4,3,10,2,hair);p(4,5,1,4,hair);if(gown)p(4,5,2,8,hair);if(old)p(5,10,8,2,hair);
 p(5,0,8,3,crown);p(5,0,1,1,'#fff8a0');p(8,0,2,1,'#c83a3a');p(12,0,1,1,'#fff8a0')});
const FS={king:[0,1].map(y=>pol(royal({robe:'#2a3a6a',robe2:'#1a2448',hair:'#7a5a3a',crown:'#ffd23f',sash:1,yawn:y}))),
 queen:pol(royal({robe:'#3a7ab0',robe2:'#2a5a88',hair:'#c89a5a',crown:'#e8e8f0',gown:1})),
 oldK:pol(royal({robe:'#e8eef8',robe2:'#8aa0c8',hair:'#d8d8d8',crown:'#ffd23f',old:1})),
 oldQ:pol(royal({robe:'#f0c8d8',robe2:'#c890a8',hair:'#e8e8e8',crown:'#ffd23f',old:1}))};
let FIN={sc:0,t:0,cb:null};
const FSC=[5,7.5,21,14,24];
const fbSp=[0,1].map(f=>pol(mk(18,24,p=>{const o=3,sk=f?'#8a5a3a':'#f0c8a8';p(o+3,17,2,4,'#c8202a');p(o+6,17,2,4,'#c8202a');p(o+2,21,3,2,'#111');p(o+6,21,3,2,'#111');p(o+3,14,5,3,'#111');p(o+2,8,7,6,'#e0302a');p(o+2,8,7,1,'#ffd23f');p(o+1,9,1,4,'#e0302a');p(o+9,9,1,4,'#e0302a');p(o+3,2,6,6,sk);p(o+7,4,1,1,'#222');p(o+5,6,3,1,'#8a3a2a');p(o+2,1,7,2,f?'#1a1a1a':'#c8a040')})));
function startFin(cb){FIN={sc:0,t:0,cb,said:{}};state='fin';song=null;shots=[];eshots=[];$('#ov').className='';[523,659,784,1046,784,1046].forEach((q,i)=>tone(q,.18,'square',.05,0,i*.14))}
function updFin(d){FIN.t+=d;time+=d;if(FIN.sc<4&&FIN.t>FSC[FIN.sc]){FIN.sc++;FIN.t=0;if(FIN.sc===3)[392,523,659,784,659,784,1046].forEach((q,i)=>tone(q,.2,'square',.05,0,i*.16))}
 if(FIN.sc===4&&FIN.t>FSC[4]&&FIN.cb){const c=FIN.cb;FIN.cb=null;c()}
 if(FIN.sc===3&&Math.random()<d*3)tone(rnd(600,1200),.05,'triangle',.02)}
const fH=(f,x,y,fl)=>spr(HF[hero][f],x-9,y-24,fl);
const fb=(k,t0,t1,s,x,y)=>{if(FIN.t>=t0&&FIN.t<t1)bubble(s,x,y)};
const crown=(x,y)=>{R_(x,y,8,3,'#ffd23f');R_(x,y-1,1,1,'#ffd23f');R_(x+3,y-2,2,2,'#ffd23f');R_(x+7,y-1,1,1,'#ffd23f')};
const medal=(x,y,flip)=>{R_(x+1,y,2,3,'#c8202a');R_(x,y+3,4,4,'#ffd23f');R_(x+1,y+(flip?6:4),2,1,'#fff8a0')};
function renderFin(){X.setTransform(2,0,0,2,0,0);X.imageSmoothingEnabled=false;const t=FIN.t,G=150,W=VW;
 if(FIN.sc<2){const g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#5ab0f0');g.addColorStop(1,'#d8f0ff');X.fillStyle=g;X.fillRect(0,0,W,VH);
  rowHouses(FIN.sc*300+t*(FIN.sc?0:40),.6,30,['#8a6a3a','#6a5a4a','#9a7a4a','#a85a44'],131);R_(0,G,W,VH-G,'#7a7a80');for(let x=0;x<W;x+=12)R_(x+((FIN.sc?0:-t*40)%12+12)%12,G+6,8,2,'#5a5a60')}
 if(FIN.sc===0){const mx=60+t*t*70,hx=Math.min(W*.7,-10+t*70);if(mx<W+40)spr(SP.min[0][((t*10)|0)%2],mx-23,G-60,0);fH(t>3.6?0:1+((t*8)|0)%2,hx,G,0);
  fb(0,.3,2.2,TT('finFlee'),Math.min(mx,W-30),G-64);fb(0,2.6,4.9,TT('finCome'),hx,G-30)}
 if(FIN.sc===1){const hx=Math.min(W*.35,-10+t*80),kx=Math.max(W*.62,W+20-t*60);fH(hx<W*.35?1+((t*8)|0)%2:0,hx,G,0);spr(FS.king[t>4.6&&t<5.4?1:0],kx-9,G-28,1);
  fb(0,.8,2.2,TT('finH1'),hx,G-30);fb(0,2.4,4.6,TT('finKing1'),kx,G-32);fb(0,4.8,7.2,TT('finKing2'),kx,G-32)}
 if(FIN.sc===2){R_(0,0,W,VH,'#6a2a2a');for(let x=0;x<W;x+=24){R_(x,0,10,G,'#7a3232');R_(x+11,10,2,G-10,'#c8a040')}R_(0,G,W,VH-G,'#b8903a');for(let x=0;x<W;x+=16)R_(x,G,8,VH-G,'#a8802a');
  R_(W*.3,G,W*.6,VH-G,'#b0202a');R_(W*.3,G,W*.6,2,'#e8c040');disc(W/2,16,10,'#e8c040');for(let i=0;i<5;i++)R_(W/2-20+i*10,22,2,8,'#fff8c0');
  const tx=W*.78;R_(tx-12,G-40,24,40,'#c8a040');R_(tx-9,G-36,18,30,'#b0202a');crown(tx-4,G-46);
  spr(FS.oldK,12,G-28,0);spr(FS.oldQ,28,G-28,0);fb(0,.5,2.4,TT('finOld'),28,G-32);
  const kx=W*.7,qx=W*.84;spr(FS.queen,qx-9,G-28,1);spr(FS.king[((t*.7)|0)%5===4?1:0],kx-9,G-28,1);
  const hx=Math.min(W*.5,-10+t*70),kn=t>9.5&&t<11.6;fH(hx<W*.5?1+((t*8)|0)%2:kn?4:0,hx,G,0);
  if(t>7.2&&t<12)medal(kx-12,G-18,t<8.8);if(t>=12){medal(hx-2,G-16,0);R_(hx+5,G-14,5,6,'#e0302a');R_(hx+5,G-17,1,3,'#ffd23f');R_(hx+7,G-17,1,3,'#ffd23f');R_(hx+9,G-17,1,3,'#ffd23f')}
  fb(0,3,4.6,TT('finH2'),hx,G-30);fb(0,4.8,6.4,TT('finQ1'),qx,G-32);fb(0,6.4,7.4,TT('finK1'),kx,G-32);fb(0,7.4,8.8,TT('finQ2'),qx,G-32);fb(0,9,11.4,TT('finK2'),kx,G-32);fb(0,12,14.2,TT('finK3'),kx,G-32);fb(0,14.4,16.4,TT('finThx'),hx,G-30);fb(0,16.6,18.8,TT('finK4'),kx,G-32);fb(0,19,20.8,TT('finH3'),hx,G-30)}
 if(FIN.sc===3){const g=X.createLinearGradient(0,0,0,VH);g.addColorStop(0,'#4a90e0');g.addColorStop(1,'#f8e0b0');X.fillStyle=g;X.fillRect(0,0,W,VH);
  const bw=Math.max(84,W*.27);R_(0,20,bw,VH-20,'#e8dcc0');for(let y=28;y<VH;y+=18){R_(10,y,14,12,'#8a9ab0');R_(bw-26,y,14,12,'#8a9ab0')}R_(0,112,bw+6,5,'#c8b890');R_(0,117,bw+6,3,'#a8987a');
  R_(0,14,bw,6,'#000');R_(0,14,bw/3,6,'#1a1a1a');R_(bw/3,14,bw/3,6,'#ffd23f');R_(bw*2/3,14,bw/3,6,'#e0302a');
  const hx=bw*.55;fH(((t*2)|0)%2?0:3,hx,112,0);
  // rambarde DEVANT le héros (il est sur le balcon, derrière la rambarde)
  R_(0,99,bw+6,3,'#c8b890');R_(0,102,bw+6,1,'#a8987a');for(let x=2;x<bw+4;x+=6)R_(x,103,2,9,'#c8b890');
  medal(hx-2,93,0);spr(SP.bier,hx+6,90-((t*2)|0)%2*2);R_(hx-12,94,5,6,'#e0302a');R_(hx-12,91,1,3,'#ffd23f');R_(hx-10,91,1,3,'#ffd23f');
  const cx0=bw+16,cw=W-cx0-4;R_(cx0-8,G+10,W,VH,'#8a8a90');
  // fritkot + bar au fond
  RO(W-56,G-46,50,40,'#e8e0d0','#3a2a1a');R_(W-58,G-52,54,8,'#e0302a');txt('FRIT',W-46,G-51,'#fff','left',null);R_(W-48,G-36,34,14,'#2a1a10');R_(W-44,G-33,6,10,'#ffd23f');
  RO(cx0,G-40,46,34,'#7a4a2a','#2a1408');R_(cx0-2,G-46,50,7,'#2a6a3a');txt('BAR',cx0+10,G-45,'#fff','left',null);for(let i=0;i<4;i++)R_(cx0+5+i*10,G-30,5,8,'#ffd23f');
  // arrière : boss, et le ministre en stoemeling
  const B=['boss','garg','heap','charles','tch','ant','golem'].filter(k=>SP[k]);const sc=.62;
  B.forEach((k,i)=>{let s=SP[k];while(Array.isArray(s))s=s[0];const w=s.width*sc,h=s.height*sc,x=cx0+20+i*(cw-40)/B.length,b=Math.abs(Math.sin(time*5+i))*3;X.drawImage(s,Math.round(x),Math.round(G-h-b),Math.round(w),Math.round(h))});
  const mxp=cx0+10+((Math.sin(time*.5)+1)/2)*(cw-60);X.globalAlpha=.95;X.drawImage(SP.min[0][((time*6)|0)%2],Math.round(mxp),G-36,28,38);X.globalAlpha=1;if(((time*.5)|0)%3===1)bubble(TT('finSous'),mxp+14,G-38);
  // devant : mini-boss, ennemis, aides
  const F=['queen','nan','lw','champ','chef','ctrl','pick','tour','knight','fet','dock','mine','euro','broc','stud','diam','croon','sing','pop','trag','surr','mask','zinn','pig'].filter(k=>SP[k]);
  F.forEach((k,i)=>{let s=SP[k];while(Array.isArray(s))s=s[0];const row=i%2,x=cx0+4+((i*37)%Math.max(40,cw-24)),y=(row?G+10:G+28)-s.height,b=Math.abs(Math.sin(time*7+i*1.3))*4;spr(s,x,y-b,i%3===0)});
  for(let i=0;i<3;i++){const x=cx0+cw*.15+i*cw*.3,b=Math.abs(Math.sin(time*6+i*2))*4;spr(fbSp[i%2],x,G+6-b,i===1)}const bx_=cx0+cw*.15+cw*.3+18,by_=G-6-Math.abs(Math.sin(time*5))*22;disc(bx_,by_,4,'#fff');R_(bx_-1,by_-1,2,2,'#111');
  const C=TT('finCrowd');if(t>1)bubble(C[((t/1.6)|0)%C.length],cx0+20+(((t/1.6)|0)*53)%Math.max(30,cw-40),G-10);
  for(let i=0;i<40;i++){const x=(hs(i)*W+time*20*(hs(i+9)-.5))%W,y=((hs(i+3)*VH+time*(30+hs(i+5)*30))%VH);R_(x,y,2,2,['#000','#ffd23f','#e0302a','#fff'][i%4])}
  fb(0,.4,3,TT('finHero'),hx,86);fb(0,5,7,TT('finSante'),hx,86);txt(TT('finEnd'),W/2,4,'#ffd23f','center','#000')}
 if(FIN.sc===4){X.fillStyle='#0a0a1a';X.fillRect(0,0,W,VH);for(let i=0;i<30;i++)R_(hs(i)*W,hs(i+4)*VH,1,1,'#ffffff80');R_(0,0,W/3,3,'#111');R_(W/3,0,W/3,3,'#ffd23f');R_(W*2/3,0,W/3,3,'#e0302a');
  const s=SL(),L=[[TT('finWin'),'#ffd23f'],['',''],[HEROES[hero].n+(s?' · '+s.ini:''),'#fff'],['','']];for(let i=0;i<8;i++){const v=s?(s.cs[i]||0):(i===7?scTot():0);L.push([CITIES[i].n[LI()]+' . . . '+v,'#fff'])}
  const tot=s?s.cs.reduce((a,b)=>a+b,0):scTot();L.push(['',''],[TT('scAll')+' : '+tot,'#ffd23f'],[(s?bits(s.gold):bits(runGold))+'/8 '+TT('goldS'),'#fff'],['',''],['',''],[TT('finThanks'),'#fff'],['',''],['FRITKOT FURY','#ffd23f'],[TT('sub'),'#fff']);
  const y0=VH+10-t*16;L.forEach(([s_,c],i)=>{const y=y0+i*16;if(y>-12&&y<VH)txt(s_,W/2,y,c,'center','#000')})}
 X.setTransform(1,0,0,1,0,0)}
Object.assign(STR.fr,{finH1:"Le roi ?! Ici ?",finH2:"Bonjour, Majesté !",finK4:"Merci, fieu ! Sans toi, plus une frite dans ce pays.",finH3:"C'était rien, Sire. Une fois !",finSante:"Santé, tout le monde !",finWin:"La Belgique est libérée !",finThanks:"Merci d'avoir joué !",finFlee:"Affaires courantes ! Je file !",finCome:"Reviens ici, toi !",finKing1:"Bravo ! Tu as libéré la Belgique… euh, c'était bien la Belgique ?",finKing2:"Viens donc au palais royal, une fois !",
 finOld:"De notre temps, on remettait les médailles en peignoir.",finQ1:"Psst… la médaille, chéri.",finK1:"Quelle médaille ?",finQ2:"À l'endroit, la médaille !",finK2:"Ah oui… Agenouille-toi, brave héros.",finK3:"Je te remets l'Ordre de Léopold… et un paquet de frites !",finThx:"Merci, Sire ! Merci, Majesté !",
 finHero:"Merci, la Belgique !",finCrowd:["Vive le héros !","Une fois !","Ket !","Allez, une tournée !","Peï !","Santé !"],finSous:"Des sous… des sous…",finEnd:"FIN"});
Object.assign(STR.nl,{finH1:"De koning?! Hier?",finH2:"Goeiedag, Majesteit!",finK4:"Merci, fieu! Zonder jou geen friet meer in dit land.",finH3:"Graag gedaan, Sire. Amai!",finSante:"Santé, allemaal!",finWin:"België is bevrijd!",finThanks:"Bedankt om te spelen!",finFlee:"Lopende zaken! Ik ben weg!",finCome:"Kom terug, jij!",finKing1:"Bravo! Je hebt België bevrijd… euh, het was toch België?",finKing2:"Kom maar naar het koninklijk paleis!",
 finOld:"In onze tijd gaven we medailles in badjas.",finQ1:"Psst… de medaille, schat.",finK1:"Welke medaille?",finQ2:"Andersom, die medaille!",finK2:"Ah ja… Kniel, dappere held.",finK3:"Ik geef je de Leopoldsorde… en een pak friet!",finThx:"Dank u, Sire! Dank u, Majesteit!",
 finHero:"Dank je, België!",finCrowd:["Leve de held!","Amai!","Ket!","Een rondje!","Peï!","Santé!"],finSous:"Centen… centen…",finEnd:"EINDE"});
Object.assign(STR.de,{finH1:"Der König?! Hier?",finH2:"Guten Tag, Majestät!",finK4:"Merci, fieu! Ohne dich gäbe es keine Pommes mehr im Land.",finH3:"Keine Ursache, Sire. Une fois!",finSante:"Prost, alle zusammen!",finWin:"Belgien ist befreit!",finThanks:"Danke fürs Spielen!",finFlee:"Geschäftsführend! Ich bin weg!",finCome:"Komm zurück!",finKing1:"Bravo! Du hast Belgien befreit… äh, das war doch Belgien?",finKing2:"Komm doch in den Königspalast!",
 finOld:"Zu unserer Zeit gab man Orden im Bademantel.",finQ1:"Psst… der Orden, Schatz.",finK1:"Welcher Orden?",finQ2:"Richtig herum, den Orden!",finK2:"Ach ja… Knie nieder, tapferer Held.",finK3:"Ich verleihe dir den Leopoldsorden… und eine Tüte Pommes!",finThx:"Danke, Sire! Danke, Majestät!",
 finHero:"Danke, Belgien!",finCrowd:["Es lebe der Held!","Une fois!","Ket!","Eine Runde!","Peï!","Prost!"],finSous:"Geld… Geld…",finEnd:"ENDE"});
