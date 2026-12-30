let cut=[],S=[],cur,n=0,need=0,sp=0;
board.innerHTML='<canvas width="360" height="420"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
const nxt=()=>cur={x:0,w:S.at(-1).w,d:1};
cv.onpointerdown=()=>{if(!G.playing||G.paused)return;const p=S.at(-1),a=Math.max(cur.x,p.x),b=Math.min(cur.x+cur.w,p.x+p.w);if(b<=a)return G.end(false,'The block fell.');const y=400-Math.min(S.length,14)*24;if(cur.x<a)cut.push({x:cur.x,w:a-cur.x,y,v:0,s:-1,r:0});if(cur.x+cur.w>b)cut.push({x:b,w:cur.x+cur.w-b,y,v:0,s:1,r:0});S.push({x:a,w:b-a});G.score(++n);if(n>=need)G.end(true,'Tall tower!');else nxt()};
G.setup('tower','Tower Stack','Tap to drop each block on the one below.',l=>{S=[{x:100,w:160}];n=0;need=(G.hard?14:7)+l*2;cut=[];sp=(G.hard?110:70)+l*10;nxt()});
G.hint=()=>'Tap just as the edges line up.';let last=0;
(function loop(now=0){const d=Math.min(.03,(now-last)/1000);last=now;if(cur&&G.playing&&!G.paused){cur.x+=cur.d*sp*d;if(cur.x<0)cur.d=1;if(cur.x+cur.w>360)cur.d=-1}
c.clearRect(0,0,360,420);const top=S.slice(-14);top.forEach((b,i)=>{c.fillStyle=`hsl(${(S.length-top.length+i)*25} 70% 55%)`;c.fillRect(b.x,400-i*24,b.w,22)});if(cur&&G.playing){c.fillStyle='#201a4d';c.fillRect(cur.x,400-top.length*24,cur.w,22)}for(const q of cut){q.v+=700*d;q.y+=q.v*d;q.x+=q.s*40*d;q.r+=q.s*3*d;c.save();c.translate(q.x+q.w/2,q.y+11);c.rotate(q.r);c.fillStyle="#d8483b";c.fillRect(-q.w/2,-11,q.w,22);c.restore()}cut=cut.filter(q=>q.y<450);requestAnimationFrame(loop)})();
