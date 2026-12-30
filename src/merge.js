let pts=0,f=[],next,goal,over,cool;const R=[14,19,25,32,40,49,60],C=['#d8483b','#e8718d','#8a4fd0','#f08c2e','#e5b800','#4c9a4f','#1c7ed6'],LINE=80;
board.innerHTML='<canvas width="320" height="420"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
G.setup('merge','Fruit Merge','Merge matching fruit to make the goal size.',l=>{f=[];pts=0;next=0;over=0;cool=0;goal=Math.min(6,(G.hard?5:4)+(l>3))});
cv.onpointerup=e=>{if(!G.playing||G.paused||cool>0)return;const r=cv.getBoundingClientRect(),n=R[next];f.push({x:Math.max(n,Math.min(320-n,(e.clientX-r.left)*320/r.width)),y:40,vx:0,vy:0,k:next});next=Math.random()*(G.hard?4:3)|0;cool=30};
G.hint=()=>'Drop the next fruit beside one of the same colour.';
function step(){cool--;for(const a of f){a.vy+=.35;a.x+=a.vx;a.y+=a.vy;a.vx*=.9;const r=R[a.k];if(a.x<r){a.x=r;a.vx=0}if(a.x>320-r){a.x=320-r;a.vx=0}if(a.y>420-r){a.y=420-r;a.vy=0}}
for(let i=0;i<f.length;i++)for(let j=i+1;j<f.length;j++){const a=f[i],b=f[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,o=R[a.k]+R[b.k]-d;if(o<=0||a.gone||b.gone)continue;
if(a.k===b.k&&a.k<6){a.k++;pts+=a.k*10;G.score(pts);a.x+=dx/2;a.y+=dy/2;b.gone=1;if(a.k>=goal)G.end(true,'Goal fruit made!');continue}
const x=dx/d*o/2,y=dy/d*o/2;a.x-=x;a.y-=y;b.x+=x;b.y+=y;a.vx-=x*.2;a.vy-=y*.2;b.vx+=x*.2;b.vy+=y*.2}
f=f.filter(a=>!a.gone);over=cool<0&&f.some(a=>a.y-R[a.k]<LINE&&Math.abs(a.vy)<1)?over+1:0;if(over>120)G.end(false,'The pile crossed the line.')}
const dot=(x,y,k)=>{c.fillStyle=C[k]+'55';c.beginPath();c.arc(x,y,R[k],0,7);c.fill();c.fillStyle='#000';c.font=R[k]*1.5+'px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(['🍒','🍓','🍇','🍊','🍎','🍑','🍉'][k],x,y+2);c.textAlign='left';c.textBaseline='alphabetic'};
(function loop(){if(G.playing&&!G.paused)step();c.clearRect(0,0,320,420);c.fillStyle='#d8483b';c.fillRect(0,LINE,320,2);f.forEach(a=>dot(a.x,a.y,a.k));
if(goal){dot(160,30,next);dot(285,35,Math.min(goal,4));c.fillStyle='#201a4d';c.font='bold 13px sans-serif';c.fillText('Next ↑',140,70);c.fillText('Goal: size '+(goal+1),10,20)}requestAnimationFrame(loop)})();
