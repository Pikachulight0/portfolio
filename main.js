/* Contentsquare (Hotjar) heatmap tag */
var cs=document.createElement('script');cs.defer=true;cs.src='https://t.contentsquare.net/uxa/47d3e5bcee367.js';document.head.appendChild(cs);
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var nav=$('#nav'),isIdx=!!$('#home'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(/[?]all/.test(location.search))document.documentElement.classList.add('all');
/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach(function(el){io.observe(el)});
/* stagger siblings */
$$('.proj,.edu,.stack').forEach(function(g){$$('.reveal',g).forEach(function(c,i){if(!c.style.getPropertyValue('--d'))c.style.setProperty('--d',(i%3)*.1+'s')})});
/* nav: sliding pill + scroll spy + hide on scroll down */
var links=$$('nav a'),pill=$('nav .pill');
function movePill(a){if(!a||!pill)return;pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px';pill.style.opacity=1}
var ids=['home','about','stack','services','projects','contact'];
var cur=-1;
function setOn(c){cur=c;links.forEach(function(a,i){a.classList.toggle('on',i===c)});if(c>=0)movePill(links[c]);else if(pill)pill.style.opacity=0}
function rePill(){if(cur>=0&&links[cur])movePill(links[cur])}
function spy(){if(!isIdx)return;var y=scrollY+220,c=0;ids.forEach(function(id,i){var s=document.getElementById(id);if(s&&s.offsetTop<=y)c=i});if(innerHeight+scrollY>=document.body.scrollHeight-6)c=5;setOn(c)}
if(!isIdx){setOn(-1);if($('.pj')||/projects\.html/.test(location.pathname)){setOn(4)}}
var lastY=0;
addEventListener('scroll',function(){var y=scrollY;if(nav&&innerWidth>900){nav.classList.toggle('hide',y>lastY&&y>300)}lastY=y;spy();
 var t=$('#top');if(t)t.classList.toggle('show',y>800);
 var p=$('#prog');if(p)p.style.width=(y/(document.documentElement.scrollHeight-innerHeight)*100)+'%'},{passive:true});
addEventListener('resize',function(){spy();fit();rePill()});
setTimeout(spy,60);
/* re-measure the nav pill once the webfonts swap in, so the label never sits outside it */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){rePill();spy()});
var top_=$('#top');if(top_)top_.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
var bg=$('#burger');if(bg){bg.onclick=function(){bg.classList.toggle('x');nav.classList.toggle('open')};links.forEach(function(a){a.addEventListener('click',function(){bg.classList.remove('x');nav.classList.remove('open')})})}
/* hero fit + mouse parallax */
var wrap=$('.hero-wrap');
function fit(){if(!wrap)return;var s=innerWidth>900?Math.min(1,(innerWidth-20)/1000):innerWidth/640;wrap.style.transform='scale('+s+')';wrap.parentNode.style.height=(560*s)+'px'}
fit();
var home=$('#home');
if(home&&!reduce){home.addEventListener('mousemove',function(e){var cx=(e.clientX/innerWidth-.5),cy=(e.clientY/innerHeight-.5);$$('.px',home).forEach(function(p){var k=+p.dataset.k||15;p.style.transform='translate('+(cx*k*2)+'px,'+(cy*k*2)+'px)'})});
home.addEventListener('mouseleave',function(){$$('.px',home).forEach(function(p){p.style.transform=''})})}
/* scroll parallax on decos + hero marquee */
var decos=$$('.deco'),hmq=$('.hmq');
function par(){if(reduce)return;var y=scrollY;decos.forEach(function(d){var r=d.parentNode.getBoundingClientRect();d.style.transform='translateY('+((-r.top)*(+d.dataset.k/400))+'px)'});if(hmq)hmq.style.transform='translateY('+(y*.15)+'px)'}
addEventListener('scroll',function(){requestAnimationFrame(par)},{passive:true});par();
/* testimonials slider */
var tms=$$('.tm'),ds=$$('.dots i'),k=0,timer;
function show(n,dir){n=(n+tms.length)%tms.length;tms.forEach(function(t,i){t.classList.toggle('on',i===n);t.classList.toggle('l',i!==n&&dir<0)});ds.forEach(function(d,i){d.classList.toggle('on',i===n)});k=n}
function auto(){clearInterval(timer);timer=setInterval(function(){show(k+1,1)},6500)}
if(tms.length){ds.forEach(function(d,i){d.onclick=function(){show(i,i<k?-1:1);auto()}});
 var pv=$('#prev'),nx=$('#next');pv.onclick=function(){show(k-1,-1);auto()};nx.onclick=function(){show(k+1,1);auto()};auto();
 var sx=0,sl=$('.slider');sl.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});sl.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){show(k+(d<0?1:-1),d<0?1:-1);auto()}})}
/* flip cards */
$$('.flip').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('f')});f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('f')}})});
/* page transitions */
$$('a[href]').forEach(function(a){var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(mailto|tel|http)/.test(h))return;a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;var u=new URL(a.href,location.href);if(u.pathname===location.pathname){return}e.preventDefault();document.body.classList.add('out');setTimeout(function(){location.href=a.href},230)})});
addEventListener('pageshow',function(e){if(e.persisted)document.body.classList.remove('out')});
})();
