const endpoint = 'https://alash-awaken.saltanattugayeva.chatgpt.site/api/feedback-admin';
export const runtime = 'nodejs';
export async function GET(request: Request) {
 const auth = request.headers.get('authorization');
 const headers = {'Cache-Control':'no-store','X-Robots-Tag':'noindex'};
 if (!auth?.startsWith('Bearer ') || auth.length>4096) return Response.json({error:'Unauthorized'},{status:401,headers});
 try {
   const upstream = await fetch(endpoint,{method:'GET',headers:{Authorization:auth},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
   return Response.json(await upstream.json(),{status:upstream.status,headers});
 } catch { return Response.json({error:'Database unavailable'},{status:503,headers}); }
}
