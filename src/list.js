(()=>{const grid=document.querySelector('.grid'),cards=()=>[...grid.children];
const load=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let favs=load('favs'),order=load('order'),drag=null,edit=false;
const rank=c=>{const i=order.indexOf(c.dataset.id);return i<0?999:i};
cards().sort((a,b)=>rank(a)-rank(b)).forEach(c=>grid.appendChild(c));
for(const c of cards()){const b=c.querySelector('.fav'),id=c.dataset.id;
const paint=()=>{const f=favs.includes(id);b.textContent=f?'★':'☆';b.setAttribute('aria-pressed',f)};paint();
b.onclick=()=>{favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];save('favs',favs);paint()};
const age=(Date.now()-new Date(c.dataset.added))/864e5;if(c.dataset.added&&age<30)c.insertAdjacentHTML('beforeend','<em class="new">NEW</em>')}
q.oninput=()=>{let n=0;cards().forEach(c=>{c.hidden=!c.textContent.toLowerCase().includes(q.value.trim().toLowerCase());n+=!c.hidden});none.hidden=n>0};
if(!document.getElementById('arrange'))return;
let timer,start,held=false;const stop=()=>{clearTimeout(timer);if(!drag)return;drag.classList.remove('drag');document.body.classList.remove('dragging');drag=null;order=cards().map(c=>c.dataset.id);save('order',order);setTimeout(()=>held=false,50)};
grid.addEventListener('pointerdown',e=>{const card=e.target.closest('.card');if(!card||e.target.closest('.fav')||e.button)return;held=false;start=[e.clientX,e.clientY];
timer=setTimeout(()=>{drag=card;held=true;card.classList.add('drag');document.body.classList.add('dragging');navigator.vibrate?.(30)},400)});
addEventListener('pointermove',e=>{if(!drag){if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>10)clearTimeout(timer);return}
const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('.card');if(t&&t!==drag){const a=cards();grid.insertBefore(drag,a.indexOf(drag)<a.indexOf(t)?t.nextSibling:t)}});
addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
grid.addEventListener('click',e=>{if(held){e.preventDefault();held=false}},true);
grid.addEventListener('contextmenu',e=>e.preventDefault());grid.addEventListener('dragstart',e=>e.preventDefault());
addEventListener('pointerup',stop);addEventListener('pointercancel',stop);addEventListener('touchend',stop)})();
