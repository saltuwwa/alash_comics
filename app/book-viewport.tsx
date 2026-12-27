"use client";
import {useEffect,useRef,useState} from "react";
import type {Lang} from "./content";
const image=(lang:Lang,n:number)=>"/comic/"+lang+"/"+String(n).padStart(2,"0")+".webp?v=2";

/*
 Self-spinning chapter one.
 - The book (BOOK_RIG) turns on its own axis. Speed is not constant: it lingers
   on the front cover and hurries past the back, so the cover is what people see.
 - The letter (LETTER_RIG) drifts on its own slow orbit beside the book.
 - Dragging spins it by hand; on release it keeps the throw and eases back
   to the idle speed. The cursor tilts the whole scene slightly.
 - The loop only runs while the hero is on screen and the tab is visible.
*/
export default function BookViewport({lang}:{lang:Lang}){
 const mount=useRef<HTMLDivElement>(null);
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false),[touched,setTouched]=useState(false);
 const en=lang==="en";
 useEffect(()=>{
  const host=mount.current;if(!host)return;
  let disposed=false,cleanup=()=>{};
  setReady(false);setFailed(false);
  (async()=>{
   try{
    const [THREE,{GLTFLoader}]=await Promise.all([import("three"),import("three/addons/loaders/GLTFLoader.js")]);
    if(disposed)return;
    const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
    renderer.setClearColor(0x000000,0);
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.15;
    renderer.domElement.setAttribute("aria-hidden","true");
    host.appendChild(renderer.domElement);
    cleanup=()=>{renderer.dispose();renderer.domElement.remove()};
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(26,1,.1,100);
    camera.position.set(0,0.08,5.8);camera.lookAt(0,0,0);
    scene.add(new THREE.HemisphereLight(0xfff2df,0x8799ba,2.15));
    const key=new THREE.DirectionalLight(0xffe4ba,2.1);key.position.set(-3,4,6);scene.add(key);
    const fill=new THREE.DirectionalLight(0xaabde8,1.45);fill.position.set(4,1,-2);scene.add(fill);
    const rim=new THREE.DirectionalLight(0xff9a6b,1.2);rim.position.set(-4,1,-4);scene.add(rim);
    const root=new THREE.Group();scene.add(root);
    let textures:any[]=[],narrow=false,bookShift=0,scaledRef:any=null;
    const draw=()=>{if(!disposed)renderer.render(scene,camera)};
    const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);const ar=w/h;camera.aspect=ar;narrow=ar<1.05;camera.position.z=narrow?Math.max(7.0,6.5/ar):6.9;if(scaledRef)scaledRef.position.x=narrow?bookShift:0;camera.updateProjectionMatrix();draw()};
    const observer=new ResizeObserver(resize);observer.observe(host);resize();
    cleanup=()=>{observer.disconnect();renderer.dispose();renderer.domElement.remove()};
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const [gltf,front,back]=await Promise.all([new GLTFLoader().loadAsync("/art/issue-one.glb"),new THREE.TextureLoader().loadAsync(image(lang,1)),new THREE.TextureLoader().loadAsync(image(lang,16))]);
    if(disposed){front.dispose();back.dispose();return;}
    textures=[front,back];textures.forEach(t=>{t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8)});
    back.repeat.x=-1;back.offset.x=1;
    const remove:any[]=[];let count=0,book:any=null,letter:any=null;
    gltf.scene.traverse((o:any)=>{
     if(o.isLight||o.isCamera)remove.push(o);
     if(o.name==="BOOK_RIG")book=o;
     if(o.name==="LETTER_RIG")letter=o;
     if(o.isMesh){const n=o.name+" "+o.material?.name;
      if(n.includes("FRONT_PRINT")||n.includes("COVER_PRINT")){o.material=new THREE.MeshBasicMaterial({map:front,side:THREE.FrontSide,toneMapped:false});count++}
      if(n.includes("BACK_PRINT")){o.material=new THREE.MeshBasicMaterial({map:back,side:THREE.FrontSide,toneMapped:false});count++}
     }
    });
    remove.forEach(o=>o.removeFromParent());if(count<2||!book)throw new Error("Print surfaces not found");
    // Push the letter out of the book's sweep so the spinning cover never clips it.
    const letterHome=letter?{x:letter.position.x+.012,y:letter.position.y,z:letter.position.z-.05,rz:letter.rotation.z}:null;
    if(letter&&letterHome)letter.position.set(letterHome.x,letterHome.y,letterHome.z);
    const bounds=new THREE.Box3().setFromObject(gltf.scene),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
    const scaled=new THREE.Group();scaled.add(gltf.scene);gltf.scene.position.sub(center);scaled.scale.setScalar(2.75/Math.max(size.x,size.y));root.add(scaled);scaledRef=scaled;
    // On narrow screens centre the book itself, not book + letter.
    scaled.updateMatrixWorld(true);const bc=new THREE.Box3().setFromObject(book).getCenter(new THREE.Vector3());bookShift=-bc.x*.85;

    // Motion state
    const FRONT=-.24;
    let spin=FRONT+(reduce?0:-.9),vel=0,tiltX=-.06,dragging=false,lastX=0,lastY=0,lastT=0;
    let px=0,py=0,sx=0,sy=0;// pointer target / smoothed
    const idle=(a:number)=>{if(reduce)return 0;const s=Math.sin((a-FRONT)/2);return .16+.95*s*s};
    book.rotation.y=spin;root.rotation.set(-.04,0,-.08);

    let raf=0,visible=true,running=false,prev=0,clock=0;
    const frame=(now:number)=>{
     raf=0;if(disposed||!running)return;
     const dt=Math.min(.05,prev?(now-prev)/1000:0);prev=now;clock+=dt;
     if(!dragging){
      const k=1-Math.exp(-dt*1.6);
      vel+=(idle(spin)-vel)*k;
      spin+=vel*dt;
      tiltX+=(-.06-tiltX)*(1-Math.exp(-dt*3));
     }
     sx+=(px-sx)*(1-Math.exp(-dt*4));sy+=(py-sy)*(1-Math.exp(-dt*4));
     const f=reduce?0:1;
     book.rotation.y=spin;
     book.rotation.x=tiltX+f*.035*Math.sin(clock*.7);
     root.position.y=f*.06*Math.sin(clock*.9);
     root.rotation.x=-.04+sy*.1;
     root.rotation.y=sx*.16;
     root.rotation.z=-.08+f*.018*Math.sin(clock*.55);
     if(letter&&letterHome){
      letter.position.y=letterHome.y+f*.004*Math.sin(clock*1.15+1.2);
      letter.position.x=letterHome.x+f*.002*Math.sin(clock*.6);
      letter.rotation.z=letterHome.rz+f*.07*Math.sin(clock*.8);
      letter.rotation.y=f*.22*Math.sin(clock*.45);
     }
     draw();
     raf=requestAnimationFrame(frame);
    };
    const sync=()=>{
     const should=visible&&document.visibilityState==="visible"&&!disposed;
     if(should&&!running){running=true;prev=0;raf=requestAnimationFrame(frame)}
     if(!should&&running){running=false;if(raf)cancelAnimationFrame(raf);raf=0}
    };
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:0});io.observe(host);
    const onVis=()=>sync();document.addEventListener("visibilitychange",onVis);

    const onDown=(e:PointerEvent)=>{if(e.button!==0)return;dragging=true;lastX=e.clientX;lastY=e.clientY;lastT=performance.now();vel=0;host.setPointerCapture(e.pointerId);host.classList.add("grabbing");setTouched(true)};
    const onMove=(e:PointerEvent)=>{
     const r=host.getBoundingClientRect();
     if(e.pointerType==="mouse"){px=THREE.MathUtils.clamp((e.clientX-r.left)/r.width*2-1,-1,1);py=THREE.MathUtils.clamp((e.clientY-r.top)/r.height*2-1,-1,1)}
     if(!dragging)return;
     const t=performance.now(),dx=e.clientX-lastX,dy=e.clientY-lastY,d=Math.max(.008,(t-lastT)/1000);
     spin+=dx*.009;tiltX=THREE.MathUtils.clamp(tiltX+dy*.004,-.5,.5);
     vel=THREE.MathUtils.clamp(vel*.6+(dx*.009/d)*.4,-9,9);
     lastX=e.clientX;lastY=e.clientY;lastT=t;
    };
    const onUp=()=>{if(performance.now()-lastT>90)vel*=.2;dragging=false;host.classList.remove("grabbing")};
    const onLeave=()=>{px=0;py=0};
    const onLost=(e:Event)=>{e.preventDefault();if(!disposed){setFailed(true);setReady(false)}};
    host.addEventListener("pointerdown",onDown);host.addEventListener("pointermove",onMove);host.addEventListener("pointerup",onUp);host.addEventListener("pointercancel",onUp);host.addEventListener("pointerleave",onLeave);renderer.domElement.addEventListener("webglcontextlost",onLost);
    cleanup=()=>{running=false;if(raf)cancelAnimationFrame(raf);io.disconnect();observer.disconnect();document.removeEventListener("visibilitychange",onVis);host.removeEventListener("pointerdown",onDown);host.removeEventListener("pointermove",onMove);host.removeEventListener("pointerup",onUp);host.removeEventListener("pointercancel",onUp);host.removeEventListener("pointerleave",onLeave);renderer.domElement.removeEventListener("webglcontextlost",onLost);scene.traverse((o:any)=>{if(o.isMesh){o.geometry?.dispose();(Array.isArray(o.material)?o.material:[o.material]).forEach((m:any)=>m?.dispose())}});textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove()};
    resize();sync();
    setReady(true);
   }catch(e){if(!disposed){setFailed(true);setReady(false);cleanup();console.warn("ALASH 3D unavailable",e)}}
  })();
  return()=>{disposed=true;cleanup()};
 },[lang]);
 const label=en?"Three-dimensional model of chapter one, slowly turning. Drag to spin it.":"Бірінші бөлімнің айналып тұрған 3D мұқабасы. Тартып айналдыруға болады.";
 return <div className={"book-stage "+(ready?"book-ready":"")} role="img" aria-label={label}>
   <div className="book-halo" aria-hidden="true"/>
   <div className="book-fallback" aria-hidden={ready}><img src={image(lang,1)} alt={en?"ALASH: AWAKEN! comic cover":"АЛАШ: ОЯН! комиксінің мұқабасы"} fetchPriority="high"/></div>
   <div className="book-gl" ref={mount} aria-hidden="true"/>
   <div className="book-floor" aria-hidden="true"/>
   {ready&&<p className={"book-hint"+(touched?" is-hidden":"")} aria-hidden="true"><span className="hint-orbit"/>{en?"Drag to spin":"Тартып айналдырыңыз"}</p>}
   {failed&&<span className="book-status">{en?"Cover preview · 3D unavailable":"Мұқаба · 3D ашылмады"}</span>}
 </div>
}
