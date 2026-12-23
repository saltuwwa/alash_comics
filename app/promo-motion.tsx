"use client";
import {useEffect} from "react";
import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {ScrollSmoother} from "gsap/ScrollSmoother";
import {SplitText} from "gsap/SplitText";

/*
 One place for all landing motion.
 Order matters: ScrollSmoother first, then every ScrollTrigger.
 Desktop gets pins and smoothing. Touch gets native scroll and lighter reveals.
 prefers-reduced-motion gets static content and no intro.
*/
export function PromoMotion(){
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText);
  const html=document.documentElement;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
  const offs:(()=>void)[]=[];
  const on=(t:EventTarget,e:string,f:any,o?:any)=>{t.addEventListener(e,f,o);offs.push(()=>t.removeEventListener(e,f,o))};
  const HEADER=76;

  const smoother=reduce?null:ScrollSmoother.create({wrapper:"#smooth-wrapper",content:"#smooth-content",smooth:1.1,effects:true,smoothTouch:false});

  // In-page anchors go through the smoother and land below the fixed header.
  on(document,"click",(e:MouseEvent)=>{
   const a=(e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement|null;if(!a)return;
   const id=a.getAttribute("href")!.slice(1);const el=id&&document.getElementById(id);if(!el)return;
   e.preventDefault();
   if(smoother)smoother.scrollTo(el,true,"top "+(id==="main"?0:HEADER)+"px");else el.scrollIntoView({behavior:reduce?"auto":"smooth"});
   if(id==="main")(document.querySelector(".promo-mark") as HTMLElement)?.focus({preventScroll:true});
  });

  const ctx=gsap.context(()=>{
   // Header: transparent on the hero, glass after. Never hides.
   const header=document.querySelector(".promo-header");
   ScrollTrigger.create({start:40,end:"max",onToggle:s=>header?.classList.toggle("is-scrolled",s.isActive)});
   // Active nav item follows the section in the middle of the screen.
   const links=gsap.utils.toArray<HTMLAnchorElement>("[data-nav]");
   gsap.utils.toArray<HTMLElement>("[data-section]").forEach(sec=>{
    ScrollTrigger.create({trigger:sec,start:"top 50%",end:"bottom 50%",onToggle:s=>links.forEach(l=>{if(l.dataset.nav===sec.dataset.section)l.classList.toggle("is-active",s.isActive)})});
   });
   gsap.to(".scroll-progress",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.3}});

   if(reduce){gsap.set(".preloader",{display:"none"});return}

   // ── Intro: 1900 → 1917, a seal draws itself, the curtain lifts.
   const hero=gsap.timeline({paused:true,defaults:{ease:"expo.out"}});
   hero.from(".promo-header",{yPercent:-100,duration:1},0)
    .from(".promo-hero .hero-kicker",{y:14,opacity:0,duration:1},.05)
    .from(".promo-hero h1 .char",{yPercent:110,rotate:6,duration:1.2,stagger:.04},.1)
    .from(".promo-hero .hero-lead>*",{y:20,opacity:0,duration:1,stagger:.08},.45)
    .from(".promo-hero .hero-cta>*",{y:16,opacity:0,duration:1,stagger:.08},.55)
    .from(".promo-hero .hero-visual",{opacity:0,scale:.9,y:30,duration:1.6},.1)
    .from(".hero-scroll",{opacity:0,duration:1},.9);
   const pre=document.querySelector<HTMLElement>(".preloader");
   if(pre&&!html.classList.contains("intro-seen")){
    try{sessionStorage.setItem("alash-intro","1")}catch{}
    smoother?.paused(true);
    const yr={v:1900},count=pre.querySelector(".preloader-count")!;
    gsap.timeline({defaults:{ease:"power3.inOut"},onComplete:()=>{pre.style.display="none";smoother?.paused(false)}})
     .fromTo(".preloader-seal circle",{strokeDashoffset:340},{strokeDashoffset:0,duration:1.4,stagger:.12},0)
     .to(yr,{v:1917,duration:1.4,onUpdate:()=>{count.textContent=String(Math.round(yr.v))}},0)
     .from(".preloader-place",{opacity:0,y:10,duration:.6},.5)
     .to(".preloader-inner",{opacity:0,y:-30,duration:.5,ease:"power2.in"},1.65)
     .to(".preloader",{clipPath:"inset(0 0 100% 0)",duration:1,ease:"expo.inOut"},1.9)
     .add(()=>{hero.play()},2.15);
   }else{if(pre)pre.style.display="none";hero.play()}

   // ── Ticker: speeds up and leans with scroll velocity.
   const tick=gsap.to(".ticker-track",{xPercent:-50,duration:42,ease:"none",repeat:-1});
   const lean=gsap.quickTo(".ticker-track","skewX",{duration:.6,ease:"power3"});
   ScrollTrigger.create({start:0,end:"max",onUpdate:s=>{const v=s.getVelocity();lean(gsap.utils.clamp(-10,10,v/-250));gsap.to(tick,{timeScale:s.direction*(1+Math.min(Math.abs(v)/250,7)),duration:.25,overwrite:true,onComplete:()=>{gsap.to(tick,{timeScale:s.direction,duration:1.2})}})}});

   // ── Headings: lines rise out of a mask.
   gsap.utils.toArray<HTMLElement>(".split-lines").forEach(el=>{
    SplitText.create(el,{type:"lines",mask:"lines",autoSplit:true,onSplit:self=>gsap.from(self.lines,{yPercent:110,duration:1.2,ease:"expo.out",stagger:.1,scrollTrigger:{trigger:el,start:"top 88%",once:true}})});
   });
   gsap.utils.toArray<HTMLElement>(".section-index").forEach(el=>gsap.from(el,{opacity:0,x:-20,duration:1,ease:"expo.out",scrollTrigger:{trigger:el,start:"top 92%",once:true}}));

   const mm=gsap.matchMedia();
   mm.add({desk:"(min-width: 901px)",mob:"(max-width: 900px)"},c=>{
    const {desk}=c.conditions as {desk:boolean};

    // Hero recedes as you leave it.
    gsap.to(".promo-hero .hero-editorial",{yPercent:desk?-18:-6,opacity:0,ease:"none",scrollTrigger:{trigger:".promo-hero",start:"top top",end:"bottom 10%",scrub:true}});
    gsap.to(".promo-hero .hero-background",{yPercent:12,scale:1.06,ease:"none",scrollTrigger:{trigger:".promo-hero",start:"top top",end:"bottom top",scrub:true}});

    // Manifesto: each word lights up with scroll (pinned on desktop).
    const words=SplitText.create(".manifesto-text",{type:"words",wordsClass:"mword"});
    gsap.fromTo(words.words,{opacity:.12},{opacity:1,ease:"none",stagger:.1,scrollTrigger:desk?{trigger:".manifesto-inner",start:"top top+="+HEADER,end:"+=110%",pin:true,scrub:true}:{trigger:".manifesto-text",start:"top 80%",end:"bottom 45%",scrub:true}});
    // The street opens from a letterbox to full bleed.
    gsap.fromTo(".manifesto-figure",{clipPath:desk?"inset(18% 22% 18% 22%)":"inset(8% 8% 8% 8%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"none",scrollTrigger:{trigger:".manifesto-figure",start:"top 95%",end:"center 55%",scrub:true}});
    gsap.fromTo(".manifesto-figure img",{scale:1.3},{scale:1,ease:"none",scrollTrigger:{trigger:".manifesto-figure",start:"top bottom",end:"bottom top",scrub:true}});

    // Cast: cards stack over each other.
    const cards=gsap.utils.toArray<HTMLElement>(".cast-card");
    cards.forEach((card,i)=>{
     const art=card.querySelector(".cast-art img"),name=card.querySelector(".cast-name");
     if(art)gsap.fromTo(art,{yPercent:-6,scale:1.12},{yPercent:6,scale:1.12,ease:"none",scrollTrigger:{trigger:card,start:"top bottom",end:"bottom top",scrub:true}});
     if(name)SplitText.create(name,{type:"chars",mask:"chars",onSplit:self=>gsap.from(self.chars,{yPercent:110,duration:1.1,ease:"expo.out",stagger:.05,scrollTrigger:{trigger:card,start:"top 60%",once:true}})});
     gsap.from(card.querySelectorAll(".cast-copy>*:not(.cast-name)"),{y:24,opacity:0,duration:1,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:card,start:"top 55%",once:true}});
     if(desk&&i<cards.length-1){
      ScrollTrigger.create({trigger:card,start:"top top",endTrigger:cards[cards.length-1],end:"top top",pin:true,pinSpacing:false});
      gsap.to(card.querySelector(".cast-shell"),{scale:.88,opacity:.3,borderRadius:28,ease:"none",scrollTrigger:{trigger:cards[i+1],start:"top bottom",end:"top top",scrub:true}});
     }
    });

    // Pages: vertical scroll drives a horizontal track (desktop). Swipe on touch.
    if(desk){
     const track=document.querySelector<HTMLElement>(".pages-track")!;
     const dist=()=>Math.max(0,track.scrollWidth-innerWidth);
     const move=gsap.to(track,{x:()=>-dist(),ease:"none",scrollTrigger:{trigger:".pages-pin",start:"top top",end:()=>"+="+dist(),pin:true,scrub:1,invalidateOnRefresh:true}});
     gsap.to(".pages-bar span",{scaleX:1,ease:"none",scrollTrigger:{trigger:".pages-pin",start:"top top",end:()=>"+="+dist(),scrub:1,invalidateOnRefresh:true}});
     gsap.utils.toArray<HTMLElement>(".page-card").forEach((card,i)=>{
      const img=card.querySelector(".page-img img"),num=card.querySelector(".page-num");
      gsap.fromTo(card,{rotate:i%2?3:-3,y:i%2?30:-10},{rotate:i%2?-2:2,y:i%2?-10:30,ease:"none",scrollTrigger:{trigger:card,containerAnimation:move,start:"left right",end:"right left",scrub:true}});
      if(img)gsap.fromTo(img,{xPercent:-6},{xPercent:6,ease:"none",scrollTrigger:{trigger:card,containerAnimation:move,start:"left right",end:"right left",scrub:true}});
      if(num)gsap.fromTo(num,{xPercent:60},{xPercent:-60,ease:"none",scrollTrigger:{trigger:card,containerAnimation:move,start:"left right",end:"right left",scrub:true}});
     });
    }else{
     gsap.from(".page-card",{y:40,opacity:0,duration:1,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:".pages-track",start:"top 85%",once:true}});
    }

    // History: photo reveal, timeline draws, dots light up as they're reached.
    gsap.fromTo(".history-photo",{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)",duration:1.5,ease:"expo.inOut",scrollTrigger:{trigger:".history-photo",start:"top 80%",once:true}});
    gsap.fromTo(".history-photo img",{scale:1.25},{scale:1,ease:"none",scrollTrigger:{trigger:".history",start:"top bottom",end:"bottom top",scrub:true}});
    if(desk)ScrollTrigger.create({trigger:".history-photo",start:"top top+="+(HEADER+30),endTrigger:".history-copy",end:"bottom bottom",pin:true,pinSpacing:false});
    gsap.fromTo(".timeline-line",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:".timeline",start:"top 70%",end:"bottom 55%",scrub:true}});
    gsap.utils.toArray<HTMLElement>(".timeline li").forEach(li=>{
     ScrollTrigger.create({trigger:li,start:"top 62%",onEnter:()=>li.classList.add("is-on"),onLeaveBack:()=>li.classList.remove("is-on")});
     gsap.from(li,{x:30,opacity:0,duration:1,ease:"expo.out",scrollTrigger:{trigger:li,start:"top 85%",once:true}});
    });
    gsap.from(".history-note,.sources-title,.sources li",{y:20,opacity:0,duration:1,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:".history-note",start:"top 90%",once:true}});

    // Edition: cover rises, numbers count, the price drops to zero.
    gsap.from(".edition-cover",{y:80,rotate:-6,opacity:0,duration:1.6,ease:"expo.out",scrollTrigger:{trigger:".edition",start:"top 70%",once:true}});
    gsap.from(".edition-text,.edition .hero-cta>*",{y:20,opacity:0,duration:1,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:".edition-copy",start:"top 75%",once:true}});
    gsap.utils.toArray<HTMLElement>(".count").forEach(el=>{
     const to=Number(el.dataset.to),from=to===0?990:0,o={v:from};el.textContent=String(from);
     gsap.to(o,{v:to,duration:to===0?2:1.6,ease:"power3.out",onUpdate:()=>{el.textContent=String(Math.round(o.v))},scrollTrigger:{trigger:".edition-facts",start:"top 88%",once:true}});
    });

    gsap.from(".feedback-form>*",{y:20,opacity:0,duration:1,ease:"expo.out",stagger:.05,scrollTrigger:{trigger:".promo-feedback",start:"top 70%",once:true}});

    // Footer: the wordmark rises letter by letter.
    gsap.from(".footer-word span",{yPercent:100,duration:1.4,ease:"expo.out",stagger:.06,scrollTrigger:{trigger:".footer-word",start:"top 95%",once:true}});
   });
  });

  // ── Pointer-only niceties
  if(fine&&!reduce){
   // Label that follows the cursor over the book ("Drag") and the pages ("Read").
   const label=document.querySelector<HTMLElement>(".cursor-label");
   if(label){
    const span=label.querySelector("span")!;
    const lx=gsap.quickTo(label,"x",{duration:.45,ease:"power3"}),ly=gsap.quickTo(label,"y",{duration:.45,ease:"power3"});
    on(window,"pointermove",(e:PointerEvent)=>{lx(e.clientX);ly(e.clientY);const t=(e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement|null;const kind=t?.dataset.cursor;if(kind){span.textContent=label.dataset[kind]||"";label.classList.add("is-on");label.dataset.kind=kind}else label.classList.remove("is-on")},{passive:true});
   }
   // Magnetic buttons.
   document.querySelectorAll<HTMLElement>(".magnetic").forEach(el=>{
    const mx=gsap.quickTo(el,"x",{duration:.5,ease:"elastic.out(1,.4)"}),my=gsap.quickTo(el,"y",{duration:.5,ease:"elastic.out(1,.4)"});
    on(el,"pointermove",(e:PointerEvent)=>{const r=el.getBoundingClientRect();mx((e.clientX-r.left-r.width/2)*.25);my((e.clientY-r.top-r.height/2)*.35)});
    on(el,"pointerleave",()=>{mx(0);my(0)});
   });
   // Tilt + glare.
   document.querySelectorAll<HTMLElement>("[data-tilt]").forEach(el=>{
    const max=Number(el.dataset.tilt)||8;
    gsap.set(el,{transformPerspective:900});
    const rx=gsap.quickTo(el,"rotationX",{duration:.6,ease:"power3.out"}),ry=gsap.quickTo(el,"rotationY",{duration:.6,ease:"power3.out"});
    on(el,"pointermove",(e:PointerEvent)=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;ry((x-.5)*max*2);rx((.5-y)*max*2);el.style.setProperty("--gx",x*100+"%");el.style.setProperty("--gy",y*100+"%")});
    on(el,"pointerleave",()=>{rx(0);ry(0)});
   });
  }

  // Late images and fonts change heights; re-measure the pins.
  const refresh=()=>ScrollTrigger.refresh();
  on(window,"load",refresh);document.fonts?.ready.then(refresh);
  let rt=0;document.querySelectorAll("img[loading=lazy]").forEach(img=>on(img,"load",()=>{clearTimeout(rt);rt=window.setTimeout(refresh,250)}));

  return()=>{offs.forEach(f=>f());ctx.revert();smoother?.kill()};
 },[]);
 return null;
}
