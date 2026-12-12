/* Fritkot Fury · Sprites communs (héros, objets, Durbuy) */
/* ---------- Sprites ---------- */
const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn((x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x,y,a,b)},g);return c};
const tint=(src,col,a)=>mk(src.width,src.height,(p,g)=>{g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,src.width,src.height)});
function pol(src,oc='#140a06'){const w=src.width,h=src.height,a=src.getContext('2d').getImageData(0,0,w,h).data;const op=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]>128;
 const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const g=c.getContext('2d'),id=g.createImageData(w+2,h+2),o=id.data,orr=parseInt(oc.slice(1,3),16),og=parseInt(oc.slice(3,5),16),ob=parseInt(oc.slice(5,7),16);
 for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){const j=((y+1)*(w+2)+x+1)*4;if(op(x,y)){const i=(y*w+x)*4;let f=1;if(!op(x,y-1))f=1.25;else if(!op(x,y+1))f=.72;else if(!op(x+1,y))f=.82;else if(!op(x-1,y))f=1.1;o[j]=Math.min(255,a[i]*f+(f>1?12:0));o[j+1]=Math.min(255,a[i+1]*f+(f>1?12:0));o[j+2]=Math.min(255,a[i+2]*f+(f>1?12:0));o[j+3]=255}
  else if(op(x-1,y)||op(x+1,y)||op(x,y-1)||op(x,y+1)){o[j]=orr;o[j+1]=og;o[j+2]=ob;o[j+3]=255}}
 g.putImageData(id,0,0);c.ol=1;return c}
const grid=(rows,map)=>mk(rows[0].length,rows.length,p=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(map[ch])p(x,y,1,1,map[ch])})));
function heroFrame(i,fr){const H=HEROES[i],c=PAL[i],r=H.r,f=H.f,o=3;
 return mk(18,24,p=>{
  if(r===2){p(o-2,9,3,7,'#d9752b');p(o-2,12,3,1,'#a85520');p(o-1,8,1,1,'#a85520')}
  if(f){if(r===1)p(o,3,2,5,c.hr);else{p(o,2,3,8,c.hr);p(o-1,4,1,5,c.hr)}}
  if(r===0){const k=fr%2;p(o-2,9+k,3,2,'#c8202a');p(o-3,10+k,2,1,'#f2c230')}
  const L=(x,y,w,h)=>{if(r===1){const s=Math.min(h,2);p(x,y,w,s,c.pt);if(h>s)p(x,y+s,w,h-s,c.sk)}else p(x,y,w,h,c.pt)};
  const F=(x,y,w)=>{p(x,y,w,2,c.sh);if(r===2)p(x,y-1,w-1,1,c.sh)};
  if(fr===0){L(o+3,17,2,5);L(o+6,17,2,5);F(o+3,22,3);F(o+6,22,3)}
  else if(fr===1){L(o+1,17,2,5);L(o+7,17,2,5);F(o,22,3);F(o+7,22,3)}
  else if(fr===2){L(o+4,17,3,5);F(o+4,22,4)}
  else{L(o+2,17,2,3);F(o+1,20,3);L(o+6,17,2,2);L(o+7,18,2,2);F(o+8,19,3)}
  p(o+2,9,7,8,c.tp);p(o+2,16,7,1,c.t2);
  if(r===1){p(o+2,11,7,1,c.t2);p(o+2,14,7,1,c.t2)}
  p(o+1,10,1,5,c.t2);p(o+1,15,1,1,c.sk);
  p(o+4,8,3,1,c.sk);p(o+3,3,6,5,c.sk);p(o+9,5,1,1,c.sk);
  p(o+2,1,7,2,c.hr);p(o+1,2,2,4,c.hr);p(o+3,3,1,1,c.hr);
  p(o+7,4,2,2,'#fff');p(o+8,4,1,2,'#20160f');p(o+7,6,1,1,'#f09080');p(o+7,7,2,1,'#b0604a');p(o+4,4,2,1,c.sk);
  p(o+7,10,3,2,c.tp);p(o+10,10,1,2,c.sk);
  if(r===0){p(o+2,8,7,2,'#c8202a');p(o+2,9,7,1,'#f2c230');p(o+10,8,2,5,'#c9ced6');p(o+10,7,2,1,'#c8202a');p(o+11,9,1,3,'#9aa0aa');
   if(!f){p(o+1,0,9,2,'#5a5a5a');p(o+8,2,3,1,'#444')}}
  if(r===1){p(o+1,0,9,3,'#f5d63b');p(o+3,0,1,1,'#1d1d1d');p(o+6,0,1,1,'#1d1d1d');p(o+7,3,3,1,'#1d1d1d');p(o+10,9,2,2,'#e6c14a');p(o+10,11,2,1,'#b8902a')}
  if(r===2){p(o+11,7,1,17,'#8a5a2b');p(o+11,9,1,2,'#333');p(o+1,0,9,2,'#7d8a4a');p(o,2,11,1,'#66723a')}
 })}
const HFr=HEROES.map((h,i)=>{const a=[0,1,2,3].map(f=>heroFrame(i,f));const c0=heroFrame(i,1);a.push(mk(18,24,(p,g)=>{g.drawImage(a[0],0,0,18,12,0,10,18,12);g.drawImage(c0,0,21,18,3,0,21,18,3)}));return a});
const HF=HFr.map(a=>a.map(c=>pol(c))),HB=HFr.map(a=>a.map(c=>pol(tint(c,'#ff3a2a',.4)))),HG=HFr.map(a=>a.map(c=>pol(tint(c,'#ffe040',.45))));
const SP={};
SP.pig=[0,1].map(f=>mk(14,10,p=>{p(0,5,3,2,'#6a6f7a');p(3,4,8,4,'#8a8f9a');p(9,3,2,3,'#5aa08a');p(10,1,3,3,'#7a7f8c');p(13,2,1,1,'#e0a040');p(11,2,1,1,'#e04020');if(f)p(4,0,5,4,'#a8adb8');else p(4,6,5,3,'#a8adb8');p(6,8,1,2,'#d06060');p(8,8,1,2,'#d06060')}));
SP.gull=[0,1].map(f=>mk(16,10,p=>{p(1,4,3,2,'#dcdcdc');p(4,4,8,3,'#f6f6f6');p(11,2,3,3,'#f6f6f6');p(14,3,2,1,'#f0c020');p(15,4,1,1,'#d03030');p(12,3,1,1,'#222');if(f){p(3,0,4,4,'#9aa4ad');p(8,0,4,4,'#9aa4ad');p(3,0,2,1,'#222');p(10,0,2,1,'#222')}else{p(2,6,4,3,'#9aa4ad');p(8,6,4,3,'#9aa4ad');p(2,8,2,1,'#222')}p(7,7,1,2,'#f0c020')}));
SP.ctrl=[0,1].map(g=>[0,1].map(f=>mk(18,24,p=>{const o=3,sk=g?'#c98d63':'#f0c8a0',U='#2a3a6e',U2='#1f2c55';
 if(g)p(o,3,2,7,'#3a2516');
 if(f){p(o+1,17,2,5,U2);p(o+7,17,2,5,U2);p(o,22,3,2,'#111');p(o+7,22,3,2,'#111')}else{p(o+3,17,2,5,U2);p(o+6,17,2,5,U2);p(o+3,22,3,2,'#111');p(o+6,22,3,2,'#111')}
 p(o+2,9,7,8,U);p(o+2,12,7,1,'#c8e04a');p(o+2,16,7,1,'#111');p(o+5,10,1,1,'#f2c230');p(o+1,10,1,5,U2);p(o+1,15,1,1,sk);
 p(o+4,8,3,1,sk);p(o+3,3,6,5,sk);p(o+9,5,1,1,sk);p(o+7,4,2,2,'#fff');p(o+8,4,1,2,'#222');
 if(!g)p(o+6,6,4,1,'#5a3a22');else p(o+7,7,2,1,'#b0604a');
 p(o+2,0,8,3,U2);p(o+8,3,4,1,'#111');p(o+4,1,2,1,'#f2c230');
 p(o+7,10,3,2,U);p(o+10,9,3,5,'#f4f4f4');p(o+11,10,1,1,'#888');p(o+11,12,1,1,'#888')})));
SP.hog=[0,1].map(f=>mk(14,10,p=>{p(1,1,9,6,'#5a4030');[[1,1],[3,0],[5,0],[7,0],[9,1],[0,3],[0,5]].forEach(([x,y])=>p(x,y,1,1,'#e8d8b8'));p(2,2,1,1,'#e8d8b8');p(6,2,1,1,'#e8d8b8');p(4,3,1,1,'#e8d8b8');p(8,4,1,1,'#e8d8b8');p(9,3,3,4,'#d8b890');p(12,5,2,2,'#d8b890');p(13,5,1,1,'#111');p(10,4,1,1,'#111');p(1,6,9,1,'#3a2818');if(f){p(2,7,2,2,'#7a5a40');p(7,7,2,2,'#7a5a40')}else{p(3,7,2,2,'#7a5a40');p(8,7,2,2,'#7a5a40')}}));
SP.cone=mk(10,12,p=>{p(4,0,2,2,'#f47a20');p(3,2,4,2,'#f47a20');p(3,4,4,2,'#fff');p(2,6,6,1,'#f47a20');p(2,7,6,1,'#fff');p(2,8,6,1,'#f47a20');p(0,9,10,3,'#d0501a')});
function boarSp(s,f,red){return mk(28*s,18*s,p0=>{const p=(x,y,w,h,c)=>p0(x*s,y*s,w*s,h*s,c);
 const body=red?'#6a3a26':'#5a3e2b',dark=red?'#3a1a10':'#3a2618';
 p(1,5,2,1,dark);p(0,4,1,2,dark);
 [5,10,15,19].forEach((x,i)=>p(x+((i+f)%2?1:0),13,3,(i+f)%2?5:4,dark));
 p(3,4,19,9,body);p(6,11,13,2,'#6e5038');p(6,1,14,4,dark);[7,10,13,16].forEach(x=>p(x,0,1,1,dark));
 p(19,5,7,8,body);p(19,3,3,3,dark);p(25,9,3,4,'#9a7a6a');p(27,10,1,1,'#2a1a10');p(24,12,1,3,'#f4f0e0');
 if(red){p(22,7,2,2,'#ff2a2a');p(21,6,4,1,'#1a0f08')}else{p(22,7,2,2,'#fff');p(23,7,1,1,'#111')}})}
SP.boar=[0,1].map(f=>boarSp(1,f,0));
SP.boss=[[0,1].map(f=>boarSp(2,f,0)),[0,1].map(f=>boarSp(2,f,1))];
SP.marc=[0,1].map(f=>mk(14,9,p=>{p(1,2,10,5,'#a07a50');p(2,3,8,1,'#e0c090');p(2,5,8,1,'#e0c090');p(10,2,3,5,'#a07a50');p(13,4,1,2,'#c09a80');p(11,3,1,1,'#111');p(0,3,1,1,'#6a4a30');if(f){p(2,7,2,2,'#6a4a30');p(8,7,2,2,'#6a4a30')}else{p(3,7,2,2,'#6a4a30');p(7,7,2,2,'#6a4a30')}}));
SP.waf=mk(12,9,p=>{p(0,0,12,9,'#e0a640');for(let i=0;i<4;i++)p(i*3+1,0,1,9,'#b8802a');for(let j=0;j<3;j++)p(0,j*3+1,12,1,'#b8802a');p(2,2,1,1,'#fff');p(8,5,1,1,'#fff');p(5,0,1,1,'#fff');p(10,7,1,1,'#fff')});
SP.fri=mk(10,13,p=>{[[2,0,5],[4,1,4],[6,0,5],[3,2,4],[7,2,3],[5,0,3]].forEach(([x,y,h])=>p(x,y,1,h,'#ffd23f'));p(3,3,4,2,'#fff6d0');p(1,5,8,3,'#e0302a');p(2,8,6,2,'#e0302a');p(3,10,4,2,'#e0302a');p(4,12,2,1,'#e0302a');p(1,6,8,1,'#fff')});
SP.am=[mk(7,7,p=>{p(1,0,5,7,'#5aa83a');p(0,1,7,5,'#5aa83a');p(2,1,3,5,'#8ad060');p(3,0,1,7,'#3a7a2a')}),
 mk(8,6,p=>{p(0,0,8,6,'#b86a2a');p(1,1,6,4,'#d08a40');p(2,2,1,1,'#8a4a1a');p(5,2,1,1,'#8a4a1a');p(3,3,2,1,'#8a4a1a')}),
 mk(7,7,p=>{p(1,0,5,7,'#4a2a18');p(0,1,7,5,'#4a2a18');p(2,1,3,2,'#6a3e24');p(2,3,3,1,'#e6c14a')}),
 mk(8,6,p=>{p(1,0,6,6,'#1e2a44');p(0,1,8,4,'#1e2a44');p(2,1,3,1,'#6a8aba');p(1,3,6,1,'#0e1424');p(6,1,1,1,'#f0e8d0')})];
SP.acorn=mk(6,7,p=>{p(0,0,6,3,'#6a4a2a');p(1,2,4,1,'#8a6a3a');p(1,3,4,3,'#b8802a');p(2,6,2,1,'#b8802a');p(2,0,2,1,'#3a2a1a')});
SP.tick=mk(8,6,p=>{p(0,0,8,6,'#f4f4f4');p(1,1,6,1,'#e0302a');p(1,3,5,1,'#888');p(1,4,3,1,'#888')});
SP.mud=mk(7,5,p=>{p(1,0,5,5,'#5a3a1e');p(0,1,7,3,'#5a3a1e');p(2,1,2,1,'#7a5a3a')});
const HR=[".XX.XX.","XwXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."];
SP.hf=grid(HR,{X:'#e0302a',w:'#fff'});SP.he=grid(HR,{X:'#3a2a2a',w:'#3a2a2a'});
SP.bier=mk(8,12,p=>{p(1,0,6,3,'#fffbe8');p(0,1,8,2,'#fffbe8');p(1,3,6,7,'#f0a020');p(2,4,1,5,'#ffd870');p(4,6,1,1,'#ffe0a0');p(5,4,1,1,'#ffe0a0');p(3,10,2,1,'#d8e4f0');p(1,11,6,1,'#d8e4f0')});
['pig','gull','boar','marc','am','hog'].forEach(k=>SP[k]=SP[k].map(c=>pol(c)));SP.ctrl=SP.ctrl.map(a=>a.map(c=>pol(c)));SP.boss=SP.boss.map(a=>a.map(c=>pol(c)));['cone','waf','fri','acorn','mud','tick','hf','he','bier'].forEach(k=>SP[k]=pol(SP[k]));

