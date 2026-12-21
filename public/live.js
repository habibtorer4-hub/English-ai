'use strict';
let liveSession=null;
function liveStop(note='انتهت الجلسة.'){
 const s=liveSession;liveSession=null;if(!s)return;if(s.user)studySession(s,'user',s.user);if(!s.newTurn&&s.caption)studySession(s,'model',s.caption);accountFlush();
 clearTimeout(s.limit);clearTimeout(s.setupTimer);clearTimeout(s.resumeMicTimer);clearInterval(s.healthTimer);clearInterval(s.frames);s.abort.abort();
 if(s.ws){s.ws.onclose=null;s.ws.onmessage=null;try{s.ws.close(1000,'End session')}catch{}}
 for(const track of [...(s.mic?.getTracks()||[]),...(s.cam?.getTracks()||[])])track.stop();
 for(const n of [s.processor,s.source,s.silence])try{n?.disconnect()}catch{}
 for(const node of s.playing)try{node.stop()}catch{}
 if(s.processor?.port){s.processor.port.onmessage=null;s.processor.port.close()}if(s.audio)s.audio.close().catch(()=>{});
 const v=document.querySelector('#livevideo');if(v){v.srcObject=null;v.hidden=true}
 document.querySelector('.classroom')?.classList.remove('speaking');
 const status=document.querySelector('#livestatus');if(status)status.textContent=note;
 if(document.querySelector('#livestart')){document.querySelector('#livestart').disabled=false;for(const id of ['#livemic','#livecam','#liveend','#livetextsend'])document.querySelector(id).disabled=true;document.querySelector('#livemic').textContent='🎙 تشغيل الميكروفون';document.querySelector('#livemic').setAttribute('aria-pressed','false');if($('#liveMicState'))$('#liveMicState').textContent='الميكروفون متوقف';document.querySelector('#livecam').textContent='📷 مشاركة الكاميرا'}
}
function liveView(){
 main.innerHTML='<div class="row"><div><div class="eyebrow">REALTIME • GEMINI</div><h1>الفصل المباشر</h1></div><a href="#class" class="pill">التدريب العادي</a></div><div class="classroom section"><video id="livevideo" class="camera" muted autoplay playsinline hidden></video>'+avatar+'<p class="subtitle" id="livecaption" dir="auto">Ready to practice?</p><p class="translation" id="livestatus" role="status">غير متصل</p></div><div class="card"><p>جلسة تجريبية مدتها حتى 5 دقائق. لا يُرسل الصوت أو صور الكاميرا إلا بعد تشغيل كل منهما. تُعالج البيانات لدى Google وقد تُستخدم بيانات الحصة المجانية لتحسين خدماتها. لا ترسل معلومات حساسة.</p><label for="liveMode">ماذا تريد من الأستاذ؟</label><select id="liveMode" class="wide"><option value="continue">متابعة التقدم الدراسي</option><option value="review">مراجعة أخطائي</option><option value="conversation">محادثة حرة</option></select><label for="liveFocus">موضوع اختياري لاسترجاع الذاكرة</label><input id="liveFocus" class="wide" maxlength="160" placeholder="مثلاً: التعارف، كرة القدم، الدرس السابق"><p class="muted" id="liveMemoryInfo"></p><div class="controls"><button id="livestart" class="primary">ابدأ جلسة مباشرة</button><button id="livemic" aria-pressed="false" disabled>🎙 تشغيل الميكروفون</button><button id="livecam" disabled>📷 مشاركة الكاميرا</button><button id="liveend" disabled>■ إنهاء</button></div><label><input type="checkbox" id="liveAutoMute" checked> كتم تلقائي أثناء إجابة الأستاذ</label><p class="muted" id="liveMicState" role="status">الميكروفون متوقف</p><p class="muted" id="liveQuality" role="status"></p><p class="muted" id="liveuser" dir="auto" aria-live="polite"></p><form class="composer" id="livetextform"><input id="livetext" dir="auto" maxlength="1200" placeholder="Ask your teacher…" aria-label="سؤال للأستاذ"><button class="primary" id="livetextsend" disabled>إرسال</button></form></div><div class="notice">يلزم مفتاح مجاني مضبوط على الخادم ورمز الدخول من <a href="#settings">الإعدادات</a>. لا يوجد انتقال إلى خدمة مدفوعة.</div>';
 $('#liveMemoryInfo').textContent=study.consent?'الذاكرة مفعلة • '+learningReport().completed+' درس مجتاز • '+learningReport().due+' مراجعة مستحقة':'الذاكرة غير مفعلة — فعّلها من الإعدادات.';$('#livestart').onclick=liveStart;$('#liveend').onclick=()=>liveStop();$('#livemic').onclick=liveMic;$('#liveAutoMute').onchange=e=>{const s=liveSession;if(s){s.autoMute=e.target.checked;liveApplyMic(s)}};$('#livecam').onclick=liveCam;$('#livetextform').onsubmit=e=>{e.preventDefault();let s=liveSession,t=$('#livetext').value.trim();if(s?.ready&&t){studySession(s,'user',t);liveSend(s,{text:t});$('#livetext').value=''}};
}

function liveSend(s,input){
 if(liveSession!==s||!s.ready||s.ws?.readyState!==1)return false;
 if((input.audio||input.video)&&s.ws.bufferedAmount>128000)return false;
 try{s.ws.send(JSON.stringify({realtimeInput:input}));return true}catch{return false}
}
function liveStatus(s,t){if(liveSession===s&&$('#livestatus'))$('#livestatus').textContent=t}
function liveQuality(s,t){if(liveSession===s&&$('#liveQuality'))$('#liveQuality').textContent=t}
function liveMicBlocked(s){return !!(s.muted||s.autoMute&&(s.modelSpeaking||s.playing.size||s.echoTail)||s.networkPause)}
function liveEndInput(s){if(s.sentAudio&&liveSend(s,{audioStreamEnd:true}))s.sentAudio=false}
function liveApplyMic(s){
 if(!s.mic)return;
 const blocked=liveMicBlocked(s);
 if(s.captureBlocked!==blocked){s.captureBlocked=blocked;s.captureEpoch=(s.captureEpoch||0)+1;
  for(const t of s.mic.getAudioTracks())t.enabled=!blocked;
  if(s.processor?.port)s.processor.port.postMessage({enabled:!blocked,epoch:s.captureEpoch});
  if(blocked)liveEndInput(s)
 }
 const b=$('#livemic'),status=$('#liveMicState');
 if(b){b.textContent=s.muted?'🎙 إلغاء كتم الميكروفون':'🔇 كتم الميكروفون';b.setAttribute('aria-pressed',String(!!s.muted))}
 if(status)status.textContent=s.muted?'الميكروفون مكتوم يدوياً — لا يُرسل صوتك':s.networkPause?'الميكروفون متوقف مؤقتاً بسبب ازدحام الاتصال':blocked?'الميكروفون مكتوم تلقائياً أثناء الإجابة':'الميكروفون مفتوح — تحدث الآن';
}
function liveResumeAfterSpeech(s){
 if(s.modelSpeaking||s.playing.size)return;
 clearTimeout(s.resumeMicTimer);s.echoTail=true;liveApplyMic(s);
 s.resumeMicTimer=setTimeout(()=>{if(liveSession!==s)return;s.echoTail=false;liveApplyMic(s)},180)
}
function stopLiveAudio(s){for(const n of s.playing)try{n.stop()}catch{}s.playing.clear();s.next=0;s.modelSpeaking=false;$('.classroom')?.classList.remove('speaking');liveResumeAfterSpeech(s)}
function livePlaybackTime(s,now){return s.next>now+.008?s.next:now+.10}
function livePlay(s,part){
 const data=part?.inlineData;if(!data?.data||!data.mimeType?.startsWith('audio/pcm')||liveSession!==s)return;
 const bytes=Uint8Array.from(atob(data.data),c=>c.charCodeAt(0)),rate=Number(data.mimeType.match(/rate=(\d+)/)?.[1]||24000),view=new DataView(bytes.buffer),count=Math.floor(bytes.length/2);if(!count||rate<8000||rate>48000)return;
 const b=s.audio.createBuffer(1,count,rate),out=b.getChannelData(0);for(let i=0;i<count;i++)out[i]=view.getInt16(i*2,true)/32768;
 s.modelSpeaking=true;s.echoTail=false;clearTimeout(s.resumeMicTimer);liveApplyMic(s);
 const n=s.audio.createBufferSource();n.buffer=b;n.connect(s.audio.destination);
 n.onended=()=>{s.playing.delete(n);try{n.disconnect()}catch{}if(liveSession===s&&!s.playing.size){$('.classroom')?.classList.remove('speaking');liveResumeAfterSpeech(s)}};
 s.playing.add(n);$('.classroom')?.classList.add('speaking');const now=s.audio.currentTime;s.next=livePlaybackTime(s,now);n.start(s.next);s.next+=b.duration;
}
function livePcm(s,buffer){
 if(liveSession!==s||!s.mic||liveMicBlocked(s))return;
 if(s.ws?.bufferedAmount>128000){s.networkPause=true;liveApplyMic(s);liveQuality(s,'الاتصال بطيء — إيقاف الإرسال مؤقتاً لمنع تراكم الصوت.');return}
 const bytes=new Uint8Array(buffer);let raw='';for(let i=0;i<bytes.length;i+=4096)raw+=String.fromCharCode(...bytes.subarray(i,i+4096));
 if(liveSend(s,{audio:{data:btoa(raw),mimeType:'audio/pcm;rate=16000'}}))s.sentAudio=true;
}
async function liveStart(){
 if(liveSession)return;if(!cloud||!pass){msg('فعّل الاتصال السحابي من الإعدادات أولاً.');return}
 if(!confirm('هل توافق على الاتصال بـ Google وإرسال ما تختاره من نص أو صوت أو صور؟ إذا فعّلت الذاكرة فسيتم إرسال سجل تعليمي مختصر أيضاً.'))return;
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC){msg('الصوت المباشر غير مدعوم في هذا المتصفح.');return}
 const s={abort:new AbortController(),audio:new AC(),playing:new Set(),next:0,ready:false,caption:'',user:'',newTurn:true,muted:false,autoMute:$('#liveAutoMute').checked,modelSpeaking:false,echoTail:false,networkPause:false,captureBlocked:null,captureEpoch:0,sentAudio:false,memoryId:crypto.randomUUID()};liveSession=s;$('#livestart').disabled=true;$('#liveend').disabled=false;liveStatus(s,'جارٍ طلب رمز جلسة مؤقت…');
 try{await s.audio.resume();const r=await fetch('/.netlify/functions/live-token',{method:'POST',headers:await tutorHeaders(),body:JSON.stringify({learnerContext:study.consent?studyContext($('#liveFocus').value,$('#liveMode').value):''}),signal:s.abort.signal});const d=await r.json();if(!r.ok||!d.token||!d.setup)throw Error(d.error||'خادم الجلسة غير جاهز.');if(liveSession!==s)return;
 s.ws=new WebSocket('wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token='+encodeURIComponent(d.token));s.ws.binaryType='arraybuffer';
 s.ws.onopen=()=>{if(liveSession===s)s.ws.send(JSON.stringify({setup:d.setup}))};s.setupTimer=setTimeout(()=>{if(liveSession===s&&!s.ready)liveStop('تعذر بدء الجلسة في الوقت المحدد.')},20000);
 s.ws.onmessage=e=>{if(liveSession!==s)return;try{const m=JSON.parse(typeof e.data==='string'?e.data:new TextDecoder().decode(e.data));
 if(m.setupComplete){clearTimeout(s.setupTimer);s.ready=true;s.healthTimer=setInterval(()=>{if(liveSession!==s)return;if(s.networkPause&&s.ws?.bufferedAmount<16000){liveEndInput(s);s.networkPause=false;liveApplyMic(s);liveQuality(s,'عاد الاتصال إلى وضعه الطبيعي.')}else if(s.audio.state!=='running'){liveQuality(s,'الصوت متوقف مؤقتاً في المتصفح؛ اضغط الميكروفون للاستئناف.')}},500);liveStatus(s,'متصل — يمكنك تشغيل الميكروفون');for(const id of ['#livemic','#livecam','#livetextsend'])$(id).disabled=false;s.limit=setTimeout(()=>liveStop('انتهت مدة الجلسة (5 دقائق).'),Math.min(300,d.maxSeconds||300)*1000);liveSend(s,{text:'Greet me briefly. Follow the selected learning mode and topic in your learner record if available. Use actual saved progress; ask one useful question.'});return}
 if(m.goAway){liveStop('أنهى المزود الجلسة.');return}const c=m.serverContent;if(!c)return;if(c.interrupted)stopLiveAudio(s);
 if(c.inputTranscription?.text){s.user=(s.user+c.inputTranscription.text).slice(-500);$('#liveuser').textContent='أنت: '+s.user}
 if(c.outputTranscription?.text){if(s.newTurn){s.caption='';s.newTurn=false}s.caption=(s.caption+c.outputTranscription.text).slice(-1000);$('#livecaption').textContent=s.caption}
 for(const p of c.modelTurn?.parts||[])livePlay(s,p);if(c.turnComplete){if(s.user)studySession(s,'user',s.user);if(!s.newTurn&&s.caption)studySession(s,'model',s.caption);s.newTurn=true;s.user='';s.modelSpeaking=false;liveResumeAfterSpeech(s);}}catch{liveStop('تعذر معالجة رد الجلسة المباشرة.')}};
 s.ws.onerror=()=>{if(liveSession===s)liveStop('فشل اتصال الجلسة. تحقق من الإنترنت والحصة المجانية.')};s.ws.onclose=()=>{if(liveSession===s)liveStop('أُغلق الاتصال بالمعلم.')};
 }catch(e){if(liveSession===s)liveStop(e.message||'تعذر الاتصال.')}}
async function liveMic(){
 const s=liveSession;if(!s?.ready||s.micPending)return;
 if(s.mic){if(s.audio.state!=='running')try{await s.audio.resume()}catch{}s.muted=!s.muted;liveApplyMic(s);return}
 if(!confirm('إرسال صوت الميكروفون مباشرة إلى Google؟'))return;s.micPending=true;
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1},video:false});if(liveSession!==s){stream.getTracks().forEach(t=>t.stop());return}s.mic=stream;await s.audio.resume();if(liveSession!==s)return;

 s.source=s.audio.createMediaStreamSource(stream);s.silence=s.audio.createGain();s.silence.gain.value=0;
 // Gate capture before installing a processor, including when the teacher is already speaking.
 s.captureBlocked=null;liveApplyMic(s);
 try{
  if(!s.audio.audioWorklet||typeof AudioWorkletNode!=='function')throw Error('Worklet unavailable');
  await s.audio.audioWorklet.addModule('./audio-capture.js');if(liveSession!==s)return;
  s.processor=new AudioWorkletNode(s.audio,'english-pcm-capture',{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]});
  s.processor.port.onmessage=e=>{if(e.data.epoch===s.captureEpoch)livePcm(s,e.data.buffer)};
  s.processor.port.postMessage({enabled:!liveMicBlocked(s),epoch:s.captureEpoch});
 }catch{
  if(liveSession!==s)return;
  s.processor=s.audio.createScriptProcessor(4096,1,1);
  s.processor.onaudioprocess=e=>{if(liveSession!==s||!s.mic||liveMicBlocked(s))return;const src=e.inputBuffer.getChannelData(0),ratio=e.inputBuffer.sampleRate/16000,len=Math.floor(src.length/ratio),buf=new ArrayBuffer(len*2),v=new DataView(buf);for(let i=0;i<len;i++){let a=Math.floor(i*ratio),b=Math.max(a+1,Math.floor((i+1)*ratio)),sum=0;for(let j=a;j<b&&j<src.length;j++)sum+=src[j];let x=Math.max(-1,Math.min(1,sum/(b-a)));v.setInt16(i*2,x<0?x*32768:x*32767,true)}livePcm(s,buf)};
 }
 s.source.connect(s.processor);s.processor.connect(s.silence);s.silence.connect(s.audio.destination);liveApplyMic(s);liveStatus(s,'الميكروفون جاهز — يمكنك كتمه دون إنهاء الجلسة');

 }catch{for(const t of s.mic?.getTracks()||[])t.stop();s.mic=null;if(liveSession===s)msg('تعذر تشغيل الميكروفون. تحقق من الإذن.')}finally{s.micPending=false}}
async function liveCam(){
 const s=liveSession;if(!s?.ready||s.camPending)return;const v=$('#livevideo');
 if(s.cam){clearInterval(s.frames);s.cam.getTracks().forEach(t=>t.stop());s.cam=null;v.srcObject=null;v.hidden=true;$('#livecam').textContent='📷 مشاركة الكاميرا';return}
 if(!confirm('إرسال صورة من الكاميرا كل ثانية إلى Google أثناء تشغيلها؟'))return;s.camPending=true;
 try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:640}},audio:false});if(liveSession!==s){stream.getTracks().forEach(t=>t.stop());return}s.cam=stream;v.srcObject=stream;v.hidden=false;await v.play();if(liveSession!==s||!s.cam)return;
 const c=document.createElement('canvas'),ctx=c.getContext('2d');s.frames=setInterval(()=>{if(liveSession!==s||!s.cam||!v.videoWidth||s.ws?.bufferedAmount>32000)return;c.width=Math.min(v.videoWidth,640);c.height=Math.round(v.videoHeight*c.width/v.videoWidth);ctx.drawImage(v,0,0,c.width,c.height);liveSend(s,{video:{mimeType:'image/jpeg',data:c.toDataURL('image/jpeg',.65).split(',')[1]}})},1000);$('#livecam').textContent='■ إيقاف مشاركة الكاميرا';liveStatus(s,'الكاميرا ترسل صوراً الآن');
 }catch{for(const t of s.cam?.getTracks()||[])t.stop();s.cam=null;v.hidden=true;v.srcObject=null;if(liveSession===s)msg('تعذر تشغيل الكاميرا. تحقق من الإذن.')}finally{s.camPending=false}}
