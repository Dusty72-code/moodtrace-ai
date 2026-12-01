/* A soft round "dango" companion — cute, simple, 24+ smooth actions, tap to switch. */
const Pet = {
  actionTimer: null,
  currentAction: null,
  actions: [],
  holder: null,

  C:{ body:'#F2DCD3', body2:'#EBC9BE', belly:'#FFF6F0', line:'#7A5A52', blush:'#F0AFA6', eye:'#4A3733', ear:'#E8BFB4' },

  svgMarkup(){
    const C=this.C;
    return `
    <svg id="petSvg" viewBox="0 0 300 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bodyGrad" cx="42%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#FFF3EC"/><stop offset="65%" stop-color="${C.body}"/><stop offset="100%" stop-color="${C.body2}"/>
        </radialGradient>
      </defs>
      <ellipse id="shadow" cx="150" cy="272" rx="64" ry="11" fill="rgba(120,90,80,.13)" style="transition:all .6s;"/>

      <g id="petWhole" style="transition:transform .8s cubic-bezier(.34,1.3,.5,1);transform-origin:150px 200px;">
        <!-- tiny ears -->
        <g id="ears" style="transition:transform .5s;transform-origin:150px 110px;">
          <path d="M104 118 Q92 78 128 104 Z" fill="${C.body}" stroke="${C.line}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M196 118 Q208 78 172 104 Z" fill="${C.body}" stroke="${C.line}" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M110 113 Q103 90 124 106 Z" fill="${C.ear}" opacity=".8"/>
          <path d="M190 113 Q197 90 176 106 Z" fill="${C.ear}" opacity=".8"/>
        </g>

        <!-- round body -->
        <g id="body" style="transition:transform .6s cubic-bezier(.34,1.3,.5,1);transform-origin:150px 210px;">
          <circle cx="150" cy="185" r="88" fill="url(#bodyGrad)" stroke="${C.line}" stroke-width="2.5"/>
          <ellipse cx="150" cy="212" rx="46" ry="36" fill="${C.belly}" opacity=".85"/>
          <!-- tiny feet -->
          <g id="footL" style="transition:transform .5s;transform-origin:118px 262px;"><ellipse cx="118" cy="264" rx="18" ry="10" fill="${C.body2}" stroke="${C.line}" stroke-width="2"/></g>
          <g id="footR" style="transition:transform .5s;transform-origin:182px 262px;"><ellipse cx="182" cy="264" rx="18" ry="10" fill="${C.body2}" stroke="${C.line}" stroke-width="2"/></g>
          <!-- tiny hands -->
          <g id="handL" style="transition:transform .5s;transform-origin:70px 190px;"><circle cx="70" cy="192" r="13" fill="${C.body}" stroke="${C.line}" stroke-width="2"/></g>
          <g id="handR" style="transition:transform .5s;transform-origin:230px 190px;"><circle cx="230" cy="192" r="13" fill="${C.body}" stroke="${C.line}" stroke-width="2"/></g>
        </g>

        <!-- face -->
        <g id="face" style="transition:transform .6s;transform-origin:150px 165px;">
          <g id="eyes" style="transition:transform .4s;">
            <g id="eyeL" style="transition:transform .28s, opacity .28s;">
              <ellipse cx="120" cy="168" rx="8" ry="11" fill="${C.eye}"/><circle cx="123" cy="164" r="2.6" fill="#fff" opacity=".95"/>
            </g>
            <g id="eyeR" style="transition:transform .28s, opacity .28s;">
              <ellipse cx="180" cy="168" rx="8" ry="11" fill="${C.eye}"/><circle cx="183" cy="164" r="2.6" fill="#fff" opacity=".95"/>
            </g>
          </g>
          <g id="blush" style="transition:opacity .5s;">
            <ellipse cx="100" cy="186" rx="13" ry="7" fill="${C.blush}" opacity=".55"/>
            <ellipse cx="200" cy="186" rx="13" ry="7" fill="${C.blush}" opacity=".55"/>
          </g>
          <path id="mouth" d="M143 190 Q150 198 157 190" fill="none" stroke="${C.line}" stroke-width="2.6" stroke-linecap="round" style="transition:all .35s;"/>
          <!-- sleepy / dizzy marks, hidden by default -->
          <g id="sleepyZ" opacity="0" style="transition:opacity .5s;" font-family="sans-serif" font-weight="700" fill="${C.line}">
            <text id="z1" x="212" y="120" font-size="20">z</text><text id="z2" x="228" y="100" font-size="14">z</text>
          </g>
          <g id="dizzy" opacity="0" style="transition:opacity .5s;" fill="none" stroke="#E0A94E" stroke-width="2.5" stroke-linecap="round">
            <path d="M96 138 l10 -10 m0 10 l-10 -10"/>
            <path d="M194 138 l10 -10 m0 10 l-10 -10"/>
            <circle cx="150" cy="120" r="9" stroke-dasharray="4 5"/>
          </g>
        </g>
      </g>
    </svg>`;
  },

  el(id){ return document.getElementById(id); },
  set(id,t){ const e=this.el(id); if(e) e.style.transform=t; },
  eyes(mode){
    const l=this.el('eyeL'),r=this.el('eyeR'),m=this.el('mouth'),b=this.el('blush'),s=this.el('sleepyZ'),d=this.el('dizzy');
    const reset=()=>{ if(l)l.style.transform=''; if(r)r.style.transform=''; if(m)m.setAttribute('d','M143 190 Q150 198 157 190'); if(b)b.style.opacity='.55'; if(s)s.style.opacity='0'; if(d)d.style.opacity='0'; };
    reset();
    if(mode==='closed'){ if(l)l.style.transform='scaleY(.08)'; if(r)r.style.transform='scaleY(.08)'; }
    if(mode==='happy'){ if(l)l.style.transform='scaleY(.35) translateY(3px)'; if(r)r.style.transform='scaleY(.35) translateY(3px)'; if(m)m.setAttribute('d','M140 188 Q150 202 160 188'); }
    if(mode==='shy'){ if(l)l.style.transform='scaleY(.5)'; if(r)r.style.transform='scaleY(.5)'; if(b)b.style.opacity='.95'; if(m)m.setAttribute('d','M146 192 q4 -5 8 0'); }
    if(mode==='sleep'){ if(l)l.style.transform='scaleY(.06)'; if(r)r.style.transform='scaleY(.06)'; if(s)s.style.opacity='1'; if(m)m.setAttribute('d','M146 192 q4 4 8 0'); }
    if(mode==='dizzy'){ if(l)l.style.transform='rotate(18deg) scaleY(.3)'; if(r)r.style.transform='rotate(-18deg) scaleY(.3)'; if(d)d.style.opacity='1'; if(m)m.setAttribute('d','M145 194 q5 -6 10 0'); }
    if(mode==='wink'){ if(r)r.style.transform='scaleY(.08)'; if(m)m.setAttribute('d','M143 190 Q150 197 157 190'); }
    if(mode==='surprised'){ if(l)l.style.transform='scale(1.35)'; if(r)r.style.transform='scale(1.35)'; if(m)m.setAttribute('d','M146 192 q4 8 8 0'); }
    if(mode==='smile'){ if(m)m.setAttribute('d','M139 189 Q150 204 161 189'); if(b)b.style.opacity='.8'; }
    return ()=>setTimeout(reset, 1200);
  },
  blinkOnce(){ this.eyes('closed'); setTimeout(()=>this.eyes('smile'),170); },

  allActions(){
    const E=(m)=>this.eyes(m);
    const A=[
      ['眨眼',()=>this.blinkOnce()],
      ['双击眨眼',()=>{E('closed');setTimeout(()=>this.blinkOnce(),280);}],
      ['看看左边',()=>{this.set('eyes','translateX(-10px)');setTimeout(()=>this.set('eyes',''),1500);}],
      ['看看右边',()=>{this.set('eyes','translateX(10px)');setTimeout(()=>this.set('eyes',''),1500);}],
      ['抬头看',()=>{this.set('eyes','translateY(-8px)');setTimeout(()=>this.set('eyes',''),1500);}],
      ['歪头杀',()=>{this.set('face','rotate(-11deg)');E('smile');setTimeout(()=>this.set('face',''),1700);}],
      ['另一边歪头',()=>{this.set('face','rotate(11deg)');E('smile');setTimeout(()=>this.set('face',''),1700);}],
      ['点头',()=>this.runSeq([()=>this.set('face','translateY(7px)'),260,()=>this.set('face',''),260,()=>this.set('face','translateY(5px)'),260,()=>this.set('face','')])],
      ['摇头',()=>this.runSeq([()=>this.set('face','rotate(-9deg)'),240,()=>this.set('face','rotate(9deg)'),240,()=>this.set('face','')])],
      ['开心跳跳',()=>{E('happy');this.runSeq([()=>this.set('petWhole','translateY(-26px)'),260,()=>this.set('petWhole',''),260,()=>this.set('petWhole','translateY(-18px)'),260,()=>this.set('petWhole',''),260,()=>this.set('petWhole','')]);}],
      ['超级蹦跶',()=>{E('happy');this.runSeq([()=>this.set('petWhole','translateY(-34px) scale(1.03,.97)'),280,()=>this.set('petWhole',''),280,()=>this.set('petWhole','translateY(-22px)'),280,()=>this.set('petWhole','')]);}],
      ['转圈圈转晕了',()=>{E('dizzy');this.set('petWhole','rotate(720deg) scale(.95)');setTimeout(()=>{this.set('petWhole','');E('smile');},2200);}],
      ['慢慢转个圈',()=>{E('smile');this.set('petWhole','rotate(360deg)');setTimeout(()=>this.set('petWhole',''),1800);}],
      ['犯困打哈欠',()=>{E('sleep');this.set('body','scale(1.04,.96)');setTimeout(()=>{this.set('body','');E('smile');},2000);}],
      ['睡着了',()=>{E('sleep');this.set('petWhole','rotate(8deg) scale(.98)');setTimeout(()=>{this.set('petWhole','');E('smile');},2600);}],
      ['害羞捂脸',()=>{E('shy');this.set('handL','translate(28px,18px)');this.set('handR','translate(-28px,18px)');setTimeout(()=>{this.set('handL','');this.set('handR','');E('smile');},1900);}],
      ['嘿嘿傻笑',()=>{E('happy');this.runSeq([()=>this.set('body','scale(1.05,.95)'),400,()=>this.set('body','')]);}],
      ['挥挥小手',()=>this.runSeq([()=>this.set('handR','translate(10px,-26px)'),280,()=>this.set('handR','translate(10px,-8px)'),280,()=>this.set('handR','translate(10px,-26px)'),280,()=>this.set('handR','')])],
      ['举起双手',()=>{this.set('handL','translate(-6px,-26px)');this.set('handR','translate(6px,-26px)');E('happy');setTimeout(()=>{this.set('handL','');this.set('handR','');},1600);}],
      ['伸懒腰',()=>{E('closed');this.set('body','scale(1.12,.9) translateY(8px)');this.set('handL','translate(-14px,10px)');this.set('handR','translate(14px,10px)');setTimeout(()=>{this.set('body','');this.set('handL','');this.set('handR','');E('smile');},1800);}],
      ['缩成一团',()=>{E('shy');this.set('petWhole','scale(.86) translateY(12px)');setTimeout(()=>{this.set('petWhole','');E('smile');},1500);}],
      ['左摇右摆',()=>this.runSeq([()=>this.set('petWhole','rotate(-6deg)'),480,()=>this.set('petWhole','rotate(6deg)'),480,()=>this.set('petWhole','')])],
      ['打个滚',()=>{E('closed');this.set('petWhole','rotate(24deg) scale(.96)');setTimeout(()=>{this.set('petWhole','');E('smile');},1600);}],
      ['惊喜一下',()=>{E('surprised');this.runSeq([()=>this.set('petWhole','translateY(-8px) scale(1.04)'),300,()=>this.set('petWhole','')]);}],
      ['眨单眼',()=>{E('wink');setTimeout(()=>E('smile'),1000);}],
      ['抖抖精神',()=>this.runSeq([()=>this.set('body','translateX(-5px)'),130,()=>this.set('body','translateX(5px)'),130,()=>this.set('body','translateX(-4px)'),130,()=>this.set('body','')])],
      ['蹭一蹭',()=>{E('shy');this.set('petWhole','translateX(-10px) rotate(-5deg)');setTimeout(()=>{this.set('petWhole','');E('smile');},1300);}],
      ['晒太阳',()=>{E('closed');this.set('petWhole','scale(1.02) rotate(3deg)');setTimeout(()=>{this.set('petWhole','');E('smile');},2000);}],
    ];
    return A;
  },

  runSeq(steps){ let i=0; const next=()=>{ if(i>=steps.length) return; const v=steps[i++]; if(typeof v==='function'){v();next();} else setTimeout(next,v); }; next(); },
  play(action){ const a=this.actions.find(x=>x[0]===action)||this.actions[Math.floor(Math.random()*this.actions.length)]; this.currentAction=a[0]; try{a[1]();}catch(e){} this.schedule(); },
  schedule(){
    clearTimeout(this.actionTimer);
    this.actionTimer=setTimeout(()=>{
      const pool=this.actions.filter(a=>a[0]!==this.currentAction);
      const a=pool[Math.floor(Math.random()*pool.length)];
      this.currentAction=a[0]; try{a[1]();}catch(e){} this.schedule();
    }, 2200+Math.random()*3000);
  },
  mount(container){
    this.holder=container;
    container.innerHTML=this.svgMarkup();
    this.actions=this.allActions();
    container.onclick=(e)=>{ e.stopPropagation(); this.play(); };
    container.style.cursor='pointer';
    this.schedule();
  },
  stop(){ clearTimeout(this.actionTimer); }
};
