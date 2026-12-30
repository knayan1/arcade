let tx=260,wall=0,wind=0,shots,ball=null,pull=null,from;
board.innerHTML='<canvas width="360" height="320" style="cursor:crosshair"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
G.setup('cannon','Cannon Lab','Drag back anywhere and release. A longer pull gives more power.',l=>{tx=180+Math.random()*150;shots=G.hard?3:5;wall=G.hard?Math.min(140,60+l*10):0;wind=G.hard?Math.round(Math.random()*80-40):0;ball=null});
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*320/r.height]};
cv.onpointerdown=e=>{if(!G.playing||ball||G.paused)return;cv.setPointerCapture(e.pointerId);from=pos(e);pull=[0,0]};
cv.onpointermove=e=>{if(!pull)return;const p=pos(e),x=from[0]-p[0],y=from[1]-p[1],k=Math.min(1,120/(Math.hypot(x,y)||1));pull=[x*k,y*k]};
cv.onpointerup=()=>{if(pull&&Math.hypot(...pull)>15){ball={x:20,y:290,vx:pull[0]*4,vy:pull[1]*4};shots--}pull=null};cv.onpointercancel=()=>pull=null;
G.hint=()=>'Pull down and left at about 45 degrees, to around power '+Math.min(100,Math.round(Math.sqrt((tx-20)*300)/4.8))+(wall?', steeper to clear the wall.':'.');
(function loop(){c.clearRect(0,0,360,320);c.fillStyle='#4c9a4f';c.fillRect(0,296,360,24);c.fillStyle='#d8483b';c.fillRect(tx-(G.hard?9:16),284,G.hard?18:32,12);c.fillStyle='#7a5230';c.fillRect(120,296-wall,12,wall);
c.fillStyle='#201a4d';c.beginPath();c.arc(20,290,12,0,7);c.fill();c.save();c.translate(20,290);c.rotate(pull&&(pull[0]||pull[1])?Math.atan2(pull[1],pull[0]):-.78);c.fillRect(0,-7,30,14);c.restore();
c.font='bold 14px sans-serif';let t=`Shots ${shots??'-'}   Wind ${wind}`;
if(pull){t+=`   Power ${Math.round(Math.hypot(...pull)/1.2)}`;let x=20,y=290,vx=pull[0]*4,vy=pull[1]*4;for(let i=0;i<6;i++){x+=vx*.05;y+=vy*.05;vy+=15;c.fillRect(x,y,3,3)}}c.fillText(t,10,22);
if(ball&&!G.paused)for(let i=0;i<2&&ball;i++){const b=ball,d=1/120;b.vx+=wind*d;b.vy+=300*d;b.x+=b.vx*d;b.y+=b.vy*d;
const blocked=wall&&b.x>115&&b.x<137&&b.y>291-wall;
if(blocked||b.y>=291&&b.vy>0||b.x>370||b.x<-10){const off=b.x-tx,ok=!blocked&&Math.abs(off)<(G.hard?14:21)&&b.y>=291;ball=null;
if(ok)G.score((shots+1)*100),G.end(true,'Direct hit!');else{const m=blocked?'Hit the wall.':off<0?'Fell short.':'Too far.';G.say(m);if(!shots)G.end(false,'Out of shots. '+m)}}}
if(ball){c.beginPath();c.arc(ball.x,ball.y,5,0,7);c.fill()}requestAnimationFrame(loop)})();
