/* Fritkot Fury · Audio, sons, lecteur de musique */
/* ---------- Audio ---------- */
let AC=null,master=null,muted=false;
try{muted=localStorage.getItem('ff-mute')==='1'}catch(e){}
function audioInit(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:.5;master.connect(AC.destination)}catch(e){AC=null}}
function tone(f,d,type='square',v=.12,slide=0,delay=0){if(!AC||!f)return;const t0=AC.currentTime+Math.max(0,delay);const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide),t0+d);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03)}
function noise(d,v=.15){if(!AC)return;const b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(master);s.start()}
function bellT(f,d,v,delay=0){if(!AC||!f)return;const t0=AC.currentTime+Math.max(0,delay);[[1,1],[2.76,.42],[5.4,.16],[.5,.35]].forEach(([m,a])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v*a,t0+.008);g.gain.exponentialRampToValueAtTime(.0004,t0+d*(m>2?.45:1));o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.05)})}
const sfx={jump:()=>tone(300,.14,'square',.08,300),throw:()=>tone(700,.08,'square',.06,-400),pop:()=>{noise(.12,.12);tone(220,.1,'square',.06,-120)},
 hurt:()=>tone(240,.3,'sawtooth',.12,-180),pick:()=>{tone(880,.07,'square',.07);tone(1320,.1,'square',.07,0,.07)},heal:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.1,'square',.07,0,i*.07)),
 boss:()=>{noise(.15,.18);tone(110,.2,'sawtooth',.12,-40)},roar:()=>{tone(90,.6,'sawtooth',.16,-40);noise(.5,.12)},sun:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,.15,'triangle',.08,0,i*.08)),
 win:()=>[523,659,784,1046,784,1046].forEach((f,i)=>tone(f,.18,'square',.08,0,i*.13)),die:()=>[392,330,262,196].forEach((f,i)=>tone(f,.2,'square',.08,0,i*.15))};
const NOTE=n=>{if(n==='.')return 0;const m=n.match(/([A-G])(#?)(\d)/);return 440*2**(({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0)+(+m[3])*12-57)/12)};
const mkSong=(bpm,m,b)=>({bpm,m:m.split(' ').map(NOTE),b:b.split(' ').map(NOTE)});
let song=null,step=0,nextT=0,seqT=null;
function playSong(s){song=s;step=0;if(!AC)return;nextT=AC.currentTime+.05;if(!seqT)seqT=setInterval(sched,25)}
function sched(){if(!AC||!song)return;const sp=60/(song.bpm*((!bossOn&&tl<=20&&state==='play')?1.5:1))/2;while(nextT<AC.currentTime+.15){const m=song.m[step%song.m.length],b=song.b[step%song.b.length],d=nextT-AC.currentTime;if(song.inst==='bell'){if(m)bellT(m,sp*3.2,.06,d);if(b)bellT(b,sp*7,.09,d)}else{if(m)tone(m,sp*.85,'square',.035,0,d);if(b)tone(b,sp*1.8,'triangle',.08,0,d)}step++;nextT+=sp}}
function setMute(m){muted=m;if(master)master.gain.value=m?0:.5;$('#bMute').style.opacity=m?.4:1;try{localStorage.setItem('ff-mute',m?'1':'0')}catch(e){}}

