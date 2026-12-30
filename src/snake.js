let s=[[7,7]],d=1,q=1,food=[11,7],n=0,need=0,t=0;
board.innerHTML='<canvas width="300" height="300"></canvas>';const cv=board.firstChild;cv.id='snakecv';const c=cv.getContext('2d');
G.swipe(cv,x=>{if((x^1)!==d)q=x});
const place=()=>{do food=[Math.random()*15|0,Math.random()*15|0];while(s.some(p=>p+''===food+''))};
G.setup('snake','Snake','Swipe or use arrow keys. Eat the food, avoid walls and yourself.',l=>{s=[[7,7]];d=q=1;n=0;need=(G.hard?12:6)+l*2;place()});
G.hint=()=>'Stay near the edges and leave yourself room to turn.';
setInterval(()=>{if(G.playing&&!G.paused){d=q;const h=[s[0][0]+[-1,1,0,0][d],s[0][1]+[0,0,-1,1][d]];
if(h.some(v=>v<0||v>14)||s.slice(0,-1).some(p=>p+''===h+''))G.end(false,'Crashed!');else{s.unshift(h);if(h+''===food+''){G.score(++n);place();if(n>=need)G.end(true,'Well fed!')}else s.pop()}}
c.clearRect(0,0,300,300);c.fillStyle='#d8483b';c.fillRect(food[0]*20+3,food[1]*20+3,14,14);c.fillStyle='#2f9e44';s.forEach(p=>c.fillRect(p[0]*20+1,p[1]*20+1,18,18))},G.hard?110:160);
