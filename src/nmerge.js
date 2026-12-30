let cols=[[],[],[],[],[]],next=2,pts=0,goal=0;
board.innerHTML='<p>Next: <span id="nx"></span></p><div id="nm" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px"></div>';
const draw=()=>{nx.innerHTML=`<b style="display:inline-block;width:56px;line-height:40px;border-radius:8px;background:hsl(${Math.log2(next)*40} 75% 80%)">${next}</b>`;nm.innerHTML=cols.map((c,i)=>`<button data-c="${i}" aria-label="Column ${i+1}" style="height:300px;padding:2px;border-radius:10px;display:flex;flex-direction:column-reverse;justify-content:flex-start">${c.map(n=>`<span style="display:block;height:40px;line-height:40px;margin:1px 0;border-radius:8px;background:hsl(${Math.log2(n)*40} 75% 80%)">${n}</span>`).join('')}</button>`).join('')};draw();
G.setup('nmerge','Number Merge','Drop numbers into columns. Equal numbers that touch in a column merge.',l=>{cols=cols.map(()=>[]);pts=0;next=2;goal=2**Math.min(11,(G.hard?6:5)+l);draw();G.say('Make '+goal)});
nm.onclick=e=>{const b=e.target.closest('[data-c]');if(!b||!G.playing||G.paused)return;const c=cols[b.dataset.c];if(c.length===7&&c[6]!==next)return G.say('That column is full.');
c.push(next);while(c.length>1&&c.at(-1)===c.at(-2)){const n=c.pop()*2;c.pop();c.push(n);pts+=n}G.score(pts);next=2**(1+(Math.random()*(G.hard?5:3)|0));draw();
if(c.includes(goal))G.end(true,'You made '+goal+'!');else if(cols.every(x=>x.length>=7&&x[6]!==next))G.end(false,'All columns are full.')};
G.hint=()=>{const i=cols.findIndex(c=>c.at(-1)===next);return i<0?'No match. Use an empty or low column.':'Try column '+(i+1)+'.'};
