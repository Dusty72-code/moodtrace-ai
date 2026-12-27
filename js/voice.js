/* Voice input that works on mobile WebViews (incl. WeChat/X5).
   Two problems solved here:
   1) SpeechRecognition is missing/broken in most Chinese mobile browsers.
   2) MediaRecorder containers (webm/opus, mp4) often fail or can't be decoded.
   So we capture RAW PCM straight from getUserMedia via AudioContext +
   ScriptProcessor, encode our own 16kHz mono WAV, and send it to the SAME
   Ark chat endpoint as input_audio. No extra API key needed. */
const Voice = {
  stream:null, ctx:null, source:null, proc:null, mute:null, sampleRate:48000,
  pcmChunks:[], active:false, startedAt:0, onDone:null,
  // MediaRecorder fallback
  recorder:null, chunks:[], mode:null,

  supported(){
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia
      && (window.AudioContext||window.webkitAudioContext) || window.MediaRecorder);
  },

  elapsed(){ return this.active ? (Date.now()-this.startedAt) : 0; },

  async start(onEnd){
    if(this.active) return;
    this.onDone=onEnd; this.pcmChunks=[]; this.chunks=[]; this.mode=null;
    if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){
      if(onEnd) onEnd('', new Error('no-getUserMedia'));
      return;
    }
    try{
      this.stream=await navigator.mediaDevices.getUserMedia({
        audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}
      });
    }catch(e){
      if(onEnd) onEnd('', new Error('mic-denied:'+(e&&e.name||'')));
      return;
    }
    // ---- primary: raw PCM capture ----
    try{
      const AC=window.AudioContext||window.webkitAudioContext;
      if(AC && this.stream){
        this.ctx=new AC();
        if(this.ctx.state==='suspended') await this.ctx.resume();
        this.source=this.ctx.createMediaStreamSource(this.stream);
        const size=4096;
        this.proc=this.ctx.createScriptProcessor ? this.ctx.createScriptProcessor(size,1,1) : null;
        if(this.proc){
          this.proc.onaudioprocess=(e)=>{
            if(!this.active) return;
            try{ this.pcmChunks.push(new Float32Array(e.inputBuffer.getChannelData(0))); }catch(_){}
          };
          this.mute=this.ctx.createGain(); this.mute.gain.value=0;
          this.source.connect(this.proc);
          this.proc.connect(this.mute);
          this.mute.connect(this.ctx.destination);
          this.mode='pcm'; this.sampleRate=this.ctx.sampleRate||48000;
          this.active=true; this.startedAt=Date.now();
          return;
        }
        try{ await this.ctx.close(); }catch(_){}
        this.ctx=null;
      }
    }catch(e){ this._cleanupAudio(); }
    // ---- fallback: MediaRecorder ----
    try{
      if(!window.MediaRecorder) throw new Error('no MediaRecorder');
      const cand=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'];
      let mime=''; for(const m of cand){ try{ if(MediaRecorder.isTypeSupported(m)){mime=m;break;} }catch(_){} }
      this.recorder = mime ? new MediaRecorder(this.stream,{mimeType:mime}) : new MediaRecorder(this.stream);
      this.recorder.ondataavailable=(e)=>{ if(e.data&&e.data.size) this.chunks.push(e.data); };
      this.recorder.onstop=()=>this._finishRecorder();
      this.recorder.start();
      this.mode='recorder'; this.active=true; this.startedAt=Date.now();
    }catch(e){
      this._release();
      if(onEnd) onEnd('', new Error('capture-failed:'+(e&&e.message||'')));
    }
  },

  _cleanupAudio(){
    try{ if(this.proc){ this.proc.onaudioprocess=null; this.proc.disconnect(); } }catch(_){}
    try{ if(this.source) this.source.disconnect(); }catch(_){}
    try{ if(this.mute) this.mute.disconnect(); }catch(_){}
    try{ if(this.ctx) this.ctx.close(); }catch(_){}
    this.proc=null; this.source=null; this.mute=null; this.ctx=null;
  },
  _release(){
    this._cleanupAudio();
    try{ if(this.stream) this.stream.getTracks().forEach(t=>t.stop()); }catch(_){}
    this.stream=null; this.recorder=null;
  },

  // abort = discard without transcribing (too-short press)
  stop(abort){
    if(!this.active) return;
    this.active=false;
    if(this.mode==='pcm'){
      const chunks=this.pcmChunks.slice(); this.pcmChunks=[];
      this._release();
      const cb=this.onDone; this.onDone=null;
      if(abort){ if(cb) cb('', new Error('aborted')); return; }
      if(!chunks.length){ if(cb) cb('', new Error('empty-audio')); return; }
      (async()=>{
        try{
          const b64=this._pcmToWavBase64(chunks);
          const text=await this._transcribe(b64);
          if(cb) cb(text,null);
        }catch(e){ if(cb) cb('',e); }
      })();
      return;
    }
    // recorder fallback
    try{ if(this.recorder && this.recorder.state!=='inactive') this.recorder.stop(); }
    catch(e){ this._release(); const cb=this.onDone; this.onDone=null; if(cb) cb('',e); }
  },

  async _finishRecorder(){
    const blob=new Blob(this.chunks,{type:this.recorder?.mimeType||'audio/webm'});
    this._release();
    const cb=this.onDone; this.onDone=null;
    if(!blob.size){ if(cb) cb('', new Error('empty-recording')); return; }
    try{
      const b64=await this._blobToWavBase64(blob);
      const text=await this._transcribe(b64);
      if(cb) cb(text,null);
    }catch(e){ if(cb) cb('',e); }
  },

  // merge Float32 chunks, downsample to 16kHz, encode 16-bit mono WAV
  _pcmToWavBase64(chunks){
    const srcRate=this.sampleRate||48000;
    let total=0; for(const c of chunks) total+=c.length;
    const flat=new Float32Array(total); let o=0;
    for(const c of chunks){ flat.set(c,o); o+=c.length; }
    return this._encodeWav(flat,srcRate);
  },

  async _blobToWavBase64(blob){
    const arr=await blob.arrayBuffer();
    const AC=window.AudioContext||window.webkitAudioContext;
    const ctx=new AC(); let buf;
    try{ buf=await ctx.decodeAudioData(arr.slice(0)); }
    finally{ try{ await ctx.close(); }catch(_){} }
    return this._encodeWav(buf.getChannelData(0),buf.sampleRate);
  },

  _encodeWav(src,srcRate){
    const target=16000;
    const ratio=srcRate/target;
    const len=Math.floor(src.length/ratio);
    const pcm=new Int16Array(len);
    for(let i=0;i<len;i++){
      const s=Math.max(-1,Math.min(1,src[Math.floor(i*ratio)]));
      pcm[i]= s<0 ? s*0x8000 : s*0x7FFF;
    }
    const bytes=new Uint8Array(44+pcm.length*2), dv=new DataView(bytes.buffer);
    const ws=(o,str)=>{ for(let i=0;i<str.length;i++) dv.setUint8(o+i,str.charCodeAt(i)); };
    ws(0,'RIFF'); dv.setUint32(4,36+pcm.length*2,true); ws(8,'WAVE');
    ws(12,'fmt '); dv.setUint32(16,16,true); dv.setUint16(20,1,true);
    dv.setUint16(22,1,true); dv.setUint32(24,target,true);
    dv.setUint32(28,target*2,true); dv.setUint16(32,2,true); dv.setUint16(34,16,true);
    ws(36,'data'); dv.setUint32(40,pcm.length*2,true);
    let off=44; for(let i=0;i<pcm.length;i++){ dv.setInt16(off,pcm[i],true); off+=2; }
    let bin=''; const CH=0x8000;
    for(let i=0;i<bytes.length;i+=CH) bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+CH));
    return btoa(bin);
  },

  async _transcribe(b64){
    const cfg=Store.getConfig();
    if(!cfg.api_key) throw new Error('no_key');
    const url=cfg.base_url.replace(/\/$/,'')+'/chat/completions';
    const prompt=currentLang==='zh'
      ? '把这段语音准确转写成文字。只输出转写结果，不要解释、不要加任何额外内容；如果听不清就输出空。'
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
    txt=txt.replace(/^[（(]|[）)]$/g,'').replace(/^[「"']|[」"']$/g,'')
           .replace(/^(转写结果|文字内容|Transcript)\s*[:：]\s*/i,'').trim();
    if(/^(无|没有|听不清|空|未识别|静音|none|nothing|N\/A|silence)$/i.test(txt)) txt='';
    return txt;
  }
};
