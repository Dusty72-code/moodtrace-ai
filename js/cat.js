/* The adopted kitten: hand-drawn SVG with breed coat, outfit, and 26+ actions.
   All facial features use fixed coordinates and opacity switching (mobile-safe:
   no CSS transform-origin inside the SVG). Whole-body motion lives on the outer
   HTML wrapper so it works identically on desktop and mobile WebViews. */
const Cat = {
  animEl:null, faceTimer:null, moveTimer:null, actionName:'',
  x:50, // percent across the room floor

  actions: [
    '伸懒腰','打哈欠','舔爪子','洗洗脸','玩毛线球','追尾巴','打滚','轻盈一跳',
    '蜷着睡','眯眼打盹','伸出手','慢慢眨眼','乖乖坐','开心蹦','害羞捂脸',
    '晕乎乎','吃小鱼干','抓蝴蝶','歪头看看','委屈巴巴','得意扬扬','呼噜呼噜',
    '摇尾巴','抖抖毛','伸舌头','蹭蹭你'
  ],
  shopActions: { spin:'转圈圈', backflip:'后空翻', dance:'扭扭舞', sing:'喵喵唱', beg:'讨小鱼干' },

  coat(){
    const breed=Store.getGame().breed||'calico';
    return Catalog.cats[breed]||Catalog.cats.calico;
  },

  // full cat SVG; expression class on the root controls which features show
  svg(){
    const c=this.coat(), g=Store.getGame();
    const outfit=g.outfit ? (Catalog.byId(g.outfit)?.svg||'') : '';
    return `<svg id="catSvg" class="face-normal" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
      <!-- tail -->
      <path class="cat-tail" d="M205 224 q46 -6 44 -48 q-2 -26 -24 -26" fill="none" stroke="${c.patch2}" stroke-width="18" stroke-linecap="round"/>
      <path class="cat-tail" d="M205 224 q46 -6 44 -48 q-2 -26 -24 -26" fill="none" stroke="${c.base}" stroke-width="10" stroke-linecap="round"/>
      <!-- body -->
      <ellipse cx="150" cy="212" rx="66" ry="58" fill="${c.base}" stroke="${c.patch2}" stroke-width="2.5"/>
      <ellipse class="coat-patch" cx="176" cy="200" rx="30" ry="26" fill="${c.patch1}" opacity=".9"/>
      <ellipse cx="126" cy="248" rx="18" ry="10" fill="${c.base}" stroke="${c.patch2}" stroke-width="2"/>
      <ellipse cx="174" cy="248" rx="18" ry="10" fill="${c.base}" stroke="${c.patch2}" stroke-width="2"/>
      <!-- ears -->
      <path d="M96 118 L86 62 L134 92 Z" fill="${c.base}" stroke="${c.patch2}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M204 118 L214 62 L166 92 Z" fill="${c.patch1}" stroke="${c.patch2}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M99 106 L94 76 L120 92 Z" fill="#F3C4BE"/>
      <path d="M201 106 L206 76 L180 92 Z" fill="#F3C4BE"/>
      <!-- head -->
      <ellipse cx="150" cy="140" rx="72" ry="62" fill="${c.base}" stroke="${c.patch2}" stroke-width="2.5"/>
      <path class="head-patch" d="M150 78 q52 0 70 48 q-34 8 -70 -8 Z" fill="${c.patch1}" opacity=".9"/>
      <path class="head-patch2" d="M92 116 q-8 34 18 52 q16 -22 8 -50 Z" fill="${c.patch2}" opacity=".85"/>
      <!-- stripes for tabby -->
      ${g.breed==='tabby'?'<g stroke="#6E5E4E" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M138 86 v18 M150 82 v20 M162 86 v18"/><path d="M84 140 h16 M84 152 h14 M200 140 h16 M202 152 h14"/></g>':''}
      <!-- eyes: open -->
      <g class="eye-open">
        <ellipse cx="122" cy="142" rx="8.5" ry="11" fill="#4A3E38"/>
        <ellipse cx="178" cy="142" rx="8.5" ry="11" fill="#4A3E38"/>
        <circle cx="125" cy="138" r="3" fill="#fff"/><circle cx="181" cy="138" r="3" fill="#fff"/>
      </g>
      <!-- eyes: closed / sleepy -->
      <g class="eye-closed" fill="none" stroke="#4A3E38" stroke-width="3" stroke-linecap="round">
        <path d="M112 142 q10 8 20 0"/><path d="M168 142 q10 8 20 0"/>
      </g>
      <!-- eyes: happy arcs -->
      <g class="eye-happy" fill="none" stroke="#4A3E38" stroke-width="3.2" stroke-linecap="round">
        <path d="M112 146 q10 -12 20 0"/><path d="M168 146 q10 -12 20 0"/>
      </g>
      <!-- eyes: dizzy crosses REPLACE the eyes -->
      <g class="eye-dizzy" fill="none" stroke="#B98078" stroke-width="3.2" stroke-linecap="round">
        <path d="M114 134 l16 16 M130 134 l-16 16"/><path d="M170 134 l16 16 M186 134 l-16 16"/>
      </g>
      <!-- nose & mouth -->
      <path d="M145 158 l10 0 l-5 6 Z" fill="#E8A79E"/>
      <g class="mouth-normal" fill="none" stroke="#6E5A52" stroke-width="2.2" stroke-linecap="round">
        <path d="M150 164 q-8 8 -14 2 M150 164 q8 8 14 2"/>
      </g>
      <g class="mouth-o"><ellipse cx="150" cy="167" rx="5" ry="6" fill="#C98F88"/></g>
      <g class="mouth-smile" fill="none" stroke="#6E5A52" stroke-width="2.2" stroke-linecap="round">
        <path d="M140 165 q10 10 20 0"/>
      </g>
      <!-- blush -->
      <ellipse class="blush" cx="106" cy="158" rx="10" ry="6" fill="#F0B2A8" opacity=".65"/>
      <ellipse class="blush" cx="194" cy="158" rx="10" ry="6" fill="#F0B2A8" opacity=".65"/>
      <!-- whiskers -->
      <g stroke="${c.patch2}" stroke-width="1.6" stroke-linecap="round" opacity=".7">
        <path d="M96 152 l-22 -4 M96 160 l-22 3 M204 152 l22 -4 M204 160 l22 3"/>
      </g>
      <!-- sleep zzz -->
      <g class="zzz" fill="#C9988F" font-weight="bold"><text x="218" y="98" font-size="20">z</text><text x="234" y="78" font-size="14">z</text></g>
      <!-- tongue -->
      <g class="tongue"><path d="M145 168 q5 12 10 0 Z" fill="#E8958E"/></g>
      <!-- fish treat -->
      <g class="fish"><text x="200" y="206" font-size="26">🐟</text></g>
      <!-- outfit overlay -->
      <g class="cat-outfit">${outfit}</g>
    </svg>`;
  },

  mount(holder){
    if(!holder) return;
    holder.innerHTML=`<div class="cat-anim" id="catAnim">${this.svg()}</div>`;
    this.animEl=document.getElementById('catAnim');
    this.idle();
  },

  // set expression by face name
  face(name, ms){
    const s=document.getElementById('catSvg');
    if(!s) return;
    s.setAttribute('class','face-'+name);
    clearTimeout(this.faceTimer);
    if(ms) this.faceTimer=setTimeout(()=>{ const e=document.getElementById('catSvg'); if(e) e.setAttribute('class','face-normal'); },ms);
  },

  pose(t){ if(this.animEl) this.animEl.style.transform=t; },
  moveTo(pct){
    this.x=pct;
    const holder=document.getElementById('catHolder');
    if(holder){ holder.style.left=pct+'%'; holder.style.transition='left 1.4s ease'; }
  },

  idle(){
    clearInterval(this.moveTimer);
    const loop=()=>{
      if(!this.animEl) return;
      const pool=this.pooledActions();
      const a=pool[Math.floor(Math.random()*pool.length)];
      this.play(a);
      this.moveTimer=setTimeout(loop, 8000+Math.random()*7000);
    };
    this.moveTimer=setTimeout(loop, 3500);
  },
  pooledActions(){
    const extra=Object.keys(this.shopActions).filter(k=>(Store.getGame().ownedActions||[]).includes(k));
    return [...this.actions, ...extra.map(k=>this.shopActions[k])];
  },
  stop(){ clearTimeout(this.moveTimer); clearTimeout(this.faceTimer); },

  // play a named action = expression + body motion
  play(name){
    if(!this.animEl) return;
    this.actionName=name;
    const el=this.animEl;
    el.style.transition='transform .5s ease, left 1.2s ease';
    el.style.transform='';
    const faceMap={
      '打哈欠':'closed','蜷着睡':'sleep','眯眼打盹':'sleep','蹭蹭你':'happy',
      '开心蹦':'happy','呼噜呼噜':'happy','得意扬扬':'happy','晕乎乎':'dizzy',
      '害羞捂脸':'happy','委屈巴巴':'closed','伸舌头':'tongue','吃小鱼干':'tongue',
      '讨小鱼干':'tongue','洗洗脸':'closed','舔爪子':'happy'
    };
    this.face(faceMap[name]||'normal', 1800);
    const s=document.getElementById('catSvg');
    if(s) s.classList.toggle('with-fish', ['吃小鱼干','讨小鱼干'].includes(name));
    const motion={
      '伸懒腰':'scale(1.08,0.92) translateY(6px)',
      '打哈欠':'scale(1.05,0.96)',
      '舔爪子':'rotate(-6deg) translateY(-4px)',
      '洗洗脸':'rotate(6deg)',
      '玩毛线球':'translateX(-16px) rotate(-8deg)',
      '追尾巴':'rotate(14deg)',
      '打滚':'rotate(-22deg) translateY(8px)',
      '轻盈一跳':'translateY(-42px) scale(1.04)',
      '蜷着睡':'scale(0.94,0.86) translateY(10px)',
      '眯眼打盹':'scale(0.98,0.94) translateY(6px)',
      '伸出手':'rotate(-8deg) translateX(10px)',
      '慢慢眨眼':'scale(1.02)',
      '乖乖坐':'scale(1,1.02)',
      '开心蹦':'translateY(-28px) rotate(5deg)',
      '害羞捂脸':'scale(0.96) rotate(-5deg)',
      '晕乎乎':'rotate(10deg) translateY(4px)',
      '吃小鱼干':'translateY(-6px) scale(1.04)',
      '抓蝴蝶':'translateY(-34px) rotate(-10deg)',
      '歪头看看':'rotate(12deg)',
      '委屈巴巴':'scale(0.95,0.92) translateY(6px)',
      '得意扬扬':'rotate(-8deg) translateY(-8px)',
      '呼噜呼噜':'scale(1.03,0.97)',
      '摇尾巴':'rotate(4deg)',
      '抖抖毛':'scale(1.05) rotate(-5deg)',
      '伸舌头':'scale(1.02) translateY(-4px)',
      '蹭蹭你':'translateX(-20px) rotate(-8deg)',
      '转圈圈':'rotate(360deg)',
      '后空翻':'rotate(-360deg) translateY(-20px)',
      '扭扭舞':'rotate(10deg) translateY(-14px)',
      '喵喵唱':'scale(1.04) translateY(-10px)',
      '讨小鱼干':'translateY(-12px) rotate(-6deg)'
    };
    // sometimes stroll across the floor
    if(['玩毛线球','追尾巴','蹭蹭你','抓蝴蝶','摇尾巴'].includes(name)){
      this.moveTo(28+Math.random()*44);
    }
    this.pose(motion[name]||'scale(1.02)');
    setTimeout(()=>{ if(this.animEl) this.pose(''); }, 1100);
  }
};
