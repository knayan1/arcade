let streak=0,ans,rule,done,left,timer;const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
G.setup('series','Number Detective','Find the next number. Solve 5 in a row to clear the level.',l=>{done=0;next(l)});
function make(l){const s=[r(1,9)],d=r(2,4+l),k=r(2,3),type=G.hard?r(2,5):r(0,1);
if(type===5)s.push(r(2,9));
for(let i=s.length;i<6;i++){const p=s[i-1];s.push(type===0?p+d:type===1?p*k:type===2?p+d*i:type===3?p*k+d:type===4?(i%2?p*k:p-d):p+s[i-2])}
rule=['Add the same number each time.','Multiply by the same number.','The gap grows steadily.','Multiply, then add.','Two rules take turns.','Look at the two numbers before.'][type];return s}
function next(l){const s=make(l);ans=s.pop();const o=new Set([ans]);while(o.size<4)o.add(ans+r(-9,9));
board.innerHTML=`<h1>${s.join(', ')}, ?</h1><p id="tm"></p><div class="opts">`+[...o].sort(()=>Math.random()-.5).map(v=>`<button data-v="${v}">${v}</button>`).join('')+'</div>';
clearInterval(timer);if(G.hard){left=25;timer=setInterval(()=>{if(G.paused)return;tm.textContent=--left+' seconds';if(left<=0)stop(false,'Time up.')},1000)}
board.onclick=e=>{const v=e.target.dataset.v;if(v===undefined||!G.playing||G.paused)return;if(+v!==ans)return stop(false,'Not quite.');G.score(++streak);if(++done===5)return stop(true,'Case solved!');G.say(done+' of 5 solved');next(l)}}
function stop(w,t){clearInterval(timer);if(!w)streak=0;G.end(w,t+(w?'':' The answer was '+ans+'.'))}
G.hint=()=>rule;
