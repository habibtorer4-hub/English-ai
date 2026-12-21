import {tutorProvider} from '../lib/provider.mjs';
import {same,currentUser,issueGrant,verifyGrant,cookieValue,grantCookie} from '../lib/access.mjs';
const reply=(status,body,cookie)=>Response.json(body,{status,headers:{'Cache-Control':'no-store',...(cookie?{'Set-Cookie':cookie}:{})}});
const recent=new Map();
export default async function(req){
 if(req.method!=='POST')return reply(405,{error:'طريقة غير مدعومة.'});
 const key=process.env.TUTOR_PASS;if(!key||key.length<16||!tutorProvider())return reply(503,{error:'الأستاذ غير مضبوط.'});
 const uid=await currentUser(req);if(!uid)return reply(401,{error:'سجّل الدخول أولاً.'});
 let body;try{const raw=await req.text();if(raw.length>3000)return reply(413,{error:'طلب كبير.'});body=JSON.parse(raw)}catch{return reply(400,{error:'طلب غير صالح.'})}
 if(body.action==='revoke')return reply(200,{ready:false},grantCookie('',0));
 if(body.action==='check')return reply(200,{ready:verifyGrant(cookieValue(req),uid,key)});
 if(body.action!=='unlock')return reply(400,{error:'طلب غير صالح.'});
 const now=Date.now();for(const [id,t] of recent)if(t.until<=now)recent.delete(id);const old=recent.get(uid)||{n:0,until:now+60000};if(old.n>=6)return reply(429,{error:'انتظر قبل إعادة المحاولة.'});old.n++;recent.set(uid,old);
 if(typeof body.code!=='string'||!same(body.code,key))return reply(401,{error:'رمز الأستاذ غير صحيح.'});
 recent.delete(uid);return reply(200,{ready:true},grantCookie(issueGrant(uid,key)));
}
