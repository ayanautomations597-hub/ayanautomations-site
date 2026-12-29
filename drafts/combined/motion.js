// Motion only adds on top: if a library fails to load or motion is turned off, the page stays fully visible.
const start=()=>{
if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);
const q=s=>gsap.utils.toArray(s);
if(window.Lenis){const l=new Lenis({anchors:true});l.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const bar=document.body.appendChild(Object.assign(document.createElement('div'),{id:'bar'}));
gsap.to(bar,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});

// 3D stage: one phone carries the pitch from the headline to "booked"
const stage=document.getElementById('stage'),root=document.documentElement;let P=null;
if(stage&&window.Phone3D&&innerHeight>=520){root.classList.add('is3d');P=window.Phone3D(document.getElementById('phone'));if(!P)root.classList.remove('is3d')}
gsap.timeline({defaults:{ease:'power3.out'}})
 .from('.hero .pic img',{scale:1.14,duration:2.6,ease:'power2.out'},0)
 .from('.hero h1 span',{y:44,opacity:0,filter:'blur(12px)',duration:1,stagger:.16,clearProps:'filter,transform,opacity'},.15)
 .from('.hero .what,.hero .sub,.hero .btns,.hero .note',{y:20,opacity:0,duration:.7,stagger:.1,clearProps:'transform,opacity'},.6);
if(P){
 const wide=()=>innerWidth>760&&innerWidth>innerHeight,p=P.pose,PI=Math.PI,intro={k:0};let tl,live=true;
 document.fonts&&document.fonts.ready.then(()=>P.refresh());
 const show=()=>{const t=tl.time();t<7?P.screen('ringing'):t<39.5?P.screen('missed'):t<48?P.screen('chat',0):t<54?P.screen('chat',1):t<70.5?P.screen('chat',2):P.screen('booked')};
 const build=()=>{if(tl){tl.scrollTrigger.kill();tl.kill()}
  gsap.set('.words p,.words span,.beats li,.hero .copy,.hero .end,.halo,.pic',{clearProps:'all'});
  const w=wide(),copy='#stage .wrap:not(.end)',words=gsap.utils.toArray('.words p'),beats=gsap.utils.toArray('.beats li');
  Object.assign(p,w?{x:.24,y:0,s:.84,rx:.08,ry:-.52,rz:.07}:{x:0,y:-.62,s:.74,rx:-.12,ry:-.3,rz:.05});
  const mid=w?{x:0,y:.015,s:.8}:{x:0,y:.03,s:.56};
  tl=gsap.timeline({defaults:{ease:'power2.inOut'},onUpdate:show,scrollTrigger:{trigger:stage,start:'top '+(innerWidth>640?76:66),end:'bottom bottom',scrub:.7}});
  tl.to(copy,{y:-70,autoAlpha:0,duration:9,ease:'power1.in'},1)
   .to('.pic',{opacity:.16,duration:12},2).to('.halo',{opacity:1,duration:12},6)
   .to(p,{...mid,rx:0,ry:-.12,rz:0,duration:15},1);
  const word=(i,a,z)=>{const [l,r]=words[i].children;tl.set(words[i],{visibility:'visible'},a)
    .fromTo(l,{yPercent:70,opacity:0},{yPercent:0,opacity:1,duration:6,ease:'power3.out'},a).fromTo(r,{yPercent:70,opacity:0},{yPercent:0,opacity:1,duration:6,ease:'power3.out'},a+1.500)
    .fromTo(beats[i],{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:4},a+3);
   tl.to([l,r],{yPercent:-70,opacity:0,duration:5,stagger:1,ease:'power2.in'},z).to(beats[i],{y:-12,autoAlpha:0,duration:3},z).set(words[i],{visibility:'hidden'},z+6.500)};
  word(0,13,30);word(1,44,61);word(2,75,87);
  // first turn: spins like a coin. second turn: tumbles end over end
  tl.to(p,{ry:PI*2-.18,duration:15,ease:'power1.inOut'},32).to(p,{rx:.35,rz:-.22,s:mid.s*.86,duration:7.500},32).to(p,{rx:0,rz:0,s:mid.s,duration:7.500},39.500);
  tl.to(p,{rx:PI*2,duration:15,ease:'power1.inOut'},63).to(p,{ry:PI*2+.5,rz:.25,s:mid.s*.86,duration:7.500},63).to(p,{ry:PI*2+.14,rz:0,s:mid.s,duration:7.500},70.500);
  // settle beside the closing line
  tl.to(p,w?{x:.24,s:.84,ry:PI*2-.45,rx:PI*2+.06,rz:.06,duration:11}:{y:-.4,s:.74,ry:PI*2-.28,rx:PI*2-.1,rz:.05,duration:11},88)
   .to('.pic',{opacity:.55,duration:10},89).to('.halo',{opacity:.5,duration:10},89)
   .fromTo('.hero .end',{y:50,autoAlpha:0},{y:0,autoAlpha:1,duration:8,ease:'power2.out'},93).to({},{duration:5},101);
  show()};
 build();P.resize();
 let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{P.resize();if(innerWidth!==lw||Math.abs(innerHeight-lh)>140){lw=innerWidth;lh=innerHeight;build();ScrollTrigger.refresh()}});
 new IntersectionObserver(e=>live=e[0].isIntersecting).observe(stage);
 gsap.from(intro,{k:1,duration:1.8,ease:'power3.out',delay:.3});
 gsap.ticker.add(t=>{if(!live)return;const a=p.y,b=p.ry,c=p.rz;p.y-=intro.k*.5;p.ry-=intro.k*1.600;
  if(tl.time()<6&&t%3.200<.7)p.rz+=Math.sin(t*70)*.012*(1-tl.time()/6);           // rings in short bursts
  P.render(t);p.y=a;p.ry=b;p.rz=c});
}else gsap.to('.hero .pic',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

// section titles slide up out of a mask, line by line
if(window.SplitText)q('main h2').filter(t=>!t.closest('.end')).forEach(t=>SplitText.create(t,{type:'lines',mask:'lines',linesClass:'ln',autoSplit:true,onSplit:s=>gsap.from(s.lines,{yPercent:110,duration:1,ease:'power4.out',stagger:.12,scrollTrigger:{trigger:t,start:'top 90%',once:true}})}));
q('section:not(.hero) .lead,.grp>div,.grp li,.plans>li,.terms li,.fine,#faq details,.cta .btns,.cta dl,.miss .btn').forEach(e=>gsap.from(e,{y:32,opacity:0,duration:.8,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:e,start:'top 92%',once:true}}));
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>ScrollTrigger.refresh()));

// photos wipe open
q('.trades li').forEach((e,i)=>gsap.from(e,{clipPath:'inset(100% 0% 0% 0%)',duration:1.1,ease:'power3.inOut',delay:(i%3)*.12,clearProps:'clipPath',scrollTrigger:{trigger:'.trades',start:'top '+(i<3?88:55)+'%',once:true}}));

// the missed call plays out step by step
gsap.timeline({scrollTrigger:{trigger:'.flow',start:'top 78%',once:true}})
 .from('.flow',{y:40,opacity:0,duration:.7,ease:'power3.out'})
 .from('.flow li',{x:24,opacity:0,duration:.55,stagger:.45,ease:'power3.out'},'-=.1');

q('.giant span').forEach(e=>gsap.from(e,{yPercent:60,ease:'none',scrollTrigger:{trigger:e.parentNode,start:'top bottom',end:'bottom bottom-=40',scrub:.5}}));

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
const hero=document.querySelector('.hero'),c=hero.querySelector('.pin').insertBefore(Object.assign(document.createElement('canvas'),{id:'dust'}),hero.querySelector('.halo')),g=c.getContext('2d');c.setAttribute('aria-hidden','true');
let W,H,on=true;const size=()=>{W=c.width=c.clientWidth;H=c.height=c.clientHeight};size();addEventListener('resize',size);
const dots=Array.from({length:50},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.5+.4,s:Math.random()*.00035+.00012,p:Math.random()*6}));
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hero);
gsap.ticker.add(t=>{if(!on)return;g.clearRect(0,0,W,H);dots.forEach(d=>{d.y-=d.s;if(d.y<0)d.y=1;g.globalAlpha=.2+.4*Math.abs(Math.sin(t+d.p));g.fillStyle='#d9ba78';g.beginPath();g.arc(d.x*W+Math.sin(t*.4+d.p)*8,d.y*H,d.r,0,7);g.fill()})});
};
// the page's own script tags normally load these; this covers viewers that skip them
if(window.gsap&&window.ScrollTrigger)start();else(async()=>{for(const [src,integrity] of [["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js", "sha384-HOvlOYPIs/zjoIkWUGXkVmXsjr8GuZLV+Q+rcPwmJOVZVpvTSXQChiN4t9Euv9Vc"], ["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js", "sha384-P8VzCVnT9NBUkMrpcIZrJbA7EBjJvh/fJS6PmP+4nLIM284DtsImIv8D0fFjIkeh"], ["https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js", "sha384-xb96EMJeax+NLXMC88ZBa1xAeAW+kn+horHh/zFlbMLG2UPWhMJJSlv7fi57hS+Q"], ["https://cdn.jsdelivr.net/npm/lenis@1.3.32/dist/lenis.min.js", "sha384-RQrdVij4tV17GVCNldm7ZbzebBRU7iihAQXwoA4F85FcNnzI8ONL7CQz4U/GWj1D"]])await new Promise(r=>{const s=Object.assign(document.createElement('script'),{src,integrity,crossOrigin:'anonymous',onload:r,onerror:r});document.head.append(s)});start()})();
