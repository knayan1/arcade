let v=[],fix=[],sol=[],sel=-1,began=0;
board.innerHTML='<div id="sg" style="display:grid;grid-template-columns:repeat(9,1fr)"></div><p id="pad" class="chips">'+[1,2,3,4,5,6,7,8,9,'⌫'].map(n=>`<button data-n="${n}">${n}</button>`).join('')+'</p>';
const clash=i=>v[i]&&v.some((x,j)=>j!==i&&x===v[i]&&(j%9===i%9||(j/9|0)===(i/9|0)||((j%9/3|0)===(i%9/3|0)&&(j/27|0)===(i/27|0))));
const draw=()=>sg.innerHTML=v.map((x,i)=>`<button data-i="${i}" style="min-height:0;aspect-ratio:1;padding:0;border-radius:0;border-width:1px ${i%3===2?3:1}px ${(i/9|0)%3===2?3:1}px 1px;background:${i===sel?'#ffcb3d':fix[i]?'#e4e1f5':'#fff'};color:${!G.hard&&clash(i)?'#c9201a':'#201a4d'}">${x||''}</button>`).join('');
const mix=()=>[0,1,2].sort(()=>Math.random()-.5);
G.setup('sudoku','Sudoku','Fill every row, column and box with 1 to 9.',l=>{const rows=mix().flatMap(b=>mix().map(r=>b*3+r)),cols=mix().flatMap(b=>mix().map(r=>b*3+r)),n=[1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5);
sol=rows.flatMap(r=>cols.map(c=>n[(r*3+(r/3|0)+c)%9]));v=[...sol];const k=Math.min(56,(G.hard?46:30)+l);[...Array(81).keys()].sort(()=>Math.random()-.5).slice(0,k).forEach(i=>v[i]=0);fix=v.map(Boolean);sel=-1;began=Date.now();draw()});
board.onclick=e=>{if(!G.playing||G.paused)return;const{i,n}=e.target.dataset;if(i!==undefined)sel=+i;else if(n&&sel>=0&&!fix[sel])v[sel]=+n||0;else return;draw();if(v.every(Boolean)&&!v.some((x,j)=>clash(j)))(G.score(Math.max(100,2000-Math.round((Date.now()-began)/1000))),G.end(true,'Puzzle solved!'))};
G.hint=()=>sel>=0&&!fix[sel]?'This cell can be '+sol[sel]+'.':'Select an empty cell, then ask again.';
