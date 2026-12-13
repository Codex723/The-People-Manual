import {useEffect,useRef} from 'react';
// Pupil angle for video frames 6-75, measured in your footer design.
const A=[1.467,1.473,1.538,1.606,1.692,1.779,1.87,1.984,2.073,2.184,2.267,2.361,2.447,2.518,2.605,2.671,2.81,2.918,3.134,3.24,3.359,3.464,3.549,3.664,3.782,3.879,3.989,4.067,4.26,4.226,4.276,4.404,4.487,4.553,4.629,4.701,4.774,4.833,4.894,4.963,5.029,5.09,5.212,5.283,5.349,5.412,5.474,5.574,5.656,5.759,5.853,5.939,6.048,6.153,6.223,.037,.131,.235,.321,.419,.493,.598,.763,.779,.879,.993,1.263,1.389,1.52,1.641];
const V='https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260908_073327_03643c0a-db33-417a-ae8f-4a39259c7f9c.mp4';
export default function Footer({links}){
 const ref=useRef(null);
 useEffect(()=>{
  const v=ref.current;let want=0;
  const seek=()=>{if(v.readyState>1&&!v.seeking&&Math.abs(v.currentTime-want)>1/48)v.currentTime=want};
  const move=e=>{
   if(innerWidth<=700)return;
   const r=v.getBoundingClientRect(),s=Math.max(r.width/1920,r.height/1080),dx=e.clientX-(r.left+r.width/2-12*s),dy=e.clientY-(r.top+r.height/2-122*s);
   if(Math.hypot(dx,dy)<8)return;
   const t=(Math.atan2(dy,dx)+2*Math.PI)%(2*Math.PI);let best=9,i=0;
   A.forEach((a,k)=>{const d=Math.abs(t-a),m=Math.min(d,2*Math.PI-d);if(m<best){best=m;i=k}});
   want=(i+6)/24+1/240;seek();
  };
  if(innerWidth<=700&&!matchMedia('(prefers-reduced-motion: reduce)').matches){v.loop=true;v.play().catch(()=>{})}
  v.addEventListener('seeked',seek);addEventListener('pointermove',move,{passive:true});
  return()=>{v.removeEventListener('seeked',seek);removeEventListener('pointermove',move)};
 },[]);
 return <footer>
  <div><span className="tag">have a question?</span><h3>Understand people.<br/>Navigate life.</h3>{links.map(([k,n])=><a key={k} href={'#/'+k}>{n}</a>)}</div>
  <img src="/logo.png" alt="The People Manual"/>
  <div><span className="tag">say hello</span><h3>Let’s learn together.</h3><a href="#/contact">Contact us</a><small>Educational content is not a substitute for professional medical, psychological or legal advice.</small><small>© 2026 The People Manual</small></div>
  <video ref={ref} muted playsInline preload="auto" src={V} aria-hidden="true"/>
 </footer>}
