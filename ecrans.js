/* Fritkot Fury · Carte et trajets, écran titre, démarrage + raccourcis # */
/* ---------- Carte & trajets ---------- */
const CITIES=[
 {lo:5.46,la:50.35,n:['Durbuy','Durbuy','Durbuy'],lx:5,ly:1,al:'left'},
 {lo:3.39,la:50.61,n:['Tournai','Doornik','Tournai'],lx:-4,ly:1,al:'right'},
 {lo:2.92,la:51.23,n:['Ostende','Oostende','Ostende'],lx:-3,ly:-8,al:'right'},
 {lo:3.72,la:51.05,n:['Gand','Gent','Gent'],lx:0,ly:-9,al:'center'},
 {lo:5.57,la:50.63,n:['Lièche','Luik','Lüttich'],lx:5,ly:-5,al:'left'},
 {lo:4.40,la:51.22,n:['Anvers','Antwerpen','Antwerpen'],lx:5,ly:-6,al:'left'},
 {lo:4.44,la:50.41,n:['Charleroi','Charleroi','Charleroi'],lx:0,ly:4,al:'center'},
 {lo:4.35,la:50.85,n:['Bruxelles','Brussel','Brüssel'],lx:5,ly:-2,al:'left',cap:1}];
const BEL=[[2.54,51.09],[3.36,51.37],[3.83,51.29],[4.24,51.37],[4.42,51.36],[4.77,51.5],[5.1,51.43],[5.24,51.26],[5.56,51.22],[5.85,51.15],[5.64,50.85],[6.02,50.75],[6.27,50.63],[6.4,50.33],[6.13,50.15],[6.03,50],[5.75,49.88],[5.86,49.55],[5.47,49.5],[5.1,49.7],[4.85,49.8],[4.87,50.13],[4.7,50.08],[4.42,49.95],[4.15,49.98],[4.2,50.27],[3.7,50.33],[3.29,50.52],[3.17,50.78],[2.9,50.7],[2.63,50.8]];
const LAND=[[2.54,51.09],[1.6,50.95],[1.5,50.2],[-6,50.2],[-6,45],[16,45],[16,56],[4.6,56],[4.6,52.4],[3.6,51.6],[3.36,51.37]];
const LEGS=[{v:'tractor',s:["Allez, en route, une fois !","Allee, op weg!","Auf geht's, jawohl!"]},
 {v:'train',s:["Ça drache aujourd'hui…","Het regent pijpenstelen…","Es schüttet heute…"]},
 {v:'cuistax',s:["J'ai du sable jusque dans mes frites !","Zand tot in mijn frieten!","Sand bis in die Fritten!"]},
 {v:'train',s:["Le cristal belge, dans l'eau, s'effrite.","Amai, wat een vertraging!","Meine Güte, diese Verspätung!"]},
 {v:'barge',s:["Oufti !","Oufti! zeggen ze in Luik.","Oufti! sagt man in Lüttich."]},
 {v:'train',s:["En retard depuis 1835 !","Te laat sinds 1835!","Verspätet seit 1835!"]},
 {v:'metro',s:["Un métro fantôme… brrr, une fois !","Een spookmetro… griezelig, allee!","Eine Geister-U-Bahn… unheimlich!"]}];
const LI=()=>({fr:0,nl:1,de:2}[lang]);
let MP=null,PJ=null;
function showMap(o){MP=Object.assign({t:0,dur:o.kind==='intro'?4:6,pf:[],snd:0,fx:{}},o);state='map';song=null;ov.className='';$('#title').style.display='none';const g=$('#game');g.style.display='flex';g.classList.add('map');$('#sign').style.display='none';signK='';resize()}
function mapSkip(){if(state!=='map'||!MP||MP.t<=.4)return;if(MP.kind!=='trip'){MP.t=Math.max(MP.t,MP.dur);return}if(LEGS[MP.leg].v==='train'&&MP.onEnd&&MP.t<MP.dur-.3){const m=MP;startBonus(m.leg,m.onEnd)}}
const smooth=u=>u*u*(3-2*u);
function mprog(m){let u=Math.min(1,Math.max(0,(m.t-.5)/(m.dur-1.1)));if(LEGS[m.leg].v==='train')u=u<.35?u/.35*.45:u<.6?.45:.45+(u-.6)/.4*.55;return smooth(Math.min(1,u))}
function updMap(dt){const m=MP;m.t+=dt;time+=dt;
 if(m.kind==='trip'){const v=LEGS[m.leg].v,f=m.fx,once=(k,at,fn)=>{if(!f[k]&&m.t>=at){f[k]=1;fn()}};m.snd-=dt;
  const u=(m.t-.5)/(m.dur-1.1),moving=m.t>.5&&u<1&&!(v==='train'&&u>.35&&u<.6);
  if(v==='tractor'&&m.snd<=0&&m.t<m.dur-.4){tone(62+Math.random()*12,.07,'square',.08);m.snd=.12}
  if(v==='train'){once('c',.15,()=>[784,659,523].forEach((q,i)=>tone(q,.4,'triangle',.08,0,i*.38)));once('w',.6,()=>tone(988,.45,'triangle',.07));if(moving&&m.snd<=0){noise(.07,.07);m.snd=.26}}
  if(v==='cuistax'&&m.snd<=0){tone(2100,.12,'triangle',.07);tone(2100,.12,'triangle',.07,0,.16);m.snd=1.4}
  if(v==='barge'){once('h1',.2,()=>{tone(98,1,'sawtooth',.08);tone(147,1,'sawtooth',.04)});once('h2',3.4,()=>{tone(98,1,'sawtooth',.08);tone(147,1,'sawtooth',.04)});if(m.snd<=0){noise(.25,.03);m.snd=.7}}
  if(v==='metro'){once('d',.15,()=>{tone(1050,.12,'square',.06);tone(1050,.12,'square',.06,0,.22)});once('g',2,()=>tone(330,1.2,'sine',.07,-150));if(moving&&m.snd<=0){noise(.35,.04);m.snd=.45}}
  if(v==='tractor'&&moving&&Math.random()<dt*8&&m.vp)m.pf.push({x:m.vp[0]+m.vp[2]*(v==='train'?3.3:3.5),y:m.vp[1]-(v==='train'?9:10),l:1})}
 for(const p of m.pf){p.l-=dt;p.y-=10*dt;p.x-=4*dt}m.pf=m.pf.filter(p=>p.l>0);
 if(m.t>=m.dur&&!m.done){m.done=1;m.onEnd()}}
const MF=4;
function pth(pts){X.beginPath();pts.forEach(([lo,la],i)=>{const [x,y]=PJ(lo,la);i?X.lineTo(x,y):X.moveTo(x,y)});X.closePath()}
function rr(x,y,w,h,r){X.beginPath();X.moveTo(x+r,y);X.arcTo(x+w,y,x+w,y+h,r);X.arcTo(x+w,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+w,y,r);X.closePath()}
const lg=(x0,y0,x1,y1,st)=>{const g=X.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>g.addColorStop(i/(st.length-1),c));return g};
const rg=(x,y,r,a,b)=>{const g=X.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function fillS(f,s,w=.6){X.fillStyle=f;X.fill();if(s){X.strokeStyle=s;X.lineWidth=w;X.stroke()}}
function circ(x,y,r,f,s,w){X.beginPath();X.arc(x,y,r,0,Math.PI*2);fillS(f,s,w)}
function curve(pts,col,w){X.beginPath();pts.forEach(([lo,la],i)=>{const [x,y]=PJ(lo,la);if(!i)X.moveTo(x,y);else{const [px,py]=PJ(...pts[i-1]);X.quadraticCurveTo(px,py,(px+x)/2,(py+y)/2)}});const [lx,ly]=PJ(...pts[pts.length-1]);X.lineTo(lx,ly);X.strokeStyle=col;X.lineWidth=w;X.lineCap='round';X.stroke()}
function wheel(x,y,r,t,hub='#f2c230'){circ(x,y,r,'#2a2a30','#141418',.5);X.strokeStyle='#55555e';X.lineWidth=.35;for(let i=0;i<4;i++){const a=t*6+i*Math.PI/2;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(a)*r*.85,y+Math.sin(a)*r*.85);X.stroke()}circ(x,y,r*.35,hub)}
function treeC(x,y,s,t){const sw=Math.sin(t*1.5+x)*.4;X.fillStyle='#6a4426';X.fillRect(x-.4,y-2*s,.8,2*s);circ(x+sw,y-3.2*s,2.2*s,rg(x+sw,y-3.2*s,2.2*s,'#7ccf6a','#2f7a3a'),'#1f5a2a',.35)}
function veh(v,x,y,fl,t,ang=0){X.save();X.translate(x,y);X.rotate(ang);if(fl)X.scale(-1,1);const b=Math.sin(t*14)*.25;
 if(v==='tractor'){X.save();X.translate(0,b);rr(-7,-8,8,5,1.2);fillS(lg(0,-8,0,-3,['#ff6a50','#c8281e']),'#7a1410');rr(0,-6.5,7,3.5,1);fillS(lg(0,-6.5,0,-3,['#ff6a50','#c8281e']),'#7a1410');rr(-6,-12,5.5,4.5,1);fillS(lg(-6,-12,-1,-8,['#cfeaff','#7ab4e0']),'#7a1410');X.fillStyle='#7a1410';X.fillRect(-6.3,-12.6,6.2,.9);X.fillStyle='#555';X.fillRect(3.5,-10,1,4);X.restore();wheel(-4.5,-3.6,3.6,t);wheel(5,-2,2,t)}
 if(v==='train'){X.fillStyle='#7a5a3a';for(let i=-18;i<=18;i+=1.6)X.fillRect(i,-.5,.7,1);X.strokeStyle='#9a9aa2';X.lineWidth=.3;X.beginPath();X.moveTo(-19,-.4);X.lineTo(19,-.4);X.moveTo(-19,.2);X.lineTo(19,.2);X.stroke();
  X.strokeStyle='#4a4a50';X.lineWidth=.2;X.beginPath();X.moveTo(-19,-9.6);X.lineTo(19,-9.6);X.stroke();
  const car=(x0,w,nose)=>{X.beginPath();if(nose){X.moveTo(x0,-1.3);X.lineTo(x0,-6.4);X.lineTo(x0+w-4.2,-6.4);X.quadraticCurveTo(x0+w,-6,x0+w,-2.4);X.lineTo(x0+w,-1.3);X.closePath()}else rr(x0,-6.4,w,5.1,.7);
   fillS(lg(0,-6.4,0,-1.3,['#ffffff','#e4e6ea','#b8bcc4']),'#4a5060',.35);X.fillStyle='#d0302a';X.fillRect(x0+.2,-2.9,w-(nose?.6:.4),.7);X.fillStyle='#f2c230';X.fillRect(x0+.2,-2.2,w-(nose?.8:.4),.3);
   rr(x0+.8,-5.5,w-(nose?5:1.6),1.7,.4);fillS(lg(0,-5.5,0,-3.8,['#5a86c0','#1e3a6a']));X.fillStyle='#ffffff55';X.fillRect(x0+1,-5.3,w-(nose?5.4:2),.35);
   X.strokeStyle='#8a90a0';X.lineWidth=.2;for(let d=x0+3.3;d<x0+w-(nose?4:1);d+=3.3){X.beginPath();X.moveTo(d,-5.7);X.lineTo(d,-3.6);X.stroke()}
   [x0+1.5,x0+2.9,x0+w-(nose?3.4:2.9),x0+w-(nose?2:1.5)].forEach(wx=>wheel(wx,-.9,.55,t,'#999'))};
  X.fillStyle='#333';X.fillRect(-6.8,-3,1.1,.8);X.fillRect(4.4,-3,1.1,.8);
  car(-17.4,10.6,0);car(-5.8,10.2,0);car(5.4,12,1);
  X.beginPath();X.moveTo(13.4,-6.1);X.quadraticCurveTo(16.4,-5.6,16.9,-3.6);X.lineTo(14.6,-3.6);X.closePath();fillS(lg(0,-6,0,-3.6,['#7aa8e0','#1e3a6a']),'#4a5060',.2);
  circ(17.1,-1.9,.35,'#fff6a0');X.fillStyle='#e0302a';X.fillRect(-17.3,-2,.5,.6);
  X.strokeStyle='#3a3a40';X.lineWidth=.25;X.beginPath();X.moveTo(8,-6.4);X.lineTo(9.6,-8.2);X.lineTo(8.4,-9.6);X.moveTo(7.4,-9.6);X.lineTo(9.6,-9.6);X.stroke();
  if(Math.random()<.08){X.fillStyle='#bfe8ff';X.fillRect(8.2,-10.2,.5,.5)}}
 if(v==='cuistax'){X.strokeStyle='#888';X.lineWidth=.4;X.beginPath();X.moveTo(-5,-3);X.lineTo(-5,-10);X.moveTo(5,-3);X.lineTo(5,-10);X.stroke();
  for(let i=0;i<5;i++){X.fillStyle=i%2?'#fff':'#e0302a';X.fillRect(-6+i*2.4,-11.2,2.4,1.6)}X.strokeStyle='#901818';X.lineWidth=.35;X.strokeRect(-6,-11.2,12,1.6);
  rr(-6,-4.5,12,2,.8);fillS(lg(0,-4.5,0,-2.5,['#5aa0e8','#1f5aa8']),'#103060');rr(-2.5,-7,4,3,.8);fillS('#f2c230','#8a6a10');circ(6.2,-5,.8,'#ffd23f','#8a6a10',.3);wheel(-4,-1.6,1.6,t,'#ddd');wheel(4,-1.6,1.6,t,'#ddd')}
 if(v==='barge'){for(let i=0;i<4;i++){const o=(t*6+i*3)%12;X.strokeStyle=`rgba(255,255,255,${.6-o/20})`;X.lineWidth=.4;X.beginPath();X.moveTo(-12-o,.6+(i%2)*.8);X.lineTo(-9-o,.6+(i%2)*.8);X.stroke()}
  X.save();X.translate(0,b*.6);X.beginPath();X.moveTo(-12,-4);X.lineTo(12,-4);X.lineTo(10.5,0);X.lineTo(-11,0);X.closePath();fillS(lg(0,-4,0,0,['#4a5a7a','#23304a']),'#141c30');
  X.beginPath();X.ellipse(-3,-4,6,2,0,Math.PI,0);fillS(lg(0,-6,0,-4,['#c8a070','#8a6438']),'#5a3a1a',.35);rr(6,-9,5,5,.8);fillS(lg(0,-9,0,-4,['#ffffff','#d8dde4']),'#606a7a');rr(7,-8,3,1.6,.4);fillS('#8ec8ee');
  X.fillStyle='#555';X.fillRect(11.4,-12,.4,8);[['#1a1a1a',0],['#f2c230',1],['#e0302a',2]].forEach(([c,i])=>{X.fillStyle=c;X.fillRect(11.8+i*.9,-12,.9,1.6)});X.restore()}
 if(v==='metro'){X.globalAlpha=.55+.25*Math.sin(t*6);rr(-10,-7,20,6,2);fillS(lg(0,-7,0,-1,['#e6f2ff','#9cc0e6']),'#4a6a9a');for(let i=0;i<4;i++){rr(-8.5+i*4.4,-5.8,3,2.2,.5);fillS('#ffffffcc','#4a6a9a',.3)}wheel(-6,-.9,1,t,'#aac');wheel(6,-.9,1,t,'#aac');
  const gy=-10+Math.sin(t*3)*.8;X.beginPath();X.arc(0,gy,2.2,Math.PI,0);X.lineTo(2.2,gy+2.8);for(let i=0;i<4;i++)X.lineTo(2.2-(i+.5)*1.1,gy+(i%2?2.8:2));X.lineTo(-2.2,gy+2.8);X.closePath();fillS('#fff','#8aa0c0',.3);circ(-.8,gy-.2,.3,'#223');circ(.8,gy-.2,.3,'#223');X.globalAlpha=1}
 X.restore()}
function mbub(s,x,y){X.font="4.4px 'Press Start 2P', monospace";X.textBaseline='top';X.textAlign='left';const w=X.measureText(s).width+5,h=7.5,bx=Math.max(2,Math.min(VW-w-2,x-w/2)),by=y-h-3;
 X.save();X.shadowColor='#0005';X.shadowBlur=2;X.shadowOffsetY=.6;rr(bx,by,w,h,2.5);fillS('#fffdf6','#3a2a1a',.5);X.restore();
 X.beginPath();X.moveTo(x-1.5,by+h-.3);X.lineTo(x,y-.5);X.lineTo(x+1.5,by+h-.3);fillS('#fffdf6');X.strokeStyle='#3a2a1a';X.lineWidth=.5;X.beginPath();X.moveTo(x-1.5,by+h);X.lineTo(x,y-.5);X.lineTo(x+1.5,by+h);X.stroke();
 X.fillStyle='#2a1a10';X.fillText(s,bx+2.5,by+1.8)}
function label(s,x,y,al){X.font="3.8px 'Press Start 2P', monospace";X.textBaseline='top';const w=X.measureText(s).width+3,bx=al==='left'?x:al==='right'?x-w:x-w/2;rr(bx,y-.6,w,5.4,1.6);fillS('#fffbeccc','#8a6a3a',.3);X.textAlign='left';X.fillStyle='#3a2410';X.fillText(s,bx+1.5,y+.3)}
function renderMap(){const m=MP,li=LI();X.setTransform(MF,0,0,MF,0,0);X.imageSmoothingEnabled=true;
 const k=Math.min((VW-24)/3.95,146/3.255),mw=3.95*k,mh=3.255*k,ox=(VW-mw)/2,oy=24+(152-mh)/2;PJ=(lo,la)=>[ox+(lo-2.5)*k,oy+(51.55-la)*1.55*k];
 X.fillStyle=lg(0,0,0,VH,['#1f5a9a','#3a86c8','#5aa6dc']);X.fillRect(0,0,VW,VH);
 X.strokeStyle='#ffffff55';X.lineWidth=.45;for(let i=0;i<40;i++){const x=((hs(i)*VW*1.3+time*4*(i%2?1:-1))%VW+VW)%VW,y=hs(i+3)*VH,s=1+Math.sin(time*2+i)*.4;X.beginPath();X.arc(x,y,2*s,Math.PI*1.15,Math.PI*1.85);X.stroke()}
 X.save();X.shadowColor='#0b2a4a';X.shadowBlur=6;pth(LAND);X.restore();pth(LAND);fillS(lg(0,0,0,VH,['#b4c79a','#9cb488','#8aa676']),'#5f7a52',.6);
 X.save();X.shadowColor='#00000066';X.shadowBlur=5;X.shadowOffsetY=1.5;pth(BEL);X.fillStyle='#000';X.fill();X.restore();
 const [,ty]=PJ(0,51.4),[,by]=PJ(0,49.6);pth(BEL);fillS(lg(0,ty,0,by,['#f3e7ad','#d9e09a','#a9c98a','#7eaa6a']),'#8a5a2a',.9);pth(BEL);X.strokeStyle='#fff6d080';X.lineWidth=.35;X.stroke();
 curve([[4.83,49.85],[4.86,50.15],[4.87,50.46],[5.2,50.52],[5.57,50.63],[5.7,50.85],[5.75,51.05]],'#4a90d0',.9);
 curve([[3.15,50.45],[3.39,50.61],[3.55,50.85],[3.72,51.05],[4.1,51.1],[4.4,51.22],[4.25,51.38]],'#4a90d0',.9);
 [[5.75,50.2],[5.9,50.3],[6.05,50.15],[5.6,50.05],[5.85,49.95],[5.3,50.15],[5.95,50.42],[5.2,49.85],[5.7,49.75],[5.45,50.0],[6.15,50.32],[5.05,50.05]].forEach(([a,b])=>{const [x,y]=PJ(a,b);treeC(x,y,.75,time)});
 {const [x,y]=PJ(3.05,50.92);X.beginPath();X.moveTo(x-1.6,y);X.lineTo(x-1,y-5);X.lineTo(x+1,y-5);X.lineTo(x+1.6,y);X.closePath();fillS(lg(x-1.6,0,x+1.6,0,['#fff8ea','#d8ccb4']),'#7a6a4a',.3);X.strokeStyle='#6a4a2a';X.lineWidth=.5;for(let i=0;i<4;i++){const an=time*2+i*Math.PI/2;X.beginPath();X.moveTo(x,y-5);X.lineTo(x+Math.cos(an)*4,y-5+Math.sin(an)*4);X.stroke()}}
 {const [x,y]=PJ(4.6,50.47);X.beginPath();X.moveTo(x-5,y);X.quadraticCurveTo(x,y-7,x+5,y);X.closePath();fillS(lg(0,y-5,0,y,['#5a4a4a','#2e2424']),'#1e1616',.3)}
 {const [x,y]=PJ(4.27,51.3);X.strokeStyle='#c8382a';X.lineWidth=.6;X.beginPath();X.moveTo(x,y);X.lineTo(x,y-8);X.lineTo(x-5,y-8);X.moveTo(x,y-8);X.lineTo(x+2,y-8);X.stroke();X.strokeStyle='#555';X.lineWidth=.25;X.beginPath();X.moveTo(x-4,y-8);X.lineTo(x-4,y-5+Math.sin(time)*.5);X.stroke()}
 {const [x,y]=PJ(2.6,51.04);X.beginPath();X.moveTo(x-1,y);X.lineTo(x-.6,y-6);X.lineTo(x+.6,y-6);X.lineTo(x+1,y);X.closePath();fillS('#fff','#8a2a20',.3);X.fillStyle='#e0302a';X.fillRect(x-.8,y-3.6,1.6,1);X.globalAlpha=.35+.35*Math.sin(time*3);X.fillStyle='#fff3a0';X.beginPath();X.moveTo(x,y-6.4);X.lineTo(x-9,y-8.5);X.lineTo(x-9,y-5);X.closePath();X.fill();X.globalAlpha=1;circ(x,y-6.6,.7,'#ffe680')}
 {const [x,y]=PJ(5.3,50.2);rr(x-2.5,y-4,5,4,.5);fillS(lg(0,y-4,0,y,['#d8ccbc','#9a8a7a']),'#5a4a3a',.3);[-2.5,1.5].forEach(d=>{rr(x+d,y-5.6,1,2,.2);fillS('#c8bcac','#5a4a3a',.2)});X.beginPath();X.moveTo(x-1,y-4);X.lineTo(x,y-6.5);X.lineTo(x+1,y-4);fillS('#8a3a2a')}
 {const [x,y]=PJ(2.3,51.25);const b=Math.sin(time*2)*.6;X.beginPath();X.moveTo(x-4,y+b);X.lineTo(x+4,y+b);X.lineTo(x+3,y+1.6+b);X.lineTo(x-3,y+1.6+b);X.closePath();fillS('#8a4a24','#4a2410',.3);X.fillStyle='#ddd';X.fillRect(x-.2,y-6+b,.4,6);X.beginPath();X.moveTo(x+.3,y-5.6+b);X.lineTo(x+3.4,y-.6+b);X.lineTo(x+.3,y-.6+b);fillS('#fff','#9aa',.2)}
 for(let i=0;i<3;i++){const x=((hs(i+20)*VW+time*3)%(VW+60))-30,y=30+hs(i+21)*110;X.globalAlpha=.18;circ(x+3,y+4,7,'#203040');X.globalAlpha=.75;circ(x,y,5,'#fff');circ(x+5,y-1.5,6,'#fff');circ(x+10,y,4.5,'#fff');X.globalAlpha=1}
 for(let i=0;i<7;i++){const [ax,ay]=PJ(CITIES[i].lo,CITIES[i].la),[bx,by]=PJ(CITIES[i+1].lo,CITIES[i+1].la),cur=m.kind==='trip'&&m.leg===i;X.setLineDash([1.4,1.4]);X.strokeStyle=cur?'#e0302a':'#8a6a4a';X.lineWidth=cur?.8:.55;X.beginPath();X.moveTo(ax,ay);X.lineTo(bx,by);X.stroke();X.setLineDash([])}
 const dest=m.kind==='intro'?0:m.leg+1;
 CITIES.forEach((c,i)=>{const [x,y]=PJ(c.lo,c.la),r=c.cap?2.4:1.8;if(i===dest){X.globalAlpha=.5+.4*Math.sin(time*5);circ(x,y,r+2.2,'#ffe680');X.globalAlpha=1}circ(x,y,r,rg(x,y,r,c.cap?'#fff4a0':'#ff8070',c.cap?'#d8a020':'#b8201a'),'#fff',.5)});
 CITIES.forEach(c=>{const [x,y]=PJ(c.lo,c.la);label(c.n[li],x+c.lx*.9,y+c.ly*.9-1,c.al)});
 {const [x,y]=PJ(2.05,51.5);X.font="italic 4px 'Press Start 2P', monospace";X.textAlign='left';X.fillStyle='#d8ecff';X.fillText(t('sea'),Math.max(3,x-14),y)}
 const c=CITIES[dest],ti=t('lvln').replace('{n}',dest+1).replace('{c}',c.n[li]);X.font="8px 'Press Start 2P', monospace";X.textAlign='center';X.textBaseline='top';X.fillStyle='#3a1a0a';X.fillText(ti,VW/2+.7,6.7);X.fillStyle=lg(0,6,0,14,['#fff3a0','#ffc830']);X.fillText(ti,VW/2,6);
 if(m.kind==='intro'){const [x,y]=PJ(c.lo,c.la);X.imageSmoothingEnabled=false;X.drawImage(HF[hero][0],x-7.5,y-19.5,15,19.5);X.imageSmoothingEnabled=true;if(m.t>.5)mbub(t('mapIntro'),x,y-20)}
 else{const L=LEGS[m.leg],A=PJ(CITIES[m.leg].lo,CITIES[m.leg].la),B=PJ(CITIES[m.leg+1].lo,CITIES[m.leg+1].la),p=mprog(m),x=A[0]+(B[0]-A[0])*p,y=A[1]+(B[1]-A[1])*p,fl=B[0]<A[0];m.vp=[x,y,fl?-1:1];
  for(const q of m.pf){X.globalAlpha=Math.max(0,q.l)*.8;circ(q.x,q.y,1+(1-q.l)*2.2,'#f4f4f4');X.globalAlpha=1}
  X.save();X.globalAlpha=.25;X.beginPath();X.ellipse(x,y+1.2,8,1.4,0,0,Math.PI*2);X.fillStyle='#000';X.fill();X.restore();
  veh(L.v,x,y+1,fl,time,L.v==="barge"?0:fl?Math.atan2(A[1]-B[1],A[0]-B[0]):Math.atan2(B[1]-A[1],B[0]-A[0]));
  if(m.t>.9&&m.t<m.dur-.3)mbub(L.s[li],x,y-(L.v==='metro'?14:L.v==='cuistax'?12:13));
  if(L.v==='train'&&m.t>.2){const s=t('late');X.font="4.4px 'Press Start 2P', monospace";const w=Math.min(VW-8,X.measureText(s).width+16),bx=VW/2-w/2;rr(bx,18,w,9,2);fillS(lg(0,18,0,27,['#2a5aa8','#163a7a']),'#ffd23f',.6);X.fillStyle='#fff';X.fillRect(bx+4,21,1.6,3);X.beginPath();X.moveTo(bx+5.6,21);X.lineTo(bx+8,19.6);X.lineTo(bx+8,25.4);X.lineTo(bx+5.6,24);X.fill();X.textAlign='left';X.fillText(s,bx+11,20.6)}}
 if(state==='map'){X.font="4px 'Press Start 2P', monospace";X.textAlign='right';X.fillStyle='#ffffffd0';X.fillText(m.kind!=='trip'?t('skip'):LEGS[m.leg].v==='train'?t('trainHint'):'',VW-4,VH-8)}
 X.setTransform(1,0,0,1,0,0)}
function startLevel(l=0){$('#game').classList.remove('map');newGame(hero,l)}
function teaserEnd(){const L=lvl;state=L===7?(state==='fin'?'fin':'win'):'mapEnd';showOv(t('soon'),[t('soonSub'+(L+1))],[[t('replay'),()=>startLevel(L)],[t('menu'),toMenu,1]])}

/* ---------- Écran titre ---------- */
const sky=$('#sky'),SX=sky.getContext('2d');
function drawSky(){const w=320,h=Math.max(150,Math.min(420,Math.round(320*innerHeight/innerWidth)));sky.width=w;sky.height=h;const g=SX.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141a3c');g.addColorStop(.45,'#5a3468');g.addColorStop(.75,'#e0703a');g.addColorStop(1,'#ffc860');SX.fillStyle=g;SX.fillRect(0,0,w,h);
 const r=(x,y,a,b,c)=>{SX.fillStyle=c;SX.fillRect(Math.round(x),Math.round(y),a,b)};
 for(let i=0;i<50;i++)r(hs(i)*w,hs(i+5)*h*.4,1,1,hs(i+2)<.3?'#fff':'#fff8');
 r(w*.5-14,h-62,28,28,'#ffd880');r(w*.5-18,h-58,36,20,'#ffd880');
 const B=h-14,back='#4a2a4a',front='#1a1020';
 const tri=(x,b,wd,ht,c)=>{for(let k=0;k<ht;k+=2){const ww=wd*(1-k/ht);r(x+(wd-ww)/2,b-k-2,ww,2,c)}};
 tri(4,B+4,70,40,back);tri(48,B+4,50,28,back);// terrils
 r(250,B-60,3,60,back);r(222,B-60,46,3,back);r(236,B-57,1,20,back);r(286,B-50,3,50,back);r(270,B-50,36,3,back);// grues
 r(206,B-46,8,46,back);r(204,B-52,12,6,back);r(207,B-50,6,3,'#ffd23f');// phare
 const belfry=(x,ht)=>{r(x,B-ht,14,ht,front);r(x+2,B-ht-10,10,10,front);r(x-1,B-ht+4,16,2,front);tri(x+3,B-ht-10,8,16,front);r(x+6,B-ht+10,2,2,'#ffd23f')};
 const gables=(x,n)=>{for(let i=0;i<n;i++){const hh=26+hs(i+x)*14,xx=x+i*13;r(xx,B-hh,12,hh,front);for(let k=0;k<4;k++)r(xx+k*1.5,B-hh-(k+1)*3,12-k*3,3,front);r(xx+4,B-hh+6,3,4,'#ffd23f')}};
 belfry(30,70);gables(48,6);
 r(132,B-56,12,56,front);r(166,B-56,12,56,front);r(140,B-40,30,40,front);tri(132,B-56,12,22,front);tri(166,B-56,12,22,front);tri(146,B-40,18,12,front);r(152,B-30,6,8,'#ffd23f');// cathédrale
 tri(176,B+2,70,24,front);r(196,B-38,30,16,front);r(204,B-50,12,14,front);for(let k=0;k<4;k++)r(196+k*8,B-41,4,3,front);r(206,B-46,3,3,'#ffd23f');// château
 r(250,B-18,30,18,'#2a1a20');r(248,B-22,34,4,'#e0302a');r(254,B-14,22,6,'#ffd23f');// fritkot
 r(0,B,w,h-B,front);
 for(let i=0;i<14;i++)r(hs(i+30)*w,B+2+hs(i+40)*8,2,1,'#3a2a3a')}
function buildHeroes(){const box=$('#cards');box.innerHTML='';
 [0,1,2].forEach(r=>{const c=document.createElement('div');c.className='card';const h=document.createElement('h2');h.textContent=t('reg')[r];c.append(h);
  const duo=document.createElement('div');duo.className='duo';
  [0,1].forEach(f=>{const i=r*2+f,b=document.createElement('button');b.className='hero';b.setAttribute('aria-label',HEROES[i].n+', '+t('reg')[r]+', '+t('diff')[r]);
   const cc=document.createElement('canvas');cc.width=20;cc.height=26;cc.getContext('2d').drawImage(HF[i][0],0,0);const n=document.createElement('span');n.textContent=HEROES[i].n;b.append(cc,n);
   b.onclick=()=>{audioInit();TM='ini';TMa={slot:TMa.slot,hero:i};buildCards()};duo.append(b)});
  c.append(duo);const d=document.createElement('div');d.className='diff';const pp=document.createElement('span');pp.className='pips';const col=['#5ac85a','#ffb020','#ff4a3a'][r];
  for(let k=0;k<3;k++){const ii=document.createElement('i');if(k<=r)ii.style.background=col;pp.append(ii)}const dl=document.createElement('span');dl.textContent=t('diff')[r];d.append(pp,dl);c.append(d);box.append(c)})}
function applyLang(){document.documentElement.lang=lang;$('#sub').textContent=t('sub');$('#keys').textContent=t('keys');$('#rot').textContent=t('rot');
 $('#bThrowL').textContent=t('lancer');$('#bJumpL').textContent=t('saut');document.querySelectorAll('.langs button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));buildCards()}
document.querySelectorAll('.langs button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem('ff-lang',lang)}catch(e){}applyLang()});
applyLang();setMute(muted);resize();loop();
window.__ff={get m(){return MP},showMap,get s(){return{tl,items,state,P,ammo,zone,boss,camX,camY,ents,movers,lvl,holes,arena,bossOn,shots,eshots}},newGame,K,tp:(x,y=20)=>{P.x=x;P.y=y;P.vy=0},setT:v=>{tl=v},get C0(){return C0},victory};
$('#game').addEventListener('pointerdown',()=>{if(state==='map'){audioInit();mapSkip()}else if(state==='zone')zoneGo()});
if(location.hash==='#trajets'){hero=0;const go=i=>showMap({kind:'trip',leg:i,onEnd:()=>i<6?go(i+1):toMenu()});go(0)}
if(location.hash==='#boss'){newGame(4);P.x=AX-30;P.y=GY-40}
if(location.hash==='#tournai')newGame(0,1);
if(location.hash==='#ostende')newGame(0,2);
if(location.hash==='#gand')newGame(0,3);
if(location.hash==='#liege')newGame(0,4);
if(location.hash==='#anvers')newGame(0,5);
if(location.hash==='#charleroi')newGame(0,6);
if(location.hash==='#metro'){newGame(2,6);P.x=70*T;P.y=GY-30}
if(location.hash==='#conducteur'){newGame(2,6);P.x=120*T;P.y=GY-30}
if(location.hash==='#villehaute'){newGame(2,6);P.x=144*T;P.y=GY-30}
if(location.hash==='#terrils'){newGame(2,6);P.x=216*T;P.y=GY-30}
if(location.hash.startsWith('#golem')){newGame(+(location.hash.slice(6)||4),6);P.x=AX-30;P.y=GY-40}
if(location.hash==='#bruxelles')newGame(0,7);
if(location.hash.startsWith('#train')){hero=+(location.hash.slice(6)||0);startBonus(1,()=>startLevel(2))}
if(location.hash.startsWith('#fin')){newGame(+(location.hash.slice(4)||0),7);startFin(teaserEnd)}
if(location.hash==='#heysel'){newGame(2,7);P.x=86*T;P.y=GY-30}
if(location.hash==='#europe'){newGame(2,7);P.x=172*T;P.y=GY-30}
if(location.hash==='#midi'){newGame(2,7);P.x=257*T;P.y=GY-30}
if(location.hash==='#chef'){newGame(2,7);P.x=275*T;P.y=GY-30}
if(location.hash==='#marolles'){newGame(2,7);P.x=342*T;P.y=GY-30}
if(location.hash.startsWith('#ministre')){newGame(+(location.hash.slice(9)||4),7);P.x=AX-30;P.y=GY-40}
if(location.hash==='#port'){newGame(2,5);P.x=70*T;P.y=GY-30}
if(location.hash==='#wapper'){newGame(2,5);P.x=190*T;P.y=GY-30}
if(location.hash==='#grotemarkt'){newGame(2,5);P.x=216*T;P.y=GY-30}
if(location.hash.startsWith('#antigoon')){newGame(+(location.hash.slice(9)||4),5);P.x=AX-30;P.y=GY-40}
if(location.hash==='#bueren'){newGame(2,4);P.x=76*T;P.y=GY-30}
if(location.hash==='#nanesse'){newGame(2,4);P.x=186*T;P.y=GY-30}
if(location.hash.startsWith('#tchantches')){newGame(+(location.hash.slice(11)||4),4);P.x=AX-30;P.y=GY-40}
if(location.hash==='#champion'){newGame(2,3);P.x=212*T;P.y=GY-30}
if(location.hash==='#remparts'){newGame(2,3);P.x=244*T;P.y=GY-30}
if(location.hash.startsWith('#charles')){newGame(+(location.hash.slice(8)||4),3);P.x=AX-30;P.y=GY-40}
if(location.hash.startsWith('#moules')){newGame(+(location.hash.slice(7)||4),2);P.x=AX-30;P.y=GY-40}
if(location.hash==='#reine'){newGame(2,2);P.x=246*T;P.y=GY-40}
if(location.hash==='#cathedrale'){newGame(2,1);P.x=(C0+3)*T;P.y=GY-30}
if(location.hash.startsWith('#gargouille')){newGame(+(location.hash.slice(11)||4),1);P.x=(C0+8)*T;P.y=AGY-24;const c=camTarget();camX=c[0];camY=c[1]}
