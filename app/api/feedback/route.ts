const endpoint = 'https://alash-awaken.saltanattugayeva.chatgpt.site/api/feedback';
export const runtime = 'nodejs';
export async function POST(request: Request) {
 try {
   if(Number(request.headers.get('content-length')||0)>10000) return Response.json({error:'Too long'},{status:413});
   const body = await request.text();
   if(new TextEncoder().encode(body).length > 10000) return Response.json({error:'Too long'},{status:413});
   const upstream = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
   const result=await upstream.json();
   return Response.json(result,{status:upstream.status,headers:{'Cache-Control':'no-store'}});
 } catch {return Response.json({error:'Unable to save feedback. Try again later.'},{status:503,headers:{'Cache-Control':'no-store'}});}
}
