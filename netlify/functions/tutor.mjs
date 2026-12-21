import {timingSafeEqual} from 'node:crypto';
const reply=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'},body:JSON.stringify(body)});
const same=(a,b)=>{const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y)};
let recent=[];
export const handler=async(event)=>{
 if(event.httpMethod!=='POST')return reply(405,{error:'طريقة غير مدعومة.'});
 const key=process.env.GEMINI_API_KEY,pass=process.env.TUTOR_PASS,model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
 if(process.env.FREE_TIER_CONFIRMED!=='true'||!key||!pass||pass.length<16)return reply(503,{error:'الخادم غير مضبوط. يلزم مفتاح مجاني ورمز دخول قوي وتأكيد عدم تفعيل الفوترة.'});
 if(!same(event.headers?.['x-tutor-pass']||'',pass))return reply(401,{error:'رمز الدخول غير صحيح.'});
 if(!/^[a-z0-9.-]{3,80}$/.test(model))return reply(503,{error:'اسم النموذج غير صالح.'});
 if((event.body||'').length>1800000)return reply(413,{error:'الملف كبير جداً.'});
 let b;try{b=JSON.parse(event.body||'{}')}catch{return reply(400,{error:'طلب غير صالح.'})}
 if(b.check===true)return reply(200,{ready:true});
 const now=Date.now();recent=recent.filter(t=>now-t<60000);if(recent.length>=5)return reply(429,{error:'استراحة قصيرة: تم بلوغ حد الطلبات في الدقيقة.'});
 if(!Array.isArray(b.history)||!b.history.length||b.history.length>10)return reply(400,{error:'المحادثة غير صالحة.'});
 const contents=[];for(const item of b.history){if(!['user','model'].includes(item?.role)||typeof item.text!=='string'||item.text.length>6000)return reply(400,{error:'رسالة غير صالحة.'});const part={text:item.text};if(contents.at(-1)?.role===item.role)contents.at(-1).parts.push(part);else contents.push({role:item.role,parts:[part]})}
 if(contents[0]?.role==='model')contents.shift();if(contents.at(-1)?.role!=='user')return reply(400,{error:'يلزم سؤال المستخدم.'});
 if(b.image){if(typeof b.image!=='string'||!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.image)||b.image.length>1400000)return reply(400,{error:'صيغة الصورة غير صالحة.'});contents.at(-1).parts.push({inlineData:{mimeType:'image/jpeg',data:b.image.split(',')[1]}})}
 recent.push(now);
 try{const res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({systemInstruction:{parts:[{text:'You are a patient English tutor for an Arabic-speaking A1 student from Mauritania. Give brief English examples and accurate Arabic explanations. Correct mistakes kindly. Ask one follow-up question. If image attached describe only what is visible. Never pretend to hear audio or see a live camera.'}]},contents,generationConfig:{maxOutputTokens:800,temperature:.5}}),signal:AbortSignal.timeout(22000)});
 if(!res.ok)return reply(res.status===429?429:503,{error:res.status===429?'انتهت الحصة المتاحة مؤقتاً؛ لا يوجد بديل مدفوع.':'تعذر الوصول إلى النموذج. تحقق من صلاحية المفتاح والحصة المجانية.'});let d=await res.json();let answer=d.candidates?.[0]?.content?.parts?.filter(p=>!p.thought&&p.text).map(p=>p.text).join('\n');if(!answer)return reply(502,{error:'لم يُرجع النموذج إجابة.'});return reply(200,{answer})}catch{return reply(503,{error:'تعذر الاتصال بمزود الذكاء الاصطناعي.'})}
};