/* Voice input that actually works on mobile WebViews.
   Web Speech API (SpeechRecognition) is missing/broken in most Chinese mobile
   browsers, so we record with MediaRecorder and transcribe via the SAME Ark
   chat endpoint using input_audio (wav). No extra API key needed. */
const Voice = {
  stream: null,
  recorder: null,
  chunks: [],
  active: false,
  onDone: null,

  supported(){
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  },

  // pick a container the browser can actually record
  _mime(){
    const cand=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'];
    if(!window.MediaRecorder) return '';
    for(const m of cand){ try{ if(MediaRecorder.isTypeSupported(m)) return m; }catch(e){} }
    return '';
  },

  async start(onEnd){
    if(this.active) return;
    this.onDone=onEnd;
    if(!this.supported()){
      if(onEnd) onEnd('', new Error('recording unsupported'));
      return;
    }
    try{
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}
      });
    }catch(e){
      if(onEnd) onEnd('', new Error('mic permission denied'));
      return;
    }
    try{
      const mime=this._mime();
      this.recorder = mime ? new MediaRecorder(this.stream,{mimeType:mime}) : new MediaRecorder(this.stream);
      this.chunks=[];
      this.recorder.ondataavailable=(e)=>{ if(e.data && e.data.size) this.chunks.push(e.data); };
      this.recorder.onstop=()=>this._finish();
      this.recorder.start();
      this.active=true;
    }catch(e){
      this._release();
      if(onEnd) onEnd('', new Error('recorder failed'));
    }
  },

  stop(){
    if(!this.active) return;
    this.active=false;
    try{ if(this.recorder && this.recorder.state!=='inactive') this.recorder.stop(); }
    catch(e){ this._release(); if(this.onDone) this.onDone('', e); }
  },

  _release(){
    try{ if(this.stream) this.stream.getTracks().forEach(t=>t.stop()); }catch(e){}
    this.stream=null; this.recorder=null;
  },

  async _finish(){
    const blob=new Blob(this.chunks,{type:this.recorder?.mimeType||'audio/webm'});
    this._release();
    const cb=this.onDone; this.onDone=null;
    if(!blob.size){ if(cb) cb('', new Error('empty recording')); return; }
    try{
      const wavB64=await this._toWavBase64(blob);
      const text=await this._transcribe(wavB64);
      if(cb) cb(text, null);
    }catch(e){
      if(cb) cb('', e);
    }
  },

  // decode whatever MediaRecorder produced and re-encode as 16kHz mono 16-bit WAV
  async _toWavBase64(blob){
    const arr=await blob.arrayBuffer();
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC) throw new Error('no AudioContext');
    const ctx=new AC();
    let audioBuf;
    try{ audioBuf=await ctx.decodeAudioData(arr.slice(0)); }
    finally{ try{ await ctx.close(); }catch(e){} }
    const target=16000;
    const src=audioBuf.getChannelData(0);
    const ratio=audioBuf.sampleRate/target;
    const len=Math.floor(src.length/ratio);
    const pcm=new Int16Array(len);
    for(let i=0;i<len;i++){
      const s=Math.max(-1,Math.min(1,src[Math.floor(i*ratio)]));
      pcm[i]= s<0 ? s*0x8000 : s*0x7FFF;
    }
    const bytes=new Uint8Array(44+pcm.length*2);
    const dv=new DataView(bytes.buffer);
    const ws=(o,str)=>{ for(let i=0;i<str.length;i++) dv.setUint8(o+i,str.charCodeAt(i)); };
    ws(0,'RIFF'); dv.setUint32(4,36+pcm.length*2,true); ws(8,'WAVE');
    ws(12,'fmt '); dv.setUint32(16,16,true); dv.setUint16(20,1,true);
    dv.setUint16(22,1,true); dv.setUint32(24,target,true);
    dv.setUint32(28,target*2,true); dv.setUint16(32,2,true); dv.setUint16(34,16,true);
    ws(36,'data'); dv.setUint32(40,pcm.length*2,true);
    let o=44; for(let i=0;i<pcm.length;i++){ dv.setInt16(o,pcm[i],true); o+=2; }
    // base64 in chunks (avoid call-stack limits)
    let bin=''; const CH=0x8000;
    for(let i=0;i<bytes.length;i+=CH) bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+CH));
    return btoa(bin);
  },

  async _transcribe(b64){
    const cfg=Store.getConfig();
    if(!cfg.api_key) throw new Error('no_key');
    const url=cfg.base_url.replace(/\/$/,'')+'/chat/completions';
    const lang=currentLang;
    const prompt=lang==='zh'
      ? '把这段语音准确转写成文字。只输出转写结果，不要解释、不要加标点以外的任何内容；如果听不清就输出空。'
      : 'Transcribe this audio exactly. Output ONLY the transcript, nothing else.';
    const resp=await fetch(url,{
      method:'POST',
      headers:{'Authorization':'Bearer '+cfg.api_key,'Content-Type':'application/json'},
      body:JSON.stringify({
        model:cfg.model,
        messages:[{role:'user',content:[
          {type:'input_audio',input_audio:{data:b64,format:'wav'}},
          {type:'text',text:prompt}
        ]}],
        temperature:0.2, max_tokens:200
      })
    });
    const data=await resp.json().catch(()=>({}));
    if(!resp.ok) throw new Error(data?.error?.message||('HTTP '+resp.status));
    let txt=(data.choices?.[0]?.message?.content||'').trim();
    // strip polite wrappers and "nothing heard" placeholders
    txt=txt.replace(/^[（(]|[）)]$/g,'')
           .replace(/^[「"']|[」"']$/g,'')
           .replace(/^(转写结果|文字内容|Transcript)\s*[:：]\s*/i,'')
           .trim();
    if(/^(无|没有|听不清|空|未识别|静音|none|nothing|N\/A|silence)$/i.test(txt)) txt='';
    return txt;
  }
};
