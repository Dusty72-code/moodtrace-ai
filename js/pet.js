/* A soft round "dango" companion.
   IMPORTANT: no CSS transform-origin inside the SVG (mobile WebViews resolve it
   wrong and features fly off the face). Faces switch via opacity classes only;
   whole-body motion lives on an outer HTML div. */
const Pet = {
  actionTimer: null,
  currentAction: null,
  actions: [],
  holder: null,
  animEl: null,
  faceTimer: null,

  C:{ body:'#F2DCD3', body2:'#EBC9BE', belly:'#FFF6F0', line:'#7A5A52', blush:'#F0AFA6', eye:'#4A3733', ear:'#E8BFB4' },

  svgMarkup(){
    const C=this.C;
    return `
    <svg id="petSvg" class="face-normal" viewBox="0 0 300 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bodyGrad" cx="42%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#FFF3EC"/><stop offset="65%" stop-color="${C.body}"/><stop offset="100%" stop-color="${C.body2}"/>
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="272" rx="62" ry="10" fill="rgba(120,90,80,.12)"/>

      <!-- ears (fixed) -->
      <path d="M104 118 Q92 78 128 104 Z" fill="${C.body}" stroke="${C.line}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M196 118 Q208 78 172 104 Z" fill="${C.body}" stroke="${C.line}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M110 113 Q103 90 124 106 Z" fill="${C.ear}" opacity=".8"/>
      <path d="M190 113 Q197 90 176 106 Z" fill="${C.ear}" opacity=".8"/>

      <!-- body (fixed) -->
      <circle cx="150" cy="185" r="88" fill="url(#bodyGrad)" stroke="${C.line}" stroke-width="2.5"/>
      <ellipse cx="150" cy="212" rx="46" ry="36" fill="${C.belly}" opacity=".85"/>

      <!-- hands & feet (fixed) -->
      <circle cx="70" cy="192" r="13" fill="${C.body}" stroke="${C.line}" stroke-width="2"/>
      <circle cx="230" cy="192" r="13" fill="${C.body}" stroke="${C.line}" stroke-width="2"/>
      <ellipse cx="118" cy="264" rx="18" ry="10" fill="${C.body2}" stroke="${C.line}" stroke-width="2"/>
      <ellipse cx="182" cy="264" rx="18" ry="10" fill="${C.body2}" stroke="${C.line}" stroke-width="2"/>

      <!-- blush -->
      <ellipse class="blush" cx="100" cy="186" rx="13" ry="7" fill="${C.blush}" opacity=".55"/>
      <ellipse class="blush" cx="200" cy="186" rx="13" ry="7" fill="${C.blush}" opacity=".55"/>

      <!-- eyes: open + closed variants, switched by opacity only -->
      <g class="eye-open">
        <ellipse cx="120" cy="168" rx="8" ry="11" fill="${C.eye}"/><circle cx="123" cy="164" r="2.6" fill="#fff" opacity=".95"/>
        <ellipse cx="180" cy="168" rx="8" ry="11" fill="${C.eye}"/><circle cx="183" cy="164" r="2.6" fill="#fff" opacity=".95"/>
      </g>
      <g class="eye-closed">
        <path d="M110 168 Q120 175 130 168" fill="none" stroke="${C.eye}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M170 168 Q180 175 190 168" fill="none" stroke="${C.eye}" stroke-width="3.4" stroke-linecap="round"/>
      </g>
      <g class="eye-happy">
        <path d="M110 170 Q120 160 130 170" fill="none" stroke="${C.eye}" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M170 170 Q180 160 190 170" fill="none" stroke="${C.eye}" stroke-width="3.4" stroke-linecap="round"/>
      </g>
      <g class="eye-wink">
        <ellipse cx="120" cy="168" rx="8" ry="11" fill="${C.eye}"/><circle cx="123" cy="164" r="2.6" fill="#fff" opacity=".95"/>
        <path d="M170 168 Q180 175 190 168" fill="none" stroke="${C.eye}" stroke-width="3.4" stroke-linecap="round"/>
      </g>

      <!-- mouths: switched by opacity only -->
      <g class="mouth-normal"><path d="M143 190 Q150 198 157 190" fill="none" stroke="${C.line}" stroke-width="2.6" stroke-linecap="round"/></g>
      <g class="mouth-smile"><path d="M139 189 Q150 204 161 189" fill="none" stroke="${C.line}" stroke-width="2.6" stroke-linecap="round"/></g>
      <g class="mouth-shy"><path d="M146 192 q4 -5 8 0" fill="none" stroke="${C.line}" stroke-width="2.6" stroke-linecap="round"/></g>
      <g class="mouth-o"><ellipse cx="150" cy="193" rx="5" ry="6" fill="none" stroke="${C.line}" stroke-width="2.4"/></g>

      <!-- sleepy Zzz & dizzy stars (opacity only) -->
      <g class="zzz" font-family="sans-serif" font-weight="700" fill="${C.line}">
        <text x="214" y="118" font-size="20">z</text><text x="230" y="98" font-size="14">z</text>
      </g>
      <!-- dizzy eyes REPLACE the normal eyes, sitting at the exact eye positions -->
      <g class="dizzy" fill="none" stroke="#C98F88" stroke-width="3.2" stroke-linecap="round">
        <path d="M112 160 l16 16 M128 160 l-16 16"/>
        <path d="M172 160 l16 16 M188 160 l-16 16"/>
      </g>
    </svg>`;
  },

  // whole-body motion on an OUTER html div (safe on all browsers)
  pose(t){ if(this.animEl) this.animEl.style.transform = t; },
  face(name){
    const s=document.getElementById('petSvg');
    if(s) s.setAttribute('class','face-'+name);
    clearTimeout(this.faceTimer);
    if(name!=='normal') this.faceTimer=setTimeout(()=>{ const e=document.getElementById('petSvg'); if(e) e.setAttribute('class','face-normal'); }, 1900);
  },
  runSeq(steps){ let i=0; const next=()=>{ if(i>=steps.length) return; const v=steps[i++]; if(typeof v==='function'){v();next();} else setTimeout(next,v); }; next(); },

  // 26 actions: whole-body pose + expression, both glitch-free
  allActions(){
    const F=(n)=>this.face(n), P=(t)=>this.pose(t);
    return [
      ['眨眼',()=>{F('closed');setTimeout(()=>F('normal'),170);}],
      ['双击眨眼',()=>{F('closed');setTimeout(()=>F('normal'),160);setTimeout(()=>F('closed'),320);setTimeout(()=>F('normal'),480);}],
      ['歪头看看',()=>{P('rotate(-8deg)');F('normal');setTimeout(()=>P(''),1500);}],
      ['另一边歪头',()=>{P('rotate(8deg)');setTimeout(()=>P(''),1500);}],
      ['轻轻点头',()=>this.runSeq([()=>P('translateY(6px)'),240,()=>P(''),240,()=>P('translateY(4px)'),240,()=>P('')])],
      ['慢慢摇头',()=>this.runSeq([()=>P('rotate(-7deg)'),320,()=>P('rotate(7deg)'),320,()=>P('')])],
      ['开心跳跳',()=>{F('happy');this.runSeq([()=>P('translateY(-22px)'),280,()=>P(''),280,()=>P('translateY(-14px)'),280,()=>P('')]);}],
      ['超级蹦跶',()=>{F('happy');this.runSeq([()=>P('translateY(-30px)'),300,()=>P(''),300,()=>P('translateY(-18px)'),300,()=>P('')]);}],
      ['转圈圈转晕了',()=>{F('dizzy');P('rotate(720deg)');setTimeout(()=>{P('');F('normal');},2600);}],
      ['慢慢转个圈',()=>{P('rotate(360deg)');setTimeout(()=>P(''),2000);}],
      ['犯困打哈欠',()=>{F('sleep');P('scale(1.03,.97)');setTimeout(()=>P(''),2100);}],
      ['睡着了',()=>{F('sleep');P('rotate(7deg)');setTimeout(()=>P(''),2800);}],
      ['害羞',()=>{F('shy');P('scale(.94) translateY(6px)');setTimeout(()=>P(''),1900);}],
      ['嘿嘿傻笑',()=>{F('happy');this.runSeq([()=>P('scale(1.04,.96)'),420,()=>P('')]);}],
      ['惊喜一下',()=>{F('surprised');this.runSeq([()=>P('translateY(-8px) scale(1.03)'),320,()=>P('')]);}],
      ['眨单眼',()=>{F('wink');setTimeout(()=>F('normal'),1100);}],
      ['缩成一团',()=>{F('shy');P('scale(.87) translateY(12px)');setTimeout(()=>P(''),1600);}],
      ['左摇右摆',()=>this.runSeq([()=>P('rotate(-5deg)'),520,()=>P('rotate(5deg)'),520,()=>P('')])],
      ['打个滚',()=>{F('closed');P('rotate(20deg) scale(.97)');setTimeout(()=>P(''),1700);}],
      ['抖抖精神',()=>this.runSeq([()=>P('translateX(-4px)'),140,()=>P('translateX(4px)'),140,()=>P('translateX(-3px)'),140,()=>P('')])],
      ['蹭一蹭',()=>{F('shy');P('translateX(-9px) rotate(-4deg)');setTimeout(()=>P(''),1400);}],
      ['伸个懒腰',()=>{F('closed');P('scale(1.08,.92) translateY(7px)');setTimeout(()=>P(''),1900);}],
      ['晒太阳',()=>{F('closed');P('rotate(3deg) scale(1.02)');setTimeout(()=>P(''),2200);}],
      ['往前凑凑',()=>{P('scale(1.06)');setTimeout(()=>P(''),1300);}],
      ['往后缩缩',()=>{F('shy');P('scale(.93)');setTimeout(()=>P(''),1300);}],
      ['安静发呆',()=>{F('normal');P('');}],
    ];
  },

  play(name){
    const a = name ? this.actions.find(x=>x[0]===name)
                   : this.actions.filter(x=>x[0]!==this.currentAction)[Math.floor(Math.random()*(this.actions.length-1))];
    if(!a) return;
    this.currentAction=a[0];
    try{ a[1](); }catch(e){}
    this.schedule();
  },
  schedule(){
    clearTimeout(this.actionTimer);
    // much calmer: one random action every 9-18 seconds
    this.actionTimer=setTimeout(()=>this.play(), 9000+Math.random()*9000);
  },
  mount(container){
    this.holder=container;
    container.innerHTML=`<div class="pet-anim" id="petAnim">${this.svgMarkup()}</div>`;
    this.animEl=document.getElementById('petAnim');
    this.actions=this.allActions();
    container.onclick=(e)=>{ e.stopPropagation(); this.play(); };
    container.style.cursor='pointer';
    this.schedule();
  },
  stop(){ clearTimeout(this.actionTimer); clearTimeout(this.faceTimer); }
};
