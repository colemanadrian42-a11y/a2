(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
function chips(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var F='steak',D=1,T=2.5,SEC=0,LEFT=0,TM=null,SIDE=1;var FD={steak:[1.2,'High','5 minutes',1],chicken:[2.6,'Medium-high','5 minutes',0],pork:[2,'Medium-high','5 minutes',0],salmon:[1.6,'Medium-high','2 minutes',0],white:[1.2,'Medium','None needed',0],tofu:[1.6,'Medium-high','None needed',0]};
var SAFE={chicken:'Cook until the centre reaches 74&deg;C.',pork:'Cook until the centre reaches 63&deg;C, then rest.',salmon:'Cook skin side down for most of the time.',white:'Fish is done when it flakes easily.',tofu:'Press tofu first for the crispest edges.',steak:'Use a thermometer for precise doneness.'};
function fmt(s){return Math.floor(s/60)+':'+('0'+Math.round(s%60)).slice(-2);}
function sr(){if(TM){clearInterval(TM);TM=null;$('sr-go').textContent='Start side one';}SIDE=1;var f=FD[F],dd=f[3]?D:1;SEC=Math.round(f[0]*T*dd*60/2.5*1.25);if(F==='steak')SEC=Math.round(f[0]*T*dd*60);LEFT=SEC;
 $('sr-tv').textContent=T+' cm';$('sr-dw').style.display=f[3]?'':'none';$('sr-m').textContent=fmt(SEC);$('sr-s').textContent='per side';$('sr-arc').style.strokeDashoffset=0;
 $('sr-l').innerHTML='<dt>Heat</dt><dd>'+f[1]+'</dd><dt>Total</dt><dd>'+fmt(SEC*2)+' minutes</dd><dt>Rest</dt><dd>'+f[2]+'</dd>';$('sr-x').innerHTML=SAFE[F]+' Times are a guide; thickness and stoves vary.';}
function tick(){LEFT--;$('sr-m').textContent=fmt(Math.max(0,LEFT));$('sr-arc').style.strokeDashoffset=540*(1-LEFT/SEC);if(LEFT<=0){clearInterval(TM);TM=null;if(SIDE===1){SIDE=2;LEFT=SEC;$('sr-s').textContent='flip now!';$('sr-go').textContent='Start side two';$('sr-arc').style.strokeDashoffset=0;}else{$('sr-s').textContent='done, now rest';$('sr-go').textContent='Reset';SIDE=3;}}}
if($('sr-m')){chips('sr-f',function(v){F=v;},sr);chips('sr-d',function(v){D=+v;},sr);$('sr-t').addEventListener('input',function(){T=+this.value;sr();});
 $('sr-go').addEventListener('click',function(){if(SIDE===3){sr();return;}if(TM){clearInterval(TM);TM=null;this.textContent='Resume';return;}$('sr-s').textContent='side '+SIDE;this.textContent='Pause';TM=setInterval(tick,1000);});sr();}
var M=210,FL='n',OILS=[['Avocado oil',250,'n','Very high heat and a clean, mild taste.'],['Refined peanut oil',230,'n','A classic for wok cooking.'],['Rice bran oil',230,'n','Light and crisp-frying.'],['Sunflower oil (high oleic)',225,'n','Affordable all-rounder.'],['Ghee',250,'r','Nutty and rich, great for searing.'],['Light olive oil',210,'n','Refined, so it handles more heat.'],['Toasted sesame oil',175,'a','Strong aroma; use a little at the end.'],['Butter',150,'r','Rich flavour; add late or mix with oil.'],['Extra virgin olive oil',190,'a','Fruity; best for gentler heat.'],['Coconut oil (refined)',230,'r','Mild sweetness and good heat tolerance.'],['Chilli oil',160,'a','Spoon over the finished dish.']];
function ol(){var ok=OILS.filter(function(o){return o[1]>=M+10||(M<=130);});var pick=ok.filter(function(o){return o[2]===FL;});if(pick.length<2)pick=pick.concat(ok.filter(function(o){return o[2]!==FL;}));pick=pick.slice(0,3);
 $('ol-l').innerHTML=pick.map(function(o){return '<li><b>'+o[0]+'</b><em>'+o[1]+'&deg;C</em><span>'+o[3]+'</span></li>';}).join('');$('ol-bar').style.width=(M/260*100)+'%';$('ol-need').style.left=(M/260*100)+'%';
 $('ol-x').textContent='Your method needs about '+M+'°C. These oils sit comfortably above that point, so they will not burn or turn bitter.';}
if($('ol-l')){chips('ol-m',function(v){M=+v;},ol);chips('ol-t',function(v){FL=v;},ol);ol();}
})();
