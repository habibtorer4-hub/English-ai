// Explicit administrator-selected provider profile. No automatic key rotation or quota bypass.
// Credentials are server environment variables, never supplied by the browser.
export function tutorProvider(env=process.env){
 const profile=(env.TUTOR_PROVIDER_PROFILE||'DEFAULT').trim().toUpperCase();
 if(!/^[A-Z][A-Z0-9_]{0,31}$/.test(profile))return null;
 const prefix=profile==='DEFAULT'?'GEMINI_':'GEMINI_'+profile+'_';
 const key=env[prefix+'API_KEY'];
 const verified=env[profile==='DEFAULT'?'FREE_TIER_CONFIRMED':prefix+'FREE_TIER_CONFIRMED']==='true';
 const textModel=env[prefix+'MODEL']||'gemini-3.5-flash-lite';
 const liveModel=env[prefix+'LIVE_MODEL']||'gemini-4-live';
 const valid=m=>/^[a-z0-9.-]{3,80}$/.test(m);
 if(!key||!verified||!valid(textModel)||!valid(liveModel))return null;
 return {kind:'gemini',profile,key,textModel,liveModel};
}
