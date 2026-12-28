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
        ${SHADOW(50,92,42,6)}
        <path d="M12 60 Q8 24 24 16 Q36 32 41 46 Z" fill="#F7C7BF"/>
        <path d="M88 60 Q92 24 76 16 Q64 32 59 46 Z" fill="#F7C7BF"/>
        <path d="M17 54 Q15 31 24 25 Q31 37 35 48 Z" fill="#FBDDD7"/>
        <path d="M83 54 Q85 31 76 25 Q69 37 65 48 Z" fill="#FBDDD7"/>
        <path d="M10 52 Q10 42 50 42 Q90 42 90 52 L88 76 Q86 92 50 92 Q14 92 12 76 Z" fill="#F5DDBB"/>
        <ellipse cx="50" cy="50" rx="42" ry="14" fill="#EBCB9F"/>
        <ellipse cx="50" cy="48" rx="36" ry="10.5" fill="#FFF3E4"/>
        <ellipse cx="50" cy="51" rx="29" ry="8.5" fill="#FBDAD3" stroke="#F0B9B2" stroke-width="2"/>
        <ellipse cx="50" cy="53" rx="5.2" ry="4" fill="#F3A6A0"/>
        <circle cx="42" cy="49.5" r="2" fill="#F3A6A0"/><circle cx="58" cy="49.5" r="2" fill="#F3A6A0"/>
        <circle cx="46.5" cy="46.5" r="1.7" fill="#F3A6A0"/><circle cx="53.5" cy="46.5" r="1.7" fill="#F3A6A0"/>
        <path d="M16 62 Q26 69 38 71 M84 62 Q74 69 62 71 M22 76 Q32 81 44 82 M78 76 Q68 81 56 82 M34 88 Q50 91 66 88" stroke="#E0B98A" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M78 30 q8 -8 12 0 q-8 8 -12 0 z" fill="#BFE0F0"/>
        <circle cx="79" cy="30" r="1.2" fill="#6E8FA3" stroke="none"/>
        <circle cx="22" cy="34" r="2" fill="#F7D98A" stroke="none"/><circle cx="80" cy="46" r="1.6" fill="#F7D98A" stroke="none"/>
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
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">🐱</text><text x="70" y="34" font-size="18">🐟</text></g>` },

    // ================= 扩充物品：每个分类 ≥20 =================
    // ---- more furniture ----
    { id:'wardrobe', name:'奶油衣柜', en:'Cream Wardrobe', cat:'furniture', price:60, x:2, y:4, w:64, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,92,34,5)}<rect x="16" y="16" width="68" height="74" rx="7" fill="#F3DFC8"/><path d="M50 18 V88" stroke="#C9A78C" stroke-width="2.6" fill="none"/><circle cx="44" cy="54" r="3" fill="#E0B75E"/><circle cx="56" cy="54" r="3" fill="#E0B75E"/><path d="M22 22 q14 4 24 0 M54 22 q14 4 24 0" stroke="#F9EEE0" stroke-width="2.4" fill="none"/><rect x="20" y="86" width="8" height="6" rx="2" fill="#C9976F"/><rect x="72" y="86" width="8" height="6" rx="2" fill="#C9976F"/></g>` },
    { id:'armchair', name:'单人沙发椅', en:'Armchair', cat:'furniture', price:35, x:68, y:4, w:66, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,36,5.5)}<rect x="20" y="74" width="8" height="12" rx="3" fill="#C9976F"/><rect x="72" y="74" width="8" height="12" rx="3" fill="#C9976F"/><path d="M22 74 V40 C22 26 34 18 50 18 C66 18 78 26 78 40 V74 Z" fill="#BFE0D0"/><rect x="18" y="54" width="64" height="22" rx="10" fill="#A9D6C2"/><rect x="8" y="46" width="16" height="30" rx="8" fill="#B7DEC9"/><rect x="76" y="46" width="16" height="30" rx="8" fill="#B7DEC9"/><path d="M40 44 h20" stroke="#8CC3AB" stroke-width="2.4" fill="none"/></g>` },
    { id:'cabinet', name:'小斗柜', en:'Drawer Cabinet', cat:'furniture', price:40, x:1, y:4.5, w:58, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,35,5)}<rect x="14" y="26" width="72" height="64" rx="6" fill="#EFCFA8"/><rect x="20" y="32" width="60" height="16" rx="4" fill="#F9E4C6" stroke="#C9A78C" stroke-width="2"/><rect x="20" y="52" width="60" height="16" rx="4" fill="#F9E4C6" stroke="#C9A78C" stroke-width="2"/><rect x="20" y="72" width="60" height="14" rx="4" fill="#F9E4C6" stroke="#C9A78C" stroke-width="2"/><circle cx="50" cy="40" r="2.6" fill="#E0B75E"/><circle cx="50" cy="60" r="2.6" fill="#E0B75E"/><circle cx="50" cy="79" r="2.6" fill="#E0B75E"/><rect x="18" y="88" width="8" height="5" rx="2" fill="#C9976F"/><rect x="74" y="88" width="8" height="5" rx="2" fill="#C9976F"/></g>` },
    { id:'chair', name:'小木椅', en:'Little Chair', cat:'furniture', price:18, x:42, y:4, w:48, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,28,4.5)}<rect x="26" y="20" width="48" height="40" rx="8" fill="#E9C79F"/><path d="M38 26 V52 M50 26 V52 M62 26 V52" stroke="#D3A97E" stroke-width="2.4" fill="none"/><rect x="18" y="56" width="64" height="12" rx="6" fill="#F3D9B5"/><rect x="24" y="68" width="8" height="22" rx="3" fill="#C9976F"/><rect x="68" y="68" width="8" height="22" rx="3" fill="#C9976F"/></g>` },
    { id:'stool', name:'圆凳', en:'Round Stool', cat:'furniture', price:14, x:40, y:3, w:40, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,90,29,4.5)}<path d="M30 56 L24 86 M70 56 L76 86 M50 60 V86" stroke="#C9976F" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="50" cy="50" rx="32" ry="15" fill="#F7C7BF"/><ellipse cx="50" cy="46" rx="30" ry="14" fill="#FBDAD3"/></g>` },
    { id:'desk', name:'小书桌', en:'Study Desk', cat:'furniture', price:45, x:34, y:4, w:74, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,40,5)}<rect x="10" y="46" width="80" height="10" rx="4" fill="#E9C79F"/><rect x="16" y="56" width="8" height="32" rx="3" fill="#C9976F"/><rect x="76" y="56" width="8" height="32" rx="3" fill="#C9976F"/><rect x="52" y="56" width="26" height="22" rx="4" fill="#F3D9B5"/><circle cx="65" cy="67" r="2.6" fill="#E0B75E"/><path d="M22 46 V30 q0 -6 6 -6 h14 q6 0 6 6 V46" fill="#BFE0F0"/><rect x="22" y="26" width="12" height="16" rx="2" fill="#F7D98A"/><rect x="30" y="6" width="8" height="20" rx="2" fill="#F3A6A0"/></g>` },
    { id:'cushion', name:'蒲团坐垫', en:'Floor Cushion', cat:'furniture', price:12, x:30, y:1, w:56, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,84,38,6)}<ellipse cx="50" cy="68" rx="40" ry="18" fill="#F3D9B5"/><ellipse cx="50" cy="61" rx="40" ry="18" fill="#FBEBD2"/><path d="M50 48 v20 M42 54 q8 4 8 10 M58 54 q-8 4 -8 10" stroke="#E0B77F" stroke-width="2.2" fill="none"/><circle cx="50" cy="61" r="3.4" fill="#F3A6A0"/></g>` },
    { id:'mirror', name:'落地镜', en:'Floor Mirror', cat:'furniture', price:32, x:88, y:4, w:40, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,26,4.5)}<ellipse cx="50" cy="48" rx="26" ry="36" fill="#E9C79F"/><ellipse cx="50" cy="48" rx="19" ry="29" fill="#D9EEF5"/><path d="M40 30 q-4 10 -2 22" stroke="#FFFFFF" stroke-width="3" fill="none"/><path d="M50 84 V92" stroke="#C9976F" stroke-width="5" stroke-linecap="round"/></g>` },
    { id:'screen', name:'花朵屏风', en:'Flower Screen', cat:'furniture', price:50, x:74, y:4, w:60, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,34,5)}<path d="M18 88 V30 L36 20 L54 30 L72 20 L82 30 V88 Z" fill="#F6E3C8"/><path d="M36 24 V88 M54 30 V88 M72 24 V88" stroke="#C9A78C" stroke-width="2.2" fill="none"/><circle cx="27" cy="48" r="5" fill="#F3A6A0"/><circle cx="45" cy="54" r="5" fill="#F7D98A"/><circle cx="63" cy="46" r="5" fill="#A9CFA8"/></g>` },
    { id:'cat_house', name:'纸箱猫屋', en:'Cardboard House', cat:'furniture', price:26, x:86, y:4, w:54, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,32,5)}<path d="M14 86 V46 L50 16 L86 46 V86 Z" fill="#E7C299"/><path d="M14 46 H86" stroke="#C9976F" stroke-width="2.4" fill="none"/><path d="M32 86 V58 q0 -18 18 -18 q18 0 18 18 V86 Z" fill="#8C6B54"/><circle cx="50" cy="50" r="3" fill="#FFF3E4" stroke="none"/><path d="M64 16 v14" stroke="#C9976F" stroke-width="2.4" fill="none"/></g>` },
    { id:'hammock', name:'小吊床', en:'Cat Hammock', cat:'furniture', price:42, x:70, y:2, w:76, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,38,5)}<path d="M10 20 V86 M90 20 V86" stroke="#C9976F" stroke-width="5" stroke-linecap="round"/><path d="M12 28 Q50 92 88 28" fill="none" stroke="#D9AE82" stroke-width="4"/><path d="M14 30 Q50 84 86 30 Z" fill="#BFE0F0"/><path d="M24 42 Q50 72 76 42" fill="none" stroke="#8FBAD9" stroke-width="2.4"/></g>` },
    { id:'toychest', name:'玩具箱', en:'Toy Chest', cat:'furniture', price:24, x:8, y:4, w:48, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,30,5)}<rect x="16" y="34" width="68" height="54" rx="8" fill="#F7D98A"/><rect x="12" y="24" width="76" height="18" rx="8" fill="#FBE7A9"/><circle cx="50" cy="24" r="5" fill="#F3A6A0"/><path d="M32 66 h36" stroke="#E0B75E" stroke-width="2.6" fill="none"/><circle cx="50" cy="34" r="22" fill="#A9CFA8" stroke="none" opacity=".55"/></g>` },
    { id:'piano', name:'小钢琴', en:'Toy Piano', cat:'furniture', price:80, x:10, y:4, w:72, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,38,5)}<rect x="12" y="56" width="76" height="34" rx="6" fill="#5C4A44"/><rect x="16" y="20" width="68" height="40" rx="6" fill="#6E5852"/><rect x="22" y="26" width="56" height="24" rx="3" fill="#3E322E"/><g stroke="none"><rect x="18" y="62" width="64" height="12" rx="2" fill="#FFFDF8"/><rect x="28" y="62" width="5" height="8" fill="#3E322E"/><rect x="40" y="62" width="5" height="8" fill="#3E322E"/><rect x="52" y="62" width="5" height="8" fill="#3E322E"/><rect x="64" y="62" width="5" height="8" fill="#3E322E"/></g><circle cx="30" cy="38" r="5" fill="#F3A6A0"/><path d="M62 32 q6 6 0 12" stroke="#F7D98A" stroke-width="2.4" fill="none"/></g>` },
    { id:'side_table', name:'床头小柜', en:'Nightstand', cat:'furniture', price:22, x:26, y:4, w:42, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,27,4.5)}<rect x="20" y="34" width="60" height="54" rx="6" fill="#F3DFC8"/><rect x="26" y="42" width="48" height="16" rx="4" fill="#FBEEDC" stroke="#C9A78C" stroke-width="2"/><circle cx="50" cy="50" r="2.6" fill="#E0B75E"/><rect x="26" y="64" width="48" height="18" rx="4" fill="#FBEEDC" stroke="#C9A78C" stroke-width="2"/><ellipse cx="50" cy="32" rx="30" ry="7" fill="#E9C79F"/><circle cx="62" cy="24" r="6" fill="#FFE7A8"/><rect x="60" y="26" width="4" height="8" rx="2" fill="#C9976F"/></g>` },
    { id:'rug_star', name:'星星地毯', en:'Star Rug', cat:'furniture', price:16, x:54, y:0.5, w:112, layer:'floor',
      svg:`<g ${SW}><ellipse cx="50" cy="70" rx="46" ry="22" fill="#BFE0F0" stroke="#8FBAD9" stroke-width="2.6"/><ellipse cx="50" cy="70" rx="34" ry="16" fill="#E3F2F8" stroke="#8FBAD9" stroke-width="2" stroke-dasharray="1 6"/><path d="M50 58 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1 z" fill="#F7D98A" stroke="#D9B25F" stroke-width="1.8"/></g>` },

    // ---- more decor ----
    { id:'painting', name:'小猫挂画', en:'Cat Painting', cat:'decor', price:20, x:46, y:50, w:56, layer:'wall',
      svg:`<g ${SW}><rect x="10" y="16" width="80" height="66" rx="6" fill="#E9C79F"/><rect x="18" y="24" width="64" height="50" rx="3" fill="#FDF3E7"/><circle cx="52" cy="52" r="16" fill="#F7C7BF" stroke="#6E4E42" stroke-width="2.2"/><path d="M38 42 L34 28 L48 38 Z M66 42 L70 28 L56 38 Z" fill="#F7C7BF" stroke="#6E4E42" stroke-width="2.2"/><circle cx="46" cy="50" r="1.8" fill="#4A3833" stroke="none"/><circle cx="58" cy="50" r="1.8" fill="#4A3833" stroke="none"/></g>` },
    { id:'wall_mirror', name:'椭圆壁镜', en:'Wall Mirror', cat:'decor', price:24, x:84, y:54, w:44, layer:'wall',
      svg:`<g ${SW}><ellipse cx="50" cy="52" rx="30" ry="40" fill="#F7D98A"/><ellipse cx="50" cy="52" rx="22" ry="32" fill="#DDF2FA"/><path d="M40 34 q-4 10 -2 20" stroke="#FFFFFF" stroke-width="3" fill="none"/><circle cx="50" cy="8" r="3.4" fill="#D9AE82"/></g>` },
    { id:'vase', name:'花瓶', en:'Flower Vase', cat:'decor', price:16, x:28, y:4, w:38, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,22,4)}<path d="M38 56 q-12 6 -6 24 q2 10 18 10 q16 0 18 -10 q6 -18 -6 -24 z" fill="#BFE0F0"/><rect x="36" y="50" width="28" height="10" rx="4" fill="#A9D3E6"/><path d="M50 50 V22 M50 34 q10 -8 16 -16 M50 30 q-10 -8 -14 -18" fill="none" stroke="#7CAE84" stroke-width="2.8"/><circle cx="66" cy="16" r="8" fill="#F3A6A0"/><circle cx="66" cy="16" r="3" fill="#F7D98A" stroke="none"/><circle cx="36" cy="12" r="7" fill="#F7D98A"/><circle cx="36" cy="12" r="2.6" fill="#F3A6A0" stroke="none"/><circle cx="50" cy="18" r="7" fill="#CDBBE3"/></g>` },
    { id:'candle', name:'香薰蜡烛', en:'Scented Candle', cat:'decor', price:14, x:38, y:4, w:32, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,92,20,4)}<ellipse cx="50" cy="80" rx="22" ry="8" fill="#F3D9B5"/><rect x="34" y="50" width="32" height="30" rx="8" fill="#FFF3E4"/><path d="M34 58 h32" stroke="#E9C79F" stroke-width="2.2" fill="none"/><path d="M50 50 v-8" stroke="#6E4E42" stroke-width="2.4"/><path d="M50 26 q10 10 0 18 q-10 -8 0 -18 z" fill="#FFD36E"/><circle cx="50" cy="38" r="2.6" fill="#FFF3C4" stroke="none"/></g>` },
    { id:'pillow', name:'抱枕', en:'Throw Pillow', cat:'decor', price:10, x:52, y:3, w:40, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,88,28,4.5)}<path d="M16 32 Q50 22 84 32 Q94 60 84 82 Q50 92 16 82 Q6 60 16 32 Z" fill="#F7C7BF"/><path d="M28 52 q10 -8 20 0 q10 8 20 0" stroke="#E89A93" stroke-width="2.6" fill="none"/><circle cx="50" cy="56" r="4" fill="#FFF3E4" stroke="#D97F79" stroke-width="2"/></g>` },
    { id:'curtain', name:'蕾丝窗帘', en:'Lace Curtain', cat:'decor', price:26, x:62, y:42, w:78, layer:'wall',
      svg:`<g ${SW}><path d="M10 12 H90" stroke="#C9976F" stroke-width="5" stroke-linecap="round"/><path d="M16 12 q4 40 12 66 q10 -6 20 0 q6 -30 2 -66 z" fill="#FBDAD3"/><path d="M84 12 q-4 40 -12 66 q-10 -6 -20 0 q-6 -30 -2 -66 z" fill="#FBDAD3"/><path d="M30 26 q2 26 6 42 M70 26 q-2 26 -6 42" stroke="#F0B5AE" stroke-width="2.2" fill="none"/><circle cx="50" cy="16" r="5" fill="#F49A93"/></g>` },
    { id:'poster', name:'星星海报', en:'Star Poster', cat:'decor', price:15, x:34, y:54, w:52, layer:'wall',
      svg:`<g ${SW}><rect x="14" y="10" width="72" height="84" rx="5" fill="#D7E8F5"/><path d="M50 28 l6 13 14 2 -10 10 3 14 -13 -7 -13 7 3 -14 -10 -10 14 -2 z" fill="#F7D98A"/><path d="M20 84 q14 -12 30 0 q14 -10 30 0" fill="#BFE0C9" stroke="none"/></g>` },
    { id:'succulent', name:'多肉盆栽', en:'Succulent', cat:'decor', price:10, x:72, y:4, w:32, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,92,18,4)}<path d="M50 58 q-20 -4 -20 -20 q16 2 20 14 q4 -12 20 -14 q0 16 -20 20 z" fill="#A9CFA8"/><path d="M50 54 q-8 -14 0 -24 q8 10 0 24 z" fill="#BFE0BC"/><path d="M28 60 h44 l-5 22 q-1 5 -6 5 h-22 q-5 0 -6 -5 z" fill="#F3D9B5"/></g>` },
    { id:'cactus', name:'小仙人掌', en:'Cactus Pot', cat:'decor', price:12, x:60, y:4, w:34, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,92,19,4)}<rect x="42" y="20" width="16" height="44" rx="8" fill="#9FC79B"/><path d="M44 46 q-14 0 -14 -12 v-6 M56 42 q12 0 12 -12 v-4" fill="none" stroke="#9FC79B" stroke-width="8" stroke-linecap="round"/><path d="M46 28 l-3 4 M54 36 l3 4 M46 48 l-3 4" stroke="#7FB18C" stroke-width="1.8"/><path d="M30 64 h40 l-4 20 q-1 5 -6 5 h-20 q-5 0 -6 -5 z" fill="#E7A98B"/></g>` },
    { id:'lamp_star', name:'星星台灯', en:'Star Lamp', cat:'decor', price:24, x:2, y:4, w:38, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,23,4)}<ellipse cx="50" cy="86" rx="20" ry="5" fill="#D9AE82"/><rect x="47" y="46" width="6" height="40" rx="3" fill="#C9976F"/><path d="M50 12 l8 16 18 2 -13 13 3 18 -16 -9 -16 9 3 -18 -13 -13 18 -2 z" fill="#FFE7A8"/><circle cx="56" cy="34" r="4" fill="#FFF6D8" stroke="none"/></g>` },
    { id:'banner', name:'三角旗串', en:'Pennant Banner', cat:'decor', price:14, x:22, y:60, w:118, layer:'wall',
      svg:`<g ${SW}><path d="M4 14 Q50 36 96 14" fill="none" stroke="#C9A78C" stroke-width="2.8"/><path d="M12 18 L24 20 L16 38 Z" fill="#F3A6A0"/><path d="M30 24 L42 26 L34 46 Z" fill="#F7D98A"/><path d="M48 28 L60 28 L54 48 Z" fill="#A9CFA8"/><path d="M66 26 L78 24 L70 44 Z" fill="#B9D9EA"/><path d="M82 20 L92 17 L86 36 Z" fill="#CDBBE3"/></g>` },
    { id:'windchime', name:'猫咪风铃', en:'Wind Chime', cat:'decor', price:18, x:5, y:58, w:44, layer:'wall',
      svg:`<g ${SW}><path d="M50 6 V26" stroke="#C9A78C" stroke-width="2.4"/><circle cx="50" cy="36" r="14" fill="#F7D98A"/><path d="M42 30 L50 40 L58 30" fill="none" stroke="#6E4E42" stroke-width="2.2"/><path d="M50 50 V74 M38 48 V70 M62 48 V70" stroke="#C9A78C" stroke-width="2"/><circle cx="50" cy="80" r="5" fill="#B9D9EA"/><circle cx="38" cy="76" r="4" fill="#F3A6A0"/><circle cx="62" cy="76" r="4" fill="#A9CFA8"/></g>` },
    { id:'wall_shelf', name:'壁挂小架', en:'Wall Shelf', cat:'decor', price:22, x:8, y:44, w:60, layer:'wall',
      svg:`<g ${SW}><rect x="8" y="54" width="84" height="10" rx="4" fill="#E9C79F"/><path d="M18 64 l6 16 M82 64 l-6 16" stroke="#C9976F" stroke-width="3" stroke-linecap="round"/><rect x="16" y="26" width="10" height="28" rx="2" fill="#F3A6A0"/><rect x="28" y="30" width="9" height="24" rx="2" fill="#A9CFA8"/><path d="M56 54 q-10 -4 -10 -14 q10 2 10 10 q2 -10 12 -12 q2 14 -12 16 z" fill="#9FC79B"/><rect x="50" y="44" width="14" height="10" rx="3" fill="#F3D9B5"/></g>` },
    { id:'clock_flower', name:'花瓣挂钟', en:'Flower Clock', cat:'decor', price:24, x:56, y:52, w:46, layer:'wall',
      svg:`<g ${SW}><g fill="#FBDAD3"><circle cx="50" cy="24" r="12"/><circle cx="76" cy="44" r="12"/><circle cx="64" cy="74" r="12"/><circle cx="36" cy="74" r="12"/><circle cx="24" cy="44" r="12"/></g><circle cx="50" cy="50" r="24" fill="#FFFBF4"/><path d="M50 50 V34 M50 50 L62 56" stroke="#6E4E42" stroke-width="3" fill="none"/><circle cx="50" cy="50" r="3" fill="#E08A7B" stroke="none"/></g>` },

    // ---- more toys ----
    { id:'teddy', name:'小熊玩偶', en:'Teddy Bear', cat:'toy', price:18, x:20, y:5, w:42, layer:'floor',
      svg:`<g ${SW}>${SHADOW(48,91,26,4.5)}<circle cx="30" cy="24" r="9" fill="#D9AE82"/><circle cx="66" cy="24" r="9" fill="#D9AE82"/><circle cx="48" cy="34" r="22" fill="#E3BC92"/><ellipse cx="48" cy="40" rx="10" ry="8" fill="#FBEBD2" stroke="none"/><circle cx="40" cy="30" r="2" fill="#4A3833" stroke="none"/><circle cx="56" cy="30" r="2" fill="#4A3833" stroke="none"/><ellipse cx="48" cy="38" rx="3" ry="2" fill="#E08A7B" stroke="none"/><ellipse cx="48" cy="68" rx="24" ry="20" fill="#E3BC92"/><ellipse cx="48" cy="70" rx="12" ry="12" fill="#FBEBD2" stroke="none"/><ellipse cx="24" cy="62" rx="8" ry="12" fill="#D9AE82"/><ellipse cx="72" cy="62" rx="8" ry="12" fill="#D9AE82"/></g>` },
    { id:'duck', name:'小黄鸭', en:'Rubber Duck', cat:'toy', price:10, x:66, y:5, w:38, layer:'floor',
      svg:`<g ${SW}>${SHADOW(48,90,25,4)}<ellipse cx="50" cy="66" rx="30" ry="20" fill="#F7D98A"/><circle cx="38" cy="38" r="18" fill="#F9E29B"/><path d="M20 40 L4 44 L20 50 Z" fill="#F3A66A"/><circle cx="34" cy="34" r="2.4" fill="#4A3833" stroke="none"/><path d="M58 58 q12 4 18 -2" stroke="#E0B75E" stroke-width="2.4" fill="none"/><circle cx="36" cy="50" r="4" fill="#F7B7AE" stroke="none" opacity=".8"/></g>` },
    { id:'soccer', name:'小足球', en:'Soccer Ball', cat:'toy', price:12, x:82, y:5, w:34, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,90,22,4)}<circle cx="50" cy="58" r="27" fill="#FFFDF8"/><path d="M50 44 l8 6 -3 10 h-10 l-3 -10 z" fill="#5C4A44" stroke="none"/><path d="M30 52 l8 -6 M70 52 l-8 -6 M36 76 l4 -10 M64 76 l-4 -10" stroke="#5C4A44" stroke-width="3" fill="none"/></g>` },
    { id:'frisbee', name:'飞盘', en:'Frisbee', cat:'toy', price:12, x:42, y:5, w:40, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,86,30,4)}<ellipse cx="50" cy="58" rx="36" ry="16" fill="#9FC1D4"/><ellipse cx="50" cy="54" rx="36" ry="16" fill="#BFE0F0"/><ellipse cx="50" cy="54" rx="20" ry="8" fill="#E3F2F8"/><path d="M50 48 l3 5 -3 5 3 5" stroke="#8FBAD9" stroke-width="2" fill="none"/></g>` },
    { id:'bone', name:'骨头磨牙棒', en:'Chew Bone', cat:'toy', price:8, x:30, y:5, w:36, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,88,25,4)}<g transform="rotate(-14 50 60)"><rect x="24" y="52" width="52" height="16" rx="8" fill="#FBEBD2"/><circle cx="20" cy="52" r="9" fill="#FBEBD2"/><circle cx="20" cy="68" r="9" fill="#FBEBD2"/><circle cx="80" cy="52" r="9" fill="#FBEBD2"/><circle cx="80" cy="68" r="9" fill="#FBEBD2"/></g></g>` },
    { id:'laser', name:'激光笔', en:'Laser Pointer', cat:'toy', price:20, x:52, y:5, w:34, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,20,4)}<g transform="rotate(-24 50 60)"><rect x="28" y="46" width="44" height="28" rx="12" fill="#B9D9EA"/><rect x="34" y="52" width="10" height="16" rx="4" fill="#F3A6A0"/><circle cx="50" cy="60" r="4" fill="#E08A7B"/></g><circle cx="80" cy="28" r="7" fill="#FF8A8A" opacity=".55" stroke="none"/></g>` },
    { id:'tunnel', name:'猫隧道', en:'Cat Tunnel', cat:'toy', price:28, x:6, y:3, w:72, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,90,44,5)}<path d="M8 84 V48 Q50 18 92 48 V84 Q50 92 8 84 Z" fill="#F7D98A"/><path d="M28 30 q10 24 4 56 M48 24 q8 28 2 62 M68 30 q-8 24 -4 56" stroke="#E0B75E" stroke-width="3" fill="none"/><ellipse cx="10" cy="66" rx="8" ry="18" fill="#5C4A44"/></g>` },
    { id:'box_play', name:'躲猫纸箱', en:'Play Box', cat:'toy', price:12, x:88, y:4, w:46, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,28,4.5)}<path d="M14 40 H86 V86 H14 Z" fill="#E7C299"/><path d="M14 40 L4 26 H42 L50 40 M86 40 L96 26 H58 L50 40" fill="#F1D3A8"/><path d="M58 22 q10 -14 20 -8 q-4 10 -16 10 z" fill="#F7C7BF"/><circle cx="64" cy="50" r="2.2" fill="#4A3833" stroke="none"/></g>` },
    { id:'robot_toy', name:'小机器人', en:'Toy Robot', cat:'toy', price:26, x:74, y:5, w:40, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,24,4.5)}<rect x="30" y="14" width="40" height="26" rx="8" fill="#B9D9EA"/><circle cx="40" cy="26" r="4" fill="#4A3833" stroke="none"/><circle cx="60" cy="26" r="4" fill="#4A3833" stroke="none"/><path d="M38 34 h24" stroke="#8FA3B5" stroke-width="2.2"/><rect x="26" y="44" width="48" height="32" rx="8" fill="#CDBBE3"/><rect x="38" y="52" width="24" height="14" rx="4" fill="#FFF3E4"/><path d="M50 10 V4" stroke="#8FA3B5" stroke-width="3"/><circle cx="50" cy="4" r="4" fill="#F3A6A0"/><rect x="36" y="78" width="10" height="10" rx="3" fill="#8FA3B5"/><rect x="54" y="78" width="10" height="10" rx="3" fill="#8FA3B5"/></g>` },
    { id:'kite_toy', name:'小风筝', en:'Kite', cat:'toy', price:14, x:58, y:6, w:42, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,22,4)}<path d="M34 76 L58 40" stroke="#C9A78C" stroke-width="3" fill="none"/><path d="M58 14 L84 38 L58 64 L32 38 Z" fill="#F7C7BF"/><path d="M58 14 V64 M32 38 H84" stroke="#E89A93" stroke-width="2.2" fill="none"/><path d="M36 64 q8 8 0 12 q-8 6 0 12" stroke="#A9CFA8" stroke-width="2.8" fill="none"/></g>` },
    { id:'bubble_toy', name:'泡泡机', en:'Bubble Machine', cat:'toy', price:18, x:36, y:4, w:40, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,90,22,4)}<rect x="30" y="44" width="40" height="42" rx="12" fill="#F7D98A"/><circle cx="50" cy="64" r="7" fill="#FFF3E4"/><circle cx="18" cy="30" r="10" fill="none" stroke="#B9D9EA" stroke-width="3"/><circle cx="44" cy="16" r="12" fill="none" stroke="#B9D9EA" stroke-width="3"/><circle cx="76" cy="24" r="9" fill="none" stroke="#B9D9EA" stroke-width="3"/><path d="M70 50 l6 -4" stroke="#E0B75E" stroke-width="3" stroke-linecap="round"/></g>` },
    { id:'rings', name:'套圈玩具', en:'Ring Stack', cat:'toy', price:14, x:88, y:4, w:36, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,91,22,4)}<rect x="46" y="30" width="8" height="52" rx="4" fill="#D9AE82"/><ellipse cx="50" cy="82" rx="22" ry="8" fill="#E9C79F"/><ellipse cx="50" cy="70" rx="22" ry="8" fill="#F3A6A0"/><ellipse cx="50" cy="58" rx="18" ry="7" fill="#F7D98A"/><ellipse cx="50" cy="46" rx="14" ry="6" fill="#A9CFA8"/><circle cx="50" cy="30" r="7" fill="#F7C7BF"/></g>` },
    { id:'fish_plush', name:'咸鱼抱枕', en:'Fish Plush', cat:'toy', price:16, x:18, y:5, w:48, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,90,30,4.5)}<ellipse cx="44" cy="60" rx="32" ry="20" fill="#B9D9EA"/><path d="M72 60 L92 44 V76 Z" fill="#9FC1D4"/><circle cx="26" cy="54" r="4" fill="#4A3833" stroke="none"/><path d="M30 66 q6 4 12 0" stroke="#7FA6BE" stroke-width="2.2" fill="none"/><path d="M44 42 q6 8 0 16 M54 42 q6 8 0 16" stroke="#8FBAD9" stroke-width="2.2" fill="none"/></g>` },
    { id:'drum', name:'小鼓', en:'Little Drum', cat:'toy', price:15, x:72, y:4, w:38, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,90,24,4)}<rect x="24" y="38" width="52" height="44" rx="6" fill="#F3A6A0"/><ellipse cx="50" cy="38" rx="26" ry="10" fill="#FBEBD2"/><path d="M26 52 H74 M26 68 H74" stroke="#E0B75E" stroke-width="2.6" fill="none"/><path d="M34 42 L44 20 M66 42 L58 18" stroke="#C9A78C" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="18" r="4" fill="#F7D98A"/><circle cx="58" cy="16" r="4" fill="#F7D98A"/></g>` },
    { id:'xylophone', name:'小木琴', en:'Xylophone', cat:'toy', price:16, x:84, y:4, w:48, layer:'floor',
      svg:`<g ${SW}>${SHADOW(50,88,32,4)}<path d="M10 70 L90 58 M10 84 L90 72" stroke="#C9976F" stroke-width="4"/><g stroke-width="2"><rect x="16" y="46" width="10" height="30" rx="3" fill="#F3A6A0"/><rect x="28" y="48" width="10" height="28" rx="3" fill="#F7D98A"/><rect x="40" y="50" width="10" height="26" rx="3" fill="#A9CFA8"/><rect x="52" y="52" width="10" height="24" rx="3" fill="#B9D9EA"/><rect x="64" y="54" width="10" height="22" rx="3" fill="#CDBBE3"/><rect x="76" y="56" width="10" height="20" rx="3" fill="#F5B77A"/></g></g>` },
    { id:'yarn_blue', name:'蓝毛线球', en:'Blue Yarn', cat:'toy', price:10, x:60, y:5, w:40, layer:'floor',
      svg:`<g ${SW}>${SHADOW(48,91,26,4.5)}<path d="M68 68 q16 8 10 18 q-4 6 -12 4" fill="none" stroke="#7FA6BE" stroke-width="3.2"/><circle cx="48" cy="54" r="27" fill="#B9D9EA"/><path d="M26 46 Q48 62 71 48 M27 62 Q48 74 70 60 M36 30 Q40 58 62 76 M60 28 Q28 44 30 66" fill="none" stroke="#8FBAD9" stroke-width="2.6"/><path d="M32 41 q4 -7 11 -9" fill="none" stroke="#E3F2F8" stroke-width="3"/></g>` },

    // ---- more outfits ----
    { id:'bow_blue', name:'蓝蝴蝶结', en:'Blue Bow', cat:'outfit', price:12,
      svg:`<g ${SW}><path d="M50 50 Q22 24 12 42 Q10 62 50 54 Z" fill="#9FC1D4"/><path d="M50 50 Q78 24 88 42 Q90 62 50 54 Z" fill="#9FC1D4"/><circle cx="50" cy="51" r="9" fill="#CDE3EF"/><circle cx="36" cy="42" r="3" fill="#FFFFFF" stroke="none" opacity=".7"/></g>` },
    { id:'scarf_red', name:'红围巾', en:'Red Scarf', cat:'outfit', price:18,
      svg:`<g ${SW}><path d="M14 40 Q50 70 86 40 L82 56 Q50 84 18 56 Z" fill="#F3A6A0"/><path d="M60 60 l16 -2 l4 30 l-14 3 z" fill="#F3A6A0"/><path d="M64 70 l12 -1 M65 78 l12 -1" stroke="#FBE2DC" stroke-width="2.4" fill="none"/></g>` },
    { id:'scarf_green', name:'绿围巾', en:'Green Scarf', cat:'outfit', price:18,
      svg:`<g ${SW}><path d="M14 40 Q50 70 86 40 L82 56 Q50 84 18 56 Z" fill="#A9CFA8"/><path d="M60 60 l16 -2 l4 30 l-14 3 z" fill="#A9CFA8"/><path d="M64 70 l12 -1 M65 78 l12 -1" stroke="#E8F5E6" stroke-width="2.4" fill="none"/></g>` },
    { id:'crown_silver', name:'银皇冠', en:'Silver Crown', cat:'outfit', price:40,
      svg:`<g ${SW}><path d="M14 74 L22 28 L40 48 L50 18 L60 48 L78 28 L86 74 Z" fill="#DDE6EE"/><path d="M14 74 H86" fill="none"/><circle cx="50" cy="64" r="5" fill="#B9D9EA" stroke-width="2.2"/><circle cx="28" cy="66" r="4" fill="#CDBBE3" stroke-width="2.2"/><circle cx="72" cy="66" r="4" fill="#F3A6A0" stroke-width="2.2"/></g>` },
    { id:'hat_party', name:'派对尖帽', en:'Party Hat', cat:'outfit', price:14,
      svg:`<g ${SW}><path d="M50 10 L22 78 Q50 88 78 78 Z" fill="#F7D98A"/><path d="M36 46 h28 M30 62 h40" stroke="#F3A6A0" stroke-width="3.4" fill="none"/><circle cx="50" cy="10" r="6" fill="#F3A6A0"/><ellipse cx="50" cy="80" rx="28" ry="6" fill="#FBE7A9"/></g>` },
    { id:'hat_cap', name:'小鸭舌帽', en:'Baseball Cap', cat:'outfit', price:20,
      svg:`<g ${SW}><path d="M18 60 Q18 26 50 26 Q82 26 82 60 Z" fill="#9FC1D4"/><path d="M18 60 Q6 62 4 72 Q26 78 52 72 Z" fill="#8FB4C9"/><circle cx="50" cy="26" r="4" fill="#CDE3EF"/><path d="M50 28 V58" stroke="#7FA6BE" stroke-width="2.2" fill="none"/></g>` },
    { id:'hat_straw', name:'小草帽', en:'Straw Hat', cat:'outfit', price:18,
      svg:`<g ${SW}><ellipse cx="50" cy="62" rx="44" ry="14" fill="#F7D98A"/><path d="M26 60 Q26 28 50 28 Q74 28 74 60 Z" fill="#FBE29B"/><path d="M28 52 Q50 62 72 52" fill="none" stroke="#E0B75E" stroke-width="4"/><circle cx="62" cy="48" r="5" fill="#F3A6A0" stroke-width="2"/></g>` },
    { id:'flower', name:'小花发夹', en:'Flower Clip', cat:'outfit', price:10,
      svg:`<g ${SW}><g fill="#FBDAD3"><circle cx="50" cy="26" r="12"/><circle cx="74" cy="44" r="12"/><circle cx="64" cy="72" r="12"/><circle cx="36" cy="72" r="12"/><circle cx="26" cy="44" r="12"/></g><circle cx="50" cy="50" r="13" fill="#F7D98A"/></g>` },
    { id:'bowtie', name:'小领结', en:'Bow Tie', cat:'outfit', price:14,
      svg:`<g ${SW}><path d="M50 50 L24 34 Q16 50 24 66 Z" fill="#CDBBE3"/><path d="M50 50 L76 34 Q84 50 76 66 Z" fill="#CDBBE3"/><circle cx="50" cy="50" r="8" fill="#E7D9F5"/><circle cx="34" cy="44" r="2.4" fill="#FFFFFF" stroke="none" opacity=".7"/></g>` },
    { id:'bell', name:'小铃铛', en:'Neck Bell', cat:'outfit', price:12,
      svg:`<g ${SW}><path d="M18 38 Q50 62 82 38" fill="none" stroke="#F3A6A0" stroke-width="7"/><circle cx="50" cy="62" r="18" fill="#F7D98A"/><path d="M32 60 H68" stroke="#D9B25F" stroke-width="3" fill="none"/><circle cx="50" cy="70" r="4" fill="#C9976F"/><circle cx="43" cy="52" r="3" fill="#FFF3C4" stroke="none"/></g>` },
    { id:'bandana', name:'三角巾', en:'Bandana', cat:'outfit', price:10,
      svg:`<g ${SW}><path d="M18 34 Q50 54 82 34 L50 86 Z" fill="#F7D98A"/><path d="M28 44 q22 10 44 0" stroke="#E0B75E" stroke-width="2.6" fill="none"/><circle cx="50" cy="62" r="4" fill="#F3A6A0" stroke="none"/></g>` },
    { id:'backpack', name:'小书包', en:'Backpack', cat:'outfit', price:24,
      svg:`<g ${SW}><rect x="22" y="30" width="56" height="58" rx="18" fill="#BFE0F0"/><rect x="30" y="52" width="40" height="24" rx="8" fill="#E3F2F8" stroke="#8FBAD9" stroke-width="2.2"/><path d="M36 26 Q50 8 64 26" fill="none" stroke="#8FBAD9" stroke-width="4"/><circle cx="50" cy="64" r="3.4" fill="#F3A6A0"/></g>` },
    { id:'wings', name:'天使小翅膀', en:'Little Wings', cat:'outfit', price:28,
      svg:`<g ${SW}><path d="M44 56 Q10 20 8 50 Q10 72 44 68 Z" fill="#FFFDF8"/><path d="M56 56 Q90 20 92 50 Q90 72 56 68 Z" fill="#FFFDF8"/><path d="M18 48 q10 2 18 8 M22 60 q8 0 16 2" stroke="#D9C6B0" stroke-width="2" fill="none"/><path d="M82 48 q-10 2 -18 8 M78 60 q-8 0 -16 2" stroke="#D9C6B0" stroke-width="2" fill="none"/><circle cx="50" cy="58" r="6" fill="#F7D98A"/></g>` },
    { id:'cape', name:'小披风', en:'Little Cape', cat:'outfit', price:26,
      svg:`<g ${SW}><path d="M30 18 Q50 30 70 18 L86 84 Q50 96 14 84 Z" fill="#CDBBE3"/><path d="M30 18 Q50 30 70 18" fill="none" stroke="#F7D98A" stroke-width="5"/><circle cx="50" cy="24" r="5" fill="#F7D98A"/><path d="M38 44 q6 20 4 38 M62 44 q-6 20 -4 38" stroke="#B7A2D2" stroke-width="2.2" fill="none"/></g>` },
    { id:'headphones', name:'小耳机', en:'Headphones', cat:'outfit', price:22,
      svg:`<g ${SW}><path d="M14 58 Q14 16 50 16 Q86 16 86 58" fill="none" stroke="#9FC1D4" stroke-width="9"/><rect x="4" y="48" width="20" height="32" rx="9" fill="#F3A6A0"/><rect x="76" y="48" width="20" height="32" rx="9" fill="#F3A6A0"/><circle cx="14" cy="64" r="4" fill="#FBDAD3" stroke="none"/><circle cx="86" cy="64" r="4" fill="#FBDAD3" stroke="none"/></g>` },
    { id:'sunglasses', name:'酷墨镜', en:'Sunglasses', cat:'outfit', price:16,
      svg:`<g ${SW}><rect x="12" y="38" width="32" height="22" rx="10" fill="#4A3833"/><rect x="56" y="38" width="32" height="22" rx="10" fill="#4A3833"/><path d="M44 46 q6 -4 12 0" fill="none"/><path d="M20 42 q6 -2 10 2" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".7"/><path d="M64 42 q6 -2 10 2" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".7"/></g>` },

    { id:'mirror_round', name:'圆镜子', en:'Round Mirror', cat:'decor', price:24, x:52, y:34, w:46, layer:'wall',
      svg:`<g ${SW}>${SHADOW(50,92,26,4)}<circle cx="50" cy="44" r="30" fill="#F7D98A"/><circle cx="50" cy="44" r="23" fill="#DFF0F7" stroke="#8FBAD9" stroke-width="2.2"/><path d="M36 34 q8 -8 18 -6" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 56 q8 8 18 6" stroke="#B9D9EA" stroke-width="3" fill="none" stroke-linecap="round"/></g>` },

    // ---- more buyable actions (map to existing animations) ----
    { id:'act_hug', name:'蹭蹭你', en:'Cuddles', cat:'action', price:18, action:'hug',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😽</text><text x="66" y="34" font-size="18">💗</text></g>` },
    { id:'act_yawn', name:'打哈欠', en:'Big Yawn', cat:'action', price:14, action:'yawn',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😪</text><text x="68" y="34" font-size="16">💤</text></g>` },
    { id:'act_stretch', name:'伸懒腰', en:'Stretch', cat:'action', price:16, action:'stretch',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">🙆</text><text x="70" y="34" font-size="16">✨</text></g>` },
    { id:'act_sleep', name:'蜷着睡', en:'Curled Sleep', cat:'action', price:16, action:'sleep',
      svg:`<g><text x="50" y="60" font-size="30" text-anchor="middle">😴</text><text x="66" y="36" font-size="16">z</text></g>` },
    { id:'act_nap', name:'眯眼打盹', en:'Doze Off', cat:'action', price:14, action:'nap',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😌</text><text x="24" y="34" font-size="16">🌙</text></g>` },
    { id:'act_purr', name:'呼噜呼噜', en:'Purr', cat:'action', price:18, action:'purr',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😻</text><text x="70" y="34" font-size="16">💓</text></g>` },
    { id:'act_tail', name:'追尾巴', en:'Chase Tail', cat:'action', price:20, action:'tail',
      svg:`<g><circle cx="50" cy="54" r="26" fill="none" stroke="#C9988F" stroke-width="2.5" stroke-dasharray="6 5"/><text x="50" y="64" font-size="28" text-anchor="middle">🐈</text></g>` },
    { id:'act_jump', name:'开心蹦', en:'Happy Hop', cat:'action', price:16, action:'jump',
      svg:`<g><path d="M30 70 q20 -40 40 0" fill="none" stroke="#C9988F" stroke-width="2.5" stroke-dasharray="5 4"/><text x="50" y="64" font-size="30" text-anchor="middle">😸</text></g>` },
    { id:'act_dizzy', name:'晕乎乎', en:'Dizzy', cat:'action', price:14, action:'dizzy',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😵</text><text x="68" y="34" font-size="16">💫</text></g>` },
    { id:'act_wash', name:'洗洗脸', en:'Face Wash', cat:'action', price:18, action:'wash',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😼</text><text x="24" y="34" font-size="16">💧</text></g>` },
    { id:'act_lick', name:'舔爪子', en:'Lick Paw', cat:'action', price:18, action:'lick',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😋</text><text x="68" y="34" font-size="16">👅</text></g>` },
    { id:'act_proud', name:'得意扬扬', en:'Proud', cat:'action', price:16, action:'proud',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">😎</text><text x="70" y="34" font-size="16">✨</text></g>` },
    { id:'act_sad', name:'委屈巴巴', en:'Pout', cat:'action', price:16, action:'sad',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">🥺</text><text x="24" y="34" font-size="16">💧</text></g>` },
    { id:'act_cover', name:'害羞捂脸', en:'Shy Cover', cat:'action', price:18, action:'cover',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">🙈</text><text x="70" y="34" font-size="16">💗</text></g>` },
    { id:'act_paw', name:'玩毛线球', en:'Play Yarn', cat:'action', price:18, action:'paw',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">🐱</text><text x="70" y="34" font-size="18">🧶</text></g>` },
    { id:'act_butterfly', name:'抓蝴蝶', en:'Catch Butterfly', cat:'action', price:22, action:'butterfly',
      svg:`<g><text x="50" y="64" font-size="30" text-anchor="middle">🐈</text><text x="72" y="32" font-size="16">🦋</text></g>` }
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