import {createHmac,timingSafeEqual} from 'node:crypto';
const URL='https://bawcaobhakamflasejqj.supabase.co',KEY='sb_publishable_Q1oF-9Dnpmq12KVXBsam5Q_knv58_0t',NAME='__Host-english_tutor';
export const same=(a,b)=>{const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)};
export async function currentUser(req){const auth=req.headers.get('authorization')||'';if(!/^Bearer [A-Za-z0-9._-]{20,8000}$/.test(auth))return null;try{const r=await fetch(URL+'/auth/v1/user',{headers:{apikey:KEY,Authorization:auth},signal:AbortSignal.timeout(7000)});if(!r.ok)return null;const d=await r.json();return typeof d.id==='string'?d.id:null}catch{return null}}
const sign=(v,key)=>createHmac('sha256',key).update('english-tutor-grant-v1:'+v).digest('base64url');
export function issueGrant(uid,key,now=Date.now()){const payload=Buffer.from(JSON.stringify({sub:uid,exp:Math.floor(now/1000)+30*86400})).toString('base64url');return payload+'.'+sign(payload,key)}
export function verifyGrant(grant,uid,key,now=Date.now()){if(!grant||grant.length>1500||!key||key.length<16)return false;const [p,s,...extra]=grant.split('.');if(!p||!s||extra.length||!same(s,sign(p,key)))return false;try{const d=JSON.parse(Buffer.from(p,'base64url').toString());return d.sub===uid&&Number.isSafeInteger(d.exp)&&d.exp>now/1000}catch{return false}}
export function cookieValue(req){return (req.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(NAME+'='))?.slice(NAME.length+1)||''}
export function grantCookie(value,age=30*86400){return NAME+'='+value+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+age}
export async function tutorAuthorized(req,key){const cookie=cookieValue(req);if(!cookie||!key)return false;const uid=await currentUser(req);return !!uid&&verifyGrant(cookie,uid,key)}
