document.documentElement.classList.add('js');
var secs=[].slice.call(document.querySelectorAll('section[data-t]')),rail=document.getElementById('rail');
secs.forEach(function(s){var a=document.createElement('a');a.href='#'+s.id;a.innerHTML='<span>'+s.dataset.t+'</span>';a.setAttribute('aria-label',s.dataset.t);rail.appendChild(a)});
var dots=[].slice.call(rail.children);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
function upd(){var h=document.documentElement,p=h.scrollTop/(h.scrollHeight-innerHeight);document.getElementById('bar').style.width=(p*100)+'%';
var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.4)cur=i});dots.forEach(function(d,i){d.classList.toggle('on',i===cur)})}
addEventListener('scroll',upd,{passive:true});upd();
