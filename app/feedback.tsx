"use client";
import {useState} from "react";
import type {Lang} from "./content";
export function Feedback({lang}:{lang:Lang}){
 const en=lang==="en"; const [rating,setRating]=useState(0),[comment,setComment]=useState(""),[status,setStatus]=useState(""),[busy,setBusy]=useState(false),[done,setDone]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(!rating||busy)return;setBusy(true);setStatus("");
  const form=new FormData(e.currentTarget);
  try {const r=await fetch("/api/feedback",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rating,comment,lang,website:form.get("website")})});if(!r.ok) throw Error();setDone(true);setStatus(en?"Thank you. Your feedback has been saved.":"Рақмет! Пікіріңіз сақталды.");}
  catch{setStatus(en?"Could not save feedback. Please try again.":"Пікір жіберілмеді. Қайта байқап көріңіз.");}finally{setBusy(false);}
 }
 return <form onSubmit={submit} className="feedback-form"><label>{en?"How would you rate chapter one?":"1-бөлімді қалай бағалайсыз?"}</label><div className="rating" role="group" aria-label={en?"Rating":"Баға"}>{[1,2,3,4,5].map(i=><button type="button" key={i} aria-label={String(i)+" / 5"} aria-pressed={rating===i} className={rating>=i?"selected":""} onClick={()=>setRating(i)} disabled={done}>★</button>)}</div><label htmlFor="comment">{en?"Your thoughts (optional)":"Пікіріңіз (міндетті емес)"}</label><textarea id="comment" rows={4} maxLength={1500} value={comment} onChange={e=>setComment(e.target.value)} placeholder={en?"What did you love? What should we improve?":"Не ұнады? Нені жақсартар едік?"} disabled={done}/><input name="website" tabIndex={-1} autoComplete="off" className="honeypot" aria-hidden="true"/><p className="small muted">{en?"Anonymous. No email or personal information needed.":"Анонимді. Email не жеке мәлімет керек емес."}</p><button type="submit" className="button primary" disabled={!rating||busy||done}>{busy?(en?"Sending…":"Жіберілуде…"):done?(en?"Submitted":"Жіберілді"):(en?"Send feedback":"Пікір жіберу")}</button><p role="status" className="small">{status}</p></form>;
}
