/* Catalog: furniture, decor, toys, outfits and extra cat actions.
   Each item has a small SVG illustration used both in the shop cards and in the room. */
const Catalog = {
  // category: 'furniture' | 'decor' | 'toy' | 'outfit' | 'action'
  items: [
    // ---- starter furniture (owned & placed by default) ----
    { id:'sofa', name:'云朵沙发', en:'Cloud Sofa', cat:'furniture', price:0, x:8, y:10, w:120,
      svg:`<g><rect x="8" y="34" width="84" height="30" rx="12" fill="#E9B8AE" stroke="#C98F85" stroke-width="2"/><rect x="14" y="20" width="72" height="24" rx="10" fill="#F2CCC3" stroke="#C98F85" stroke-width="2"/><rect x="6" y="30" width="14" height="34" rx="7" fill="#E2A99E" stroke="#C98F85" stroke-width="2"/><rect x="80" y="30" width="14" height="34" rx="7" fill="#E2A99E" stroke="#C98F85" stroke-width="2"/><rect x="20" y="62" width="6" height="8" fill="#B98B7E"/><rect x="74" y="62" width="6" height="8" fill="#B98B7E"/></g>` },

    // ---- furniture ----
    { id:'bed', name:'软软猫窝', en:'Cozy Cat Bed', cat:'furniture', price:25, x:14, y:8, w:110,
      svg:`<g><ellipse cx="50" cy="52" rx="42" ry="20" fill="#D9C7E8" stroke="#B29BC8" stroke-width="2"/><ellipse cx="50" cy="48" rx="30" ry="13" fill="#EFE6F7" stroke="#B29BC8" stroke-width="1.5"/><path d="M16 52 q34 -18 68 0" fill="none" stroke="#B29BC8" stroke-width="2"/></g>` },
    { id:'table', name:'小木茶几', en:'Wooden Table', cat:'furniture', price:20, x:64, y:8, w:90,
      svg:`<g><rect x="10" y="28" width="80" height="12" rx="5" fill="#D8B48C" stroke="#B58D66" stroke-width="2"/><rect x="16" y="40" width="6" height="26" fill="#C49B72"/><rect x="78" y="40" width="6" height="26" fill="#C49B72"/><ellipse cx="50" cy="26" rx="10" ry="4" fill="#FFF7EE" stroke="#D8C7B8"/></g>` },
    { id:'shelf', name:'书架', en:'Bookshelf', cat:'furniture', price:40, x:6, y:6, w:80,
      svg:`<g><rect x="14" y="8" width="72" height="66" rx="4" fill="#EBD6BE" stroke="#C4A17C" stroke-width="2"/><line x1="14" y1="30" x2="86" y2="30" stroke="#C4A17C" stroke-width="2"/><line x1="14" y1="52" x2="86" y2="52" stroke="#C4A17C" stroke-width="2"/><rect x="20" y="14" width="8" height="16" fill="#D98C86"/><rect x="30" y="16" width="8" height="14" fill="#8FB8C9"/><rect x="40" y="13" width="8" height="17" fill="#E6C27A"/><rect x="22" y="36" width="8" height="16" fill="#A9C79B"/><rect x="32" y="38" width="8" height="14" fill="#D98C86"/><rect x="60" y="58" width="18" height="12" rx="3" fill="#C8B3D8"/></g>` },
    { id:'carpet', name:'圆圆地毯', en:'Round Rug', cat:'furniture', price:15, x:40, y:2, w:120,
      svg:`<g><ellipse cx="50" cy="48" rx="46" ry="20" fill="#F3DFD8" stroke="#D8B4A8" stroke-width="2"/><ellipse cx="50" cy="48" rx="34" ry="14" fill="none" stroke="#E4C1B5" stroke-width="2" stroke-dasharray="5 4"/><ellipse cx="50" cy="48" rx="20" ry="8" fill="#EAD0C6"/></g>` },
    { id:'cat_tree', name:'猫爬架', en:'Cat Tree', cat:'furniture', price:55, x:80, y:6, w:80,
      svg:`<g><rect x="42" y="40" width="10" height="34" fill="#D8C3A5"/><rect x="20" y="16" width="54" height="10" rx="5" fill="#EAD5BA" stroke="#C4A98A" stroke-width="1.5"/><rect x="24" y="34" width="44" height="9" rx="4" fill="#EAD5BA" stroke="#C4A98A" stroke-width="1.5"/><rect x="28" y="62" width="38" height="8" rx="4" fill="#CFAE8C"/><circle cx="70" cy="44" r="9" fill="#E9B8AE" stroke="#C98F85" stroke-width="1.5"/></g>` },

    // ---- decor ----
    { id:'plant', name:'小盆栽', en:'Potted Plant', cat:'decor', price:12, x:10, y:10, w:60,
      svg:`<g><path d="M40 46 h20 l-3 18 h-14 Z" fill="#D9A27E" stroke="#B88361" stroke-width="1.5"/><path d="M50 46 q-18 -6 -16 -24 q14 4 16 24" fill="#8FBF8A" stroke="#6FA06B" stroke-width="1.5"/><path d="M50 46 q18 -8 16 -26 q-14 4 -16 26" fill="#A3D09C" stroke="#6FA06B" stroke-width="1.5"/><path d="M50 46 q0 -22 2 -32" fill="none" stroke="#6FA06B" stroke-width="2"/></g>` },
    { id:'lamp', name:'暖光落地灯', en:'Floor Lamp', cat:'decor', price:30, x:88, y:8, w:60,
      svg:`<g><line x1="50" y1="34" x2="50" y2="74" stroke="#B29C84" stroke-width="3"/><ellipse cx="50" cy="74" rx="14" ry="4" fill="#B29C84"/><path d="M30 34 l8 -22 h24 l8 22 Z" fill="#FFF0CF" stroke="#D9B87A" stroke-width="2"/><circle cx="50" cy="42" r="14" fill="#FFE7A8" opacity=".35"/></g>` },
    { id:'clock', name:'小猫挂钟', en:'Cat Clock', cat:'decor', price:28, x:40, y:52, w:70,
      svg:`<g><circle cx="50" cy="48" r="28" fill="#FFF8EE" stroke="#C4A98A" stroke-width="4"/><path d="M36 30 L30 18 L44 26 Z M64 30 L70 18 L56 26 Z" fill="#E8A79E"/><line x1="50" y1="48" x2="50" y2="32" stroke="#7A6A5E" stroke-width="2.5"/><line x1="50" y1="48" x2="62" y2="52" stroke="#7A6A5E" stroke-width="2.5"/><circle cx="50" cy="48" r="3" fill="#7A6A5E"/></g>` },
    { id:'photo', name:'相框墙', en:'Photo Frame', cat:'decor', price:18, x:14, y:50, w:60,
      svg:`<g><rect x="16" y="10" width="68" height="52" rx="4" fill="#EAD5BA" stroke="#C4A98A" stroke-width="3"/><rect x="24" y="18" width="52" height="36" fill="#FFF9F2"/><circle cx="50" cy="32" r="8" fill="#F2C7BE"/><path d="M34 50 q16 -14 32 0" fill="#C9D8C4"/></g>` },
    { id:'garland', name:'小彩灯串', en:'String Lights', cat:'decor', price:22, x:26, y:66, w:110,
      svg:`<g><path d="M6 16 q44 26 88 0" fill="none" stroke="#C9B49C" stroke-width="2"/><circle cx="20" cy="23" r="4" fill="#F5C97B"/><circle cx="38" cy="29" r="4" fill="#E9A8A0"/><circle cx="56" cy="31" r="4" fill="#A9CFA8"/><circle cx="74" cy="29" r="4" fill="#F5C97B"/><circle cx="90" cy="23" r="4" fill="#B9C9E8"/></g>` },

    // ---- toys ----
    { id:'yarn', name:'毛线球', en:'Yarn Ball', cat:'toy', price:8, x:60, y:6, w:56,
      svg:`<g><circle cx="50" cy="48" r="20" fill="#E8A79E" stroke="#C9847B" stroke-width="2"/><path d="M34 40 q16 8 32 0 M34 56 q16 -8 32 0 M42 30 q16 18 0 36 M58 30 q-16 18 0 36" fill="none" stroke="#C9847B" stroke-width="1.4"/><path d="M68 58 q10 6 14 14" fill="none" stroke="#C9847B" stroke-width="2"/></g>` },
    { id:'mouse', name:'发条小老鼠', en:'Wind-up Mouse', cat:'toy', price:14, x:70, y:5, w:60,
      svg:`<g><ellipse cx="48" cy="50" rx="22" ry="14" fill="#BFC7D1" stroke="#96A0AC" stroke-width="2"/><circle cx="30" cy="46" r="9" fill="#BFC7D1" stroke="#96A0AC" stroke-width="2"/><circle cx="26" cy="38" r="6" fill="#E8B4B0" stroke="#96A0AC" stroke-width="1.5"/><circle cx="28" cy="45" r="2" fill="#444"/><path d="M68 52 q14 4 12 16" fill="none" stroke="#96A0AC" stroke-width="2"/></g>` },
    { id:'ball', name:'弹力小球', en:'Bouncy Ball', cat:'toy', price:10, x:80, y:5, w:50,
      svg:`<g><circle cx="50" cy="48" r="20" fill="#F3D28A" stroke="#D4AE60" stroke-width="2"/><path d="M32 40 q18 8 36 0 M32 56 q18 -8 36 0" fill="none" stroke="#E29E8E" stroke-width="3"/></g>` },
    { id:'feather', name:'逗猫羽毛', en:'Feather Wand', cat:'toy', price:16, x:66, y:8, w:60,
      svg:`<g><line x1="20" y1="72" x2="62" y2="34" stroke="#C4A98A" stroke-width="3"/><path d="M62 34 q-6 -20 10 -24 q-4 18 -10 24" fill="#E8A79E"/><path d="M62 34 q10 -18 24 -14 q-12 14 -24 14" fill="#A9CFA8"/><path d="M62 34 q16 -6 22 8 q-16 2 -22 -8" fill="#F3D28A"/></g>` },

    // ---- outfits ----
    { id:'bow', name:'蝴蝶结', en:'Ribbon Bow', cat:'outfit', price:10,
      svg:`<g><path d="M50 50 q-26 -18 -30 0 q4 18 30 0 q26 18 30 0 q-4 -18 -30 0Z" fill="#E8A79E" stroke="#C9847B" stroke-width="2"/><circle cx="50" cy="50" r="7" fill="#F2C7BE" stroke="#C9847B" stroke-width="2"/></g>` },
    { id:'scarf', name:'小围巾', en:'Little Scarf', cat:'outfit', price:18,
      svg:`<g><path d="M26 36 q24 18 48 0 l-4 16 q-20 12 -40 0 Z" fill="#9FC1D4" stroke="#7BA0B6" stroke-width="2"/><rect x="58" y="44" width="12" height="26" rx="4" fill="#9FC1D4" stroke="#7BA0B6" stroke-width="2"/></g>` },
    { id:'crown', name:'小皇冠', en:'Tiny Crown', cat:'outfit', price:35,
      svg:`<g><path d="M20 60 l6 -34 l18 18 l14 -26 l14 26 l18 -18 l6 34 Z" fill="#F3D28A" stroke="#D4AE60" stroke-width="2"/><circle cx="70" cy="58" r="4" fill="#E8A79E"/></g>` },
    { id:'glasses', name:'圆框眼镜', en:'Round Glasses', cat:'outfit', price:22,
      svg:`<g><circle cx="32" cy="50" r="14" fill="none" stroke="#7A6A5E" stroke-width="3"/><circle cx="68" cy="50" r="14" fill="none" stroke="#7A6A5E" stroke-width="3"/><path d="M46 50 h8" stroke="#7A6A5E" stroke-width="3"/></g>` },

    // ---- buyable extra actions ----
    { id:'act_spin', name:'转圈圈', en:'Spin Around', cat:'action', price:20, action:'spin',
      svg:`<g><circle cx="50" cy="50" r="30" fill="none" stroke="#C9988F" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M74 30 l6 4 l-6 4" fill="none" stroke="#C9988F" stroke-width="2.5"/><text x="50" y="58" font-size="26" text-anchor="middle">🐱</text></g>` },
    { id:'act_backflip', name:'后空翻', en:'Backflip', cat:'action', price:30, action:'backflip',
      svg:`<g><path d="M24 60 q26 -46 52 0" fill="none" stroke="#C9988F" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M70 24 l6 6 l-8 4" fill="none" stroke="#C9988F" stroke-width="2.5"/><text x="50" y="58" font-size="26" text-anchor="middle">🐈</text></g>` },
    { id:'act_dance', name:'扭扭舞', en:'Happy Dance', cat:'action', price:25, action:'dance',
      svg:`<g><text x="34" y="46" font-size="16">♪</text><text x="66" y="40" font-size="18">♫</text><text x="50" y="64" font-size="30" text-anchor="middle">🐱</text></g>` },
    { id:'act_sing', name:'喵喵唱', en:'Meow Song', cat:'action', price:28, action:'sing',
      svg:`<g><text x="26" y="40" font-size="16">🎵</text><text x="68" y="36" font-size="16">🎶</text><text x="50" y="66" font-size="30" text-anchor="middle">😺</text></g>` },
    { id:'act_beg', name:'讨小鱼干', en:'Beg for Treat', cat:'action', price:22, action:'beg',
      svg:`<g><text x="50" y="60" font-size="30" text-anchor="middle">🐱</text><text x="66" y="34" font-size="18">🐟</text></g>` }
  ],

  cats: {
    calico: { name:'三花猫', en:'Calico', base:'#FFF8F0', patch1:'#E8A882', patch2:'#5A4A44' },
    tabby:  { name:'狸花猫', en:'Tabby',  base:'#E8D9C5', patch1:'#8C7A66', patch2:'#5C4D40' },
    orange: { name:'橘猫',   en:'Orange', base:'#F9DFC0', patch1:'#E5A865', patch2:'#C98A4B' },
    tuxedo: { name:'奶牛猫', en:'Tuxedo', base:'#FFFDF8', patch1:'#4A4544', patch2:'#3A3534' }
  },

  byId(id){ return this.items.find(x=>x.id===id); },
  byCat(c){ return this.items.filter(x=>x.cat===c); },
  thumb(item){ return `<svg viewBox="0 0 100 100" width="100%" height="100%">${item.svg}</svg>`; },
  placeHTML(item, pos){
    const x=pos?pos.x:item.x, y=pos?pos.y:item.y;
    return `<div class="room-item" style="left:${x}%;bottom:${y}%;width:${item.w}px" data-item="${item.id}">
      <svg viewBox="0 0 100 100" width="100%" height="100%" style="pointer-events:none">${item.svg}</svg></div>`;
  }
};
