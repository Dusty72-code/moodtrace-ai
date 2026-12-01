/* Cute hand-drawn "WeChat-style" avatars for the human-companion mode.
   Simple shapes, fixed coordinates — no transforms, safe on mobile. */
const Avatar = {
  // each: [label-zh, label-en, background gradient, signature-zh, signature-en, svg body]
  arts: [
    {
      zh:'小团子', en:'Dango', bg:'linear-gradient(160deg,#FBE7DF,#F3CFC4)',
      sig:'在呢，慢慢说', sigEn:'Here. Take your time.',
      svg:`<circle cx="50" cy="54" r="31" fill="#FFF6F0" stroke="#7A5A52" stroke-width="2.2"/>
        <ellipse cx="38" cy="52" rx="3.6" ry="5.2" fill="#4A3733"/><ellipse cx="62" cy="52" rx="3.6" ry="5.2" fill="#4A3733"/>
        <circle cx="39.2" cy="50.2" r="1.2" fill="#fff"/><circle cx="63.2" cy="50.2" r="1.2" fill="#fff"/>
        <ellipse cx="29" cy="61" rx="5.5" ry="3.2" fill="#F0AFA6" opacity=".75"/>
        <ellipse cx="71" cy="61" rx="5.5" ry="3.2" fill="#F0AFA6" opacity=".75"/>
        <path d="M45 62 Q50 68 55 62" fill="none" stroke="#7A5A52" stroke-width="2" stroke-linecap="round"/>
        <path d="M20 28 l1.6 4.2 l4.2 1.6 l-4.2 1.6 l-1.6 4.2 l-1.6 -4.2 l-4.2 -1.6 l4.2 -1.6 Z" fill="#F5DC9E" stroke="#E0A94E" stroke-width="1"/>`
    },
    {
      zh:'小猫', en:'Kitty', bg:'linear-gradient(160deg,#FCEBD8,#F0D6B4)',
      sig:'喵。有事说事', sigEn:'Meow. What\'s up?',
      svg:`<path d="M24 40 L28 16 L44 30 Z" fill="#E9C9A6" stroke="#7A5A52" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M76 40 L72 16 L56 30 Z" fill="#E9C9A6" stroke="#7A5A52" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="50" cy="56" r="30" fill="#FFF1DF" stroke="#7A5A52" stroke-width="2.2"/>
        <ellipse cx="38" cy="54" rx="3.4" ry="4.8" fill="#4A3733"/><ellipse cx="62" cy="54" rx="3.4" ry="4.8" fill="#4A3733"/>
        <path d="M46 63 l4 4 l4 -4" fill="none" stroke="#C98F88" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M46 68 q4 5 8 0" fill="none" stroke="#7A5A52" stroke-width="1.8" stroke-linecap="round"/>
        <g stroke="#7A5A52" stroke-width="1.6" stroke-linecap="round" opacity=".7">
          <path d="M24 58 l-9 -3 M24 64 l-9 2 M76 58 l9 -3 M76 64 l9 2"/></g>
        <ellipse cx="30" cy="63" rx="5" ry="3" fill="#F0AFA6" opacity=".6"/>
        <ellipse cx="70" cy="63" rx="5" ry="3" fill="#F0AFA6" opacity=".6"/>`
    },
    {
      zh:'小兔', en:'Bunny', bg:'linear-gradient(160deg,#FBE9E7,#F2D3D0)',
      sig:'耳朵竖着呢，说吧', sigEn:'Ears up, go on',
      svg:`<ellipse cx="36" cy="26" rx="9" ry="20" fill="#FFF8F4" stroke="#7A5A52" stroke-width="2.2"/>
        <ellipse cx="64" cy="26" rx="9" ry="20" fill="#FFF8F4" stroke="#7A5A52" stroke-width="2.2"/>
        <ellipse cx="36" cy="26" rx="4" ry="13" fill="#F6C9C4"/>
        <ellipse cx="64" cy="26" rx="4" ry="13" fill="#F6C9C4"/>
        <circle cx="50" cy="60" r="29" fill="#FFF8F4" stroke="#7A5A52" stroke-width="2.2"/>
        <ellipse cx="39" cy="58" rx="3.4" ry="4.8" fill="#4A3733"/><ellipse cx="61" cy="58" rx="3.4" ry="4.8" fill="#4A3733"/>
        <ellipse cx="30" cy="66" rx="5.5" ry="3.2" fill="#F0AFA6" opacity=".7"/>
        <ellipse cx="70" cy="66" rx="5.5" ry="3.2" fill="#F0AFA6" opacity=".7"/>
        <path d="M46 66 l4 3 l4 -3" fill="none" stroke="#C98F88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    },
    {
      zh:'小熊', en:'Bear', bg:'linear-gradient(160deg,#F3E4D2,#E2C9AE)',
      sig:'抱一下再说？', sigEn:'Hug first?',
      svg:`<circle cx="27" cy="33" r="12" fill="#D9B79A" stroke="#7A5A52" stroke-width="2.2"/>
        <circle cx="73" cy="33" r="12" fill="#D9B79A" stroke="#7A5A52" stroke-width="2.2"/>
        <circle cx="27" cy="33" r="6" fill="#EFD6C0"/><circle cx="73" cy="33" r="6" fill="#EFD6C0"/>
        <circle cx="50" cy="57" r="31" fill="#E8C7A8" stroke="#7A5A52" stroke-width="2.2"/>
        <ellipse cx="50" cy="65" rx="15" ry="12" fill="#F7E6D5"/>
        <ellipse cx="38" cy="53" rx="3.4" ry="4.8" fill="#4A3733"/><ellipse cx="62" cy="53" rx="3.4" ry="4.8" fill="#4A3733"/>
        <ellipse cx="50" cy="62" rx="4.5" ry="3.2" fill="#7A5A52"/>
        <path d="M50 65 v3 M44 70 q6 5 12 0" fill="none" stroke="#7A5A52" stroke-width="1.8" stroke-linecap="round"/>`
    },
    {
      zh:'云朵', en:'Cloud', bg:'linear-gradient(160deg,#E6EFF2,#CFE0E6)',
      sig:'今天天气不错', sigEn:'Nice day out',
      svg:`<path d="M26 62 a14 14 0 0 1 4 -27 a17 17 0 0 1 33 -3 a13 13 0 0 1 9 30 Z"
          fill="#FFFDF9" stroke="#7A5A52" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="40" cy="56" rx="3" ry="4.2" fill="#4A3733"/><ellipse cx="58" cy="56" rx="3" ry="4.2" fill="#4A3733"/>
        <path d="M45 63 q4 4 8 0" fill="none" stroke="#7A5A52" stroke-width="1.9" stroke-linecap="round"/>
        <ellipse cx="33" cy="61" rx="4.5" ry="2.6" fill="#F0AFA6" opacity=".65"/>
        <ellipse cx="65" cy="61" rx="4.5" ry="2.6" fill="#F0AFA6" opacity=".65"/>
        <path d="M78 24 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="#F5DC9E" stroke="#E0A94E" stroke-width="1.2"/>
        <path d="M20 78 q2 5 0 9" fill="none" stroke="#A8C7D4" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M30 84 q2 5 0 8" fill="none" stroke="#A8C7D4" stroke-width="2.4" stroke-linecap="round"/>`
    },
    {
      zh:'小花', en:'Flower', bg:'linear-gradient(160deg,#F7E7EE,#EBCBD9)',
      sig:'晒着太阳等你', sigEn:'Waiting in the sun',
      svg:`<g fill="#F8CBD5" stroke="#C98F88" stroke-width="1.8">
        <ellipse cx="50" cy="30" rx="11" ry="15"/><ellipse cx="50" cy="70" rx="11" ry="15"/>
        <ellipse cx="30" cy="50" rx="15" ry="11"/><ellipse cx="70" cy="50" rx="15" ry="11"/>
        <ellipse cx="36" cy="36" rx="12" ry="12"/><ellipse cx="64" cy="36" rx="12" ry="12"/>
        <ellipse cx="36" cy="64" rx="12" ry="12"/><ellipse cx="64" cy="64" rx="12" ry="12"/></g>
        <circle cx="50" cy="50" r="14" fill="#FFF3DC" stroke="#E0A94E" stroke-width="2"/>
        <ellipse cx="45" cy="48" rx="2" ry="2.8" fill="#4A3733"/><ellipse cx="55" cy="48" rx="2" ry="2.8" fill="#4A3733"/>
        <path d="M46 55 q4 4 8 0" fill="none" stroke="#7A5A52" stroke-width="1.8" stroke-linecap="round"/>`
    },
    {
      zh:'月亮', en:'Moon', bg:'linear-gradient(160deg,#EAE4F2,#D6CBE6)',
      sig:'晚点睡也没关系', sigEn:'It\'s okay to stay up',
      svg:`<path d="M62 18 a32 32 0 1 0 20 54 a26 26 0 0 1 -20 -54 Z"
          fill="#FFF3D6" stroke="#BBA7CE" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M40 44 q4 4 8 0 M54 60 q4 4 8 0" fill="none" stroke="#8C7A9E" stroke-width="2" stroke-linecap="round"/>
        <path d="M46 58 q4 4 8 0" fill="none" stroke="#8C7A9E" stroke-width="1.8" stroke-linecap="round"/>
        <g fill="#F5DC9E"><path d="M22 26 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5 -4 l-4 -1.5 l4 -1.5 Z"/>
          <path d="M78 70 l1.2 3.2 l3.2 1.2 l-3.2 1.2 l-1.2 3.2 l-1.2 -3.2 l-3.2 -1.2 l3.2 -1.2 Z"/></g>`
    },
    {
      zh:'小盆栽', en:'Sprout', bg:'linear-gradient(160deg,#E8F0DF,#D2E2C4)',
      sig:'慢慢长，不着急', sigEn:'Growing slowly, no rush',
      svg:`<path d="M32 62 h36 l-5 24 a4 4 0 0 1 -4 3 H41 a4 4 0 0 1 -4 -3 Z"
          fill="#E9C9A6" stroke="#7A5A52" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M30 60 h40" stroke="#7A5A52" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M50 60 V32" stroke="#7A9A6B" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 46 q-16 -2 -18 -16 q14 -1 18 16 Z" fill="#A8C88F" stroke="#7A9A6B" stroke-width="1.8"/>
        <path d="M50 40 q16 -3 18 -17 q-15 0 -18 17 Z" fill="#BAD7A2" stroke="#7A9A6B" stroke-width="1.8"/>
        <circle cx="50" cy="28" r="7" fill="#F8CBD5" stroke="#C98F88" stroke-width="1.8"/>
        <circle cx="50" cy="28" r="2.6" fill="#FFF3DC"/>
        <ellipse cx="43" cy="74" rx="2.2" ry="3" fill="#4A3733"/><ellipse cx="57" cy="74" rx="2.2" ry="3" fill="#4A3733"/>
        <path d="M47 79 q3 3 6 0" fill="none" stroke="#7A5A52" stroke-width="1.6" stroke-linecap="round"/>`
    }
  ],

  index(){
    try{ const v=localStorage.getItem('mt2_avatar'); if(v!==null){ const i=parseInt(v,10); if(i>=0&&i<this.arts.length) return i; } }
    catch(e){}
    return 0;
  },
  set(i){ try{ localStorage.setItem('mt2_avatar', String(i)); }catch(e){} },
  current(){ return this.arts[this.index()]; },
  // role-derived default on first use, then user's choice
  pickForProfile(profile){
    const r=(profile&&profile.role)||'';
    const map={brother:3,sister:1,older_sister:5,boyfriend:3,girlfriend:2,bestie:7,friend:0,pet:0};
    return (r in map)?map[r]:0;
  },
  svg(i, extraClass){
    const a=this.arts[(i===undefined?this.index():i)];
    return `<svg class="wx-avatar-art ${extraClass||''}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${a.svg}</svg>`;
  },
  signature(profile, lang){
    const a=this.current();
    let traits=(profile&&profile.traits)||[]; if(typeof traits==='string') traits=[traits];
    const t=traits[0]||'';
    const special = lang==='zh'
      ? ({sarcastic:'嘴上不饶人，其实在听', tsundere:'才没有特意等你', goofy:'哈哈哈哈然后呢',
          lazy:'嗯…等我躺平了再说', shy:'在的在的…小声', grumpy:'啧，说吧', foodie:'有吃的就好说', romantic:'今天也想见你'})[t]
      : ({sarcastic:'Sharp tongue, good ears', tsundere:'Not like I was waiting', goofy:'haha and then?',
          lazy:'mm… after a nap', shy:'here… quietly', grumpy:'ugh, fine, talk', foodie:'Snacks first', romantic:'Thinking of you'})[t];
    return special || (lang==='zh'?a.sig:a.sigEn);
  }
};
