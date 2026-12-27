/* Gentle pentatonic background music synthesized with Web Audio API.
   No external audio files, no autoplay until the user taps. */
const Music = {
  ctx:null, timer:null, on:false, step:0,
  // C major pentatonic, calm and warm
  notes:[261.63,293.66,329.63,392.00,440.00,523.25,587.33,659.25],
  melody:[0,2,4,5,4,2,3,1, 2,4,5,7,5,4,2,0],

  toggle(){
    if(this.on) this.stop(); else this.start();
    return this.on;
  },
  start(){
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC) return;
    if(!this.ctx) this.ctx=new AC();
    if(this.ctx.state==='suspended') this.ctx.resume();
    this.on=true; this.step=0;
    const tick=()=>{
      if(!this.on) return;
      this._note(this.notes[this.melody[this.step%this.melody.length]]);
      if(this.step%4===0) this._pad(this.notes[this.melody[this.step%this.melody.length]]/2);
      this.step++;
      this.timer=setTimeout(tick, 720);
    };
    tick();
  },
  stop(){
    this.on=false; clearTimeout(this.timer); this.timer=null;
  },
  _note(freq){
    const ctx=this.ctx, t=ctx.currentTime;
    const osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type='sine'; osc.frequency.value=freq;
    gain.gain.setValueAtTime(0.0001,t);
    gain.gain.exponentialRampToValueAtTime(0.06,t+0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+1.1);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc.stop(t+1.15);
  },
  _pad(freq){
    const ctx=this.ctx, t=ctx.currentTime;
    const osc=ctx.createOscillator(), gain=ctx.createGain();
    osc.type='triangle'; osc.frequency.value=freq;
    gain.gain.setValueAtTime(0.0001,t);
    gain.gain.exponentialRampToValueAtTime(0.028,t+0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+2.8);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc.stop(t+2.9);
  }
};
