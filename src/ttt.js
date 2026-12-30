let v=Array(9).fill(''),busy=false;
board.innerHTML='<div class="tiles" id="tt" style="grid-template-columns:repeat(3,1fr)"></div>';
const WIN=['012','345','678','036','147','258','048','246'],who=()=>{for(const l of WIN){const[a,b,c]=[...l].map(i=>v[i]);if(a&&a===b&&b===c)return a}return v.every(Boolean)?'-':''};
const draw=()=>tt.innerHTML=v.map((x,i)=>`<button data-i="${i}" aria-label="Square ${i+1} ${x}" style="font-size:48px;color:${x==='X'?'#d8483b':'#1c7ed6'}">${x}</button>`).join('');draw();
function score(p){const w=who();if(w)return w==='-'?0:w===p?1:-1;let best=-2;for(let i=0;i<9;i++)if(!v[i]){v[i]=p;best=Math.max(best,-score(p==='X'?'O':'X'));v[i]=''}return best}
const best=p=>{let top=-2,m;v.forEach((x,i)=>{if(x)return;v[i]=p;const s=-score(p==='X'?'O':'X')+Math.random()*.1;v[i]='';if(s>top){top=s;m=i}});return m};
const over=()=>{const w=who();if(!w)return false;const win=w==='X'||(w==='-'&&G.hard);if(win)G.score(w==='X'?10:5);G.end(win,w==='-'?'Draw.':w==='X'?'You win!':'Computer wins.');return true};
G.setup('ttt','Tic Tac Toe','You are X. Make three in a row.',()=>{v=Array(9).fill('');busy=false;draw()});
board.onclick=e=>{const i=e.target.dataset.i;if(i===undefined||v[i]||busy||!G.playing||G.paused)return;v[i]='X';draw();if(over())return;busy=true;
setTimeout(()=>{const free=v.flatMap((x,j)=>x?[]:[j]);v[G.hard||Math.random()<.5?best('O'):free[Math.random()*free.length|0]]='O';draw();busy=false;over()},350)};
G.hint=()=>'Try square '+(best('X')+1)+', counting from the top left.';
