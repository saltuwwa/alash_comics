import {origin} from "./site-origin";
import {copy,download,home,image,type Lang} from "./content";
import {Feedback} from "./feedback";
import BookViewport from "./book-viewport";
import {PromoMotion} from "./promo-motion";
import {Snowfall} from "./snowfall";
import "./promo.css";

const Chars=({text}:{text:string})=><><span className="sr-only">{text}</span><span aria-hidden="true">{[...text].map((c,i)=><span key={i} className="char-mask"><span className="char">{c}</span></span>)}</span></>;
const Arrow=({d="→"}:{d?:string})=><span className="btn-arrow" aria-hidden="true">{d}</span>;

const PAGES=[3,4,6,7,9,10,12,15];

const promo={
 en:{
  nav:[["story","Story"],["characters","Characters"],["pages","Pages"],["history","History"]],
  overline:"Historical graphic novel · Issue 01",heroA:"ALASH",heroB:"AWAKEN!",
  line:"One letter could change everything.",intro:"Orenburg, 1917. Two teenagers refuse a future without school.",
  start:"Read issue one",download:"Download PDF",scroll:"Scroll to begin",
  loader:"Orenburg",
  ticker:["Orenburg","November 1917","Qazaq newspaper","Alash","A letter through the winter","Education for every child"],
  m1:"01 — The world",
  manifesto:"A village school closes. A boy carries a letter through the winter. In a printing house in Orenburg, a newspaper is about to promise a whole nation the right to learn.",
  m2:"02 — The two",
  chars:[
   {id:"ayan",name:"AYAN",role:"The messenger",line:"A letter that must reach its destination.",text:"When his school closes, Ayan sets out for Orenburg. The fate of one village becomes part of something much larger.",img:"/art/ayan-original.webp",alt:"Ayan with the sealed letter"},
   {id:"aisha",name:"AISHA",role:"The teacher",line:"A promise she refuses to break.",text:"While Ayan travels, Aisha takes the classroom into her own hands. She will not let the children's future disappear.",img:"page13",alt:"Aisha speaks to the children"},
  ],
  m3:"03 — The pages",pagesTitle:"Between the panels",pagesSub:"Eight pages from the full-color debut.",pagesHint:"Keep scrolling to turn them →",pagesSwipe:"Swipe to turn them →",pagesAll:"Read all 16 pages",pagesEnd:"The rest of the story is one click away.",
  m4:"04 — The history",historyTitle:"The history behind the fiction",
  timeline:[["November 1917","The draft programme of the Alash party is published in the Qazaq newspaper in Orenburg. Equal rights and education are among its principles."],["December 1917","The Second All-Kazakh Congress meets in Orenburg."]],
  sources:"Historical sources",src1:"The Alash Party platform (1917)",src2:"Qazaq newspaper",
  m5:"05 — The issue",editionTitle:"The first issue",editionText:"The complete debut is free to read in English and Kazakh. Take it with you as a PDF.",
  facts:[[16,"","full-color pages"],[2,"","languages"],[0,"₸","to read"]],
  feedbackTitle:"Tell us what stayed with you.",feedbackSub:"Your anonymous feedback shapes the next issue.",
  footer:"An independent historical graphic novel.",collab:"Collaboration",collabText:"For partnerships and collaboration, message us on Telegram",top:"Back to top",
  cursorRead:"Read",cursorDrag:"Drag",page:"Page",
 },
 kk:{
  nav:[["story","Оқиға"],["characters","Кейіпкерлер"],["pages","Беттер"],["history","Тарих"]],
  overline:"Тарихи көркем комикс · 01-бөлім",heroA:"АЛАШ",heroB:"ОЯН!",
  line:"Бір хат бәрін өзгерте алады.",intro:"Орынбор, 1917 жыл. Екі жас мектепсіз болашаққа көнбейді.",
  start:"1-бөлімді оқу",download:"PDF жүктеу",scroll:"Төмен айналдырыңыз",
  loader:"Орынбор",
  ticker:["Орынбор","1917 жылдың қарашасы","«Қазақ» газеті","Алаш","Қыстағы жолдағы хат","Әр балаға білім"],
  m1:"01 — Заман",
  manifesto:"Ауыл мектебі жабылады. Бір бала қыс ішінде хат алып жолға шығады. Орынбордағы баспаханада бір газет бүкіл елге білім алу құқығын уәде етпек.",
  m2:"02 — Екеуі",
  chars:[
   {id:"ayan",name:"АЯН",role:"Хабаршы",line:"Межесіне жетуі тиіс хат.",text:"Ауыл мектебі жабылғанда, Аян Орынборға аттанады. Бір ауылдың тағдыры үлкен тарихпен ұштасады.",img:"/art/ayan-original.webp",alt:"Аян қолында хат ұстап тұр"},
   {id:"aisha",name:"АЙША",role:"Ұстаз",line:"Айнымаған уәде.",text:"Аян сапарға шыққанда, Айша балаларды өзі оқыта бастайды. Ол олардың ертеңіне бейжай қарай алмайды.",img:"page13",alt:"Айша балаларға сөйлеп тұр"},
  ],
  m3:"03 — Беттер",pagesTitle:"Комикс кадрлары",pagesSub:"Толық түсті алғашқы бөлімнің сегіз беті.",pagesHint:"Парақтау үшін айналдыра беріңіз →",pagesSwipe:"Парақтау үшін сырғытыңыз →",pagesAll:"16 беттің бәрін оқу",pagesEnd:"Оқиғаның жалғасы бір басу жерде.",
  m4:"04 — Тарих",historyTitle:"Көркем қиялдың тарихи негізі",
  timeline:[["1917, қараша","Орынбордағы «Қазақ» газетінде Алаш партиясы бағдарламасының жобасы жарияланады. Тең құқық пен білім — оның қағидаларының бірі."],["1917, желтоқсан","Орынборда екінші жалпықазақ съезі өтеді."]],
  sources:"Тарихи дереккөздер",src1:"Алаш партиясының бағдарламасы",src2:"«Қазақ» газеті",
  m5:"05 — Бөлім",editionTitle:"Алғашқы бөлім",editionText:"Алғашқы бөлім қазақша және ағылшынша тегін қолжетімді. PDF нұсқасын өзіңізбен ала кетіңіз.",
  facts:[[16,"","түрлі түсті бет"],[2,"","тіл"],[0,"₸","тегін оқу"]],
  feedbackTitle:"Сізге не ерекше әсер етті?",feedbackSub:"Анонимді пікіріңіз келесі бөлімді жетілдіруге көмектеседі.",
  footer:"Тәуелсіз тарихи көркем комикс.",collab:"Ынтымақтастық",collabText:"Серіктестік пен бірлескен жобалар бойынша Telegram-ға жазыңыз",top:"Жоғарыға",
  cursorRead:"Оқу",cursorDrag:"Сүйреу",page:"Бет",
 }
};

export function Landing({lang}:{lang:Lang}){
 const t=copy[lang],p=promo[lang],en=lang==="en";
 const read="/read/"+lang;
 const book={"@context":"https://schema.org","@type":"Book",name:en?"ALASH: AWAKEN!":"АЛАШ: ОЯН!",inLanguage:lang,bookFormat:"https://schema.org/EBook",image:origin+image(lang,1),url:origin+home(lang),numberOfPages:16,isAccessibleForFree:true,description:t.intro,datePublished:"2026-12-21",genre:"Historical fiction"};
 const charImg=(src:string)=>src==="page13"?image(lang,13):src;
 return <div lang={lang} className="promo">
  <script dangerouslySetInnerHTML={{__html:"try{if(sessionStorage.getItem('alash-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-seen')}catch(e){}"}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(book)}}/>
  <link rel="preload" href="/fonts/old-standard-italic.woff2" as="font" type="font/woff2" crossOrigin=""/>
  <a className="skip-link" href="#main">{en?"Skip to content":"Мазмұнға өту"}</a>

  {/* Fixed layer: outside the smooth wrapper so it never moves */}
  <div className="preloader" aria-hidden="true">
   <div className="preloader-inner">
    <svg className="preloader-seal" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="40"/></svg>
    <p className="preloader-year"><span className="preloader-count">1900</span></p>
    <p className="preloader-place">{p.loader}</p>
   </div>
  </div>
  <div className="scroll-progress" aria-hidden="true"/>
  <div className="grain" aria-hidden="true"/>
  <div className="cursor-label" aria-hidden="true" data-read={p.cursorRead}><span/></div>

  <header className="promo-header">
   <div className="promo-header-inner">
    <a className="promo-mark" href={home(lang)} aria-label={en?"ALASH home":"АЛАШ басты бет"}>{en?"ALASH":"АЛАШ"}<span>!</span></a>
    <nav aria-label={en?"Main navigation":"Басты мәзір"}>{p.nav.map(([id,label],i)=><a key={id} href={"#"+id} data-nav={id}><sup>0{i+1}</sup>{label}</a>)}</nav>
    <div className="promo-header-side">
     <div className="promo-languages" aria-label={en?"Language":"Тіл"}><a href="/" aria-current={en?"page":undefined}>EN</a><a href="/kk" aria-current={!en?"page":undefined}>ҚАЗ</a></div>
     <a className="header-read" href={read}>{p.start}<Arrow/></a>
    </div>
   </div>
  </header>

  <div id="smooth-wrapper"><div id="smooth-content">
  <main id="main">

   {/* HERO */}
   <section className="promo-hero" aria-label={p.overline}>
    <div className="hero-background" aria-hidden="true"/>
    <div className="hero-shade" aria-hidden="true"/>
    <Snowfall/>
    <div className="hero-layout">
     <div className="hero-editorial">
      <p className="hero-kicker">{p.overline}</p>
      <h1><span><Chars text={p.heroA}/></span><span className="hero-accent"><Chars text={p.heroB}/></span></h1>
      <div className="hero-lead"><h2>{p.line}</h2><p>{p.intro}</p></div>
      <div className="hero-cta">
       <a className="promo-btn primary-action magnetic" href={read}>{p.start}<Arrow/></a>
       <a className="promo-btn secondary-action magnetic" href={download(lang)} download>{p.download}<Arrow d="↓"/></a>
      </div>
     </div>
     <div className="hero-visual"><BookViewport lang={lang}/></div>
    </div>
    <a className="hero-scroll" href="#story"><span className="hero-scroll-line" aria-hidden="true"/>{p.scroll}</a>
   </section>

   <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0,1].map(k=><span key={k} className="ticker-group">{p.ticker.map(w=><span key={w}>{w}<i>✦</i></span>)}</span>)}</div></div>

   {/* MANIFESTO: words light up as you scroll */}
   <section className="manifesto" id="story" data-section="story">
    <div className="manifesto-inner">
     <p className="section-index">{p.m1}</p>
     <p className="manifesto-text">{p.manifesto}</p>
     <figure className="manifesto-figure"><img src="/art/orenburg-dusk.webp" alt={en?"Illustrated snowy Orenburg street at dusk, 1917":"1917 жылғы қарлы Орынбор көшесінің көркем бейнесі"} loading="lazy"/></figure>
    </div>
   </section>

   {/* CHARACTERS: stacked cards */}
   <section className="cast" id="characters" data-section="characters">
    <p className="section-index cast-index">{p.m2}</p>
    {p.chars.map((c,i)=><article key={c.id} className={"cast-card cast-"+c.id}><div className="cast-shell">
     <div className="cast-art"><img src={charImg(c.img)} alt={c.alt} loading="lazy"/></div>
     <div className="cast-copy">
      <p className="cast-role"><span>0{i+1}</span>{c.role}</p>
      <h2 className="cast-name">{c.name}</h2>
      <h3>{c.line}</h3>
      <p>{c.text}</p>
     </div>
    </div></article>)}
   </section>

   {/* PAGES: pinned horizontal track */}
   <section className="pages" id="pages" data-section="pages">
    <div className="pages-pin">
     <div className="pages-head">
      <div><p className="section-index">{p.m3}</p><h2 className="split-lines">{p.pagesTitle}</h2></div>
      <p className="pages-sub">{p.pagesSub} <span className="hint-desk">{p.pagesHint}</span><span className="hint-touch">{p.pagesSwipe}</span></p>
     </div>
     <div className="pages-track">
      {PAGES.map((n,i)=><figure key={n} className="page-card" style={{"--i":i} as React.CSSProperties}>
       <a href={read+"?page="+n} data-cursor="read" aria-label={p.page+" "+(n-2)}>
        <span className="page-num" aria-hidden="true">{String(n-2).padStart(2,"0")}</span>
        <div className="page-img"><img src={image(lang,n)} alt={p.page+" "+(n-2)} loading="lazy"/></div>
       </a>
      </figure>)}
      <div className="page-card page-end">
       <p>{p.pagesEnd}</p>
       <a className="promo-btn primary-action magnetic" href={read}>{p.pagesAll}<Arrow/></a>
      </div>
     </div>
     <div className="pages-bar" aria-hidden="true"><span/></div>
    </div>
   </section>

   {/* HISTORY: timeline that draws itself */}
   <section className="history" id="history" data-section="history">
    <div className="history-grid">
     <figure className="history-photo"><img src={image(lang,14)} alt={en?"Illustrated Alash congress scene":"Алаш съезінің көркем бейнесі"} loading="lazy"/></figure>
     <div className="history-copy">
      <p className="section-index">{p.m4}</p>
      <h2 className="split-lines">{p.historyTitle}</h2>
      <ol className="timeline"><span className="timeline-line" aria-hidden="true"/>{p.timeline.map(([d,txt])=><li key={d}><span className="timeline-dot" aria-hidden="true"/><h3>{d}</h3><p>{txt}</p></li>)}</ol>
      <p className="history-note">{t.fiction}</p>
      <h3 className="sources-title">{p.sources}</h3>
      <ul className="sources"><li><a href="https://e-history.kz/kz/amp/news/show/50002283" target="_blank" rel="noreferrer">{p.src1}<Arrow d="↗"/></a></li><li><a href="https://e-history.kz/kz/news/show/338973" target="_blank" rel="noreferrer">{p.src2}<Arrow d="↗"/></a></li></ul>
     </div>
    </div>
   </section>

   {/* EDITION */}
   <section className="edition">
    <div className="edition-inner">
     <a href={read} className="edition-cover" data-tilt="10" data-cursor="read"><img src={image(lang,1)} alt={en?"Issue one cover":"Бірінші бөлімнің мұқабасы"} loading="lazy"/></a>
     <div className="edition-copy">
      <p className="section-index">{p.m5}</p>
      <h2 className="split-lines">{p.editionTitle}</h2>
      <p className="edition-text">{p.editionText}</p>
      <dl className="edition-facts">{p.facts.map(([n,suf,l])=><div key={String(l)}><dt><span className="count" data-to={n}>{n}</span>{suf}</dt><dd>{l}</dd></div>)}</dl>
      <div className="hero-cta"><a className="promo-btn primary-action magnetic" href={read}>{p.start}<Arrow/></a><a className="promo-btn secondary-action magnetic" download href={download(lang)}>{p.download}<Arrow d="↓"/></a></div>
     </div>
    </div>
   </section>

   {/* FEEDBACK */}
   <section className="promo-feedback" id="feedback">
    <div className="feedback-intro"><h2 className="split-lines">{p.feedbackTitle}</h2><p>{p.feedbackSub}</p></div>
    <Feedback lang={lang}/>
   </section>
  </main>

  <footer className="promo-footer">
   <div className="footer-top">
    <div className="footer-links"><a href={read}>{p.start}</a><a href={download(lang)} download>{p.download}</a><a href={en?"/kk":"/"}>{en?"Қазақша":"English"}</a><a href="#main" className="to-top">{p.top} ↑</a></div>
    <div className="footer-legal"><div className="footer-collab"><h3>{p.collab}</h3><p>{p.collabText}: <a href="https://t.me/westunne" target="_blank" rel="noopener noreferrer">@westunne</a></p></div><h3>{t.rights}</h3><p>{t.legal}</p><p>{t.privacy}</p></div>
   </div>
   <p className="footer-word" aria-hidden="true">{[...(en?"ALASH!":"АЛАШ!")].map((c,i)=><span key={i}>{c}</span>)}</p>
   <p className="footer-tag">{p.footer}</p>
  </footer>
  </div></div>
  <PromoMotion/>
 </div>
}
