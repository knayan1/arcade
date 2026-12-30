const N=8;let v=[],pts=0,need=0;
board.innerHTML='<div id="cb" style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px"></div>';
const draw=()=>cb.innerHTML=Array.from({length:64},(_,i)=>`<button data-i="${i}" aria-label="colour ${v[i]||'empty'}" style="min-height:0;aspect-ratio:1;padding:0;border-width:1px;border-radius:6px;background:${['#fff','#d8483b','#1c7ed6','#2f9e44','#f2b705','#7b5cff'][v[i]||0]}">${v[i]?'●■▲◆★'[v[i]-1]:''}</button>`).join('');draw();
const group=s=>{const seen=new Set([s]),st=[s];while(st.length){const i=st.pop();for(const j of[i-N,i+N,i%N?i-1:-1,i%N<N-1?i+1:-1])if(j>=0&&j<64&&v[j]===v[s]&&!seen.has(j)){seen.add(j);st.push(j)}}return[...seen]};
G.setup('blocks','Color Blocks','Tap two or more touching blocks of one colour. Bigger groups score more.',l=>{const k=G.hard?5:4;v=Array.from({length:64},()=>1+(Math.random()*k|0));pts=0;need=(G.hard?150:120)+l*30;draw();G.say('Reach '+need+' points')});
cb.onclick=e=>{const i=e.target.dataset.i;if(i===undefined||!v[i]||!G.playing||G.paused)return;const g=group(+i);if(g.length<2)return;pts+=g.length*(g.length-1);g.forEach(j=>v[j]=0);
for(let x=0;x<N;x++){const c=[];for(let y=0;y<N;y++)if(v[y*N+x])c.push(v[y*N+x]);for(let y=N-1;y>=0;y--)v[y*N+x]=c.pop()||0}
draw();G.score(pts);G.say(pts+' of '+need);if(pts>=need)G.end(true,'Target reached!');else if(!v.some((x,j)=>x&&group(j).length>1))G.end(false,'No groups left.')};
G.hint=()=>{let b=[];v.forEach((x,i)=>{if(x){const g=group(i);if(g.length>b.length)b=g}});b.forEach(j=>cb.children[j].style.outline='3px solid #201a4d');return'The biggest group is outlined.'};
