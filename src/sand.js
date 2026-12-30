const W=36,H=48;let cell,left,need,got,pour=null,bx,bw;
board.innerHTML='<canvas width="360" height="480"></canvas>';const cv=board.firstChild,c=cv.getContext('2d');
G.setup('sand','Sand Fall','Guide the sand into the bucket.',l=>{cell=new Uint8Array(W*H);got=0;pour=null;rate=Math.min(60,16+l*4+(G.hard?6:0));bw=G.hard?6:10;bx=2+Math.random()*(W-bw-4)|0;need=(G.hard?90:70)+l*5;left=need*(G.hard?3:5);
for(let k=0;k<(G.hard?5:2);k++){const y=12+k*6,x=Math.random()*(W-12)|0;for(let i=0;i<12;i++)cell[y*W+x+i]=2}
for(let y=H-9;y<H;y++)cell[y*W+bx-1]=cell[y*W+bx+bw]=2});
const move=e=>{const r=cv.getBoundingClientRect();pour=Math.max(1,Math.min(W-2,(e.clientX-r.left)/r.width*W|0))};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);move(e)};cv.onpointermove=e=>{if(pour!==null)move(e)};cv.onpointerup=cv.onpointercancel=()=>pour=null;
G.hint=()=>'The bucket is on the '+(bx+bw/2<W/2?'left':'right')+' side. Pour where the ledges spill that way.';
let acc=0,prev=0,rate=20;(function loop(now=0){acc=Math.min(2,acc+(now-prev)/1000*rate);prev=now;if(cell){if(G.playing&&!G.paused&&acc>=1){acc--;if(pour!==null)for(let i=-1;i<2;i++)if(left>0&&!cell[W+pour+i]){cell[W+pour+i]=1;left--}
let moved=0;for(let y=H-1;y>=0;y--)for(let x=0;x<W;x++){const i=y*W+x;if(cell[i]!==1)continue;if(y===H-1)continue;
const d=Math.random()<.5?1:-1,t=[i+W,x+d>=0&&x+d<W?i+W+d:-1,x-d>=0&&x-d<W?i+W-d:-1].find(j=>j>=0&&!cell[j]);if(t!==undefined){cell[t]=1;cell[i]=0;moved++}}
got=0;for(let y=H-9;y<H;y++)for(let x=bx;x<bx+bw;x++)got+=cell[y*W+x]===1;
if(got>=need)G.score(left),G.end(true,'Bucket full!');else if(!left&&!moved)G.end(false,'Out of sand.')}
c.clearRect(0,0,360,480);cell.forEach((v,i)=>{if(v){c.fillStyle=v===1?'#d99a2b':'#201a4d';c.fillRect(i%W*10,(i/W|0)*10,10,10)}});c.fillStyle='#201a4d';c.font='bold 14px sans-serif';c.fillText(`Bucket ${got}/${need}   Sand ${left}`,10,18)}requestAnimationFrame(loop)})();
