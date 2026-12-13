import {useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
import {categories} from './content';
import Pic from './Pic';
gsap.registerPlugin(ScrollTrigger,DrawSVGPlugin);
const V='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261110_231342_88260d66-aa30-4612-9157-d7f1b5a66d8c.mp4';
const colors=['#481f2d','#8a3f4f','#46543f','#302c4d','#a0482f','#7d5c2e'];
const Split=({children})=>children.split(' ').map((w,i)=><span key={i}><span className="word" aria-hidden="true">{[...w].map((c,j)=><span className="ch" key={j}>{c}</span>)}</span> </span>);
let wiped=false;
export default function Home({featured,latest,news}){
 const root=useRef(null);
 useLayoutEffect(()=>{
  const el=root.current,q=s=>el.querySelector(s),all=s=>[...el.querySelectorAll(s)],mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const lenis=new Lenis({lerp:.165,wheelMultiplier:1.25}),tick=t=>lenis.raf(t*1000);
   lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);
   q('.bg').play().catch(()=>{});
   const wait=wiped?0:.5;
   if(!wiped)gsap.fromTo(q('.wipe path'),{drawSVG:'0% 100%',strokeWidth:'30%'},{drawSVG:'100% 100%',strokeWidth:'5%',duration:1.25,ease:'power1.inOut',delay:.4,onStart:()=>{wiped=true}});
   else gsap.set(q('.wipe'),{display:'none'});
   if(!wiped)gsap.set(q('.wipe'),{display:'block',onComplete:()=>gsap.delayedCall(1.8,()=>gsap.set(q('.wipe'),{display:'none'}))});
   gsap.from(all('h1 .ch'),{yPercent:135,stagger:.0175,duration:1,ease:'expo.out',delay:wait});
   gsap.from(q('.line path'),{drawSVG:'0%',duration:.8,delay:wait+1});
   all('h2').forEach(h=>h.querySelector('.ch')&&gsap.from(h.querySelectorAll('.ch'),{yPercent:135,stagger:.0175,duration:1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%'}}));
   const loop=gsap.to(q('.ribbon>div'),{xPercent:-50,duration:30,ease:'none',repeat:-1});loop.totalProgress(.5);
   ScrollTrigger.create({onUpdate:s=>loop.timeScale(s.direction)});
   all('.float').forEach((n,i)=>{const d=320*[1,.6,1.3,.8,1.15,.7][i%6];gsap.fromTo(n,{y:d},{y:-d,ease:'none',scrollTrigger:{trigger:q('.flock'),scrub:true}})});
   return()=>{gsap.ticker.remove(tick);lenis.destroy()};
  });
  mm.add('(min-width: 992px) and (prefers-reduced-motion: no-preference)',()=>{
   const cards=all('.card'),pose=i=>({y:-i*40,z:-i*120});
   cards.forEach((c,i)=>gsap.set(c,{...pose(i),zIndex:cards.length-i}));
   const tl=gsap.timeline({scrollTrigger:{trigger:q('.drops'),start:'top top',end:()=>'+='+innerHeight*1.1*(cards.length-1),pin:true,refreshPriority:1,scrub:.3,invalidateOnRefresh:true}});
   cards.slice(0,-1).forEach((c,b)=>{tl.to(c,{y:()=>innerHeight*.9,ease:'power2.in',duration:1},b).to(c,{autoAlpha:0,duration:.25,ease:'none'},b+.7);cards.slice(b+1).forEach((o,k)=>tl.to(o,{...pose(k),ease:'none',duration:1},b))});
   tl.to(q('.badge'),{rotation:180,ease:'none',duration:cards.length-1},0);
  });
  mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
   const f=q('.follow'),x=gsap.quickTo(f,'x',{duration:1,ease:'power4'}),y=gsap.quickTo(f,'y',{duration:1,ease:'power4'}),r=gsap.quickTo(f,'rotation',{duration:1,ease:'power4'}),faces=all('.follow b');
   let last,travel=0,n=0,rest;
   const move=e=>{
    all('h1 .ch,h2 .ch').forEach(l=>{const b=l.getBoundingClientRect(),k=Math.max(0,1-Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)/320);l.style.fontWeight=l.closest('em')?320+380*k:650-350*k});
    const h=q('.hero').getBoundingClientRect(),dx=last?e.clientX-last:0;last=e.clientX;
    gsap.to(f,{autoAlpha:e.clientY<h.bottom&&!e.target.closest('a,nav')?1:0,duration:.25});
    x(e.clientX-h.left);y(e.clientY-h.top);r(dx/4);clearTimeout(rest);rest=setTimeout(()=>r(0),66);
    travel+=Math.abs(dx)+Math.abs(e.movementY);
    if(travel>300){travel=0;faces[n].classList.remove('on');n=(n+1)%faces.length;faces[n].classList.add('on')}
    gsap.to(q('.stack'),{rotationY:(e.clientX/innerWidth-.5)*10,rotationX:-(e.clientY/innerHeight-.5)*6,duration:.6});
   };
   addEventListener('pointermove',move);return()=>{removeEventListener('pointermove',move);clearTimeout(rest)};
  });
  ScrollTrigger.sort();ScrollTrigger.refresh();
  return()=>mm.revert();
 },[]);
 return <div ref={root}>
  <svg className="wipe" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M43 259C296 12 994-3 923 498S281 1004 123 767 179 259 472 259 792 498 659 654 319 755 285 669 299 452 496 452 876 639 935 937"/></svg>
  <header className="hero">
   <video className="bg" src={V} muted loop playsInline aria-hidden="true"/>
   <div className="follow" aria-hidden="true">{categories.map(([id,n],i)=><b key={id} className={i?'':'on'} style={{background:colors[i]}}><Pic name={id} alt=""/>{n}</b>)}</div>
   <h1 aria-label="Understand People. Navigate Life."><span><Split>Understand people.</Split></span><em><Split>Navigate life.</Split></em></h1>
   <svg className="line" viewBox="0 0 310 40" aria-hidden="true"><path d="M5 21C27 16 50 12 72 15s27 13 57 8 39-12 80-4 60 2 96-1"/></svg>
   <p>Thoughtful ebooks on relationships, family, communication, human psychology and personal growth.</p>
   <a className="btn" href="#/ebooks">Explore our ebooks</a>
  </header>
  <div className="ribbon" aria-hidden="true"><div>{[0,1].map(k=><span key={k}>{categories.map(c=><i key={c[0]}>{c[1]}  ∞  </i>)}</span>)}</div></div>
  <section><div className="w intro"><Pic name="hero" alt="A woman reading in an armchair beside a window"/><div><h2>Knowledge you can put into practice.</h2><p>The People Manual is a digital knowledge and publishing brand that helps you understand yourself, your relationships and the world around you.</p><a className="link" href="#/about">About us</a></div></div></section>
  <section className="drops">
   <div><h2 aria-label="Explore by category"><Split>Explore by</Split> <em><Split>category</Split></em></h2><p>Six subjects, one aim: to make human life easier to understand.</p></div>
   <div className="stage"><div className="stack">{categories.map(([id,n,d],i)=><a className="card" href={'#/ebooks/'+id} key={id} style={{background:colors[i]}}><Pic name={id} alt={n}/><div><h3>{n}</h3><p>{d}</p></div></a>)}</div><img className="badge" src="/mark.png" alt=""/></div>
  </section>
  {featured}
  <section className="flock">
   <div className="title"><h2 aria-label="Why The People Manual?"><Split>Why The</Split> <em><Split>People Manual?</Split></em></h2><p>Practical knowledge, relatable examples, actionable guidance and thoughtfully developed resources.</p></div>
   {[...categories,...categories].map(([id],i)=><div className="float" key={i} style={{top:`${3+i*8}%`,[i%2?'right':'left']:`${i%4<2?2:7}%`,rotate:`${i%2?5:-4}deg`}}><Pic name={id} alt=""/></div>)}
  </section>
  {latest}{news}
 </div>}
