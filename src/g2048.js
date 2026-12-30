let v=Array(16).fill(0),pts=0,goal=0,from;
board.innerHTML='<div class="tiles" id="t2" style="grid-template-columns:repeat(4,1fr);touch-action:none"></div>';
const draw=()=>t2.innerHTML=v.map(x=>`<button style="font-size:20px;background:hsl(${45-Math.log2(x||1)*22} 85% ${x?75:96}%)">${x||''}</button>`).join('');draw();
const add=()=>{const e=v.flatMap((x,i)=>x?[]:[i]);if(e.length)v[e[Math.random()*e.length|0]]=Math.random()<(G.hard?.7:.9)?2:4};
G.setup('2048','2048','Swipe or use arrow keys to merge matching numbers.',l=>{v=Array(16).fill(0);pts=0;goal=2**Math.min(11,(G.hard?8:6)+l);add();add();draw();G.say('Make '+goal)});
const lines=d=>[0,1,2,3].map(r=>[0,1,2,3].map(c=>d===0?r*4+c:d===1?r*4+3-c:d===2?c*4+r:(3-c)*4+r));
const slide=a=>{const s=a.filter(Boolean),o=[];let p=0;for(let i=0;i<s.length;i++)if(s[i]===s[i+1]){o.push(s[i]*2);p+=s[i]*2;i++}else o.push(s[i]);while(o.length<4)o.push(0);return[o,p]};
function move(d){if(!G.playing||G.paused)return;let ch=false;for(const ln of lines(d)){const[o,p]=slide(ln.map(i=>v[i]));pts+=p;ln.forEach((i,k)=>{ch=ch||v[i]!==o[k];v[i]=o[k]})}
if(!ch)return;add();draw();G.score(pts);if(v.includes(goal))G.end(true,'You made '+goal+'!');else if([0,1,2,3].every(x=>lines(x).every(ln=>slide(ln.map(i=>v[i]))[0].every((n,k)=>n===v[ln[k]]))))G.end(false,'No moves left.')}
G.swipe(t2,move);
//e=>{from=[e.clientX,e.clientY]};t2.onpointerup=e=>{if(!from)return;const x=e.clientX-from[0],y=e.clientY-from[1];if(Math.max(Math.abs(x),Math.abs(y))>20)move(Math.abs(x)>Math.abs(y)?(x<0?0:1):(y<0?2:3))};
G.hint=()=>'Keep your biggest number in one corner.';
