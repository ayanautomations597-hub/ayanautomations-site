// Motion only adds on top: if a library fails to load or motion is turned off, the page stays fully visible.
const start=()=>{
if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);
const q=s=>gsap.utils.toArray(s);
if(window.Lenis){const l=new Lenis({anchors:true});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{id:'bar'}));
gsap.to(bar,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});

// opening: the photo settles while the headline comes into focus
gsap.timeline({defaults:{ease:'power3.out'}})
 .from('.hero img',{scale:1.14,duration:2.6,ease:'power2.out'},0)
 .from('.hero h1 span',{y:44,opacity:0,filter:'blur(12px)',duration:1,stagger:.16,clearProps:'filter,transform,opacity'},.15)
 .from('.hero p,.hero .btns',{y:20,opacity:0,duration:.7,stagger:.1,clearProps:'transform,opacity'},.6);
gsap.to('.hero .pic',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

// section titles slide up out of a mask, line by line
if(window.SplitText)q('main h2').forEach(t=>SplitText.create(t,{type:'lines',mask:'lines',linesClass:'ln',autoSplit:true,onSplit:s=>gsap.from(s.lines,{yPercent:110,duration:1,ease:'power4.out',stagger:.12,scrollTrigger:{trigger:t,start:'top 90%',once:true}})}));
q('.lead,.grp>div,.grp li,.plans>li,.terms li,.fine,#faq details,.cta .btns,.cta dl,.miss .btn').forEach(e=>gsap.from(e,{y:32,opacity:0,duration:.8,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:e,start:'top 92%',once:true}}));
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>ScrollTrigger.refresh()));

// photos wipe open
q('.trades li').forEach((e,i)=>gsap.from(e,{clipPath:'inset(100% 0% 0% 0%)',duration:1.1,ease:'power3.inOut',delay:(i%3)*.12,clearProps:'clipPath',scrollTrigger:{trigger:'.trades',start:'top '+(i<3?88:55)+'%',once:true}}));

// the missed call plays out step by step
gsap.timeline({scrollTrigger:{trigger:'.flow',start:'top 78%',once:true}})
 .from('.flow',{y:40,opacity:0,duration:.7,ease:'power3.out'})
 .from('.flow li',{x:24,opacity:0,duration:.55,stagger:.45,ease:'power3.out'},'-=.1');

// process: on big screens the section holds still while each step lights up
const how=document.querySelector('#process'),steps=q('#process li'),prog=document.querySelector('.prog');
const mm=gsap.matchMedia();
mm.add('(min-width:900px)',()=>{gsap.set(prog,{scaleX:0});gsap.set(steps,{opacity:.28});
 const tl=gsap.timeline({scrollTrigger:{trigger:how,start:'top 12%',end:'+='+steps.length*260,pin:true,scrub:.6}});
 tl.to(prog,{scaleX:1,ease:'none',duration:steps.length},0);
 steps.forEach((li,i)=>{tl.to(li,{opacity:1,duration:.5},i);tl.to(li.querySelector('h3'),{color:'#c6a664',duration:.5},i)})});
mm.add('(max-width:899px)',()=>{steps.forEach(li=>gsap.from(li,{y:32,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:li,start:'top 90%',once:true}}))});

if(matchMedia('(pointer:fine)').matches)q('.plans>li,.flow,.cta dl').forEach(c=>{c.classList.add('glow');c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')})});

// slow gold dust over the photo
const hero=document.querySelector('.hero'),c=hero.insertBefore(Object.assign(document.createElement('canvas'),{id:'dust'}),hero.querySelector('.wrap')),g=c.getContext('2d');c.setAttribute('aria-hidden','true');
let W,H,on=true;const size=()=>{W=c.width=hero.clientWidth;H=c.height=hero.clientHeight};size();addEventListener('resize',size);
const dots=Array.from({length:50},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.5+.4,s:Math.random()*.00035+.00012,p:Math.random()*6}));
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hero);
gsap.ticker.add(t=>{if(!on)return;g.clearRect(0,0,W,H);dots.forEach(d=>{d.y-=d.s;if(d.y<0)d.y=1;g.globalAlpha=.2+.4*Math.abs(Math.sin(t+d.p));g.fillStyle='#d9ba78';g.beginPath();g.arc(d.x*W+Math.sin(t*.4+d.p)*8,d.y*H,d.r,0,7);g.fill()})});
};
// the page's own script tags normally load these; this covers viewers that skip them
if(window.gsap&&window.ScrollTrigger)start();else(async()=>{for(const [src,integrity] of [["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js", "sha384-HOvlOYPIs/zjoIkWUGXkVmXsjr8GuZLV+Q+rcPwmJOVZVpvTSXQChiN4t9Euv9Vc"], ["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js", "sha384-P8VzCVnT9NBUkMrpcIZrJbA7EBjJvh/fJS6PmP+4nLIM284DtsImIv8D0fFjIkeh"], ["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js", "sha384-xb96EMJeax+NLXMC88ZBa1xAeAW+kn+horHh/zFlbMLG2UPWhMJJSlv7fi57hS+Q"], ["https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.min.js", "sha384-RQrdVij4tV17GVCNldm7ZbzebBRU7iihAQXwoA4F85FcNnzI8ONL7CQz4U/GWj1D"]])await new Promise(r=>{const s=Object.assign(document.createElement('script'),{src,integrity,crossOrigin:'anonymous',onload:r,onerror:r});document.head.append(s)});start()})();
