
class EnglishPcmCapture extends AudioWorkletProcessor{
 constructor(){super();this.enabled=false;this.epoch=0;this.reset();this.port.onmessage=e=>{this.enabled=!!e.data.enabled;this.epoch=e.data.epoch;this.reset()}}
 reset(){this.phase=0;this.sum=0;this.weight=0;this.index=0;this.buf=new ArrayBuffer(3200);this.view=new DataView(this.buf)}
 process(inputs){
  if(!this.enabled)return true;const src=inputs[0]?.[0];if(!src)return true;
  const step=16000/sampleRate;
  for(const sample of src){
   let remain=step;
   while(remain>1e-9){const part=Math.min(remain,1-this.phase);this.sum+=sample*part;this.weight+=part;this.phase+=part;remain-=part;
    if(this.phase>=1-1e-9){const x=Math.max(-1,Math.min(1,this.sum/Math.max(this.weight,1e-9)));this.view.setInt16(this.index++*2,x<0?x*32768:x*32767,true);this.phase=0;this.sum=0;this.weight=0;
     if(this.index===1600){this.port.postMessage({epoch:this.epoch,buffer:this.buf},[this.buf]);this.buf=new ArrayBuffer(3200);this.view=new DataView(this.buf);this.index=0}
    }
   }
  }
  return true
 }
}
registerProcessor('english-pcm-capture',EnglishPcmCapture);
