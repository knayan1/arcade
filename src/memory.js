let seq=[],at=0,ready=false;const n=G.hard?4:3;
G.setup('memory','Memory Grid',G.hard?'Watch the tiles, then tap them in reverse order.':'Watch the tiles, then tap them in the same order.',l=>{seq=[];for(let i=0;i<l+2;i++){let x;do x=Math.random()*n*n|0;while(x===seq[i-1]);seq.push(x)}play()});
board.innerHTML=`<div class="tiles" style="grid-template-columns:repeat(${n},1fr)">`+Array.from({length:n*n},(_,i)=>`<button aria-label="Tile ${i+1}" data-i="${i}"></button>`).join('')+'</div>';
const tiles=[...board.querySelectorAll('button')];
const flash=(i,ms)=>{tiles[i].classList.add('lit');setTimeout(()=>tiles[i].classList.remove('lit'),ms)};
function play(){ready=false;at=0;const gap=G.hard?600:850;G.say('Watch');seq.forEach((x,i)=>setTimeout(()=>flash(x,gap*.6),500+i*gap));setTimeout(()=>{ready=true;G.say('Your turn')},500+seq.length*gap)}
const order=()=>G.hard?[...seq].reverse():seq;
board.onclick=e=>{const i=e.target.dataset.i;if(i===undefined||!ready||!G.playing||G.paused)return;flash(+i,200);
if(+i!==order()[at]){ready=false;G.end(false,'Wrong tile. You got '+at+' of '+seq.length+'.')}else if(G.score(at+1),++at===seq.length){ready=false;G.end(true,'Perfect recall!')}};
G.hint=()=>{flash(order()[at],1200);return 'The next tile is flashing.'};
