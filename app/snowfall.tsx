"use client";
import {useEffect,useRef} from "react";

/* Three depth layers of snow over the Orenburg street. Near flakes are larger,
   faster and drift with the cursor; far ones are pinpricks. Pauses offscreen. */
export function Snowfall(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const ctx=canvas.getContext("2d");if(!ctx)return;
  type Flake={x:number;y:number;r:number;z:number;phase:number;sway:number};
  let w=0,h=0,dpr=1,flakes:Flake[]=[],raf=0,running=false,visible=true,prev=0,wind=0,windTarget=0;
  const seed=()=>{
   const n=Math.round(Math.min(170,(w*h)/9000));
   flakes=Array.from({length:n},()=>{const z=Math.random();return{x:Math.random()*w,y:Math.random()*h,z,r:.5+z*z*2.4,phase:Math.random()*Math.PI*2,sway:.4+Math.random()*.9}});
  };
  const resize=()=>{const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);seed()};
  const frame=(t:number)=>{
   raf=0;if(!running)return;
   const dt=Math.min(.05,prev?(t-prev)/1000:0);prev=t;
   wind+=(windTarget-wind)*(1-Math.exp(-dt*1.2));
   ctx.clearRect(0,0,w,h);
   for(const f of flakes){
    const speed=14+f.z*46;
    f.phase+=dt*f.sway;
    f.y+=speed*dt;
    f.x+=(Math.sin(f.phase)*(6+f.z*10)+wind*(10+f.z*70))*dt;
    if(f.y>h+6){f.y=-6;f.x=Math.random()*w}
    if(f.x>w+6)f.x=-6;else if(f.x<-6)f.x=w+6;
    ctx.globalAlpha=.25+f.z*.6;
    ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle="#fff6e6";ctx.fill();
   }
   raf=requestAnimationFrame(frame);
  };
  const sync=()=>{const should=visible&&document.visibilityState==="visible";if(should&&!running){running=true;prev=0;raf=requestAnimationFrame(frame)}if(!should&&running){running=false;if(raf)cancelAnimationFrame(raf);raf=0}};
  const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()});io.observe(canvas);
  const onMove=(e:PointerEvent)=>{windTarget=(e.clientX/innerWidth-.5)*.9};
  addEventListener("pointermove",onMove,{passive:true});document.addEventListener("visibilitychange",sync);
  sync();
  return()=>{running=false;if(raf)cancelAnimationFrame(raf);ro.disconnect();io.disconnect();removeEventListener("pointermove",onMove);document.removeEventListener("visibilitychange",sync)};
 },[]);
 return <canvas ref={ref} className="hero-snow" aria-hidden="true"/>;
}
