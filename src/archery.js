let arrows,score,need,wind,ty,t=0,shot=null,pull=null;
G.setup('archery','Wind Archer','Drag back anywhere on the field and release, like a bowstring.',l=>{arrows=5;score=0;shot=null;need=Math.min(40,(G.hard?22:16)+l*2);wind=G.hard?(Math.random()-.5)*(120+l*20):0;ty=110+Math.random()*130});
board.innerHTML='<canvas width="360" height="360"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*360/r.height]};
let from;cv.onpointerdown=e=>{if(!G.playing||shot||G.paused)return;cv.setPointerCapture(e.pointerId);from=pos(e);pull=[0,0]};
cv.onpointermove=e=>{if(!pull)return;const p=pos(e);let x=from[0]-p[0],y=from[1]-p[1],k=Math.min(1,120/(Math.hypot(x,y)||1));pull=[x*k,y*k]};
cv.onpointerup=cv.onpointercancel=()=>{if(pull&&Math.hypot(...pull)>15){shot={x:40,y:220,vx:pull[0]*5,vy:pull[1]*5};arrows--}pull=null};
const tY=()=>G.hard?ty+Math.sin(t*(1.2+t%1*0))*60:ty;
G.hint=()=>wind>0?'Wind pushes forward. Pull a little less.':wind<0?'Headwind. Pull harder and aim higher.':'Aim above the target, because arrows drop.';
function line(a,b,x,y,col){c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()}
function arrow(x,y,a){c.save();c.translate(x,y);c.rotate(a);line(-34,0,0,0,'#7a5230');c.fillStyle='#201a4d';c.beginPath();c.moveTo(8,0);c.lineTo(-5,-6);c.lineTo(-5,6);c.fill();line(-34,0,-41,-6,'#d8483b');line(-34,0,-41,6,'#d8483b');line(-28,0,-35,-6,'#d8483b');line(-28,0,-35,6,'#d8483b');c.restore()}
let last=0;(function loop(now=0){const d=Math.min(.03,(now-last)/1000);last=now;if(!G.paused)t+=d;const y=tY();
c.clearRect(0,0,360,360);[[32,'#fff'],[18,'#1c7ed6'],[8,'#d8483b']].forEach(([r,col])=>{c.fillStyle=col;c.beginPath();c.ellipse(320,y,r/3,r,0,0,7);c.fill()});
line(40,190,40,250,'#7a5230');if(!shot&&!pull&&arrows)arrow(62,220,0);
if(pull){arrow(62-pull[0]/3,220-pull[1]/3,Math.atan2(pull[1],pull[0]));line(40,220,40-pull[0]/3,220-pull[1]/3,'#201a4d');let x=40,py=220,vx=pull[0]*5,vy=pull[1]*5;c.fillStyle='#201a4d';for(let i=0;i<(G.hard?3:8);i++){x+=vx*.04;py+=vy*.04;vy+=16;c.fillRect(x,py,3,3)}}
if(shot&&!G.paused){const s=shot,ox=s.x;s.vx+=wind*d;s.vy+=400*d;s.x+=s.vx*d;s.y+=s.vy*d;
const hit=ox<320&&s.x>=320,off=Math.abs(s.y-y),p=hit?(off<8?10:off<18?7:off<32?4:0):0;
if(hit||s.x>370||s.x<0||s.y>360){score+=p;G.score(score);shot=null;G.say(p?'+'+p+' points':'Missed');if(score>=need)G.end(true,'Target reached with '+score+' points!');else if(!arrows)G.end(false,'Scored '+score+' of '+need+'.')}}
if(shot){const a=Math.atan2(shot.vy,shot.vx);arrow(shot.x,shot.y,a)}
c.fillStyle='#201a4d';c.font='bold 14px sans-serif';if(need)c.fillText(`Score ${score}/${need}   Arrows ${arrows}   Wind ${Math.round(wind/10)}`,10,22);requestAnimationFrame(loop)})();
