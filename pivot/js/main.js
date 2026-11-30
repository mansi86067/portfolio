/* PIVOT case study — vanilla JS. */
const PROTO='prototype/index.html';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const phone=(key,cls='')=>`<div class="phone ${cls}"><div class="scr"><iframe src="${PROTO}#${key}" title="PIVOT prototype: ${key} screen" loading="lazy"></iframe></div></div>`;

const GAL=[
['workout','Active workout','Immersive and distraction-free: exercise, one large timer, heart rate and set progress. Complete set is the single primary action; Pause and “Something feels off” stay within thumb reach.'],
['alert','Intervention and check-in','In the prototype the intervention and the check-in are one screen. An inverted cream surface, a warning icon and a heavy border separate safety messaging from the burgundy workout, so it never relies on colour alone. It states the reason and that PIVOT does not diagnose.'],
['decide','Decision','Two primary choices. Adjust workout is the largest and filled; Continue cautiously is secondary. A separate, always-visible route handles severe symptoms.'],
['stop','Stop and seek help','For pain, dizziness, chest tightness or trouble breathing. It tells the user to rest and get medical help, and the only forward action is End workout.'],
['pivot','Adjust workout','Shows what changes and what stays as before/after rows. The user picks Swap exercise or Lighter load, then confirms. Keep original returns to the decision.'],
['adj','Modified workout','“Changed” and “New” tags plus a reminder of the original show what moved without a paragraph. Pause and End workout remain available.'],
['pause','Paused state','Stops the timer and locks the screen behind it. Ending asks for one confirmation, so a stray tap does not end a session.'],
['caution','Continue cautiously','Back to the same exercise with a banner asking for easy effort and pointing to “Something feels off”. It is not an invitation to ignore symptoms.'],
['sum','Summary and feedback','Planned versus adjusted exercise, the adjustment made, then a small Helpful / Confusing / Unnecessary feedback control.']];
const JOURNEY=[
['workout','Active workout','','The session runs. Heart rate is simulated; nothing is read from a wearable.'],
['alert','Contextual intervention and check-in','','Triggered by a simulated heart-rate rise or by tapping “Something feels off”. “I’m fine, resume” goes straight back to the workout.'],
['decide','Decision','','Three routes leave this screen: adjust, continue cautiously, or stop.'],
['pivot','Choose and confirm','Adjust path','Swap exercise or Lighter load, with a clear before/after. A short transition screen follows the confirmation.'],
['adj','Modified workout','Adjust path','Updated targets, progress, pause and end. Finishing or ending leads to the summary.'],
['caution','Same workout, easy effort','Cautious path','Returns to the original exercise with a visible banner. “Something feels off” is still one tap away.'],
['stop','Stop and seek help','Stop path','Reached from the decision screen for severe symptoms. Only action: End workout.'],
['sum','Workout summary','','Reached by finishing sets, or by ending early from Pause or Stop. Ends with feedback.']];
const MOMENT=[
['spike','What happened?','The heart rate climbs to 171 bpm during a set, where about 150 is expected. These are illustrative simulated values. The user can also trigger the same moment by tapping “Something feels off”.'],
['alert','Why was the user interrupted?','The reason is written in plain words on the screen, with a statement that PIVOT does not diagnose. The set is paused so the decision is not made mid-rep.'],
['decide','What options are presented?','Adjust workout (primary), Continue cautiously (secondary), and a clearly separate route to stop when symptoms are severe.'],
['adj','What happens after the choice?','Adjust leads to a before/after screen, then a modified workout. Continue cautiously returns to the same exercise at easy effort. Stop leads to rest guidance and the summary.']];

function stage(el,items,{branch=false,pager=false}={}){
  const nav=el.querySelector('.snav'),vp=el.querySelector('.vp'),cp=el.querySelector('.scopy');
  vp.innerHTML=phone(items[0][0],'');const f=$('iframe',vp);f.removeAttribute('loading');
  let cur=0;
  nav.innerHTML=items.map((it,i)=>`<button role="tab" aria-selected="false" data-i="${i}"${branch&&it[2]?' class="br"':''}>${it[1]}${branch&&it[2]?`<small>${it[2]}</small>`:''}</button>`).join('');
  nav.setAttribute('role','tablist');
  const show=(i,first)=>{cur=(i+items.length)%items.length;const it=items[cur];
    $$('button',nav).forEach((b,j)=>b.setAttribute('aria-selected',j===cur));
    if(!first)f.contentWindow.postMessage({pivotScreen:it[0]},'*');
    cp.innerHTML=`<h3>${it[1]}</h3><p>${it[branch?3:2]}</p>`+(pager?`<div class="pager"><button aria-label="Previous screen">‹</button><button aria-label="Next screen">›</button></div>`:'');
    if(pager){const [p,n]=$$('.pager button',cp);p.onclick=()=>show(cur-1);n.onclick=()=>show(cur+1);}};
  nav.onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)};
  nav.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();show(cur+1);$$('button',nav)[cur].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();show(cur-1);$$('button',nav)[cur].focus()}};
  show(0,true);
}
stage($('#st-journey'),JOURNEY,{branch:true});
stage($('#st-gallery'),GAL,{pager:true});
stage($('#st-moment'),MOMENT);
// static phones
$('#hero-phones').innerHTML=['workout','alert','decide'].map(k=>phone(k,'dec').replace('loading="lazy"','')).join('');
$('#id-phone').innerHTML=phone('decide');
$('#demo-phone').innerHTML=`<div class="phone"><div class="scr"><iframe src="${PROTO}" title="PIVOT interactive prototype" loading="lazy"></iframe></div></div>`;
$$('#hero-phones iframe,#id-phone iframe').forEach(f=>{f.setAttribute('tabindex','-1');f.setAttribute('aria-hidden','true')});
$('#demo-phone .phone').style.setProperty('--s','.9');
// reveal, nav highlight, bars, parallax
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15}):null;
$$('.rv,.bar').forEach(el=>io?io.observe(el):el.classList.add('in'));
const links=$$('.nav nav a'),secs=links.map(a=>$(a.getAttribute('href')));
addEventListener('scroll',()=>{const y=scrollY+140;links.forEach((a,i)=>a.classList.toggle('on',secs[i].offsetTop<=y&&secs[i].offsetTop+secs[i].offsetHeight>y));
  const p=$('#hero-phones');if(p&&scrollY<900&&!matchMedia('(prefers-reduced-motion:reduce)').matches)p.style.transform=`translateY(${scrollY*-.08}px)`;},{passive:true});
