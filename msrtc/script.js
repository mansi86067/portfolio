(function(){
 var secs=[].slice.call(document.querySelectorAll("section[data-t]"));
 var tocl=document.getElementById("tocl"),rail=document.getElementById("rail");
 secs.forEach(function(s,i){
  var n=String(i+1).padStart(2,"0");
  var li=document.createElement("li");
  li.innerHTML='<a href="#'+s.id+'"><span>'+n+'</span>'+s.dataset.t+'</a>';
  tocl.appendChild(li);
  var d=document.createElement("a");d.href="#"+s.id;d.dataset.t=s.dataset.t;rail.appendChild(d);
 });
 var toc=document.getElementById("toc"),btn=document.getElementById("tocbtn");
 function tog(o){toc.classList.toggle("open",o);btn.setAttribute("aria-expanded",o);btn.textContent=o?"Close":"Contents"}
 btn.onclick=function(){tog(!toc.classList.contains("open"))};
 tocl.addEventListener("click",function(e){if(e.target.closest("a"))tog(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")tog(false)});

 var prog=document.getElementById("prog"),tl=[].slice.call(tocl.querySelectorAll("a")),rl=[].slice.call(rail.querySelectorAll("a"));
 function onScroll(){
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  prog.style.width=(max>0?h.scrollTop/max*100:0)+"%";
  var cur=-1;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<window.innerHeight*.4)cur=i});
  tl.forEach(function(a,i){a.classList.toggle("on",i===cur)});
  rl.forEach(function(a,i){a.classList.toggle("on",i===cur)});
 }
 window.addEventListener("scroll",onScroll,{passive:true});onScroll();

 var rv=[].slice.call(document.querySelectorAll(".rv"));
 if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
  rv.forEach(function(el){io.observe(el)});
 }else rv.forEach(function(el){el.classList.add("in")});

 function hi(n){
  [].forEach.call(document.querySelectorAll(".pin,.li"),function(el){el.classList.toggle("on",el.dataset.n===n)});
 }
 [].forEach.call(document.querySelectorAll(".pin"),function(p){p.addEventListener("click",function(){
  hi(p.dataset.n);var l=document.querySelector('.li[data-n="'+p.dataset.n+'"]');if(l)l.scrollIntoView({block:"nearest",behavior:"smooth"});
 })});
 [].forEach.call(document.querySelectorAll(".li"),function(l){l.addEventListener("click",function(){
  hi(l.dataset.n);var p=document.querySelector('.pin[data-n="'+l.dataset.n+'"]');
  if(p)p.scrollIntoView({block:"center",inline:"center",behavior:"smooth"});
 })});

 var tb=[].slice.call(document.querySelectorAll("#tabs button")),pr=[].slice.call(document.querySelectorAll(".pair"));
 tb.forEach(function(b){b.addEventListener("click",function(){
  tb.forEach(function(x){x.classList.toggle("on",x===b)});
  pr.forEach(function(p){p.classList.toggle("on",p.dataset.p===b.dataset.p)});
 })});
})();
