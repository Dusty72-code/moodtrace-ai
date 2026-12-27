/* Catalog: furniture, decor, toys, outfits and extra cat actions.
   All room pieces share one hand-drawn "sticker" style: cocoa outline, soft cream fills,
   a grounded shadow under floor pieces. `w` is the square box size in px (100×100 viewBox).
   `layer`: 'floor' pieces sit on the floor, 'wall' pieces hang on the wall. */
const SW = `stroke="#6E4E42" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const SHADOW = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#B9997F" opacity=".26" stroke="none"/>`;

const Catalog = {
  // category: 'furniture' | 'decor' | 'toy' | 'outfit' | 'action'
  items: [
    // ---- starter furniture (owned & placed by default) ----
    { id:'sofa', name:'云朵沙发', en:'Cloud Sofa', cat:'furniture', price:0, x:17, y:3.5, w:104, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,91,40,5.5)}
        <rect x="19" y="76" width="9" height="11" rx="3.5" fill="#C9976F"/>
        <rect x="72" y="76" width="9" height="11" rx="3.5" fill="#C9976F"/>
        <path d="M15 66 V41 C15 33 19 29 25 29 C25 21 32 17 39 20 C43 13 56 13 60 20 C67 17 75 21 75 29 C81 29 85 35 85 43 V66 Z" fill="#FBD3CC"/>
        <path d="M26 31 C31 28 36 31 37 36" fill="none" stroke="#F1B4AB" stroke-width="2.4"/>
        <path d="M60 22 C66 23 69 27 70 32" fill="none" stroke="#F1B4AB" stroke-width="2.4"/>
        <path d="M36 42 c-3 -4 -9 -1 -6 4 l6 6 l6 -6 c3 -5 -3 -8 -6 -4 z" fill="#F49A93" stroke="#D97F79" stroke-width="2"/>
        <rect x="13" y="52" width="74" height="17" rx="8.5" fill="#F9C6BE"/>
        <rect x="13" y="66" width="74" height="12" rx="6" fill="#EFA9A0"/>
        <path d="M32 73 H68" stroke="#D98E86" stroke-width="2.4" fill="none"/>
        <rect x="4" y="44" width="19" height="32" rx="9.5" fill="#F7C7BF"/>
        <rect x="77" y="44" width="19" height="32" rx="9.5" fill="#F7C7BF"/>
        <path d="M10 55 q4 -3 8 0" stroke="#F1B4AB" stroke-width="2.2" fill="none"/>
        <g transform="rotate(-8 65 46)"><rect x="55" y="37" width="21" height="19" rx="6.5" fill="#BFE0F0"/>
        <path d="M62 38 V55 M69 38 V55" stroke="#FFFFFF" stroke-width="2.4" fill="none"/></g>
      </g>` },

    // ---- furniture ----
    { id:'bed', name:'软软猫窝', en:'Cozy Cat Bed', cat:'furniture', price:25, x:64.5, y:3.5, w:92, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,90,41,6)}
        <path d="M9 72 V58 C9 46 22 39 50 39 C78 39 91 46 91 58 V72 Z" fill="#CDB9E4"/>
        <path d="M20 70 V60 C20 52 33 47 50 47 C67 47 80 52 80 60 V70 Z" fill="#EDE3F7" stroke="#B7A2D2" stroke-width="2.2"/>
        <path d="M60 51 a7 7 0 1 0 5 11 a5.8 5.8 0 1 1 -5 -11 z" fill="#F7D98A" stroke="#D9B25F" stroke-width="1.8"/>
        <circle cx="42" cy="56" r="1.7" fill="#D9B25F" stroke="none"/><circle cx="70" cy="62" r="1.3" fill="#D9B25F" stroke="none"/>
        <ellipse cx="50" cy="72" rx="41" ry="17" fill="#DCCBEF"/>
        <ellipse cx="50" cy="70" rx="31" ry="11.5" fill="#F8F2FC" stroke="#B7A2D2" stroke-width="2.2"/>
        <path d="M24 74 q8 7 22 8" fill="none" stroke="#E3D5F0" stroke-width="2.4"/>
        <circle cx="51" cy="71" r="2.3" fill="#DDA9CC" stroke="none"/><circle cx="46" cy="67.5" r="1.6" fill="#DDA9CC" stroke="none"/><circle cx="56" cy="67.5" r="1.6" fill="#DDA9CC" stroke="none"/>
      </g>` },
    { id:'table', name:'小木茶几', en:'Wooden Table', cat:'furniture', price:20, x:47, y:4, w:68, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,90,39,5.5)}
        <rect x="19" y="48" width="8" height="40" rx="3" fill="#D9AE82"/>
        <rect x="73" y="48" width="8" height="40" rx="3" fill="#D9AE82"/>
        <rect x="25" y="68" width="50" height="6" rx="3" fill="#C9976F"/>
        <rect x="58" y="18" width="15" height="21" rx="4.5" fill="#FFF8EE"/>
        <path d="M73 23 q8 1 6 6 q-1 4 -6 4" fill="none" stroke="#6E4E42" stroke-width="2.6"/>
        <path d="M62 13 q2 -3 0 -5 M68 13 q2 -3 0 -5" fill="none" stroke="#C9A78C" stroke-width="2.2"/>
        <path d="M65.5 26 c-1.5 -2 -4.5 -.5 -3 2 l3 3 l3 -3 c1.5 -2.5 -1.5 -4 -3 -2 z" fill="#F3A6A0" stroke="none"/>
        <rect x="18" y="29" width="28" height="9" rx="2.5" fill="#A9CFA8"/>
        <rect x="21" y="31.5" width="22" height="4" rx="1.5" fill="#FFF8EE" stroke="none"/>
        <rect x="6" y="38" width="88" height="14" rx="7" fill="#E9C79F"/>
        <path d="M16 45 H50" fill="none" stroke="#F6E0C4" stroke-width="2.6"/>
      </g>` },
    { id:'shelf', name:'书架', en:'Bookshelf', cat:'furniture', price:40, x:0.5, y:4.5, w:56, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,91,36,5)}
        <rect x="12" y="8" width="76" height="82" rx="6" fill="#E7C299"/>
        <rect x="19" y="15" width="62" height="30" fill="#F8E9D4" stroke="#B98764" stroke-width="2.2"/>
        <rect x="19" y="49" width="62" height="33" fill="#F8E9D4" stroke="#B98764" stroke-width="2.2"/>
        <rect x="23" y="22" width="8" height="23" rx="2" fill="#F3A6A0"/>
        <rect x="32" y="26" width="7" height="19" rx="2" fill="#A9CFA8"/>
        <rect x="40" y="20" width="8" height="25" rx="2" fill="#F7D98A"/>
        <rect x="49" y="25" width="7" height="20" rx="2" fill="#B9D9EA"/>
        <path d="M60 44 l4 -20 l7 2 l-4 20 z" fill="#CDBBE3"/>
        <rect x="24" y="62" width="8" height="20" rx="2" fill="#F3A6A0"/>
        <rect x="33" y="58" width="8" height="24" rx="2" fill="#A9CFA8"/>
        <rect x="42" y="64" width="7" height="18" rx="2" fill="#F7D98A"/>
        <path d="M56 70 h18 l-2 12 h-14 z" fill="#E9BF95" stroke="#B98764" stroke-width="2.2"/>
        <path d="M56 70 q9 -7 18 0" fill="none" stroke="#B98764" stroke-width="2.2"/>
        <path d="M20 12 H80" stroke="#F6E0C4" stroke-width="2.4" fill="none"/>
      </g>` },
    { id:'carpet', name:'圆圆地毯', en:'Round Rug', cat:'furniture', price:15, x:22, y:0.5, w:126, layer:'floor',
      svg:`<g ${SW}>
        <ellipse cx="50" cy="72" rx="47" ry="21" fill="#F3B2A8" stroke="#C9847B" stroke-width="2.6"/>
        <ellipse cx="50" cy="72" rx="38" ry="16.5" fill="#FBDAD3" stroke="#E7A9A2" stroke-width="2" stroke-dasharray="1 6"/>
        <ellipse cx="50" cy="72" rx="26" ry="11" fill="#F9C9C0" stroke="#E7A9A2" stroke-width="2"/>
        <path d="M50 66 l2.2 4.4 4.8 .7 -3.5 3.4 .8 4.8 -4.3 -2.3 -4.3 2.3 .8 -4.8 -3.5 -3.4 4.8 -.7 z" fill="#FFF3E4" stroke="#E7A9A2" stroke-width="1.6"/>
      </g>` },
    { id:'cat_tree', name:'猫爬架', en:'Cat Tree', cat:'furniture', price:55, x:86, y:4, w:52, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,91,38,5.5)}
        <rect x="12" y="80" width="76" height="11" rx="5.5" fill="#D9AE82"/>
        <rect x="44" y="34" width="12" height="48" rx="4" fill="#EFD9B8"/>
        <path d="M45 48 l10 -5 M45 56 l10 -5 M45 64 l10 -5 M45 72 l10 -5" stroke="#C9A77F" stroke-width="2" fill="none"/>
        <rect x="12" y="60" width="48" height="10" rx="5" fill="#F6E3C8"/>
        <rect x="16" y="66" width="40" height="4" rx="2" fill="#E2C8A4" stroke="none"/>
        <path d="M38 32 L34 14 L50 23 L66 14 L62 32 Z" fill="#F3A6A0"/>
        <ellipse cx="50" cy="35" rx="25" ry="11.5" fill="#F7C7BF"/>
        <ellipse cx="50" cy="33" rx="17" ry="6.8" fill="#FDEBE8" stroke="#E89A93" stroke-width="2"/>
        <path d="M74 64 V74" stroke="#C9A78C" stroke-width="2.4" fill="none"/>
        <circle cx="74" cy="80" r="6.5" fill="#F7D98A"/>
        <path d="M70 80 h8 M74 76 v8" stroke="#D9B25F" stroke-width="1.8" fill="none"/>
      </g>` },

    // ---- decor ----
    { id:'plant', name:'小盆栽', en:'Potted Plant', cat:'decor', price:12, x:16, y:4, w:46, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,92,27,4.5)}
        <path d="M50 56 Q48 42 36 30" fill="none" stroke="#7CAE84" stroke-width="3"/>
        <path d="M50 56 Q52 40 64 26" fill="none" stroke="#7CAE84" stroke-width="3"/>
        <path d="M50 56 V24" fill="none" stroke="#7CAE84" stroke-width="3"/>
        <path d="M36 30 q-16 -6 -14 -22 q16 4 20 16 q-2 4 -6 6 z" fill="#A9CFA8"/>
        <path d="M64 26 q16 -8 16 -24 q-16 4 -22 16 q2 5 6 8 z" fill="#BFE0BC"/>
        <path d="M50 24 q-12 -10 -6 -20 q12 6 12 14 q-2 4 -6 6 z" fill="#93C297"/>
        <path d="M28 56 h44 l-5 28 q-1 5 -6 5 h-22 q-5 0 -6 -5 z" fill="#E7A98B"/>
        <rect x="24" y="50" width="52" height="11" rx="5.5" fill="#F2BA9E"/>
        <path d="M37 64 q3 7 3 14" fill="none" stroke="#F6C9B3" stroke-width="2.6"/>
        <circle cx="34" cy="24" r="4.4" fill="#F7D98A"/><circle cx="34" cy="24" r="1.7" fill="#E08A7B" stroke="none"/>
      </g>` },
    { id:'lamp', name:'暖光落地灯', en:'Floor Lamp', cat:'decor', price:30, x:0.5, y:3.5, w:36, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,90,30,5)}
        <circle cx="50" cy="44" r="27" fill="#FFE7A8" opacity=".38" stroke="none"/>
        <ellipse cx="50" cy="86" rx="18" ry="5.5" fill="#D9AE82"/>
        <rect x="47" y="38" width="6" height="46" rx="3" fill="#C9976F"/>
        <path d="M24 38 L34 12 Q50 6 66 12 L76 38 Q50 46 24 38 Z" fill="#FFE7B0"/>
        <path d="M30 26 q20 7 40 0" fill="none" stroke="#F1C97F" stroke-width="2.4"/>
        <circle cx="50" cy="42" r="4.5" fill="#FFF3C4"/><circle cx="50" cy="42" r="2.2" fill="#F7D98A" stroke="none"/>
      </g>` },
    { id:'clock', name:'小猫挂钟', en:'Cat Clock', cat:'decor', price:28, x:17, y:44, w:52, layer:'wall',
      svg:`<g ${SW}>
        <path d="M26 30 L19 10 L40 22 Z" fill="#F7C7BF"/>
        <path d="M74 30 L81 10 L60 22 Z" fill="#F7C7BF"/>
        <circle cx="50" cy="58" r="35" fill="#F6E3C8"/>
        <circle cx="50" cy="58" r="28" fill="#FFFBF4"/>
        <g stroke="#C9A78C" stroke-width="2.4" fill="none"><path d="M50 34 v4 M50 82 v-4 M26 58 h4 M74 58 h-4"/></g>
        <path d="M50 58 V42" stroke="#6E4E42" stroke-width="3.2" fill="none"/>
        <path d="M50 58 L62 63" stroke="#6E4E42" stroke-width="3.2" fill="none"/>
        <circle cx="50" cy="58" r="3.6" fill="#E08A7B" stroke="none"/>
        <path d="M45 65 L50 68 L55 65" fill="none" stroke="#D98E86" stroke-width="2.2"/>
        <ellipse cx="33" cy="64" rx="4.2" ry="2.5" fill="#F7B7AE" stroke="none" opacity=".9"/>
        <ellipse cx="67" cy="64" rx="4.2" ry="2.5" fill="#F7B7AE" stroke="none" opacity=".9"/>
      </g>` },
    { id:'photo', name:'相框墙', en:'Photo Frame', cat:'decor', price:18, x:67, y:45, w:60, layer:'wall',
      svg:`<g ${SW}>
        <path d="M50 7 L31 17 M50 7 L69 17" stroke="#C9A78C" stroke-width="2.4" fill="none"/>
        <circle cx="50" cy="7" r="3" fill="#D9AE82"/>
        <rect x="12" y="17" width="76" height="73" rx="7" fill="#E9C79F"/>
        <rect x="20" y="25" width="60" height="57" rx="3" fill="#FFF9F2" stroke="#D9BE9E" stroke-width="2.2"/>
        <circle cx="66" cy="38" r="6.5" fill="#F7D98A" stroke="none"/>
        <path d="M22 68 q16 -15 30 -3 q14 -10 26 2 v13 h-56 z" fill="#BFE0BC" stroke="none"/>
        <path d="M39 66 q-4 -16 6 -17 q1 -8 8 -4 q7 -1 8 6 q7 2 4 15 z" fill="#F3A6A0" stroke="#6E4E42" stroke-width="2.2"/>
        <circle cx="49" cy="58" r="1.7" fill="#4A3833" stroke="none"/><circle cx="58" cy="58" r="1.7" fill="#4A3833" stroke="none"/>
        <path d="M50 15 c-2 -4 -8 -2 -6 3 l6 6 l6 -6 c2 -5 -4 -7 -6 -3 z" fill="#F49A93" stroke="#D97F79" stroke-width="2"/>
      </g>` },
    { id:'garland', name:'小彩灯串', en:'String Lights', cat:'decor', price:22, x:30, y:54, w:124, layer:'wall',
      svg:`<g ${SW}>
        <path d="M4 14 Q50 44 96 14" fill="none" stroke="#C9A78C" stroke-width="2.8"/>
        <g stroke="none">
          <circle cx="15" cy="22" r="9" fill="#F7D98A" opacity=".3"/><circle cx="30" cy="28" r="9" fill="#F3A6A0" opacity=".3"/><circle cx="44.5" cy="31" r="9" fill="#A9CFA8" opacity=".3"/><circle cx="55.5" cy="31" r="9" fill="#B9D9EA" opacity=".3"/><circle cx="70" cy="28" r="9" fill="#CDBBE3" opacity=".3"/><circle cx="85" cy="22" r="9" fill="#F5B77A" opacity=".3"/>
        </g>
        <g stroke-width="2">
          <rect x="12.5" y="15" width="5" height="4" rx="1.5" fill="#C9A78C"/><path d="M15 19 q-6 6 0 13 q6 -7 0 -13 z" fill="#F7D98A"/>
          <rect x="27.5" y="21" width="5" height="4" rx="1.5" fill="#C9A78C"/><path d="M30 25 q-6 6 0 13 q6 -7 0 -13 z" fill="#F3A6A0"/>
          <rect x="42" y="24" width="5" height="4" rx="1.5" fill="#C9A78C"/><path d="M44.5 28 q-6 6 0 13 q6 -7 0 -13 z" fill="#A9CFA8"/>
          <rect x="53" y="24" width="5" height="4" rx="1.5" fill="#C9A78C"/><path d="M55.5 28 q-6 6 0 13 q6 -7 0 -13 z" fill="#B9D9EA"/>
          <rect x="67.5" y="21" width="5" height="4" rx="1.5" fill="#C9A78C"/><path d="M70 25 q-6 6 0 13 q6 -7 0 -13 z" fill="#CDBBE3"/>
          <rect x="82.5" y="15" width="5" height="4" rx="1.5" fill="#C9A78C"/><path d="M85 19 q-6 6 0 13 q6 -7 0 -13 z" fill="#F5B77A"/>
        </g>
      </g>` },

    // ---- toys ----
    { id:'yarn', name:'毛线球', en:'Yarn Ball', cat:'toy', price:8, x:50, y:5, w:42, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(48,91,27,4.5)}
        <path d="M70 68 q16 8 10 18 q-4 6 -12 4" fill="none" stroke="#D9817C" stroke-width="3.2"/>
        <circle cx="48" cy="54" r="27" fill="#F4A9A2"/>
        <path d="M26 46 Q48 62 71 48" fill="none" stroke="#DB837D" stroke-width="2.6"/>
        <path d="M27 62 Q48 74 70 60" fill="none" stroke="#DB837D" stroke-width="2.6"/>
        <path d="M36 30 Q40 58 62 76" fill="none" stroke="#DB837D" stroke-width="2.6"/>
        <path d="M60 28 Q28 44 30 66" fill="none" stroke="#DB837D" stroke-width="2.6"/>
        <path d="M32 41 q4 -7 11 -9" fill="none" stroke="#FFD9D4" stroke-width="3"/>
      </g>` },
    { id:'mouse', name:'发条小老鼠', en:'Wind-up Mouse', cat:'toy', price:14, x:64, y:5, w:46, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(48,91,33,4.5)}
        <path d="M72 64 q16 4 12 18 q-2 6 -10 4" fill="none" stroke="#D98E86" stroke-width="3.2"/>
        <ellipse cx="48" cy="62" rx="28" ry="20" fill="#C7D6E2"/>
        <circle cx="26" cy="36" r="9" fill="#F7C7BF"/><circle cx="26" cy="36" r="4.5" fill="#FBE2DC" stroke="none"/>
        <circle cx="44" cy="33" r="9" fill="#C7D6E2"/><circle cx="44" cy="33" r="4.5" fill="#EDD9D2" stroke="none"/>
        <circle cx="32" cy="50" r="15" fill="#C7D6E2"/>
        <ellipse cx="50" cy="70" rx="16" ry="10" fill="#E8EEF3" stroke="none"/>
        <ellipse cx="34" cy="82" rx="7" ry="4" fill="#F7C7BF"/>
        <ellipse cx="60" cy="82" rx="7" ry="4" fill="#F7C7BF"/>
        <path d="M56 42 v-10" stroke="#D9AE82" stroke-width="3.4" fill="none"/>
        <circle cx="50" cy="28" r="6" fill="none" stroke="#E0B75E" stroke-width="3"/>
        <circle cx="62" cy="28" r="6" fill="none" stroke="#E0B75E" stroke-width="3"/>
        <circle cx="29" cy="48" r="2.4" fill="#4A3833" stroke="none"/>
        <circle cx="19" cy="54" r="2.8" fill="#F3A6A0" stroke="none"/>
        <path d="M18 52 q-8 -2 -10 2 M18 57 q-8 2 -10 6" fill="none" stroke="#8FA3B5" stroke-width="1.8"/>
      </g>` },
    { id:'ball', name:'弹力小球', en:'Bouncy Ball', cat:'toy', price:10, x:78, y:5, w:36, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,91,24,4.5)}
        <circle cx="50" cy="60" r="27" fill="#F7D98A"/>
        <path d="M25 52 Q50 66 75 52" fill="none" stroke="#F3A6A0" stroke-width="4.5"/>
        <path d="M26 70 Q50 82 74 70" fill="none" stroke="#B9D9EA" stroke-width="4.5"/>
        <path d="M35 38 q7 -6 15 -6" fill="none" stroke="#FFF6DF" stroke-width="3.4"/>
      </g>` },
    { id:'feather', name:'逗猫羽毛', en:'Feather Wand', cat:'toy', price:16, x:36, y:5, w:46, layer:'floor',
      svg:`<g ${SW}>
        ${SHADOW(50,92,26,4.5)}
        <path d="M16 88 L58 44" stroke="#C9A78C" stroke-width="4.2" fill="none"/>
        <path d="M60 44 Q50 26 60 8 Q76 22 68 40 Z" fill="#F7C7BF"/>
        <path d="M62 38 Q74 22 90 24 Q82 42 66 46 Z" fill="#A9CFA8"/>
        <path d="M58 48 Q72 48 84 60 Q66 66 58 54 Z" fill="#F7D98A"/>
        <path d="M60 40 Q60 24 60 12 M64 42 Q78 30 88 26 M60 52 Q70 54 82 60" fill="none" stroke="#C9847B" stroke-width="1.8"/>
        <circle cx="56" cy="48" r="5" fill="#F7D98A"/>
        <path d="M52 48 h8" stroke="#D9B25F" stroke-width="1.8" fill="none"/>
      </g>` },

    // ---- outfits ----
    { id:'bow', name:'蝴蝶结', en:'Ribbon Bow', cat:'outfit', price:10,
      svg:`<g ${SW}><path d="M50 50 Q22 24 12 42 Q10 62 50 54 Z" fill="#F7A7A1"/><path d="M50 50 Q78 24 88 42 Q90 62 50 54 Z" fill="#F7A7A1"/><circle cx="50" cy="51" r="9" fill="#FBD3CC"/><path d="M40 57 q10 4 20 0" fill="none" stroke="#D97F79" stroke-width="2"/></g>` },
    { id:'scarf', name:'小围巾', en:'Little Scarf', cat:'outfit', price:18,
      svg:`<g ${SW}><path d="M14 40 Q50 70 86 40 L82 56 Q50 84 18 56 Z" fill="#9FC1D4"/><path d="M60 60 l16 -2 l4 30 l-14 3 z" fill="#9FC1D4"/><path d="M64 70 l12 -1 M65 78 l12 -1" stroke="#E8F3F8" stroke-width="2.4" fill="none"/></g>` },
    { id:'crown', name:'小皇冠', en:'Tiny Crown', cat:'outfit', price:35,
      svg:`<g ${SW}><path d="M14 74 L22 28 L40 48 L50 18 L60 48 L78 28 L86 74 Z" fill="#F7D98A"/><path d="M14 74 H86" fill="none"/><circle cx="50" cy="64" r="5" fill="#F3A6A0" stroke-width="2.2"/><circle cx="28" cy="66" r="4" fill="#B9D9EA" stroke-width="2.2"/><circle cx="72" cy="66" r="4" fill="#A9CFA8" stroke-width="2.2"/></g>` },
    { id:'glasses', name:'圆框眼镜', en:'Round Glasses', cat:'outfit', price:22,
      svg:`<g ${SW}><path d="M12 46 L22 50 M88 46 L78 50" fill="none"/><circle cx="30" cy="52" r="18" fill="#FFFFFF" fill-opacity=".5"/><circle cx="70" cy="52" r="18" fill="#FFFFFF" fill-opacity=".5"/><path d="M48 50 q2 -4 4 0" fill="none"/><path d="M22 46 q7 -5 14 -2 M62 46 q7 -5 14 -2" fill="none" stroke="#FFFFFF" stroke-width="2.8"/></g>` },

    // ---- buyable extra actions ----
    { id:'act_spin', name:'转圈圈', en:'Spin Around', cat:'action', price:20, action:'spin',
      svg:`<g><circle cx="50" cy="52" r="30" fill="#FDF1EC" stroke="#C9988F" stroke-width="2.5" stroke-dasharray="6 5"/><path d="M74 30 l6 4 l-6 4" fill="none" stroke="#C9988F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="50" y="62" font-size="28" text-anchor="middle">🐱</text></g>` },
    { id:'act_backflip', name:'后空翻', en:'Backflip', cat:'action', price:30, action:'backflip',
      svg:`<g><path d="M24 62 q26 -48 52 0" fill="none" stroke="#C9988F" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M70 24 l6 6 l-8 4" fill="none" stroke="#C9988F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="50" y="64" font-size="28" text-anchor="middle">🐈</text></g>` },
    { id:'act_dance', name:'扭扭舞', en:'Happy Dance', cat:'action', price:25, action:'dance',
      svg:`<g><text x="24" y="42" font-size="18" fill="#C9988F">♪</text><text x="68" y="34" font-size="20" fill="#C9988F">♫</text><text x="50" y="68" font-size="30" text-anchor="middle">🐱</text></g>` },
    { id:'act_sing', name:'喵喵唱', en:'Meow Song', cat:'action', price:28, action:'sing',
      svg:`<g><text x="18" y="38" font-size="16" fill="#C9988F">🎵</text><text x="70" y="34" font-size="16" fill="#C9988F">🎶</text><text x="50" y="68" font-size="30" text-anchor="middle">😺</text></g>` },
    { id:'act_beg', name:'讨小鱼干', en:'Beg for Treat', cat:'action', price:22, action:'beg',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">🐱</text><text x="70" y="34" font-size="18">🐟</text></g>` }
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
    return `<div class="room-item ${item.layer||'floor'}" style="left:${x}%;bottom:${y}%;width:${item.w}px;height:${item.w}px" data-item="${item.id}">
      <svg viewBox="0 0 100 100" width="100%" height="100%" style="pointer-events:none;overflow:visible">${item.svg}</svg></div>`;
  }
};