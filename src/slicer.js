let bits=[],tip=null,f=[],score,miss,need,wait,down=false,prev;
board.innerHTML='<canvas width="360" height="420"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
G.setup('slicer','Fruit Slicer','Swipe through the fruit.',l=>{f=[];score=0;miss=0;wait=0;need=(G.hard?20:10)+l*3});
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*420/r.height]};
cv.onpointerdown=e=>{down=true;cv.setPointerCapture(e.pointerId);prev=pos(e)};cv.onpointerup=cv.onpointercancel=()=>{down=false;tip=null};
cv.style.cursor=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Ctext y='26' font-size='26'%3E🔪%3C/text%3E%3C/svg%3E") 4 26,crosshair`;cv.onpointermove=e=>{if(e.pointerType!=='mouse')tip=pos(e);if(!down||!G.playing||G.paused)return;const[x,y]=pos(e),dx=x-prev[0],dy=y-prev[1];
f=f.filter(o=>{const t=Math.max(0,Math.min(1,((o.x-prev[0])*dx+(o.y-prev[1])*dy)/(dx*dx+dy*dy||1)));if(Math.hypot(prev[0]+t*dx-o.x,prev[1]+t*dy-o.y)>24||!(dx||dy))return true;
for(const s of[-1,1])bits.push({x:o.x,y:o.y,vx:o.vx+s*70,vy:-60,e:o.e,s,r:0});if(o.e==='💣')G.end(false,'You cut a bomb!');else if(G.score(++score),score>=need)G.end(true,'Great slicing!');return false});prev=[x,y]};
G.hint=()=>'Short, quick swipes are safer near bombs.';let last=0;
(function loop(now=0){const d=Math.min(.03,(now-last)/1000);last=now;c.clearRect(0,0,360,420);
if(G.playing&&!G.paused){if((wait-=d)<0){wait=G.hard?.55:.9;const x=40+Math.random()*280;f.push({x,y:440,vx:(180-x)*.4,vy:-480-Math.random()*90,e:G.hard&&Math.random()<.2?'💣':['🍎','🍊','🍉','🍋'][Math.random()*4|0]})}
f=f.filter(o=>{o.vy+=380*d;o.x+=o.vx*d;o.y+=o.vy*d;if(o.y<450)return true;if(o.e!=='💣'&&++miss>=3)G.end(false,'Three fruits got away.');return false})}
c.font='40px serif';c.textAlign='center';c.textBaseline='middle';f.forEach(o=>c.fillText(o.e,o.x,o.y));for(const b of bits){b.vy+=500*d;b.x+=b.vx*d;b.y+=b.vy*d;b.r+=b.s*3*d;c.save();c.translate(b.x,b.y);c.rotate(b.r);c.beginPath();c.rect(b.s<0?-30:0,-30,30,60);c.clip();c.fillStyle='#000';c.fillText(b.e,0,0);c.restore()}bits=bits.filter(b=>b.y<470);if(tip&&down)c.fillText('🔪',tip[0]+14,tip[1]-14);c.textAlign='left';c.fillStyle='#201a4d';c.font='bold 14px sans-serif';if(need)c.fillText(`Sliced ${score}/${need}   Missed ${miss}/3`,10,18);requestAnimationFrame(loop)})();
