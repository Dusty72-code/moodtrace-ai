/* MoodTrace AI v2 — main app */
const App = {
  profile: null,
  view: 'home',
  chat: { active:false, image:null, messages:[], finished:false },
  calDate: new Date(),

  async init(){
    document.documentElement.lang = currentLang;
    await Store.init();
    this.profile = Store.profile;
    this.renderShell();
    if(!this.profile || !this.profile.ready){
      this.showSetup();
    } else {
      this.go('home');
    }
    if('serviceWorker' in navigator){ navigator.serviceWorker.register(new URL('sw.js', document.baseURI).toString()).catch(()=>{}); }
  },

  renderShell(){
    document.getElementById('app').innerHTML = `
      <div class="topbar">
        <div class="brand"><span class="dot">🌿</span><span>${t('app_name')}</span></div>
        <button class="lang-toggle" onclick="App.toggleLang()">${currentLang==='zh'?'EN':'中'}</button>
      </div>
      <div id="view"></div>
      <div class="bottom-nav" id="nav"></div>
      <div id="toast"></div>`;
    this.renderNav();
  },
  renderNav(){
    const items = [
      ['home','🏠','nav_home'],['calendar','📅','nav_calendar'],
      ['journal','📖','nav_journal'],['weekly','📈','nav_weekly'],['settings','⚙️','nav_settings'],
    ];
    document.getElementById('nav').innerHTML = items.map(([v,ico,label])=>`
      <div class="nav-item ${this.view===v?'active':''}" onclick="App.go('${v}')">
        <span class="ni">${ico}</span><span>${t(label)}</span></div>`).join('');
  },
  setView(html){
    document.getElementById('view').innerHTML = html;
    window.scrollTo(0,0);
    this.renderNav();
  },
  toast(msg){
    const el=document.getElementById('toast'); el.textContent=msg; el.className='toast';
    clearTimeout(this._toastT); this._toastT=setTimeout(()=>el.className='toast hidden',2200);
  },
  toggleLang(){
    setLang(currentLang==='zh'?'en':'zh');
    this.renderShell();
    if(!this.profile || !this.profile.ready) this.showSetup();
    else this.go(this.view);
  },

  // ---------- identity setup ----------
  setup: { persona:'pet', name:'', traits:[], role:'' },
  showSetup(step){
    step = step || 1;
    this._setupStep = step;
    const s = this.setup;
    if(step===1){
      this.setView(`
        <div class="setup-hero"><h1>${t('welcome_title')}</h1><p>${t('welcome_sub')}</p></div>
        <div class="choice-grid">
          <div class="choice ${s.persona==='pet'?'sel':''}" onclick="App.pickPersona('pet')">
            <div class="ico">🐾</div><b>${t('choose_pet')}</b><span>${t('choose_pet_desc')}</span></div>
          <div class="choice ${s.persona==='soulmate'?'sel':''}" onclick="App.pickPersona('soulmate')">
            <div class="ico">💛</div><b>${t('choose_soul')}</b><span>${t('choose_soul_desc')}</span></div>
        </div>
        <button class="btn primary block big" onclick="App.setupStep(2)">${t('start_btn')} →</button>`);
    } else if(step===2){
      const isPet = s.persona==='pet';
      const allTraits = ['gentle','lively','clingy','shy','witty','playful','soft','calm','caring','sunny',
        'sarcastic','tsundere','goofy','lazy','brave','curious','stubborn','romantic','nerdy','foodie','grumpy'];
      const traitKeys = allTraits;
      this.setView(`
        <div class="setup-hero"><h1>${isPet?'🥚':t('choose_soul')}</h1>
          <p>${isPet?t('hatch_hint'):t('welcome_sub')}</p></div>
        ${isPet?`<div class="egg-wrap" id="eggWrap" onclick="App.hatch()">
          <svg class="egg-shell" id="eggShell" viewBox="0 0 200 200" width="100%" height="100%">
            <defs><linearGradient id="eggGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFF8F2"/><stop offset="100%" stop-color="#F2E3D8"/>
            </linearGradient></defs>
            <path d="M100 24 C58 24 34 92 34 130 C34 168 62 186 100 186 C138 186 166 168 166 130 C166 92 142 24 100 24 Z"
              fill="url(#eggGrad)" stroke="#D8C7BA" stroke-width="3"/>
            <g opacity=".6" fill="#EBC9BE">
              <circle cx="72" cy="96" r="7"/><circle cx="128" cy="82" r="5"/>
              <circle cx="118" cy="132" r="8"/><circle cx="74" cy="146" r="5"/>
              <path d="M96 62 q6 -8 12 0 q-6 6 -12 0Z"/>
            </g>
            <path d="M56 112 q10 -6 18 2 M126 100 q8 -6 16 0" fill="none" stroke="#E4D3C6" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div class="hatch-flash" id="hatchFlash"></div>
          <div class="hatch-pet" id="hatchPet">🐣</div>
        </div>`:`<div class="wx-avatar setup-avatar" style="background:${Avatar.current().bg}" onclick="App.cycleAvatarSetup()">${Avatar.svg()}<span class="wx-online"></span></div>
        <div class="center muted" style="font-size:11px;margin:-8px 0 12px">${currentLang==='zh'?'轻点头像换一个':'Tap to change avatar'}</div>`}
        <div class="card">
          <div class="field"><label>${t('setup_name')}</label>
            <input type="text" id="setupName" placeholder="${t('setup_name_ph')}" value="${this.esc(s.name)}"></div>
          <div class="field"><label>${isPet?t('setup_traits_pet'):t('setup_traits_soul')}</label>
            <div class="chips">${traitKeys.map(k=>`<div class="chip ${s.traits.includes(k)?'sel':''}" onclick="App.toggleTrait('${k}',this)">${tr('traits',k)}</div>`).join('')}</div></div>
          ${isPet?'':`<div class="field"><label>${t('setup_role')}</label>
            <select class="select" id="setupRole">${['','pet','brother','sister','older_sister','boyfriend','girlfriend','bestie','friend'].map(r=>`<option value="${r}" ${s.role===r?'selected':''}>${r?tr('roles',r):t('role_none')}</option>`).join('')}</select></div>`}
        </div>
        <button class="btn primary block big" onclick="App.finishSetup()">${t('start_btn')} →</button>
        <div class="center" style="margin-top:12px"><span class="muted" onclick="App.finishSetup(true)" style="text-decoration:underline;cursor:pointer">${t('skip')}</span></div>`);
    }
  },
  pickPersona(p){
    this.setup.persona = p;
    document.querySelectorAll('.choice').forEach((el,i)=>el.classList.toggle('sel', (i===0&&p==='pet')||(i===1&&p==='soulmate')));
  },
  toggleTrait(k, el){
    const i=this.setup.traits.indexOf(k);
    if(i>=0){this.setup.traits.splice(i,1);el.classList.remove('sel');}
    else{this.setup.traits.push(k);el.classList.add('sel');}
  },
  hatch(){
    const shell=document.getElementById('eggShell'), flash=document.getElementById('hatchFlash'), pet=document.getElementById('hatchPet');
    if(!shell||shell.classList.contains('cracking')) return;
    shell.classList.add('cracking'); flash.classList.add('go'); pet.classList.add('go');
    for(let i=0;i<10;i++){
      const sp=document.createElement('div'); sp.className='spark';
      const a=Math.random()*Math.PI*2, d=60+Math.random()*70;
      sp.style.setProperty('--dx',Math.cos(a)*d+'px'); sp.style.setProperty('--dy',Math.sin(a)*d+'px');
      sp.style.left='96px'; sp.style.top='100px'; sp.classList.add('go');
      document.getElementById('eggWrap').appendChild(sp);
    }
  },
  setupStep(n){ this.showSetup(n); },
  async finishSetup(skip){
    const nameEl=document.getElementById('setupName');
    if(nameEl) this.setup.name = nameEl.value.trim();
    const roleEl=document.getElementById('setupRole');
    if(roleEl) this.setup.role = roleEl.value;
    if(skip && !this.setup.name){
      this.setup.name = this.setup.persona==='pet' ? (currentLang==='zh'?'小伴':'Buddy') : (currentLang==='zh'?'小砚':'Sam');
    }
    const profile = {
      ready:true, persona:this.setup.persona, name:this.setup.name || (currentLang==='zh'?'小伴':'Buddy'),
      role:this.setup.role, traits:this.setup.traits.length?this.setup.traits:['gentle'],
      created_at:new Date().toISOString()
    };
    await Store.saveProfile(profile);
    this.profile = profile;
    this.toast(t('welcome_title'));
    this.go('home');
  },

  esc(s){ return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
  // strip any bracketed action / stage direction the model may still emit
  cleanText(s){
    if(!s) return '';
    return String(s)
      .replace(/[（(][^）)]{0,40}[）)]/g,'')
      .replace(/\*[^*\n]{1,40}\*/g,'')
      .replace(/【[^】]*(?:动作|描写|提示)】/g,'')
      .replace(/^\s*[-—]{3,}\s*$/gm,'')   // only strip pure divider lines, keep "—— 团子" signature
      .replace(/\n{3,}/g,'\n\n').trim();
  },

  // ---------- home ----------
  go(view){
    this.view = view;
    if(view==='home') this.renderHome();
    else if(view==='calendar') this.renderCalendar();
    else if(view==='journal') this.renderJournal();
    else if(view==='weekly') this.renderWeekly();
    else if(view==='settings') this.renderSettings();
  },
  renderHome(){
    const p=this.profile||{}, isPet=(p.persona==='pet');
    const count=(Store.logs||[]).length;
    const stage = isPet ? `
      <div class="pet-stage">
        <div class="deco">
          <div class="sun"></div>
          <div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div>
          <div class="hill2"></div><div class="hill"></div>
          <span class="flower f1">🌼</span><span class="flower f2">🌸</span>
          <span class="flower f3">🌷</span><span class="flower f4">🌼</span>
          <span class="butterfly bf1">🦋</span><span class="butterfly bf2">🦋</span>
          <span class="sparkle sp1"></span><span class="sparkle sp2"></span><span class="sparkle sp3"></span>
        </div>
        <div class="pet-bubble" id="petBubble">${t('pet_mood_idle')}</div>
        <div class="pet-svg-holder" id="petHolder"></div>
      </div>` : this.companionStage(p);
    this.setView(`
      ${stage}
      <div class="soft center">
        <h2>${t('home_hello')}</h2>
        <p>${count? `${currentLang==='zh'?'你已经记录了':'You have recorded'} ${count} ${currentLang==='zh'?'段日子':'days'} · ${this.esc(p.name||'')} ${currentLang==='zh'?'一直陪着你':'is always with you'}` : t('home_no_record')}</p>
      </div>
      <button class="btn primary block big" onclick="App.startChat()">💬 ${t('btn_record')}</button>`);
    if(isPet){
      const holder=document.getElementById('petHolder');
      if(holder){ Pet.mount(holder); const b=document.getElementById('petBubble');
        const moods=[t('pet_mood_idle'),t('pet_mood_happy'), currentLang==='zh'?'点点我，我有好多小动作～':'Tap me, I have lots of moves～',
          currentLang==='zh'?'要不要一起玩呀？':'Wanna play?', currentLang==='zh'?'你今天看起来不错！':'You look great today!'];
        holder.addEventListener('click',()=>{ if(b) b.textContent=currentLang==='zh'?'嘿嘿～':'Heehee～'; });
        this._bubbleT=setInterval(()=>{ if(b) b.textContent=moods[Math.floor(Math.random()*moods.length)]; }, 5000);
      }
    } else { clearInterval(this._bubbleT); }
  },
  roleEmoji(role){
    return ({pet:'🐾',brother:'👦',sister:'👧',older_sister:'👩',boyfriend:'👨',girlfriend:'👩',bestie:'👭',friend:'🧑'})[role]||'💛';
  },
  // cute WeChat-style avatar for human companion mode
  companionStage(p){
    const a=Avatar.current();
    const sig=Avatar.signature(p,currentLang);
    const label=currentLang==='zh'?a.zh:a.en;
    return `
      <div class="pet-stage companion-stage">
        <div class="deco">
          <div class="sun"></div><div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div>
          <div class="hill2"></div><div class="hill"></div>
          <span class="flower f1">🌼</span><span class="flower f2">🌸</span>
          <span class="flower f3">🌷</span><span class="flower f4">🌼</span>
          <span class="sparkle sp1"></span><span class="sparkle sp2"></span><span class="sparkle sp3"></span>
        </div>
        <div class="wx-card">
          <div class="wx-avatar" id="wxAvatar" style="background:${a.bg}" onclick="App.cycleAvatar()">
            ${Avatar.svg()}<span class="wx-online"></span>
          </div>
          <div class="wx-name">${this.esc(p.name||'')} <span class="wx-tag">${label}</span></div>
          <div class="wx-signature">${this.esc(sig)}</div>
          <div class="wx-hint">${currentLang==='zh'?'轻点头像可以换一个':'Tap the avatar to change it'}</div>
        </div>
      </div>`;
  },
  cycleAvatar(){
    const next=(Avatar.index()+1)%Avatar.arts.length;
    Avatar.set(next);
    this.go('home');
    this.toast(currentLang==='zh'?'换好啦':'Changed');
  },
  cycleAvatarSetup(){
    const s={persona:this.setup.persona, name:document.getElementById('setupName')?.value||this.setup.name,
      traits:[...(this.setup.traits||[])], role:document.getElementById('setupRole')?.value||this.setup.role};
    Avatar.set((Avatar.index()+1)%Avatar.arts.length);
    this.setup=s; this.showSetup(2);
  },
  companionAvatarSVG(){ return Avatar.svg(); },
  // small avatar used in chat bubbles / typing indicator
  themAvatar(){
    if(this.profile?.persona==='pet'){
      return `<span class="mini-avatar" style="background:linear-gradient(160deg,#FBE7DF,#F3CFC4)">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="54" r="31" fill="#FFF6F0" stroke="#7A5A52" stroke-width="2.5"/>
          <ellipse cx="38" cy="52" rx="3.6" ry="5.2" fill="#4A3733"/><ellipse cx="62" cy="52" rx="3.6" ry="5.2" fill="#4A3733"/>
          <ellipse cx="29" cy="61" rx="5.5" ry="3.2" fill="#F0AFA6" opacity=".75"/>
          <ellipse cx="71" cy="61" rx="5.5" ry="3.2" fill="#F0AFA6" opacity=".75"/>
          <path d="M45 62 Q50 68 55 62" fill="none" stroke="#7A5A52" stroke-width="2.2" stroke-linecap="round"/>
        </svg></span>`;
    }
    return `<span class="mini-avatar" style="background:${Avatar.current().bg}">${Avatar.svg()}</span>`;
  },

  // ---------- chat ----------
  startChat(){
    if(!Store.getConfig().api_key){ this.toast(t('set_api_no')); this.go('settings'); return; }
    this.chat = { active:true, image:null, messages:[], finished:false };
    this.renderChat();
  },
  renderChat(){
    const msgs = this.chat.messages.map(m=>`
      <div class="msg ${m.role==='user'?'me':'them'}">
        <div class="avatar">${m.role==='user'?'🙂':this.themAvatar()}</div>
        <div class="bubble">${m.image?'<img src="'+m.image+'" />':''}${m.content?this.esc(m.content).replace(/\n/g,'<br>'):''}</div>
      </div>`).join('');
    const pending = this.chat.image ? `<div class="img-preview" id="imgPreview"><img src="${this.chat.image}"><span onclick="App.removeImage()">✕</span></div>` : '';
    this.setView(`
      <div class="chat-wrap">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <h2 style="margin:0">${t('chat_title')} · ${this.esc(this.profile?.name||'')}</h2>
          <label class="icon-btn" title="${t('chat_upload')}">🖼️<input type="file" accept="image/*" capture="environment" style="display:none" onchange="App.onImage(event)"></label>
        </div>
        <div class="muted" style="margin-bottom:10px">${currentLang==='zh'?'可以只发图片、只打字，或图片加文字一起发～':'Send a photo, a message, or both together～'}</div>
        <div class="chat-log" id="chatLog">${msgs}</div>
        <div id="chatBusy" class="msg them hidden"><div class="avatar">${this.themAvatar()}</div>
          <div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>
        ${pending}
        <div class="chat-input ${this._voiceMode?'voice-mode':''}">
          <button class="icon-btn ${this._voiceMode?'rec':''}" id="micBtn" onclick="App.toggleVoiceMode()" title="${this._voiceMode?(currentLang==='zh'?'切回打字':'Switch to typing'):(currentLang==='zh'?'切换成语音':'Switch to voice')}">${this._voiceMode?'⌨️':'🎤'}</button>
          ${this._voiceMode
            ? `<button class="hold-talk" id="holdTalk">${this._recording?(currentLang==='zh'?'在听…松开发送':'Listening… release to send'):(currentLang==='zh'?'长按说话':'Hold to talk')}</button>`
            : `<input type="text" id="chatText" placeholder="${t('chat_placeholder')}" onkeydown="if(event.key==='Enter')App.sendText()">
               <button class="icon-btn" onclick="App.sendText()">➤</button>`}
        </div>
        <button class="btn primary block" style="margin-top:10px" onclick="App.finishChat()">✉️ ${t('chat_finish')}</button>
        <div class="center muted" style="font-size:11px;margin-top:6px">${t('chat_finish_hint')}</div>
      </div>`);
    const log=document.getElementById('chatLog'); if(log) log.scrollTop=log.scrollHeight;
    if(this._voiceMode) this.bindHoldTalk();
  },
  onImage(e){
    const f=e.target.files && e.target.files[0]; if(!f) return;
    const r=new FileReader();
    r.onload=()=>{
      const img=new Image();
      img.onload=()=>{
        const c=document.createElement('canvas'); const scale=Math.min(1,1000/Math.max(img.width,img.height));
        c.width=img.width*scale; c.height=img.height*scale;
        c.getContext('2d').drawImage(img,0,0,c.width,c.height);
        this.chat.image=c.toDataURL('image/jpeg',.82);
        // show preview without wiping typed text
        const box=document.getElementById('imgPreview');
        const inp=document.getElementById('chatText'); const typed=inp?inp.value:'';
        this.renderChat();
        const ni=document.getElementById('chatText'); if(ni) ni.value=typed;
        this.toast(currentLang==='zh'?'照片收好啦，可以打字也可以直接发':'Photo added — type a note or just send');
      };
      img.src=r.result;
    };
    r.readAsDataURL(f);
    e.target.value='';
  },
  removeImage(){ this.chat.image=null; const inp=document.getElementById('chatText'); const typed=inp?inp.value:''; this.renderChat(); const ni=document.getElementById('chatText'); if(ni) ni.value=typed; },
  toggleVoiceMode(){
    this._voiceMode=!this._voiceMode;
    this._recording=false;
    this.renderChat();
    if(this._voiceMode){
      if(!Voice.supported()) this.toast(t('chat_voice_unsupported'));
      this.bindHoldTalk();
    }
  },
  _setHoldLabel(cls, text){
    const b=document.getElementById('holdTalk'); if(!b) return;
    b.classList.toggle('rec', cls==='rec');
    b.classList.toggle('busy', cls==='busy');
    b.textContent=text;
  },
  bindHoldTalk(){
    const btn=document.getElementById('holdTalk'); if(!btn) return;
    const IDLE=()=>currentLang==='zh'?'长按说话':'Hold to talk';
    const clearT=()=>{ if(this._holdT){ clearInterval(this._holdT); this._holdT=null; } };
    const reset=()=>{ clearT(); this._setHoldLabel('', IDLE()); };

    const onDone=async (text,err)=>{
      this._transcribing=false;
      reset();
      if(err){
        const m=String(err.message||err);
        if(/abort/i.test(m)) return;              // deliberately discarded short press
        if(/denied|NotAllowed|permission/i.test(m)) this.toast(currentLang==='zh'?'请允许使用麦克风':'Please allow microphone access');
        else this.toast(currentLang==='zh'?('录音没成功：'+m):('Recording failed: '+m));
        return;
      }
      const said=(text||'').trim();
      if(said) await this.sendVoiceText(said);
      else this.toast(currentLang==='zh'?'没听清，再说一次？':'Didn\'t catch that, try again?');
    };

    const start=(e)=>{
      if(e){ e.preventDefault(); e.stopPropagation(); }
      if(this._recording || this._transcribing) return;
      if(!Voice.supported()){ this.toast(t('chat_voice_unsupported')); return; }
      this._recording=true;
      this._setHoldLabel('rec', currentLang==='zh'?'在听… 0:00 松开发送':'Listening… 0:00');
      // live counter so it's obvious the mic is still recording
      clearT();
      this._holdT=setInterval(()=>{
        if(!this._recording) return;
        const s=Math.floor(Voice.elapsed()/1000);
        const mm=String(Math.floor(s/60)).padStart(2,'0'), ss=String(s%60).padStart(2,'0');
        this._setHoldLabel('rec', currentLang==='zh'?`在听… ${mm}:${ss} 松开发送`:`Listening… ${mm}:${ss}`);
      },250);
      Voice.start(onDone);
    };

    const end=(e)=>{
      if(e){ e.preventDefault(); e.stopPropagation(); }
      if(!this._recording) return;
      this._recording=false;
      clearT();
      if(!Voice.active){ reset(); return; }   // mic not ready yet
      const ms=Voice.elapsed();
      if(ms<600){                              // too short = accidental tap
        Voice.stop(true); reset();
        this.toast(currentLang==='zh'?'按住说一会儿再松手～':'Hold a bit longer～');
        return;
      }
      this._transcribing=true;
      this._setHoldLabel('busy', currentLang==='zh'?'正在转成文字…':'Transcribing…');
      Voice.stop(false);
    };

    // long-press on mobile fires a context menu and a pointercancel — suppress both
    btn.addEventListener('contextmenu',e=>{ e.preventDefault(); e.stopPropagation(); return false; });
    btn.addEventListener('pointerdown',start);
    btn.addEventListener('pointerup',end);
    btn.addEventListener('pointercancel',e=>{ if(e) e.preventDefault(); }); // do NOT stop recording
    btn.addEventListener('touchend',end,{passive:false});   // fallback if pointerup is lost
    btn.addEventListener('click',e=>e.preventDefault());
  },
  async sendVoiceText(said){
    const img=this.chat.image;
    const userMsg={role:'user',content:said,image:img};
    this.chat.messages.push(userMsg);
    this.chat.image=null;
    this.renderChat();
    await this.askAI();
  },
  async sendText(){
    const inp=document.getElementById('chatText'); const text=(inp?.value||'').trim();
    const img=this.chat.image;
    if(!text && !img) return;
    if(inp) inp.value='';
    const userMsg={role:'user', content:text || (currentLang==='zh'?'（发了一张照片）':'(sent a photo)'), image:img};
    this.chat.messages.push(userMsg);
    this.chat.image=null;
    this.renderChat();
    await this.askAI();
  },
  async askAI(){
    const busy=document.getElementById('chatBusy'); if(busy) busy.classList.remove('hidden');
    const log=document.getElementById('chatLog');
    // a temporary bubble that fills up as words stream in
    let live=null;
    if(log){
      live=document.createElement('div'); live.className='msg them';
      live.innerHTML=`<div class="avatar">${this.themAvatar()}</div><div class="bubble"><span class="streaming"></span></div>`;
      log.appendChild(live); log.scrollTop=log.scrollHeight;
    }
    const apiMsgs=this.chat.messages.slice(-8).map(m=>({role:m.role, content:m.content}));
    const image=this.chat.messages.find(m=>m.image)?.image || null;
    try{
      const reply=await Store.chat(apiMsgs,'chat',image,(partial)=>{
        if(busy) busy.classList.add('hidden');
        if(live){ live.querySelector('.bubble').textContent=this.cleanText(partial)||'…'; if(log) log.scrollTop=log.scrollHeight; }
      });
      this.chat.messages.push({role:'assistant', content:this.cleanText(reply)|| (currentLang==='zh'?'嗯嗯，我在听。':'Mm, I\'m here.')});
    }catch(e){
      this.chat.messages.push({role:'assistant', content: currentLang==='zh'?'信号不太好，再说一次？':'Lost signal — say that again?'});
      if(String(e).includes('no_key')) this.toast(t('set_api_no'));
    }
    if(busy) busy.classList.add('hidden');
    this.renderChat();
  },
  async finishChat(){
    if(this.chat.messages.filter(m=>m.role==='user').length===0){ this.toast(currentLang==='zh'?'先和我说说话吧～':'Talk to me first～'); return; }
    const convo=this.chat.messages.map(m=>`${m.role==='user'?(currentLang==='zh'?'我':'User'):(this.profile?.name||'伙伴')}: ${m.content}`).join('\n');
    const img=this.chat.messages.find(m=>m.image)?.image || null;
    // immediate feedback: show the letter paper being written
    this.setView(`<div class="letter paw-letter">
        <h2>💌 ${t('letter_title')}</h2>
        <div class="body" id="letterLive" style="min-height:90px"><span class="typing-dots"><i></i><i></i><i></i></span></div>
      </div>
      <div class="center muted" style="margin-top:12px">${currentLang==='zh'?'正在给你写信，写完会自动收好～':'Writing your letter — it will be saved automatically'}</div>`);
    try{
      const letter=await Store.chat([{role:'user', content:convo}],'report',null,(partial)=>{
        const el=document.getElementById('letterLive');
        if(el){
          const visible=partial.replace(/【(?:标签|TAGS|分数|SCORE)】[^\n]*/gi,'').replace(/【(?:信|LETTER)】/gi,'').trim();
          el.textContent=this.cleanText(visible)||'…';
        }
      });
      this.pendingLog={letter, conversation:this.chat.messages.slice(), image:img};
      this._parsed=this.parseLetter(letter);
      await this.saveLetter(true);   // auto-save, no confirmation step
    }catch(e){
      this.toast(t('error')); this.renderChat();
    }
  },
  parseLetter(raw){
    let tags=[], score=3;
    const tm=raw.match(/【(?:标签|TAGS)】\s*([^\n]+)/i); if(tm) tags=tm[1].split(/[｜|]/).map(x=>this.cleanText(x)).filter(Boolean);
    const sm=raw.match(/【(?:分数|SCORE)】\s*([1-5])/i); if(sm) score=parseInt(sm[1]);
    let body=raw.replace(/【(?:标签|TAGS|分数|SCORE)】[^\n]*/gi,'').replace(/【(?:信|LETTER)】/gi,'').trim();
    body=this.cleanText(body);
    if(!tags.length) tags=[currentLang==='zh'?'平静':'Calm'];
    return {body:body||this.cleanText(raw), tags:tags.slice(0,3), score:score||3};
  },
  async saveLetter(auto){
    const p=this._parsed || this.parseLetter(this.pendingLog?.letter||'');
    const pl=this.pendingLog||{};
    const entry={
      text: pl.conversation?.filter(m=>m.role==='user').map(m=>m.content).join(' ') || '',
      conversation:(pl.conversation||[]).map(m=>({role:m.role,content:m.role==='assistant'?this.cleanText(m.content):m.content,image:m.image||null})),
      image: pl.image, tags:p.tags, score:p.score, letter:p.body,
      companion:this.profile?.name||'', lang:currentLang, created_at:new Date().toISOString()
    };
    await Store.addLog(entry);
    this._parsed=p;
    this.chat={active:false,image:null,messages:[],finished:false};
    this.toast(t('letter_saved'));
    this.showLetterSaved(p);
  },
  showLetterSaved(p){
    this.setView(`
      <div class="letter paw-letter">
        <h2>💌 ${t('letter_title')}</h2>
        <div class="body">${this.esc(p.body)}</div>
        <div class="divider"></div>
        <div><b>${t('letter_tags')}</b><div>${p.tags.map(x=>`<span class="tag">${this.esc(x)}</span>`).join('')}</div></div>
        <div style="margin-top:12px"><b>${t('letter_score')}</b> <span class="score-big">${p.score}</span><span class="muted"> / 5 · ${t('mood_labels')[p.score]}</span></div>
      </div>
      <div class="center muted" style="margin-top:12px">✓ ${currentLang==='zh'?'已经自动收进日历了':'Already saved to your calendar'}</div>
      <button class="btn primary block big" style="margin-top:12px" onclick="App.go('calendar')">📅 ${currentLang==='zh'?'去日历看看':'View calendar'}</button>
      <button class="btn ghost block" style="margin-top:8px" onclick="App.go('home')">${currentLang==='zh'?'回到首页':'Back home'}</button>`);
  },

  // ---------- calendar ----------
  moodFace(score){
    const faces=['😢','🙁','😐','🙂','😄'];
    return faces[Math.max(1,Math.min(5,score||3))-1];
  },
  renderCalendar(){
    const d=this.calDate, y=d.getFullYear(), m=d.getMonth();
    const first=new Date(y,m,1).getDay(), days=new Date(y,m+1,0).getDate();
    const today=new Date().toISOString().slice(0,10);
    let cells='';
    for(let i=0;i<first;i++) cells+='<div class="cal-cell empty"></div>';
    for(let day=1;day<=days;day++){
      const ds=`${y}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
      const logs=Store.logsOnDate(ds);
      const has=logs.length>0;
      const score=has?Math.round(logs.reduce((s,l)=>s+(l.score||3),0)/logs.length):0;
      cells+=`<div class="cal-cell ${has?'has':''} ${ds===today?'today':''}" ${has?`onclick="App.openDay('${ds}')"`:''}>
        <span>${day}</span>${has?`<span class="cal-face">${this.moodFace(score)}</span>`:''}</div>`;
    }
    const monthName = currentLang==='zh'?`${y} 年 ${m+1} 月`:new Date(y,m).toLocaleString('en',{month:'long',year:'numeric'});
    this.setView(`
      <h2>📅 ${t('cal_title')}</h2><p>${t('cal_sub')}</p>
      <div class="cal-head">
        <button class="btn ghost" onclick="App.shiftMonth(-1)">‹ ${t('cal_prev')}</button>
        <b>${monthName}</b>
        <button class="btn ghost" onclick="App.shiftMonth(1)">${t('cal_next')} ›</button>
      </div>
      <div class="cal-grid">${['日','一','二','三','四','五','六'].map(x=>`<div class="cal-dow">${currentLang==='en'?['S','M','T','W','T','F','S'][['日','一','二','三','四','五','六'].indexOf(x)]:x}</div>`).join('')}${cells}</div>`);
  },
  shiftMonth(n){ this.calDate=new Date(this.calDate.getFullYear(),this.calDate.getMonth()+n,1); this.renderCalendar(); },
  openDay(ds){
    const logs=Store.logsOnDate(ds);
    this._dayLogs=logs; this._day=ds;
    const l=logs[logs.length-1];
    const conv=(l.conversation||[]).map(m=>`<div class="msg ${m.role==='user'?'me':'them'}"><div class="bubble">${this.esc(m.content)}</div></div>`).join('');
    this.setView(`
      <button class="btn ghost" onclick="App.go('calendar')">← ${t('cal_back')}</button>
      <h2 style="margin-top:14px">${ds}</h2>
      ${logs.map((lg,i)=>`
        <div class="detail-section card">
          <h3>${this.moodFace(lg.score)} ${t('cal_detail')} ${logs.length>1?'#'+(i+1):''} <span class="muted">${t('letter_score')} ${lg.score}/5 · ${t('mood_labels')[lg.score]}</span></h3>
          ${lg.image?`<div class="detail-section"><b>${t('cal_image')}</b><br><img src="${lg.image}" style="max-width:100%;border-radius:14px;margin-top:8px"></div>`:`<p class="muted">${t('cal_no_image')}</p>`}
          ${(lg.tags||[]).length?`<div>${lg.tags.map(x=>`<span class="tag">${this.esc(x)}</span>`).join('')}</div>`:''}
          <div class="detail-section"><b>${t('cal_analysis')}</b>
            <div class="letter paw-letter" style="margin-top:8px"><div class="body">${this.esc(this.cleanText(lg.letter||lg.text||''))}</div></div></div>
          ${(lg.conversation||[]).length?`<div class="detail-section"><b>${t('cal_chat')}</b><div style="margin-top:8px">${conv}</div></div>`:''}
          <button class="btn ghost" style="margin-top:10px;font-size:13px" onclick="App.delLog('${lg.id}','${ds}')">🗑 ${currentLang==='zh'?'删除这天记录':'Delete this record'}</button>
        </div>`).join('')}`);
  },
  async delLog(id, ds){ await Store.deleteLog(id); this.toast(t('ok')); this.openDay(ds); },

  // ---------- journal list ----------
  async renderJournal(){
    const logs=[...(Store.logs||[])].sort((a,b)=>b.created_at.localeCompare(a.created_at));
    if(!logs.length){ this.setView(`<h2>📖 ${t('nav_journal')}</h2><div class="soft center"><p>${t('home_no_record')}</p></div>`); return; }
    this.setView(`<h2>📖 ${t('nav_journal')}</h2><p>${logs.length} ${currentLang==='zh'?'条记录':'records'}</p>`+
      logs.map(l=>`
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <b>${this.moodFace(l.score)} ${this.esc((l.text||'').slice(0,30))||'…'}</b>
            <span class="muted">${(l.created_at||'').slice(0,10)}</span></div>
          <div style="margin-top:6px">${(l.tags||[]).map(x=>`<span class="tag">${this.esc(x)}</span>`).join('')}</div>
          <div class="row" style="margin-top:10px">
            <button class="btn ghost" style="font-size:13px" onclick="App.openLog('${l.id}')">${currentLang==='zh'?'看详情':'Open'}</button>
            <button class="btn ghost" style="font-size:13px" onclick="App.delLogFromList('${l.id}')">🗑</button></div>
        </div>`).join(''));
  },
  openLog(id){
    const l=Store.logs.find(x=>String(x.id)===String(id)); if(!l) return;
    this.openDay((l.created_at||'').slice(0,10));
  },
  async delLogFromList(id){ await Store.deleteLog(id); this.go('journal'); },

  // ---------- weekly ----------
  renderWeekly(){
    const logs=Store.recentLogs(7);
    this.setView(`<h2>📈 ${t('weekly_title')}</h2><p>${t('weekly_sub')}</p>`);
    if(logs.length<2){ document.getElementById('view').innerHTML+=`<div class="soft center"><p>${t('weekly_need')}</p></div>`; return; }
    const days=[]; for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); days.push(d.toISOString().slice(0,10)); }
    const pts=days.map((ds,i)=>{ const l=Store.logsOnDate(ds); const s=l.length?Math.round(l.reduce((a,x)=>a+(x.score||3),0)/l.length):null; return {ds,s,i,l}; });
    const w=300,h=150,pad=20;
    const valid=pts.filter(p=>p.s!==null);
    const xOf=i=>pad+(i*(w-2*pad)/6), yOf=s=>h-pad-((s-1)*(h-2*pad)/4);
    const path=valid.map((p,k)=>`${k?'L':'M'} ${xOf(p.i)} ${yOf(p.s)}`).join(' ');
    const svg=`<svg viewBox="0 0 ${w} ${h}">
      <line x1="${pad}" y1="${yOf(1)}" x2="${w-pad}" y2="${yOf(1)}" stroke="#EADFD0"/>
      <line x1="${pad}" y1="${yOf(3)}" x2="${w-pad}" y2="${yOf(3)}" stroke="#EADFD0" stroke-dasharray="3 4"/>
      <line x1="${pad}" y1="${yOf(5)}" x2="${w-pad}" y2="${yOf(5)}" stroke="#EADFD0"/>
      <path d="${path}" fill="none" stroke="#C9988F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${pts.map(p=>p.s!==null?`<circle class="pt" cx="${xOf(p.i)}" cy="${yOf(p.s)}" r="6" fill="#C9988F" stroke="#fff" stroke-width="2" onclick="App.weeklyPoint('${p.ds}')"><title>${t('weekly_point_hint')}</title></circle>`:'').join('')}
      ${pts.map(p=>`<text x="${xOf(p.i)}" y="${h-2}" font-size="9" fill="#8A7A6E" text-anchor="middle">${p.ds.slice(8)}</text>`).join('')}
    </svg>`;
    document.getElementById('view').innerHTML+=`
      <div class="card"><h3>${t('weekly_chart')}</h3>
        <div class="chart">${svg}</div>
        <p class="muted center">${t('weekly_point_hint')}</p>
        <button class="btn primary block" onclick="App.genWeekly()">${t('weekly_gen')}</button>
      </div>
      <div id="weeklyReport">${(Store.reports||[]).length?this.weeklyLetterHTML(Store.reports[Store.reports.length-1]):''}</div>`;
  },
  weeklyPoint(ds){ this.openDay(ds); },
  async genWeekly(){
    const logs=Store.recentLogs(7);
    const convo=logs.map(l=>`${(l.created_at||'').slice(5,10)}: ${l.text||''} (score ${l.score}) tags ${(l.tags||[]).join('/')}`).join('\n');
    const busy=document.createElement('div'); busy.className='center'; busy.innerHTML='<span class="spinner"></span> '+t('loading');
    document.getElementById('weeklyReport').innerHTML=busy.outerHTML;
    try{
      const raw=await Store.chat([{role:'user',content:currentLang==='zh'?'请根据这些天的记录，写一封温柔的周复盘信，不要条目化：\n'+convo:'Write a warm weekly letter based on these days (not bullet points):\n'+convo}],'report');
      const rep=await Store.addReport({letter:raw});
      document.getElementById('weeklyReport').innerHTML=this.weeklyLetterHTML(rep&&rep.id?{id:rep.id,letter:raw,created_at:new Date().toISOString()}:{id:'',letter:raw});
    }catch(e){ this.toast(t('error')); }
  },
  weeklyLetterHTML(rep){
    return `<div class="card"><h3>💌 ${t('weekly_letter')}</h3>
      <div class="weekly-letter">${this.esc(rep.letter||'')}</div>
      ${rep.id?`<button class="btn ghost" style="margin-top:10px;font-size:13px" onclick="App.delReport('${rep.id}')">🗑 ${currentLang==='zh'?'删除周报':'Delete report'}</button>`:''}</div>`;
  },
  async delReport(id){ await Store.deleteReport(id); this.renderWeekly(); },

  // ---------- settings ----------
  async renderSettings(){
    const cfg=await Store.config();
    this.setView(`
      <h2>⚙️ ${t('set_title')}</h2>
      <div class="card">
        <h3>🌐 ${t('set_lang')}</h3>
        <div class="row" style="margin-top:10px">
          <button class="btn ${currentLang==='zh'?'primary':'ghost'}" onclick="App.setLanguage('zh')">中文</button>
          <button class="btn ${currentLang==='en'?'primary':'ghost'}" onclick="App.setLanguage('en')">English</button>
        </div>
      </div>
      <div class="card">
        <h3>${this.themAvatar()} ${t('set_companion')}</h3>
        <p>${this.esc(this.profile?.name||'')} · ${this.profile?.persona==='pet'?t('choose_pet'):t('choose_soul')}${this.profile?.role?' · '+tr('roles',this.profile.role):''}</p>
        <div class="row" style="margin-top:10px">
          <button class="btn ghost" style="font-size:13px" onclick="App.editCompanion()">${t('set_edit')}</button>
          <button class="btn ghost" style="font-size:13px" onclick="App.resetIdentity()">${t('set_reset_identity')}</button></div>
      </div>
      <div class="card">
        <h3>🔑 ${t('api_title')} <span class="badge">${cfg.has_key?t('set_api'):t('set_api_no')}</span></h3>
        <p class="muted">${t('api_hint')}</p>
        <div class="field"><label>${t('api_key')}</label>
          <input type="text" id="apiKeyInput" placeholder="${t('api_key_ph')}" value="${this.esc(Store.getConfig().api_key)}"></div>
        <div class="field"><label>${t('api_base')}</label>
          <input type="text" id="apiBaseInput" value="${this.esc(Store.getConfig().base_url)}"></div>
        <div class="field"><label>${t('api_model')}</label>
          <input type="text" id="apiModelInput" value="${this.esc(Store.getConfig().model)}"></div>
        <button class="btn primary block" onclick="App.saveApi()">${t('api_save')}</button>
      </div>
      <div class="card">
        <h3>🗄 ${t('set_data')}</h3>
        <p class="muted">${t('set_privacy')}</p>
        <div class="row" style="margin-top:12px">
          <button class="btn ghost" style="font-size:13px" onclick="App.exportData()">${t('set_export')}</button>
          <button class="btn ghost" style="font-size:13px" onclick="App.confirmClear()">${t('set_clear')}</button></div>
      </div>
      <div class="card" style="border-color:var(--rose)">
        <h3>🔄 ${currentLang==='zh'?'回到最开始':'Start over'}</h3>
        <p class="muted">${currentLang==='zh'?'清空伙伴设定和所有记录，回到最初选择「小宠物 / 同行伙伴」的界面。':'Reset your companion and all records, back to the very first choice screen.'}</p>
        <button class="btn primary block" style="margin-top:10px" onclick="App.confirmResetAll()">${currentLang==='zh'?'重新选择伙伴（回到最开始）':'Choose companion again (start over)'}</button>
      </div>
      <div class="soft center"><p>${t('install_hint')}</p></div>`);
  },
  setLanguage(l){ setLang(l); this.renderShell(); this.go(this.view); },
  saveApi(){
    Store.setConfig({
      api_key:(document.getElementById('apiKeyInput')?.value||'').trim(),
      base_url:(document.getElementById('apiBaseInput')?.value||'https://ark.cn-beijing.volces.com/api/v3').trim(),
      model:(document.getElementById('apiModelInput')?.value||'doubao-seed-2-1-lite-260915').trim()
    });
    this.toast(t('ok')); this.go('settings');
  },
  editCompanion(){ this.setup={persona:this.profile.persona,name:this.profile.name,traits:this.profile.traits||[],role:this.profile.role||''}; this.showSetup(2); },
  async resetIdentity(){ await Store.saveProfile({ready:false}); this.profile=null; this.showSetup(1); },
  exportData(){
    const data={profile:Store.profile,logs:Store.logs,reports:Store.reports};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='moodtrace-export.json'; a.click();
  },
  confirmClear(){
    if(confirm(t('set_clear_confirm'))){ this._clearStep=1; this.setView(`<div class="card center"><h3>${t('set_clear_confirm')}</h3>
      <div class="row" style="justify-content:center;margin-top:14px">
        <button class="btn ghost" onclick="App.go('settings')">${t('set_cancel')}</button>
        <button class="btn primary" onclick="App.doClear()">${t('set_confirm')}</button></div></div>`); }
  },
  async doClear(){ await Store.clearLogs(); for(const r of [...(Store.reports||[])]) await Store.deleteReport(r.id); this.toast(t('ok')); this.go('settings'); },
  confirmResetAll(){
    const msg=currentLang==='zh'?'确定回到最开始吗？伙伴设定和所有记录都会清空。':'Reset everything? Companion and all records will be cleared.';
    if(!confirm(msg)) return;
    this.setView(`<div class="card center"><h3>🔄 ${currentLang==='zh'?'回到最开始':'Start over'}</h3>
      <p>${msg}</p>
      <div class="row" style="justify-content:center;margin-top:14px">
        <button class="btn ghost" onclick="App.go('settings')">${t('set_cancel')}</button>
        <button class="btn primary" onclick="App.doResetAll()">${currentLang==='zh'?'确定':'Confirm'}</button></div></div>`);
  },
  async doResetAll(){
    try{
      await Store.clearLogs();
      for(const r of [...(Store.reports||[])]) await Store.deleteReport(r.id);
      await Store.saveProfile(null);
      this.profile=null; this.view='home';
      this.setup={persona:'pet',name:'',traits:[],role:''};
      this._voiceMode=false;
      this.renderShell();
      this.showSetup(1);
      this.toast(currentLang==='zh'?'回到最开始啦':'Back to the start');
    }catch(e){ this.toast(t('error')); }
  }
};

window.addEventListener('DOMContentLoaded', ()=>App.init());

