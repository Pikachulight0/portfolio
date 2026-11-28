(function(){
var P=["17-outro-part00.bin","20-outro-part01.bin","41-outro-part02.bin","22-outro-part03.bin","23-outro-part04.bin","24-outro-part05.bin","42-outro-part06.bin","26-outro-part07.bin","27-outro-part08.bin","47-outro-part09.bin","29-outro-part10.bin","30-outro-part11.bin","44-outro-part12.bin","32-outro-part13.bin","33-outro-part14.bin","34-outro-part15.bin","35-outro-part16.bin","49-outro-part17.bin","37-outro-part18.bin","38-outro-part19.bin","39-outro-part20.bin","46-outro-part21.bin","51-outro-part22.bin"];
var css='.outro{padding:90px 32px 40px;text-align:center}.outro h2{margin-bottom:36px}.ov-wrap{position:relative;max-width:900px;margin:0 auto;background:var(--lav);border-radius:56px;padding:24px}.ov-wrap video{display:block;width:100%;border-radius:36px;background:#fff;aspect-ratio:848/478}.ov-btn{position:absolute;right:48px;bottom:48px;display:flex;align-items:center;gap:10px;border:0;cursor:pointer;background:var(--o);color:#fff;font:700 16px "Public Sans";padding:14px 22px;border-radius:99px;box-shadow:0 10px 26px rgba(255,64,0,.35);transition:transform .25s,opacity .3s}.ov-btn:hover{transform:scale(1.06)}.ov-btn.hid{opacity:0;pointer-events:none}.ov-load{position:absolute;inset:24px;border-radius:36px;display:flex;align-items:center;justify-content:center;font:500 16px "Public Sans";color:#4d4d4d;background:#fff;transition:opacity .4s}.ov-load.hid{opacity:0;pointer-events:none}@media(max-width:700px){.outro{padding:60px 16px 20px}.ov-wrap{border-radius:32px;padding:12px}.ov-wrap video{border-radius:22px}.ov-load{inset:12px;border-radius:22px}.ov-btn{right:24px;bottom:24px;padding:11px 16px;font-size:14px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var f=document.getElementById('contact');if(!f)return;
var s=document.createElement('section');s.className='outro';s.id='video';
s.innerHTML='<h2 >Thank You for Watching</h2><div class="ov-wrap"><video playsinline loop preload="auto" muted></video><div class="ov-load">Loading video...</div><button class="ov-btn hid" type="button" aria-label="Turn sound on">&#128266; Tap for sound</button></div>';
f.parentNode.insertBefore(s,f);
var v=s.querySelector('video'),b=s.querySelector('.ov-btn'),ld=s.querySelector('.ov-load');
var inView=false,ready=false,wantSound=false;
function label(){b.innerHTML=v.muted?'&#128266; Tap for sound':'&#128263; Mute';}
function showBtn(){b.classList.toggle('hid',!(ready&&inView));label();}
function tryPlay(){
 if(!ready||!inView)return;
 v.muted=!wantSound;
 var p=v.play();
 if(p&&p.catch)p.catch(function(){v.muted=true;label();v.play().catch(function(){});showBtn();});
 setTimeout(showBtn,200);
}
b.addEventListener('click',function(e){e.stopPropagation();wantSound=v.muted;v.muted=!wantSound;if(!v.paused||true)v.play().catch(function(){});label();});
function unlock(){wantSound=true;if(inView&&ready){v.muted=false;v.play().then(showBtn).catch(function(){v.muted=true;v.play().catch(function(){});showBtn();});}}
['pointerdown','keydown','touchend'].forEach(function(t){window.addEventListener(t,function h(e){if(e.target&&e.target.closest&&e.target.closest('.ov-btn'))return;window.removeEventListener(t,h);unlock();},{passive:true});});
new IntersectionObserver(function(es){es.forEach(function(e){inView=e.isIntersecting&&e.intersectionRatio>=0.4;if(inView)tryPlay();else{v.pause();showBtn();}});},{threshold:[0,0.4,0.7]}).observe(v);
Promise.all(P.map(function(n){return fetch(n).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();});})).then(function(bs){
 v.src=URL.createObjectURL(new Blob(bs,{type:'video/mp4'}));
 v.addEventListener('loadeddata',function(){ready=true;ld.classList.add('hid');tryPlay();showBtn();},{once:true});
 v.load();
}).catch(function(){ld.textContent='Video could not load.';});
})();
