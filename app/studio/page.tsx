"use client";
import {useState} from "react";
type Item={id:number;rating:number;comment:string;lang:string;createdAt:number};
export default function Studio(){
 const [key,setKey]=useState(""),[items,setItems]=useState<Item[]|null>(null),[status,setStatus]=useState(""),[loading,setLoading]=useState(false);
 async function get(e:React.FormEvent){e.preventDefault();setStatus("");setLoading(true);try{const r=await fetch("/api/feedback-admin",{headers:{Authorization:"Bearer "+key},cache:"no-store"});if(!r.ok)throw Error(r.status===401?"Incorrect access key.":"Unable to load feedback.");const data=await r.json() as {items:Item[]};setItems(data.items);}catch(e){setItems(null);setStatus(String((e as Error).message));}finally{setLoading(false);}}
 return <main className="studio"><a className="wordmark" href="/">ALASH<span>.</span></a><h1>Editorial inbox</h1><p className="muted">Private reader feedback.</p><form className="feedback-form" onSubmit={get}><label htmlFor="key">Access key</label><input id="key" type="password" value={key} onChange={e=>setKey(e.target.value)} required autoComplete="off"/><button className="button primary" disabled={loading}>{loading?"Loading…":"Open inbox"}</button><p role="status">{status}</p></form>{items&&<section><h2>{items.length} responses</h2>{items.length===0&&<p>No feedback yet.</p>}{items.map(i=><article key={i.id} className="inbox-item"><p>{'★'.repeat(i.rating)} {'☆'.repeat(5-i.rating)} · {i.lang.toUpperCase()} · {new Date(i.createdAt).toLocaleString()}</p><p>{i.comment||"Rating only"}</p></article>)}</section>}</main>
}
