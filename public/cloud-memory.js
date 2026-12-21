'use strict';
// This is a public, RLS-restricted key. No service-role or Gemini credentials are in the browser.
const CLOUD_URL="https://bawcaobhakamflasejqj.supabase.co", CLOUD_PUBLIC="sb_publishable_Q1oF-9Dnpmq12KVXBsam5Q_knv58_0t";
let account=null,accountReady=false,accountBusy=false,accountConflict=false,accountRevision=0,accountTimer=0,accountDirty=false,accountVersion=0,accountRefresh=null;
const accountSessionKey='englishStudyAuthSessionV1';let accountRemember=true,accountRestoring=true,accountRetry=0,accountLastSaved=0;
function readLocal(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
function putLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function accountKey(base){return account?.user?.id?base+':'+account.user.id:base}
function accountMeta(){return accountKey('englishStudySyncMetaV1')}
function accountNote(text){let el=document.querySelector('#accountStatus');if(el)el.textContent=text}
function accountForget(){for(const store of [localStorage,sessionStorage])try{store.removeItem(accountSessionKey)}catch{}}
function accountPersist(){if(!account)return;try{sessionStorage.setItem(accountSessionKey,JSON.stringify(account));if(accountRemember)localStorage.setItem(accountSessionKey,JSON.stringify(account));else localStorage.removeItem(accountSessionKey)}catch{}}
async function tutorHeaders(){return {'Content-Type':'application/json',Authorization:'Bearer '+await accountToken()}}
async function tutorAccess(action,code=''){const r=await fetch('/.netlify/functions/tutor-access',{method:'POST',headers:await tutorHeaders(),body:JSON.stringify({action,code}),signal:AbortSignal.timeout(12000)});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'تعذر التحقق من الأستاذ.');return d}
async function tutorRestore(){try{const d=await tutorAccess('check');cloud=d.ready===true;pass=cloud?'authorized':''}catch{cloud=false;pass=''}}
function accountProgress(){return {done:state.done.slice(0,2000),mistakes:state.mistakes.slice(0,2000),dark:!!state.dark,accent:state.accent,autoSpeak:!!state.autoSpeak}}
function accountMemory(){return JSON.parse(JSON.stringify(study))}
function accountMetaSave(){if(account)putLocal(accountMeta(),{revision:accountRevision,dirty:accountDirty})}
function accountAcceptState(progress,memory){
 const cleanIds=v=>Array.isArray(v)?[...new Set(v.filter(n=>Number.isInteger(n)&&n>=0&&n<lessons.length))]:[];
 state={...initial,done:cleanIds(progress?.done),mistakes:cleanIds(progress?.mistakes),dark:progress?.dark===true,accent:['en-US','en-GB'].includes(progress?.accent)?progress.accent:'en-US',autoSpeak:progress?.autoSpeak!==false};
 // Use only the learning-memory fields; never apply arbitrary remote properties.
 const m=memory||{};
 study={consent:m.consent===true,longMemory:memoryNormalize(m.longMemory),level:['A1','A2','B1','B2','C1','C2'].includes(m.level)?m.level:'A1',attempts:Array.isArray(m.attempts)?m.attempts.slice(-600):[],sessions:Array.isArray(m.sessions)?m.sessions.filter(s=>s&&typeof s.id==='string'&&Array.isArray(s.turns)).slice(-20):[],speechErrors:Array.isArray(m.speechErrors)?m.speechErrors.filter(x=>x&&typeof x.original==='string'&&typeof x.correction==='string').slice(-200):[],reviewed:Array.isArray(m.reviewed)?m.reviewed.filter(x=>typeof x==='string').slice(-30):[],skills:m.skills&&typeof m.skills==='object'&&!Array.isArray(m.skills)?m.skills:{}};
 if(typeof chat!=='undefined')chat=[];if(typeof studyTextSession!=='undefined')studyTextSession={memoryId:crypto.randomUUID()};
 memoryHydrate();putLocal(accountKey('englishLive'),state);putLocal(accountKey(memoryKey),study)
}
async function accountApi(path,{method='GET',body,token,prefer}={}){
 const headers={apikey:CLOUD_PUBLIC,'Content-Type':'application/json'};
 if(token)headers.Authorization='Bearer '+token;
 if(prefer)headers.Prefer=prefer;
 const r=await fetch(CLOUD_URL+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
 const d=await r.json().catch(()=>null);
 if(!r.ok){const e=new Error(d?.msg||d?.message||d?.error_description||'تعذر الاتصال بقاعدة الذاكرة.');e.status=r.status;throw e}
 return d
}
async function accountToken(){
 if(!account)throw new Error('سجّل الدخول أولاً.');
 if(account.expires_at*1000>Date.now()+60000)return account.access_token;
 if(!accountRefresh){const old=account;accountRefresh=accountApi('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:old.refresh_token}}).then(d=>{if(account!==old)throw Error('تغير الحساب');account={...d,expires_at:d.expires_at||Math.floor(Date.now()/1000)+d.expires_in};accountPersist();return account.access_token}).finally(()=>{accountRefresh=null})}
 return accountRefresh
}
async function accountRemote(){
 const token=await accountToken(),id=account.user.id;
 const data=await accountApi('/rest/v1/learning_memory?user_id=eq.'+encodeURIComponent(id)+'&select=revision,progress,memory,updated_at',{token});return data?.[0]||null
}
async function accountActivate(session,{restore=false}={}){
 if(!session?.access_token||!session?.refresh_token||!session?.user?.id)throw Error('لم تكتمل المصادقة.');
 stopMedia();epoch++;busy=false;photo=null;pass='';cloud=false;clearTimeout(accountTimer);accountReady=false;accountConflict=false;accountRevision=0;accountDirty=false;
 const guest={progress:accountProgress(),memory:accountMemory()};
 if(!account){putLocal('englishLive',state);putLocal(memoryKey,study)}
 account={...session,expires_at:session.expires_at||Math.floor(Date.now()/1000)+session.expires_in};accountPersist();
 const local=readLocal(accountKey('englishLive'),null),mem=readLocal(accountKey(memoryKey),null),meta=readLocal(accountMeta(),{});
 accountRevision=Number(meta.revision)||0;accountDirty=meta.dirty===true;
 accountAcceptState(local||{},mem||{});
 try{
 const remote=await accountRemote();
 if(remote&&accountDirty&&remote.revision!==accountRevision){accountConflict=true}
 else if(remote&&!accountDirty){accountRevision=remote.revision;accountAcceptState(remote.progress,remote.memory)}
 else if(!remote&&!local&&!restore&&confirm('هل تريد نقل تقدم هذا الجهاز إلى حسابك الجديد؟ لا تُحفظ المحادثات إلا إذا كنت قد سمحت بذلك.')){accountAcceptState(guest.progress,guest.memory);accountDirty=true;accountVersion++}
 else if(!remote&&accountRevision){accountConflict=true}
 accountReady=true;accountMetaSave();
 if(accountDirty&&!accountConflict)accountQueue();
 }catch(e){if(e.status===401||e.status===403){accountForget();account=null;accountReady=false;throw Error('انتهت جلسة الحساب. سجّل الدخول مجدداً.')}accountReady=true;accountNote('الذاكرة المحلية متاحة، تعذرت المزامنة.');if(accountDirty)accountSchedule(1500);}
 await tutorRestore();render();
}
async function accountLogin(create){
 const email=document.querySelector('#accountEmail')?.value.trim(),password=document.querySelector('#accountPassword')?.value;
 if(!email||!password||password.length<8){accountNote('أدخل بريداً صحيحاً وكلمة مرور من 8 أحرف على الأقل.');return}
 const btns=[...document.querySelectorAll('[data-account-auth]')];btns.forEach(b=>b.disabled=true);
 try{
 accountRemember=document.querySelector('#rememberAccount')?.checked!==false;
 const path=create?'/auth/v1/signup':'/auth/v1/token?grant_type=password';
 const session=await accountApi(path,{method:'POST',body:{email,password}});
 if(!session?.access_token){accountNote('تحقق من رسالة البريد لتأكيد حسابك، ثم ارجع وسجّل الدخول.');return}
 await accountActivate(session);if(location.hash==='#settings'||!location.hash)location.hash='#home';accountNote(accountConflict?'هناك اختلاف في النسختين، اختر النسخة التي تريدها.':'تم تسجيل الدخول. الذاكرة مرتبطة بحسابك.');
 }catch(e){accountNote(e.message)}finally{btns.forEach(b=>b.disabled=false)}
}
function accountSchedule(delay=1200){clearTimeout(accountTimer);if(account&&accountReady&&accountDirty&&!accountConflict)accountTimer=setTimeout(()=>accountSync().catch(()=>{}),delay)}
function accountQueue(){
 if(!account||!accountReady)return;
 accountDirty=true;accountVersion++;accountMetaSave();
 if(accountConflict)return;
 accountRetry=0;accountNote('جارٍ حفظ التقدم تلقائياً…');accountSchedule()
}
async function accountSync(force=false){
 if(!account||!accountReady||accountBusy||accountConflict||(!accountDirty&&!force))return;
 const id=account.user.id,version=accountVersion;accountBusy=true;
 try{
 const token=await accountToken(),remote=await accountRemote();
 if(account?.user.id!==id)return;
 if((remote&&remote.revision!==accountRevision)||(!remote&&accountRevision!==0)){accountConflict=true;accountNote('تغيرت النسخة السحابية على جهاز آخر. اختر النسخة قبل المتابعة.');if(page==='settings')accountPanel();return}
 const body={progress:accountProgress(),memory:accountMemory()};
 if(!body.memory.consent){body.memory.sessions=[];body.memory.speechErrors=[];body.memory.reviewed=[];delete body.memory.longMemory}
 const size=new TextEncoder();if(size.encode(JSON.stringify(body.memory)).length>524288||size.encode(JSON.stringify(body.progress)).length>262144){accountNote('حجم الذاكرة تجاوز الحد الحالي. لم تُحذف البيانات، وهي محفوظة على الجهاز.');return}
 let result;
 if(remote){result=await accountApi('/rest/v1/learning_memory?user_id=eq.'+encodeURIComponent(id)+'&revision=eq.'+accountRevision,{method:'PATCH',token,prefer:'return=representation',body})}
 else{result=await accountApi('/rest/v1/learning_memory',{method:'POST',token,prefer:'return=representation',body:{...body,user_id:id}})}
 if(account?.user.id!==id)return;
 if(!result?.[0]){accountConflict=true;accountNote('تزامن جهاز آخر. لم تُستبدل بياناتك.');if(page==='settings')accountPanel();return}
 accountRevision=result[0].revision;accountDirty=accountVersion!==version;accountRetry=0;accountLastSaved=Date.now();accountMetaSave();
 accountNote('تم حفظ تقدمك في السحابة.');
 }catch(e){if(account?.user.id===id){if(e.status===409)accountConflict=true;accountRetry=Math.min(5,accountRetry+1);accountNote('تعذرت المزامنة؛ تقدمك محفوظ محلياً. '+(accountConflict?'اختر النسخة التي تريدها.':''))}}
 finally{accountBusy=false;if(account?.user.id===id&&accountDirty&&!accountConflict)accountSchedule(accountRetry?Math.min(60000,1500*2**accountRetry):1200)}
}
async function accountResolve(useRemote){
 if(!account||accountBusy)return;
 if(!confirm(useRemote?'استبدال تقدم هذا الحساب على الهاتف بالنسخة السحابية؟':'استبدال النسخة السحابية بتقدم هذا الهاتف؟'))return;
 try{const r=await accountRemote();accountRevision=r?.revision||0;accountConflict=false;
 if(useRemote){accountAcceptState(r?.progress||{},r?.memory||{});accountDirty=false;accountMetaSave();render();accountNote('تم تحميل النسخة السحابية.')}
 else{accountDirty=true;accountVersion++;accountMetaSave();await accountSync(true);if(page==='settings')accountPanel()}
 }catch(e){accountNote(e.message)}
}
async function accountLogout(){
 if(!account||accountBusy)return;
 stopMedia();if(accountDirty&&!accountConflict){await accountSync()}
 if(accountDirty&&!confirm('هناك تقدم لم يتزامن. سيبقى محفوظاً على هذا الجهاز للحساب نفسه. هل تريد تسجيل الخروج؟'))return;
 stopMedia();epoch++;busy=false;photo=null;clearTimeout(accountTimer);try{await tutorAccess('revoke')}catch{}try{await accountApi('/auth/v1/logout',{method:'POST',token:await accountToken()})}catch{}
 account=null;accountReady=false;accountConflict=false;accountDirty=false;accountRevision=0;pass='';cloud=false;
 accountForget();
 accountAcceptState(readLocal('englishLive',{}),readLocal(memoryKey,{}));render()
}
function accountPanel(){
 const root=document.querySelector('#accountPanel');if(!root)return;
 root.innerHTML=account?'<h2>حسابي والذاكرة السحابية</h2><p class="muted">'+esc(account.user.email||'حساب متصل')+'</p><p id="accountStatus" role="status">'+(accountConflict?'هناك اختلاف بين النسختين. لم نستبدل أي بيانات.':accountDirty?'توجد تغييرات محفوظة محلياً بانتظار المزامنة.':'حسابك متصل. المزامنة التلقائية مفعّلة.')+'</p><div class="controls"><button id="accountSync">مزامنة الآن</button><button id="accountLogout">تسجيل الخروج</button></div>'+(accountConflict?'<div class="controls"><button id="useRemote">استخدم النسخة السحابية</button><button id="useLocal">استخدم نسخة الهاتف</button></div>':''):'<h2>حسابي والذاكرة السحابية</h2><p class="muted">احفظ تقدمك بين الأجهزة بحساب منفصل. الدروس المحلية متاحة دون تسجيل دخول. النصوص التعليمية فقط، دون تسجيل الصوت أو الفيديو.</p><label for="accountEmail">البريد الإلكتروني</label><input type="email" id="accountEmail" class="wide" autocomplete="email"><label for="accountPassword">كلمة مرور الحساب (مختلفة عن رمز الأستاذ)</label><input type="password" id="accountPassword" class="wide" autocomplete="current-password"><label><input type="checkbox" id="rememberAccount" checked> تذكر حسابي على هذا الجهاز الموثوق</label><div class="controls"><button data-account-auth="login">تسجيل الدخول</button><button data-account-auth="signup">إنشاء حساب</button></div><p id="accountStatus" role="status"></p>';
 if(account){document.querySelector('#accountSync').onclick=()=>accountSync(true);document.querySelector('#accountLogout').onclick=accountLogout;if(accountConflict){document.querySelector('#useRemote').onclick=()=>accountResolve(true);document.querySelector('#useLocal').onclick=()=>accountResolve(false)}}
 else root.querySelectorAll('[data-account-auth]').forEach(b=>b.onclick=()=>accountLogin(b.dataset.accountAuth==='signup'))
}
async function accountRestore(){
 try{const saved=readLocal(accountSessionKey,null);accountRemember=!!saved;const s=saved||JSON.parse(sessionStorage.getItem(accountSessionKey)||'null');if(s?.access_token&&s?.refresh_token&&s?.user?.id){await accountActivate(s,{restore:true})}}catch{accountForget();account=null;accountReady=false}finally{accountRestoring=false;render()}
}
window.addEventListener('online',()=>{if(accountDirty&&!accountConflict)accountSync().catch(()=>{})});

function accountGate(){main.innerHTML='<div class="eyebrow">ENGLISH LIVE AI</div><h1>أهلاً بك في مدرستك الشخصية</h1><p class="muted">ادخل إلى حسابك لتتابع تعليمك وذاكرة أستاذك.</p><section class="card" id="accountPanel"></section>';accountPanel()}
function accountFlush(){if(accountDirty&&!accountConflict)accountSync().catch(()=>{})}
window.addEventListener('pagehide',accountFlush);window.addEventListener('focus',accountFlush);if(typeof document.addEventListener==='function')document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')accountFlush()});
