let N=9,open=[],at=0,left=0,timer;
board.innerHTML='<canvas width="360" height="360"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
const step=d=>[-1,1,-N,N][d];
function draw(){const z=360/N;c.clearRect(0,0,360,360);c.strokeStyle='#201a4d';c.lineWidth=3;open.forEach((o,i)=>{const x=i%N*z,y=(i/N|0)*z;[[x,y,x,y+z],[x+z,y,x+z,y+z],[x,y,x+z,y],[x,y+z,x+z,y+z]].forEach((l,d)=>{if(!o.has(d)){c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke()}})});
c.fillStyle='#2f9e44';c.fillRect(360-z*.75,360-z*.75,z*.5,z*.5);c.fillStyle='#d8483b';c.beginPath();c.arc((at%N+.5)*z,((at/N|0)+.5)*z,z*.3,0,7);c.fill()}
G.swipe(cv,d=>{if(!G.playing||G.paused||!open[at].has(d))return;at+=step(d);draw();if(at===N*N-1){clearInterval(timer);G.score(left*10);G.end(true,'You escaped!')}});
G.setup('escape','Escape','Swipe to reach the green exit before time runs out.',l=>{N=Math.min(18,(G.hard?11:7)+l);open=[...Array(N*N)].map(()=>new Set);const seen=new Set([0]),s=[0];
while(s.length){const i=s.at(-1),o=[0,1,2,3].filter(d=>{const j=i+step(d);return j>=0&&j<N*N&&(d>1||(j/N|0)===(i/N|0))&&!seen.has(j)});if(!o.length){s.pop();continue}const d=o[Math.random()*o.length|0],j=i+step(d);open[i].add(d);open[j].add(d^1);seen.add(j);s.push(j)}
at=0;left=G.hard?N*3:N*6;draw();clearInterval(timer);timer=setInterval(()=>{if(G.paused)return;G.say(--left+' seconds');if(left<=0){clearInterval(timer);G.end(false,'Time up.')}},1000)});
G.hint=()=>'Trace backwards from the green exit.';
