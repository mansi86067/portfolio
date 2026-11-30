/* ===== EDIT THESE TWO LINKS ===== */
const PORTFOLIO_URL = "#";                      // TODO: your portfolio URL
const PROTOTYPE_URL = "prototype/index.html";   // copy of the prototype shipped with this site; replace with your own hosted link if you like
/* ================================= */
document.querySelectorAll("[data-portfolio]").forEach(a=>a.href=PORTFOLIO_URL);
document.querySelectorAll("[data-proto]").forEach(a=>{a.href=PROTOTYPE_URL;a.target="_blank";a.rel="noopener"});
const live=document.getElementById("live");if(live)live.src=PROTOTYPE_URL;
/* side navigation + scroll spy */
const secs=[...document.querySelectorAll("section.sec")],side=document.getElementById("side");
side.innerHTML=secs.map(s=>`<a href="#${s.id}"><b>${s.dataset.n}</b>${s.dataset.t}</a>`).join("");
const links=[...side.querySelectorAll("a")];
secs.forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle("on",l.getAttribute("href")=="#"+s.id))}),{rootMargin:"-35% 0px -60% 0px"}).observe(s));
document.getElementById("menu").onclick=()=>side.classList.toggle("on");links.forEach(l=>l.onclick=()=>side.classList.remove("on"));
/* reveal on scroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
/* before / after sliders */
document.querySelectorAll(".ba").forEach(b=>{const r=b.querySelector("input"),t=b.querySelector(".top-img"),l=b.querySelector(".bar");const f=()=>{t.style.clipPath=`inset(0 0 0 ${r.value}%)`;l.style.left=r.value+"%"};r.oninput=f;f()});
/* numbered annotation pins (positions are % of the screenshot, measured from the live prototype) */
const PINS={
 s1:[[40.2,12.9,"Before / After / Split","Segmented control. Split is draggable on the preview itself, so comparing never needs a menu."],[3.3,48.4,"Preview is the focal point","Larger than the controls. Effects are drawn only inside the picture area, never on the black bars."],[60.6,9.6,"Effects list","Each row: on/off switch, name, slider, type-in value, remove. Rows dim when off instead of disappearing."],[60.6,48.6,"Color controls","Locked and greyed while Lumetri Color is off, with a note saying why."],[60.6,77.7,"Color wheel and palette","Tints the clip. Swatches use the project palette; hex can be typed."]],
 s2:[[0.2,29.3,"Selection bar","Shows name, start–end, length and playhead position, with Split, Edit look and Delete."],[53.5,41.7,"Clip being dragged","The whole clip is the handle. A 5 px threshold separates a tap (select) from a drag."],[22.9,49.4,"Playhead","Red line with a timecode tag. Click or drag the ruler to move it."],[83.8,21.1,"Drop mode","Insert or Overwrite. Works with touch, so it is not hidden behind an Alt key."],[27.1,54.7,"Landing line","Yellow line marks where the clip will land. Amber badges show clips that will slide."],[1.1,51.8,"Video and audio lanes","V1 and A1 are linked: they move together."]],
 s3:[[60.6,6.2,"Settings, grouped","Format, resolution, frame rate, quality, advanced. Selected option is filled."],[60.8,36.8,"Advanced section","Codec and regional frame rates are tucked away. Only codecs valid for the chosen format are offered."],[38.6,41.2,"Quality comparison","A real frame from the clip, compressed to match the bitrate. A visual guide, not an encoder test."],[60.8,68.7,"Before you export","Plain-language note: ready, ready with suggestions, or can’t export yet."],[60.8,96.6,"Export","One prominent action, disabled when a blocking problem exists."]]};
document.querySelectorAll("[data-pins]").forEach(f=>{const k=f.dataset.pins,shot=f.querySelector(".shot"),leg=f.querySelector(".legend");PINS[k].forEach((p,i)=>{const b=document.createElement("button");b.className="pin";b.textContent=i+1;b.style.left=p[0]+"%";b.style.top=p[1]+"%";b.setAttribute("aria-label",p[2]);shot.appendChild(b);const li=document.createElement("li");li.innerHTML=`<i>${i+1}</i><span><b>${p[2]}.</b> ${p[3]}</span>`;leg.appendChild(li);const on=v=>{b.classList.toggle("on",v);li.classList.toggle("on",v)};[b,li].forEach(e=>{e.onmouseenter=()=>on(1);e.onmouseleave=()=>on(0);e.onfocus=()=>on(1);e.onblur=()=>on(0)})})});
/* tabbed image viewers */
document.querySelectorAll("[data-tabs]").forEach(w=>{const img=w.querySelector("img"),cap=w.querySelector(".cap");w.querySelectorAll("button").forEach(b=>b.onclick=()=>{w.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");img.src=b.dataset.src;cap.textContent=b.dataset.cap})});
/* lightbox */
const lb=document.getElementById("lb");document.querySelectorAll("img[data-zoom]").forEach(i=>i.onclick=()=>{lb.querySelector("img").src=i.src;lb.classList.add("on")});lb.onclick=()=>lb.classList.remove("on");addEventListener("keydown",e=>{if(e.key=="Escape")lb.classList.remove("on")});
