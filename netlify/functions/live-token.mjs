import {timingSafeEqual} from 'node:crypto';
const reply=(status,body)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
let recent=[];
export default async function(req){
 if(req.method!=='POST')return reply(405,{error:'طريقة غير مدعومة.'});
 const {GEMINI_API_KEY:key,TUTOR_PASS:pass,FREE_TIER_CONFIRMED:free}=process.env;
 if(free!=='true'||!key||!pass||pass.length<16)return reply(503,{error:'لم يُضبط مفتاح Gemini المجاني ورمز الدخول بعد.'});
 const a=Buffer.from(req.headers.get('x-tutor-pass')||''),b=Buffer.from(pass);
 if(a.length!==b.length||!timingSafeEqual(a,b))return reply(401,{error:'رمز الدخول غير صحيح.'});
 const now=Date.now();recent=recent.filter(t=>now-t<60000);if(recent.length>=2)return reply(429,{error:'انتظر قليلاً قبل بدء جلسة أخرى.'});recent.push(now);
 const setup={model:'models/gemini-4-live',generationConfig:{responseModalities:['AUDIO']},inputAudioTranscription:{},outputAudioTranscription:{},systemInstruction:{parts:[{text:'You are a patient English teacher for an Arabic-speaking A1 learner. Speak slowly, use simple English and Arabic corrections as needed, ask one question at a time. Discuss only camera images actually supplied.'}]}};
 try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/auth_tokens',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({uses:1,expireTime:new Date(now+6*60000).toISOString(),newSessionExpireTime:new Date(now+60000).toISOString(),bidiGenerateContentSetup:setup}),signal:AbortSignal.timeout(15000)});
 if(!r.ok)return reply(r.status===429?429:503,{error:'تعذر بدء الجلسة. تحقق من المفتاح والحصة المجانية. لا يوجد بديل مدفوع.'});
 const d=await r.json();if(typeof d.name!=='string'||!d.name)return reply(502,{error:'لم يصل رمز مؤقت صالح.'});return reply(200,{token:d.name,setup,maxSeconds:300});
 }catch{return reply(503,{error:'تعذر الاتصال بخدمة Gemini Live.'});}
}