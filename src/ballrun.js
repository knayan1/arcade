let x=180,walls=[],n=0,need=0,v=0,wait=0;
board.innerHTML='<canvas width="360" height="420" style="touch-action:none"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
cv.onpointermove=cv.onpointerdown=e=>{const r=cv.getBoundingClientRect();if(G.playing&&!G.paused)x=(e.clientX-r.left)*360/r.width};
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')x-=30;if(e.key==='ArrowRight')x+=30});
G.setup('ballrun','Ball Run','Drag to steer the ball through the gaps.',l=>{walls=[];n=0;wait=0;need=(G.hard?20:10)+l*3;v=(G.hard?120:80)+l*12});
G.hint=()=>'Look at the next gap, not at the ball.';let last=0;
(function loop(now=0){const d=Math.min(.03,(now-last)/1000);last=now;x=Math.max(10,Math.min(350,x));
if(G.playing&&!G.paused){if((wait-=d)<=0){wait=(G.hard?200:240)/v;walls.push({y:-20,g:20+Math.random()*230,w:G.hard?75:100})}
for(const w of walls){w.y+=v*d;if(w.y>362&&w.y<390&&(x-10<w.g||x+10>w.g+w.w))G.end(false,'Bumped into a wall.');if(!w.p&&w.y>390){w.p=1;G.score(++n);if(n>=need)G.end(true,'Great run!')}}}
c.clearRect(0,0,360,420);c.fillStyle='#201a4d';walls.forEach(w=>{c.fillRect(0,w.y,w.g,14);c.fillRect(w.g+w.w,w.y,360,14)});c.fillStyle='#d8483b';c.beginPath();c.arc(x,380,10,0,7);c.fill();requestAnimationFrame(loop)})();
