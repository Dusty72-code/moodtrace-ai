/* MoodTrace AI — kitten companion app */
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
        <div class="brand"><span class="dot">🐾</span><span>${t('app_name')}</span></div>
        <div class="top-right">
          <span class="coin-pill" onclick="App.go('checkin')">🪙 <b id="coinNum">${Store.getGame().coins}</b></span>
          <button class="lang-toggle" onclick="App.toggleLang()">${currentLang==='zh'?'EN':'中'}</button>
        </div>
      </div>
      <div id="view"></div>
      <div class="bottom-nav" id="nav"></div>
      <div id="toast"></div>`;
    this.renderNav();
  },
  refreshCoin(){
    const el=document.getElementById('coinNum'); if(el) el.textContent=Store.getGame().coins;
  },
  renderNav(){
    const items = [
      ['home','🏠','nav_home'],['shop','🛍️','nav_shop'],['games','🎮','nav_games'],
      ['diary','📖','nav_diary'],['settings','⚙️','nav_settings'],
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

  // ---------- adopt setup (single path: adopt a kitten) ----------
  setup: { breed:'calico', name:'', traits:[] },
  showSetup(){
    const s=this.setup;
    const breeds=Object.keys(Catalog.cats);
    this.setView(`
      <div class="setup-hero"><h1>${t('welcome_title')}</h1><p>${t('welcome_sub')}</p></div>
      <div class="breed-grid">${breeds.map(b=>{
        const c=Catalog.cats[b];
        return `<div class="breed-card ${s.breed===b?'sel':''}" onclick="App.pickBreed('${b}')">
          <img data-breed="${b}" src="${Cat.portrait(b)}" alt="${c.name}" style="width:100%;height:88px;object-fit:contain;display:block">
          <b>${currentLang==='zh'?c.name:c.en}</b></div>`;
      }).join('')}</div>
      <div class="card">
        <div class="field"><label>${t('setup_name')}</label>
          <input type="text" id="setupName" placeholder="${t('setup_name_ph')}" value="${this.esc(s.name)}"></div>
        <div class="field"><label>${t('setup_traits_pet')}</label>
          <div class="chips">${['gentle','lively','clingy','shy','playful','calm','sunny','foodie','goofy','tsundere'].map(k=>`<div class="chip ${s.traits.includes(k)?'sel':''}" onclick="App.toggleTrait('${k}',this)">${tr('traits',k)}</div>`).join('')}</div></div>
      </div>
      <button class="btn primary block big" onclick="App.finishSetup()">${t('adopt_btn')}</button>`);
    if(!Object.keys(Cat._portraitCache).length){
      Cat.preloadPortraits(()=>{
        document.querySelectorAll('.breed-card img').forEach(img=>{
          const u=Cat._portraitCache[img.dataset.breed]; if(u) img.src=u;
        });
        const sv=document.querySelector('.story-hero img');
        if(sv) sv.src=Cat.svg().match(/src="([^"]+)"/)?.[1]||sv.src;
      });
    }
  },
  pickBreed(b){ this.setup.breed=b; this.showSetup(); },
  toggleTrait(k, el){
    const i=this.setup.traits.indexOf(k);
    if(i>=0){this.setup.traits.splice(i,1);el.classList.remove('sel');}
    else{this.setup.traits.push(k);el.classList.add('sel');}
  },
  async finishSetup(skip){
    const nameEl=document.getElementById('setupName');
    if(nameEl) this.setup.name = nameEl.value.trim();
    const name=this.setup.name || (currentLang==='zh'?'小咪':'Mimi');
    const profile={ ready:true, persona:'pet', breed:this.setup.breed, name,
      traits:this.setup.traits.length?this.setup.traits:['gentle'], created_at:new Date().toISOString() };
    await Store.saveProfile(profile);
    Store.patchGame({ breed:this.setup.breed, stats:{...Store.getGame().stats, since:Store.todayStr()} });
    this.profile=profile;
    this.go('home');
    this.toast(currentLang==='zh'?`🐾 欢迎 ${name} 来到你的小家～`:`🐾 ${name} is happy to meet you～`);
    setTimeout(()=>{ const b=document.getElementById('catBubble'); if(b) b.textContent=currentLang==='zh'?'喵～以后请多关照！':'Meow～ let\'s be friends!'; Cat.play('轻盈一跳'); }, 400);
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

  // ---------- home: the kitten's room ----------
  go(view){
    Cat.stop(); Music.stop();
    if(typeof Games!=='undefined' && Games.stopAll) Games.stopAll();
    this.view = view;
    if(view==='home') this.renderHome();
    else if(view==='shop') this.renderShop();
    else if(view==='games') this.renderGames();
    else if(view==='diary') this.renderDiary();
    else if(view==='calendar') this.renderCalendar();
    else if(view==='journal') this.renderJournal();
    else if(view==='weekly') this.renderWeekly();
    else if(view==='checkin') this.renderCheckin();
    else if(view==='place') this.renderPlace();
    else if(view==='story') this.renderStory();
    else if(view==='quests') this.renderQuests();
    else if(view==='settings') this.renderSettings();
    this.refreshCoin();
  },
  roomHTML(id){
    const g=Store.getGame(), pos=g.placedPos||{};
    const items=(g.placed||[]).map(i=>Catalog.byId(i)).filter(Boolean);
    return `<div class="room" id="${id||'room'}">
      <div class="room-wall"></div><div class="room-window"><i class="room-mullion"></i><i class="room-mullion m2"></i></div>
      <div class="room-floor"></div>
      ${items.map(it=>Catalog.placeHTML(it,pos[it.id])).join('')}
      <div class="cat-holder" id="catHolder"></div>
      <div class="cat-bubble" id="catBubble">${t('pet_mood_idle')}</div>
    </div>`;
  },
  // drag furniture around the room; a tap (no movement) puts it back in the warehouse
  bindItemDrag(room){
    if(!room) return;
    room.querySelectorAll('.room-item').forEach(el=>{
      const id=el.dataset.item;
      let down=false, sx=0, sy=0, startX=0, startY=0, moved=0;
      const rect=()=>room.getBoundingClientRect();
      const el2pos=(p,r,el,isWall)=>{
        // keep the whole piece inside the room; floor pieces stay on the floor, wall pieces on the wall
        const maxX=Math.max(0, 100-(el.offsetWidth/Math.max(1,r.width))*100);
        const x=Math.max(0, Math.min(maxX, (p.clientX-r.left)/r.width*100));
        const rawY=(r.bottom-p.clientY)/r.height*100;
        const y=isWall ? Math.max(30, Math.min(80, rawY)) : Math.max(0, Math.min(30, rawY));
        return {x:Math.round(x), y:Math.round(y)};
      };
      const onDown=e=>{
        e.preventDefault(); e.stopPropagation(); down=true; moved=0;
        const p=e.touches?e.touches[0]:e; sx=p.clientX; sy=p.clientY;
        el._wall=el.classList.contains('wall');
        el.classList.add('dragging');
      };
      const onMove=e=>{
        if(!down) return; e.preventDefault();
        const p=e.touches?e.touches[0]:e;
        moved+=Math.abs(p.clientX-sx)+Math.abs(p.clientY-sy); sx=p.clientX; sy=p.clientY;
        const pos=el2pos(p,rect(),el,el._wall);
        el.style.left=pos.x+'%'; el.style.bottom=pos.y+'%';
        el._pos=pos;
      };
      const onUp=e=>{
        if(!down) return; down=false; el.classList.remove('dragging');
        if(moved<8){ this.pickPlaced(e,id); return; }
        const g=Store.getGame();
        const pos=Object.assign({},g.placedPos||{});
        if(el._pos) pos[id]=el._pos;
        Store.patchGame({placedPos:pos});
      };
      el.addEventListener('mousedown',onDown); el.addEventListener('touchstart',onDown,{passive:false});
      window.addEventListener('mousemove',onMove); window.addEventListener('touchmove',onMove,{passive:false});
      window.addEventListener('mouseup',onUp); window.addEventListener('touchend',onUp);
    });
  },
  mountCat(){
    const holder=document.getElementById('catHolder'); if(!holder) return;
    if(typeof Cat==='undefined'){ holder.innerHTML='<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:56px">🐱</div>'; return; }
    Cat.mount(holder);
    holder.addEventListener('click',()=>{
      const pool=Cat.pooledActions().filter(a=>a!=='乖乖坐');
      const a=pool[Math.floor(Math.random()*pool.length)]||'轻盈一跳';
      Cat.play(a);
      const b=document.getElementById('catBubble'); if(b) b.textContent='🐾 '+a;
      Store.bumpStat('chats');
    });
    const b=document.getElementById('catBubble');
    const moods=[t('pet_mood_idle'),t('pet_mood_happy'),currentLang==='zh'?'点点我，我有很多小动作～':'Tap me, I have lots of moves～',
      currentLang==='zh'?'要不要一起玩呀？':'Wanna play?',currentLang==='zh'?'喵～':'Meow～'];
    this._bubbleT=setInterval(()=>{ if(b) b.textContent=moods[Math.floor(Math.random()*moods.length)]; },5500);
  },
  renderHome(){
    const p=this.profile||{}, g=Store.getGame();
    const questDone=this.questStatus();
    const badge=Object.values(questDone).filter(Boolean).length;
    this.setView(`
      ${this.roomHTML('homeRoom')}
      <div class="home-actions">
        <button class="act-btn primary" onclick="App.startChat()"><span>💬</span><b>${t('btn_record')}</b></button>
        <button class="act-btn" onclick="App.go('checkin')"><span>📅</span><b>${t('checkin')}</b></button>
        <button class="act-btn" onclick="App.go('place')"><span>🛋️</span><b>${t('place')}</b></button>
        <button class="act-btn" onclick="App.go('quests')"><span>✅</span><b>${t('quests')}</b>${badge<4?'<i class="act-dot"></i>':''}</button>
        <button class="act-btn" onclick="App.go('story')"><span>📖</span><b>${t('story')}</b></button>
        <button class="act-btn" onclick="App.openActionSheet()"><span>🎬</span><b>${currentLang==='zh'?'动作':'Actions'}</b></button>
      </div>
      <div class="card home-note">
        <b>🐾 ${this.esc(p.name||'')}</b>
        <span class="muted"> · ${currentLang==='zh'?'今天也在等你回家':'is waiting for you today'}</span>
      </div>`);
    this.mountCat();
    this.bindItemDrag(document.getElementById('homeRoom'));
  },
  // small cat avatar for chat bubbles — uses the real 3D-rendered portrait when ready
  themAvatar(){
    const c=Cat.coat();
    const url=(typeof Cat!=='undefined' && Cat._portraitCache && Cat._portraitCache[(Store.getGame().breed)||'calico'])||'';
    if(url) return `<span class="mini-avatar" style="background:linear-gradient(160deg,#FFF8F0,#F3DFD8)">
      <img src="${url}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 18%;transform:scale(1.22);transform-origin:50% 30%"></span>`;
    return `<span class="mini-avatar" style="background:linear-gradient(160deg,#FFF8F0,#F3DFD8)">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 40 L18 16 L40 30 Z" fill="${c.base}" stroke="${c.patch2}" stroke-width="2"/>
        <path d="M78 40 L82 16 L60 30 Z" fill="${c.patch1}" stroke="${c.patch2}" stroke-width="2"/>
        <ellipse cx="50" cy="54" rx="34" ry="30" fill="${c.base}" stroke="${c.patch2}" stroke-width="2"/>
        <path d="M50 24 q34 0 34 30 q-18 6 -34 -6 Z" fill="${c.patch1}" opacity=".9"/>
        <ellipse cx="38" cy="54" rx="4" ry="5.5" fill="#4A3E38"/><ellipse cx="62" cy="54" rx="4" ry="5.5" fill="#4A3E38"/>
        <path d="M47 65 l6 0 l-3 4 Z" fill="#E8A79E"/>
        <ellipse cx="30" cy="62" rx="5" ry="3" fill="#F0B2A8" opacity=".6"/><ellipse cx="70" cy="62" rx="5" ry="3" fill="#F0AFA6" opacity=".6"/>
      </svg></span>`;
  },

  // ---------- check-in ----------
  renderCheckin(){
    const g=Store.getGame(), today=Store.todayStr();
    const done=g.checkin.last===today;
    this.setView(`
      <h2>📅 ${t('checkin_title')}</h2>
      <div class="card center checkin-card">
        <div class="checkin-coin">🪙</div>
        <h1 style="margin:8px 0">+10</h1>
        <p>${t('checkin_reward')}</p>
        <div class="stat-row">
          <div><b>${g.checkin.streak||0}</b><span>${t('checkin_streak')}</span></div>
          <div><b>${g.checkin.total||0}</b><span>${t('checkin_total')}</span></div>
        </div>
        <button class="btn primary block big" style="margin-top:14px" ${done?'disabled':''} onclick="App.doCheckin()">
          ${done?'✓ '+t('checkin_done'):t('checkin_get')}</button>
      </div>`);
    this.refreshCoin();
  },
  doCheckin(){
    const g=Store.getGame(), today=Store.todayStr();
    if(g.checkin.last===today) return;
    const yest=new Date(); yest.setDate(yest.getDate()-1);
    const streak=g.checkin.last===yest.toISOString().slice(0,10)?(g.checkin.streak||0)+1:1;
    Store.patchGame({ checkin:{ last:today, streak, total:(g.checkin.total||0)+1 } });
    Store.addMoment(currentLang==='zh'?'连续签到 '+streak+' 天':'Checked in for '+streak+' days in a row');
    Store.bumpDaily('checkin');
    this.completeQuest('checkin');
    this.renderCheckin();
  },

  // ---------- daily quests (verified against real daily actions) ----------
  questStatus(){
    const g=Store.getGame(), today=Store.todayStr();
    if(g.quests.date!==today){ Store.patchGame({ quests:{ date:today, done:{} } }); return {}; }
    return g.quests.done||{};
  },
  questProgress(k){
    const g=Store.getGame(), today=Store.todayStr();
    const d=(g.daily&&g.daily.date===today)?g.daily:{chat:0,gomoku:0,draw:0,checkin:0};
    if(k==='checkin') return (g.checkin.last===today)?1:0;
    return d[k]||0;
  },
  questList(){
    return [
      ['checkin','📅',t('quest_checkin'),10],
      ['chat','💬',t('quest_chat'),5],
      ['gomoku','⚫',t('quest_gomoku'),8],
      ['play','🎮',currentLang==='zh'?'玩一局小游戏':'Play a mini game',8]
    ];
  },
  renderQuests(){
    const done=this.questStatus();
    this.setView(`<h2>✅ ${t('quest_title')}</h2><p class="muted">${currentLang==='zh'?'真正完成后才会自动发放金币，不能空领～':'Coins are paid only after you actually finish～'}</p>`+
      this.questList().map(([k,ico,label,coin])=>{
        const prog=this.questProgress(k), ok=done[k];
        return `<div class="card quest-row">
          <span class="q-ico">${ico}</span>
          <div style="flex:1"><b>${label}</b><div class="muted">🪙 +${coin} · ${currentLang==='zh'?'今日进度':'Today'} ${Math.min(prog,1)}/1</div></div>
          <button class="btn ${ok?'ghost':'primary'}" style="font-size:13px;padding:8px 14px" ${ok?'disabled':''} onclick="App.questGo('${k}')">
            ${ok?'✓ '+t('quest_claimed'):(currentLang==='zh'?'去完成':'Go')}</button>
        </div>`;
      }).join(''));
  },
  questGo(k){
    if(k==='checkin') this.go('checkin');
    else if(k==='chat') this.startChat();
    else if(k==='gomoku'){ this.go('games'); Games.startGomoku(); }
    else if(k==='play'){ this.go('games'); }
  },
  // called by real actions; requires a real daily action before paying, once per day
  completeQuest(k){
    const done=this.questStatus();
    if(done[k]) return false;
    if(this.questProgress(k)<1) return false;   // hard gate: must actually have done it
    const q=this.questList().find(x=>x[0]===k); if(!q) return false;
    done[k]=true;
    Store.patchGame({ quests:{ date:Store.todayStr(), done } });
    Store.addCoins(q[3]);
    this.toast(q[1]+' 🪙 +'+q[3]);
    if(this.view==='quests') this.renderQuests();
    this.refreshCoin();
    return true;
  },

  // ---------- room placement / warehouse ----------
  renderPlace(){
    const g=Store.getGame();
    const owned=(g.owned||[]).map(i=>Catalog.byId(i)).filter(x=>x && x.cat!=='outfit' && x.cat!=='action');
    const placed=g.placed||[];
    this.setView(`
      <h2>🛋️ ${t('room_title')}</h2>
      <p class="muted">${t('place_hint')}</p>
      ${this.roomHTML('placeRoom')}
      <h3 style="margin-top:16px">${t('warehouse')}</h3>
      <div class="item-grid">${owned.map(it=>`
        <div class="item-cell ${placed.includes(it.id)?'in-room':''}" onclick="App.togglePlace('${it.id}')">
          <div class="item-thumb">${Catalog.thumb(it)}</div>
          <b>${currentLang==='zh'?it.name:it.en}</b>
          <span class="muted">${placed.includes(it.id)?t('pick_up'):t('put_in')}</span>
        </div>`).join('')}</div>`);
    this.mountCat();
    this.bindItemDrag(document.getElementById('placeRoom'));
  },
  togglePlace(id){
    const g=Store.getGame(), placed=[...(g.placed||[])];
    const i=placed.indexOf(id);
    if(i>=0) placed.splice(i,1); else placed.push(id);
    Store.patchGame({ placed });
    this.renderPlace();
  },
  pickPlaced(e,id){
    e.stopPropagation();
    const g=Store.getGame(), placed=(g.placed||[]).filter(x=>x!==id);
    Store.patchGame({ placed });
    this.toast(t('pick_up')); this.renderPlace();
  },

  // ---------- shop ----------
  shopCat:'furniture',
  renderShop(){
    const cats=['furniture','decor','toy','outfit','action'];
    const g=Store.getGame();
    const items=Catalog.byCat(this.shopCat);
    this.setView(`
      <h2>🛍️ ${t('shop_title')}</h2>
      <div class="shop-tabs">${cats.map(c=>`<div class="shop-tab ${this.shopCat===c?'sel':''}" onclick="App.shopCat='${c}';App.renderShop()">${t('shop_cat_'+c)}</div>`).join('')}</div>
      <div class="shop-scroll"><div class="shop-grid">${items.map(it=>{
        const owned=(g.owned||[]).includes(it.id) || (g.ownedActions||[]).includes(it.id);
        const equipped=g.outfit===it.id;
        return `<div class="shop-card">
          <div class="shop-thumb">${Catalog.thumb(it)}</div>
          <b>${currentLang==='zh'?it.name:it.en}</b>
          <div class="shop-price">🪙 ${it.price}</div>
          ${owned
            ? (it.cat==='outfit'?`<button class="btn ${equipped?'ghost':'primary'}" style="font-size:12px;padding:7px 10px" onclick="App.toggleOutfit('${it.id}')">${equipped?t('shop_unequip'):t('shop_equip')}</button>`:`<span class="owned-tag">✓ ${t('shop_owned')}</span>`)
            : `<button class="btn primary" style="font-size:12px;padding:7px 10px" onclick="App.buy('${it.id}')">${t('shop_buy')}</button>`}
        </div>`;
      }).join('')}</div></div>`);
  },
  buy(id){
    const it=Catalog.byId(id); if(!it) return;
    const g=Store.getGame();
    if(g.coins<it.price){ this.toast(t('shop_not_enough')); return; }
    Store.addCoins(-it.price);
    if(it.cat==='action'){
      Store.patchGame({ ownedActions:[...(g.ownedActions||[]), it.id] });
      this.toast(t('shop_action_bought'));
    } else {
      Store.patchGame({ owned:[...(g.owned||[]), it.id] });
      if(it.cat==='toy'||it.cat==='furniture'||it.cat==='decor'){
        Store.patchGame({ placed:[...(Store.getGame().placed||[]), it.id] });
      }
      this.toast(t('shop_bought'));
    }
    this.renderShop();
  },
  toggleOutfit(id){
    const g=Store.getGame();
    Store.patchGame({ outfit: g.outfit===id ? '' : id });
    if(typeof Cat!=='undefined' && Cat.syncOutfit) Cat.syncOutfit();
    this.renderShop();
  },

  // ---------- action panel: 打断当前动作，立刻做指定动作（含已购商店动作），做完回到待机 ----------
  openActionSheet(){
    if(document.getElementById('actionSheet')) return;
    const all=typeof Cat!=='undefined'?Cat.pooledActions():[];
    const list=[...new Set(all)].filter(a=>a!=='踱步');
    const equip=typeof Cat!=='undefined' && Cat.CustomAction?Cat.CustomAction:null;
    const btns=list.map(a=>`<button class="btn ghost" style="font-size:13px;padding:9px 6px" onclick="App.pickAction('${a}')">${(Cat.ACTION_EMOJI&&Cat.ACTION_EMOJI[a])||'🐾'} ${a}</button>`).join('');
    const d=document.createElement('div');
    d.id='actionSheet';
    d.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(60,40,30,.42);display:flex;align-items:flex-end;justify-content:center;';
    d.innerHTML=`<div style="background:#FFF9F2;width:100%;max-width:520px;max-height:72vh;overflow:auto;border-radius:22px 22px 0 0;padding:16px 14px 24px;box-shadow:0 -6px 24px rgba(80,50,30,.25)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="font-size:16px">🎬 ${currentLang==='zh'?'让小猫做什么？':'What should the kitten do?'}</b>
        <button class="btn ghost" style="padding:6px 12px" onclick="document.getElementById('actionSheet').remove()">✕</button>
      </div>
      <p class="muted" style="font-size:12px;margin:0 0 10px">${currentLang==='zh'?'点一个动作，小猫会立刻停下当前动作去做它，做完自动回到待机。':'Tap a move — the kitten interrupts what it is doing, performs it, then goes back to idle.'}</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${btns}</div>
    </div>`;
    d.addEventListener('click',e=>{ if(e.target===d) d.remove(); });
    document.body.appendChild(d);
  },
  pickAction(name){
    const el=document.getElementById('actionSheet'); if(el) el.remove();
    if(typeof Cat==='undefined' || !Cat.ready) return;
    Cat.play(name);
    const b=document.getElementById('catBubble');
    if(b) b.textContent=((Cat.ACTION_EMOJI&&Cat.ACTION_EMOJI[name])||'🐾')+' '+name;
  },

  // ---------- games ----------
  renderGames(){
    const best=(Store.getGame().cakeBest||0);
    this.setView(`
      <h2>🎮 ${t('games_title')}</h2>
      <div class="card game-card" onclick="Games.startPlane()">
        <div class="game-emoji">✈️</div>
        <div><b>${currentLang==='zh'?'小猫打飞机':'Kitten Sky Defense'}</b><p>${currentLang==='zh'?'左右操控飞机自动开炮，把俯冲下来的敌机全打掉 · 24 种随机关卡':'Move left & right — your plane fires nonstop. Clear waves of incoming planes · 24 random stages'}</p></div>
      </div>
      <div class="card game-card" onclick="Games.startCake()">
        <div class="game-emoji">🎂</div>
        <div><b>${currentLang==='zh'?'小猫跳蛋糕':'Kitten Cake Hop'}</b><p>${currentLang==='zh'?`1 分钟里跳上尽可能多的蛋糕 · 最高纪录 ${best} 个`:`Hop onto as many cakes as you can in 60s · Best ${best}`}</p></div>
      </div>
      <div class="card game-card" onclick="Games.startGomoku()">
        <div class="game-emoji">⚫</div>
        <div><b>${t('game_gomoku')}</b><p>${currentLang==='zh'?'和小猫对弈，赢了奖励 10 金币':'Play the kitten — win for +10 coins'}</p></div>
      </div>`);
  },

  // ---------- story / memoir ----------
  renderStory(){
    const g=Store.getGame(), s=g.stats||{};
    const days=s.since?Math.max(1,Math.floor((Date.now()-new Date(s.since).getTime())/86400000)+1):1;
    const moments=s.moments||[];
    // pick the most meaningful moment: prefer a win or a good draw round
    const highlight=moments.find(m=>/赢|won|wrote|信|答对|correct/.test(m.text)) || moments[moments.length-1];
    const best=highlight?highlight.text:(currentLang==='zh'?'故事才刚刚开始，今天就是第一章～':'The story just began — today is chapter one～');
    const recent=moments.slice(-4).reverse();
    this.setView(`
      <h2>📖 ${t('story_title')}</h2>
      <div class="story-hero">
        <div style="width:130px;height:130px">${Cat.svg()}</div>
        <div><b>${this.esc(this.profile?.name||'')}</b><p>${currentLang==='zh'?'和你一起的每一天都算数':'Every day with you counts'}</p></div>
      </div>
      <div class="story-grid">
        <div class="story-stat"><b>${days}</b><span>${t('story_days')}</span></div>
        <div class="story-stat"><b>${s.gomoku||0}</b><span>${t('story_gomoku')}</span></div>
        <div class="story-stat"><b>${s.draw||0}</b><span>${t('story_draw')}</span></div>
        <div class="story-stat"><b>${s.drawCorrect||0}</b><span>${t('story_correct')}</span></div>
        <div class="story-stat"><b>${s.chats||0}</b><span>${t('story_chats')}</span></div>
        <div class="story-stat"><b>${s.letters||0}</b><span>${t('story_letters')}</span></div>
      </div>
      <div class="card"><h3>💛 ${t('story_moment')}</h3><p>${this.esc(best)}</p></div>
      ${recent.length?`<div class="card"><h3>🕰 ${currentLang==='zh'?'最近的回忆':'Recent memories'}</h3>${
        recent.map(m=>`<p style="border-left:3px solid var(--rose);padding-left:10px;margin:8px 0">${this.esc(m.text)}</p>`).join('')
      }</div>`:''}
      <button class="btn ${Music.on?'primary':'ghost'} block" onclick="App.toggleMusic()">
        🎵 ${Music.on?t('story_music_on'):t('story_music_off')}</button>`);
  },
  toggleMusic(){
    const on=Music.toggle();
    Store.patchGame({ music:on });
    this.toast(on?'🎵 ♪':'♪');
    this.renderStory();
  },
  toggleMusicFrom(from){
    const on=Music.toggle();
    Store.patchGame({ music:on });
    this.toast(on?'🎵 ♪':'♪');
    if(from==='settings') this.renderSettings(); else this.renderStory();
  },

  // ---------- diary hub (calendar + journal + weekly) ----------
  diaryTab:'calendar',
  renderDiary(){
    this.setView(`
      <div class="shop-tabs">
        <div class="shop-tab ${this.diaryTab==='calendar'?'sel':''}" onclick="App.diaryTab='calendar';App.renderDiary()">📅 ${t('cal_title')}</div>
        <div class="shop-tab ${this.diaryTab==='journal'?'sel':''}" onclick="App.diaryTab='journal';App.renderDiary()">📖 ${t('nav_journal')}</div>
        <div class="shop-tab ${this.diaryTab==='weekly'?'sel':''}" onclick="App.diaryTab='weekly';App.renderDiary()">📈 ${t('weekly_title')}</div>
      </div>
      <div id="diaryBody"></div>`);
    const body=document.getElementById('diaryBody');
    if(this.diaryTab==='calendar') this.renderCalendar(body);
    else if(this.diaryTab==='journal') this.renderJournal(body);
    else this.renderWeekly(body);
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
      Store.bumpStat('chats');
      Store.bumpDaily('chat');
      this.completeQuest('chat');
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
    Store.bumpStat('letters');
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
      <button class="btn primary block big" style="margin-top:12px" onclick="App.diaryTab='calendar';App.go('diary')">📅 ${currentLang==='zh'?'去日历看看':'View calendar'}</button>
      <button class="btn ghost block" style="margin-top:8px" onclick="App.go('home')">${currentLang==='zh'?'回到首页':'Back home'}</button>`);
  },

  // ---------- calendar ----------
  moodFace(score){
    const faces=['😢','🙁','😐','🙂','😄'];
    return faces[Math.max(1,Math.min(5,score||3))-1];
  },
  renderCalendar(host){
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
    const html=`
      <div class="cal-head">
        <button class="btn ghost" onclick="App.shiftMonth(-1)">‹ ${t('cal_prev')}</button>
        <b>${monthName}</b>
        <button class="btn ghost" onclick="App.shiftMonth(1)">${t('cal_next')} ›</button>
      </div>
      <div class="cal-grid">${['日','一','二','三','四','五','六'].map(x=>`<div class="cal-dow">${currentLang==='en'?['S','M','T','W','T','F','S'][['日','一','二','三','四','五','六'].indexOf(x)]:x}</div>`).join('')}${cells}</div>`;
    if(host) host.innerHTML=html; else this.setView(`<h2>📅 ${t('cal_title')}</h2><p>${t('cal_sub')}</p>`+html);
  },
  shiftMonth(n){ this.calDate=new Date(this.calDate.getFullYear(),this.calDate.getMonth()+n,1); this.renderCalendar(document.getElementById('diaryBody')); },
  openDay(ds){
    const logs=Store.logsOnDate(ds);
    this._dayLogs=logs; this._day=ds;
    const l=logs[logs.length-1];
    const conv=(l.conversation||[]).map(m=>`<div class="msg ${m.role==='user'?'me':'them'}"><div class="bubble">${this.esc(m.content)}</div></div>`).join('');
    this.setView(`
      <button class="btn ghost" onclick="App.go('diary')">← ${t('cal_back')}</button>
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
  async renderJournal(host){
    const logs=[...(Store.logs||[])].sort((a,b)=>b.created_at.localeCompare(a.created_at));
    let html;
    if(!logs.length){ html=`<div class="soft center"><p>${t('home_no_record')}</p></div>`; }
    else html=`<p>${logs.length} ${currentLang==='zh'?'条记录':'records'}</p>`+
      logs.map(l=>`
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <b>${this.moodFace(l.score)} ${this.esc((l.text||'').slice(0,30))||'…'}</b>
            <span class="muted">${(l.created_at||'').slice(0,10)}</span></div>
          <div style="margin-top:6px">${(l.tags||[]).map(x=>`<span class="tag">${this.esc(x)}</span>`).join('')}</div>
          <div class="row" style="margin-top:10px">
            <button class="btn ghost" style="font-size:13px" onclick="App.openLog('${l.id}')">${currentLang==='zh'?'看详情':'Open'}</button>
            <button class="btn ghost" style="font-size:13px" onclick="App.delLogFromList('${l.id}')">🗑</button></div>
        </div>`).join('');
    if(host) host.innerHTML=html; else this.setView(`<h2>📖 ${t('nav_journal')}</h2>`+html);
  },
  openLog(id){
    const l=Store.logs.find(x=>String(x.id)===String(id)); if(!l) return;
    this.openDay((l.created_at||'').slice(0,10));
  },
  async delLogFromList(id){ await Store.deleteLog(id); this.go('journal'); },

  // ---------- weekly ----------
  renderWeekly(host){
    const logs=Store.recentLogs(7);
    const box=host||document.getElementById('view');
    if(!host) box.innerHTML=`<h2>📈 ${t('weekly_title')}</h2><p>${t('weekly_sub')}</p>`;
    if(logs.length<2){ box.innerHTML+=`<div class="soft center"><p>${t('weekly_need')}</p></div>`; return; }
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
    box.innerHTML+=`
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
      <div class="card coin-card">
        <div><span style="font-size:26px">🪙</span> <b>${Store.getGame().coins}</b> ${t('coins')}</div>
        <button class="btn ghost" style="font-size:13px;padding:8px 14px" onclick="App.go('checkin')">${t('checkin')} →</button>
      </div>
      <div class="card">
        <h3>🌐 ${t('set_lang')}</h3>
        <div class="row" style="margin-top:10px">
          <button class="btn ${currentLang==='zh'?'primary':'ghost'}" onclick="App.setLanguage('zh')">中文</button>
          <button class="btn ${currentLang==='en'?'primary':'ghost'}" onclick="App.setLanguage('en')">English</button>
        </div>
      </div>
      <div class="card">
        <h3>${this.themAvatar()} ${t('set_companion')}</h3>
        <p>${this.esc(this.profile?.name||'')} · ${currentLang==='zh'?(Catalog.cats[Store.getGame().breed]?.name||'小猫'):(Catalog.cats[Store.getGame().breed]?.en||'Kitten')}</p>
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
        <p class="muted">${currentLang==='zh'?'清空小猫设定、金币和所有记录，回到认领小猫的界面。':'Reset your kitten, coins and all records, back to the adoption screen.'}</p>
        <button class="btn primary block" style="margin-top:10px" onclick="App.confirmResetAll()">${currentLang==='zh'?'重新认领小猫':'Adopt a new kitten'}</button>
      </div>
      <div class="card">
        <h3>🎵 ${t('story_music')}</h3>
        <div class="row" style="margin-top:10px">
          <button class="btn ${Music.on?'primary':'ghost'}" onclick="App.toggleMusicFrom('settings')">${Music.on?t('story_music_on'):t('story_music_off')}</button>
        </div>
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
  editCompanion(){ this.setup={breed:Store.getGame().breed,name:this.profile.name,traits:this.profile.traits||[]}; this.showSetup(); },
  async resetIdentity(){ await Store.saveProfile({ready:false}); this.profile=null; this.setup={breed:'calico',name:'',traits:[]}; this.showSetup(); },
  exportData(){
    const data={profile:Store.profile,logs:Store.logs,reports:Store.reports,game:Store.getGame()};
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
    const msg=currentLang==='zh'?'确定回到最开始吗？小猫、金币和所有记录都会清空。':'Reset everything? Kitten, coins and all records will be cleared.';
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
      Store.set('game',Store.defaultGame());
      this.profile=null; this.view='home';
      this.setup={breed:'calico',name:'',traits:[]};
      this._voiceMode=false;
      this.renderShell();
      this.showSetup();
      this.toast(currentLang==='zh'?'回到最开始啦':'Back to the start');
    }catch(e){ this.toast(t('error')); }
  }
};

window.addEventListener('DOMContentLoaded', ()=>App.init());

