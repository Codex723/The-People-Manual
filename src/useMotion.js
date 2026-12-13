import {useLayoutEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger,DrawSVGPlugin);
export default function useMotion(root){useLayoutEffect(()=>{
 const mm=gsap.matchMedia(), q=s=>root.current.querySelector(s), all=s=>[...root.current.querySelectorAll(s)];
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  const lenis=new Lenis({lerp:.14,anchors:true}), tick=t=>lenis.raf(t*1000);
  lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);
  gsap.timeline().set('.wipe',{display:'block'}).fromTo('.wipe path',{drawSVG:'0% 100%',strokeWidth:'30%'},{drawSVG:'100% 100%',strokeWidth:'5%',duration:1.4,ease:'power1.inOut',delay:.2}).set('.wipe',{display:'none'})
   .from('.hero .ch',{yPercent:120,stagger:.025,duration:1,ease:'expo.out'},.6).from('.art>*',{opacity:0,scale:.9,stagger:.15,duration:1},.8).from('.line path',{drawSVG:'0%',duration:.8},1.6).from('.hero .fade',{opacity:0,y:24,stagger:.12},1.1);
  all('h2').forEach(h=>gsap.from(h.querySelectorAll('.ch'),{yPercent:120,stagger:.018,duration:1,ease:'expo.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
  gsap.to('.ribbon div',{xPercent:-50,duration:30,ease:'none',repeat:-1});
  all('.note').forEach((n,i)=>gsap.fromTo(n,{y:180*(.6+(i%3)*.4)},{y:-180*(.6+(i%3)*.4),ease:'none',scrollTrigger:{trigger:'.flock',scrub:true}}));
  return()=>{gsap.ticker.remove(tick);lenis.destroy()};
 });
 mm.add('(min-width: 992px) and (prefers-reduced-motion: no-preference)',()=>{
  const cards=all('.card'), pose=i=>({y:-i*26,z:-i*100});
  cards.forEach((c,i)=>gsap.set(c,{...pose(i),zIndex:cards.length-i}));
  const tl=gsap.timeline({scrollTrigger:{trigger:'.drops',start:'top top',end:()=>'+='+innerHeight*.8*(cards.length-1),pin:true,scrub:.3,invalidateOnRefresh:true}});
  cards.slice(0,-1).forEach((c,b)=>{tl.to(c,{y:()=>innerHeight,rotation:b%2?9:-9,ease:'power2.in',duration:1},b).to(c,{autoAlpha:0,duration:.25},b+.75);cards.slice(b+1).forEach((o,k)=>tl.to(o,{...pose(k),ease:'none',duration:1},b))});
 });
 mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
  const letters=all('h1 .ch, h2 .ch'), art=q('.art'), stage=q('.stage');
  const move=e=>{
   letters.forEach(l=>{const b=l.getBoundingClientRect(),f=Math.max(0,1-Math.hypot(e.clientX-b.x-b.width/2,e.clientY-b.y-b.height/2)/200);l.style.fontWeight=l.closest('em')?420+300*f:650-230*f});
   const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
   gsap.to(art.children,{x:i=>x*(i+1)*16,y:i=>y*(i+1)*16,duration:.8});
   gsap.to(stage,{rotationY:x*8,rotationX:-y*5,duration:.6});
  };
  addEventListener('pointermove',move);
  return()=>removeEventListener('pointermove',move);
 });
 return()=>mm.revert();
},[root])}
