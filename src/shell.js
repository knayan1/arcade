const G=(()=>{const hard=location.search.includes('c');let key,level=1,best=0,cb;const g={hard,playing:false,hint:()=>''};
const $=id=>document.getElementById(id);
// Built as soon as this file loads, so #board exists for every game script.
$('app').innerHTML=`<h1 id="ttl"></h1><p><a class="chip ${hard?'':'on'}" href="?b">Basic</a> <a class="chip ${hard?'on':''}" href="?c">Challenge</a></p><p id="how"></p><b id="lv"></b> · <b id="best"></b><p id="msg" aria-live="polite">&nbsp;</p><div id="board"></div><p><button class="main" id="go">Start</button> <button id="hb" disabled>${window.HINT_AD?'Watch ad for a hint':'Hint'}</button></p>`;
const get=k=>{try{return +localStorage.getItem(k)||0}catch(e){return 0}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const show=()=>{$('lv').textContent=(hard?'Challenge':'Basic')+' level '+level;$('best').textContent='Best score: '+best};
g.say=t=>$('msg').textContent=t;
g.score=n=>{if(n>best){best=n;set('best-'+key,n);show()}};
g.setup=(id,title,how,start)=>{key=id+(hard?'-c':'-b');cb=start;level=get(key)||1;best=get('best-'+key);$('ttl').textContent=title;$('how').textContent=how;show();
$('go').onclick=()=>{g.playing=true;document.body.classList.add('playing');$('go').hidden=true;$('hb').disabled=false;g.say('');gtag('event','level_start',{game:key,level});cb(level)};
// Swap the timeout for your ad network's rewarded ad call.
$('hb').onclick=()=>{if(!window.HINT_AD){g.say(g.hint());return}$('hb').disabled=true;g.paused=true;g.say('Ad placeholder, 3 seconds');setTimeout(()=>{g.paused=false;g.say(g.hint())},3000)}};
g.end=(win,text)=>{if(!g.playing)return;g.playing=false;document.body.classList.remove('playing');gtag('event','level_end',{game:key,level,success:win});if(win){level++;set(key,level)}
$('go').hidden=false;$('go').textContent=win?'Next level':'Try again';$('hb').disabled=true;g.say(text);show()};
return g})();
G.swipe=(el,fn)=>{let o=null;const area=document.querySelector('main');
area.addEventListener('pointerdown',e=>{if(!e.target.closest('a,#go,#hb'))o=[e.clientX,e.clientY]});
addEventListener('pointermove',e=>{if(!o||!G.playing)return;const x=e.clientX-o[0],y=e.clientY-o[1];if(Math.max(Math.abs(x),Math.abs(y))<22)return;fn(Math.abs(x)>Math.abs(y)?(x<0?0:1):(y<0?2:3));o=el.id==='snakecv'?[e.clientX,e.clientY]:null});
addEventListener('pointerup',()=>o=null);addEventListener('pointercancel',()=>o=null);
addEventListener('keydown',e=>{const d=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key);if(d>=0){e.preventDefault();fn(d)}})};
(()=>{const go=document.getElementById('go');const tip=()=>{if(G.playing)return;go.parentNode.classList.add('tip');go.scrollIntoView({block:'nearest'});setTimeout(()=>go.parentNode.classList.remove('tip'),2500)};
document.getElementById('board').addEventListener('pointerdown',tip,true);addEventListener('keydown',e=>{if(e.key.startsWith('Arrow'))tip()})})();
