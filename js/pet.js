/* SVG hand-drawn pet with 20+ animated actions, random scheduling, smooth transitions. */
const Pet = {
  actionTimer: null,
  currentAction: null,
  actions: [],

  // palette
  C: { body:'#E8D5D2', bodyDark:'#D9BDB7', belly:'#FBF1EC', line:'#6B4F4A', blush:'#E9B8B0', eye:'#4A3733' },

  svgMarkup(){
    const C = this.C;
    return `
    <svg id="petSvg" viewBox="0 0 300 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <g id="petWhole" style="transition:transform .8s cubic-bezier(.4,0,.2,1);transform-origin:150px 230px;">
        <ellipse id="shadow" cx="150" cy="262" rx="70" ry="12" fill="rgba(120,90,80,.12)" style="transition:all .6s;"/>
        <g id="tail" style="transition:transform .6s cubic-bezier(.4,0,.2,1);transform-origin:205px 210px;">
          <path d="M198 212 Q 250 205 246 150 Q 244 130 258 128 Q 272 130 268 152 Q 264 214 206 228 Z" fill="${C.body}" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/>
        </g>
        <g id="body" style="transition:transform .6s cubic-bezier(.4,0,.2,1);transform-origin:150px 230px;">
          <ellipse cx="150" cy="205" rx="72" ry="62" fill="${C.body}" stroke="${C.line}" stroke-width="3"/>
          <ellipse cx="150" cy="214" rx="44" ry="42" fill="${C.belly}"/>
          <g id="pawL" style="transition:transform .5s;transform-origin:110px 250px;"><ellipse cx="108" cy="252" rx="20" ry="14" fill="${C.body}" stroke="${C.line}" stroke-width="3"/></g>
          <g id="pawR" style="transition:transform .5s;transform-origin:190px 250px;"><ellipse cx="192" cy="252" rx="20" ry="14" fill="${C.body}" stroke="${C.line}" stroke-width="3"/></g>
        </g>
        <g id="head" style="transition:transform .6s cubic-bezier(.4,0,.2,1);transform-origin:150px 150px;">
          <path d="M92 118 L84 66 L126 96 Z" fill="${C.body}" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M208 118 L216 66 L174 96 Z" fill="${C.body}" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/>
          <path d="M96 112 Q 90 60 124 84" fill="${C.bodyDark}" opacity=".5"/>
          <ellipse cx="150" cy="140" rx="76" ry="66" fill="${C.body}" stroke="${C.line}" stroke-width="3"/>
          <g id="eyes">
            <g id="eyeL" style="transition:all .35s;"><ellipse cx="122" cy="138" rx="10" ry="13" fill="${C.eye}"/><circle cx="125" cy="134" r="3" fill="#fff" opacity=".9"/></g>
            <g id="eyeR" style="transition:all .35s;"><ellipse cx="178" cy="138" rx="10" ry="13" fill="${C.eye}"/><circle cx="181" cy="134" r="3" fill="#fff" opacity=".9"/></g>
          </g>
          <ellipse cx="106" cy="158" rx="12" ry="7" fill="${C.blush}" opacity=".7" style="transition:opacity .5s;"/>
          <ellipse cx="194" cy="158" rx="12" ry="7" fill="${C.blush}" opacity=".7" style="transition:opacity .5s;"/>
          <path id="nose" d="M144 156 L156 156 L150 164 Z" fill="#C98F88"/>
          <path id="mouth" d="M150 164 Q 142 176 133 168 M150 164 Q 158 176 167 168" fill="none" stroke="${C.line}" stroke-width="2.6" stroke-linecap="round" style="transition:all .4s;"/>
          <g id="whiskers" stroke="${C.line}" stroke-width="2" stroke-linecap="round" opacity=".65">
            <path d="M96 152 L64 146 M96 160 L62 162 M204 152 L236 146 M204 160 L238 162"/>
          </g>
        </g>
      </g>
    </svg>`;
  },

  el(id){ return document.getElementById(id); },
  set(id, transform){ const e=this.el(id); if(e) e.style.transform = transform; },

  // 24 distinct actions; each sets transforms/opacity with CSS transitions for smooth blending.
  allActions(){
    const A = [
      ['blink', () => { const l=this.el('eyeL'),r=this.el('eyeR'); if(l){l.style.transform='scaleY(.08)';} if(r){r.style.transform='scaleY(.08)';} setTimeout(()=>{if(l)l.style.transform='';if(r)r.style.transform='';},180); }],
      ['doubleBlink', () => { this.runSeq([()=>this.blinkOnce(), 260, ()=>this.blinkOnce()]); }],
      ['lookLeft', () => { this.set('eyes','translateX(-9px)'); setTimeout(()=>this.set('eyes',''),1600); }],
      ['lookRight', () => { this.set('eyes','translateX(9px)'); setTimeout(()=>this.set('eyes',''),1600); }],
      ['lookUp', () => { this.set('eyes','translateY(-7px)'); setTimeout(()=>this.set('eyes',''),1500); }],
      ['tiltHead', () => { this.set('head','rotate(-12deg)'); setTimeout(()=>this.set('head',''),1700); }],
      ['tiltHeadR', () => { this.set('head','rotate(12deg)'); setTimeout(()=>this.set('head',''),1700); }],
      ['nod', () => { this.runSeq([()=>this.set('head','rotate(8deg)'),320,()=>this.set('head','rotate(-6deg)'),320,()=>this.set('head','')]); }],
      ['shakeHead', () => { this.runSeq([()=>this.set('head','rotate(-10deg)'),260,()=>this.set('head','rotate(10deg)'),260,()=>this.set('head','rotate(-8deg)'),260,()=>this.set('head','')]); }],
      ['tailWag', () => { this.runSeq([()=>this.set('tail','rotate(18deg)'),300,()=>this.set('tail','rotate(-14deg)'),300,()=>this.set('tail','rotate(18deg)'),300,()=>this.set('tail','')]); }],
      ['tailFlick', () => { this.set('tail','rotate(28deg)'); setTimeout(()=>this.set('tail',''),900); }],
      ['stretch', () => { this.set('body','scale(1.12,.9) translateY(8px)'); this.set('pawL','translate(-10px,10px)'); this.set('pawR','translate(10px,10px)'); setTimeout(()=>{this.set('body','');this.set('pawL','');this.set('pawR','');},1700); }],
      ['yawn', () => { this.set('head','scale(1.05,1.08)'); this.set('eyes','scaleY(.15)'); this.set('mouth','translateY(3px) scaleY(2)'); setTimeout(()=>{this.set('head','');this.set('eyes','');this.set('mouth','');},1400); }],
      ['happyBounce', () => { this.runSeq([()=>this.set('petWhole','translateY(-18px)'),300,()=>this.set('petWhole','translateY(0)'),300,()=>this.set('petWhole','translateY(-12px)'),300,()=>this.set('petWhole','')]); }],
      ['jumpSpin', () => { this.set('petWhole','translateY(-26px) rotate(8deg)'); setTimeout(()=>this.set('petWhole',''),1100); }],
      ['wavePaw', () => { this.runSeq([()=>this.set('pawR','translate(6px,-24px) rotate(-20deg)'),280,()=>this.set('pawR','translate(6px,-6px)'),280,()=>this.set('pawR','translate(6px,-24px) rotate(-20deg)'),280,()=>this.set('pawR','')]); }],
      ['raiseBothPaws', () => { this.set('pawL','translate(-4px,-26px)'); this.set('pawR','translate(4px,-26px)'); setTimeout(()=>{this.set('pawL','');this.set('pawR','');},1500); }],
      ['shrink', () => { this.set('petWhole','scale(.9) translateY(10px)'); setTimeout(()=>this.set('petWhole',''),1400); }],
      ['sway', () => { this.runSeq([()=>this.set('petWhole','rotate(-4deg)'),500,()=>this.set('petWhole','rotate(4deg)'),500,()=>this.set('petWhole','')]); }],
      ['roll', () => { this.set('petWhole','rotate(16deg) scale(.96)'); setTimeout(()=>this.set('petWhole',''),1500); }],
      ['sleepy', () => { this.set('eyes','scaleY(.12)'); this.set('head','rotate(7deg)'); this.set('body','scale(1.03,.97)'); setTimeout(()=>{this.set('eyes','');this.set('head','');this.set('body','');},2200); }],
      ['surprised', () => { this.set('head','scale(1.1,1.1)'); this.set('eyes','scale(1.3)'); setTimeout(()=>{this.set('head','');this.set('eyes','');},1000); }],
      ['wink', () => { const r=this.el('eyeR'); if(r){r.style.transform='scaleY(.08)';} setTimeout(()=>{if(r)r.style.transform='';},260); }],
      ['purring', () => { const b=this.el('body'); if(b){b.style.transform='scale(1.02)';} this.set('tail','rotate(10deg)'); setTimeout(()=>{if(b)b.style.transform='';this.set('tail','');},1200); }],
      ['sniff', () => { this.runSeq([()=>this.set('head','translateY(6px)'),260,()=>this.set('head','translateY(-4px)'),260,()=>this.set('head','')]); }],
    ];
    return A;
  },

  blinkOnce(){ const l=this.el('eyeL'),r=this.el('eyeR'); if(l)l.style.transform='scaleY(.08)'; if(r)r.style.transform='scaleY(.08)'; setTimeout(()=>{if(l)l.style.transform='';if(r)r.style.transform='';},160); },
  runSeq(steps){ let i=0; const next=()=>{ if(i>=steps.length) return; const v=steps[i++]; if(typeof v==='function'){v(); next();} else {setTimeout(next, v);} }; next(); },

  mount(container){
    container.innerHTML = this.svgMarkup();
    this.actions = this.allActions();
    this.schedule();
  },
  schedule(){
    clearTimeout(this.actionTimer);
    const delay = 1800 + Math.random()*3200;
    this.actionTimer = setTimeout(()=>{
      const pool = this.actions.filter(a=>a[0]!==this.currentAction);
      const [name, fn] = pool[Math.floor(Math.random()*pool.length)];
      this.currentAction = name;
      try{ fn(); }catch(e){}
      this.schedule();
    }, delay);
  },
  stop(){ clearTimeout(this.actionTimer); }
};
