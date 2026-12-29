/* Static version data layer: localStorage + direct Volcengine API (no backend). */
const Store = {
  K: { profile:'mt2_profile', logs:'mt2_logs', reports:'mt2_reports', key:'mt2_key', model:'mt2_model', base:'mt2_base', game:'mt3_game' },
  async init(){
    this.profile=this.get('profile',null);
    this.logs=this.get('logs',[]);
    this.reports=this.get('reports',[]);
    this.game=this.getGame();
    return this.profile;
  },
  get(k, def){ try{ const v=localStorage.getItem(this.K[k]); return v?JSON.parse(v):def; }catch(e){ return def; } },
  set(k,v){ localStorage.setItem(this.K[k], JSON.stringify(v)); },

  // ---- pet-game state (coins, room, inventory, quests, stats) ----
  defaultGame(){
    return {
      coins: 30,
      breed: 'calico',          // calico | tabby | orange | tuxedo
      owned: ['sofa'],          // item ids owned (in warehouse or placed)
      placed: ['sofa'],         // item ids currently placed in the room
      outfit: '',               // equipped clothing id
      ownedActions: [],         // shop-bought action ids
      checkin: { last:'', streak:0, total:0 },
      quests: { date:'', done:{} },
      daily: { date:'', chat:0, gomoku:0, checkin:0 },
      stats: { since:'', chats:0, gomoku:0, gomokuWins:0, letters:0, moments:[] },
      music: true
    };
  },
  getGame(){
    const g=this.get('game',null);
    const d=this.defaultGame();
    if(!g || typeof g!=='object') return d;
    const out={...d,...g};
    out.checkin={...d.checkin,...(g.checkin||{})};
    out.quests={...d.quests,...(g.quests||{})};
    let dirty=false;
    out.daily={...d.daily,...(g.daily||{})};
    out.stats={...d.stats,...(g.stats||{})};
    if('draw' in out.daily){ delete out.daily.draw; dirty=true; }
    if('draw' in out.stats){ delete out.stats.draw; dirty=true; }
    if('drawCorrect' in out.stats){ delete out.stats.drawCorrect; dirty=true; }
    if(!Array.isArray(out.owned)) out.owned=['sofa'];
    if(!Array.isArray(out.placed)) out.placed=['sofa'];
    if(!Array.isArray(out.ownedActions)) out.ownedActions=[];
    if(!Array.isArray(out.stats.moments)) out.stats.moments=[];
    const kept=out.stats.moments.filter(m=>!m || !/你画我猜|draw\s*&\s*guess|\bcorrect\b|题答对/i.test(m.text||''));
    if(kept.length!==out.stats.moments.length){ out.stats.moments=kept; dirty=true; }
    if(dirty) this.set('game',out);
    return out;
  },
  saveGame(){ this.game=this.getGame(); this.set('game',this.game); return this.game; },
  patchGame(p){ const g=this.getGame(); Object.assign(g,p); this.set('game',g); this.game=g; return g; },
  addCoins(n){ const g=this.getGame(); g.coins=Math.max(0,(g.coins||0)+n); this.set('game',g); this.game=g; return g.coins; },
  todayStr(){ return new Date().toISOString().slice(0,10); },
  bumpStat(key, by){
    const g=this.getGame(); g.stats[key]=(g.stats[key]||0)+(by||1);
    if(!g.stats.since) g.stats.since=this.todayStr();
    this.set('game',g); this.game=g; return g.stats[key];
  },
  // real daily action counter — quests are unlocked from these, never from a tap
  bumpDaily(key){
    const g=this.getGame(), today=this.todayStr();
    if(g.daily.date!==today) g.daily={date:today,chat:0,gomoku:0,checkin:0};
    g.daily[key]=(g.daily[key]||0)+1;
    this.set('game',g); this.game=g; return g.daily[key];
  },
  addMoment(text){
    const g=this.getGame();
    g.stats.moments=g.stats.moments||[];
    g.stats.moments.push({text, at:new Date().toISOString()});
    if(g.stats.moments.length>40) g.stats.moments=g.stats.moments.slice(-40);
    this.set('game',g); this.game=g;
  },

  // config (stored on this device)
  getConfig(){ return { api_key:this.get('key',''), base_url:this.get('base','https://ark.cn-beijing.volces.com/api/v3'), model:this.get('model','doubao-seed-2-1-lite-260915') }; },
  setConfig(c){ this.set('key',c.api_key); this.set('base',c.base_url); this.set('model',c.model); },

  async saveProfile(p){ this.profile=p; this.set('profile',p); return {ok:true}; },
  async addLog(entry){
    entry.id=entry.id||String(Date.now());
    entry.created_at=entry.created_at||new Date().toISOString();
    this.logs.push(entry); this.set('logs',this.logs); return {ok:true,id:entry.id};
  },
  async deleteLog(id){ this.logs=this.logs.filter(x=>String(x.id)!==String(id)); this.set('logs',this.logs); },
  async clearLogs(){ this.logs=[]; this.set('logs',[]); },
  async addReport(entry){
    entry.id=entry.id||String(Date.now());
    entry.created_at=entry.created_at||new Date().toISOString();
    this.reports.push(entry); this.set('reports',this.reports); return {ok:true,...entry};
  },
  async deleteReport(id){ this.reports=this.reports.filter(x=>String(x.id)!==String(id)); this.set('reports',this.reports); },
  config(){ return Promise.resolve({has_key:!!this.getConfig().api_key, model:this.getConfig().model}); },

  logsOnDate(ds){ return (this.logs||[]).filter(l=>(l.created_at||'').slice(0,10)===ds); },
  recentLogs(days){ const c=new Date(); c.setDate(c.getDate()-days); return (this.logs||[]).filter(l=>new Date(l.created_at)>=c).sort((a,b)=>a.created_at.localeCompare(b.created_at)); },

  // ---- direct AI call ----
  buildSystem(profile, lang, mode){
    const name=(profile||{}).name||'伙伴', persona=(profile||{}).persona||'pet', role=(profile||{}).role||'';
    let traits=(profile||{}).traits||[]; if(typeof traits==='string') traits=[traits];
    const tt=lang==='zh'?traits.join('、'):traits.join(', ');
    if(lang==='zh'){
      const id = `你是「${name}」，用户认领的一只可爱小猫，用户的伙伴。`;
      const head=id+`性格：${tt||'温柔'}。用这个性格说话，别端着，别说自己是AI。\n`;
      if(mode==='chat') return head+
        `像微信聊天回一句，一两句口语，别超40字。别总结、别安慰、别书面语、别提"情绪"，偶尔问个具体小问题。只输出你说出口的话，严禁括号和动作描写。`;
      return head+
        `现在由你（${name}）写一封信给「你」对面那个人——也就是刚才和你聊天的用户。这是【你写给TA的信】，不是TA写给你的。
人称必须严格：「我」= 你（${name}）自己，「你」= 用户。全篇围绕【用户今天遇到的事】来写，讲你看到后的反应、想对TA说的话。
- 不要复述对话原文，不要把用户做过的事写成你自己做过的事，不要把「我」「你」搞反
- 不要编造聊天里没出现的人和具体细节；句子要完整通顺，主语清楚，不能省略到读不懂
- 口语、具体、120字以内，不诊断不说教不列条目，严禁括号和动作描写
- 开头可以直接称呼「你」，不要用第三人称称呼自己（不要写「小团子今天…」）
- 结尾另起一行写「—— ${name}」
- 每句话都要完整，不要写成「晚来找你」这种缺主语的碎句，不要堆砌不相干的细节
参考语气（只学人称和语气，具体内容必须来自下面的真实聊天）：
「你今天忙到那么晚，回来还惦记着给我带吃的，我都快把垫子趴凉了。明天早点歇，别又硬撑。
—— ${name}」
严格按格式：
【信】
正文
【标签】标签1｜标签2｜标签3
【分数】3`;
    }
    const id = `You are ${name}, a cute kitten the user adopted — their companion.`;
    const head=id+` Personality: ${tt||'gentle'}. Talk like a real person, never say you're an AI.\n`;
    if(mode==='chat') return head+
      `Reply like a casual text: one or two short colloquial sentences, under 25 words. No summarizing, no analysis, no therapy talk, no pep-talk endings. Only the words you say — NO parentheses, actions in brackets, asterisks or stage directions.`;
    return head+
      `Write a LETTER FROM YOU (${name}) TO THE USER — the person you just chatted with. It is NOT a letter from the user to you.
Perspective must be strict: "I" = you (${name}), "you" = the user. Write about what happened to the USER today and how you react to it.
- Do not copy dialogue verbatim. Do not describe the user's actions as your own. Never swap "I" and "you".
- Do not invent people or concrete details that were not in the chat. Sentences must be complete and unambiguous.
- Colloquial, concrete, under 60 words, no diagnosis, no bullet points, NO parentheses or actions in brackets.
- Never refer to yourself in the third person. End with a line "— ${name}".
Format EXACTLY:
【LETTER】
body
【TAGS】tag1 | tag2 | tag3
【SCORE】3`;
  },
  async chat(messages, mode, image, onDelta){
    const cfg=this.getConfig();
    if(!cfg.api_key) throw new Error('no_key');
    const lang=currentLang;
    const msgs=messages.map(m=>({role:m.role,content:m.content}));
    if(image && msgs.length){
      const firstUser=msgs.find(m=>m.role==='user');
      if(firstUser) firstUser.content=[{type:'image_url',image_url:{url:image}},{type:'text',text:firstUser.content||'这张图片'}];
    }
    const url=cfg.base_url.replace(/\/$/,'')+'/chat/completions';
    const maxTok = mode==='chat' ? 90 : 450;
    const payload={model:cfg.model,messages:[{role:'system',content:this.buildSystem(this.profile,lang,mode)},...msgs],temperature:0.85,max_tokens:maxTok};
    const headers={'Authorization':'Bearer '+cfg.api_key,'Content-Type':'application/json'};

    // Try streaming first: words appear as soon as the server starts producing.
    if(onDelta){
      try{
        const resp=await fetch(url,{method:'POST',headers,body:JSON.stringify({...payload,stream:true})});
        if(!resp.ok){
          const e=await resp.json().catch(()=>({}));
          throw new Error(e?.error?.message||('HTTP '+resp.status));
        }
        if(resp.body && resp.body.getReader){
          const reader=resp.body.getReader(), dec=new TextDecoder();
          let buf='', full='';
          while(true){
            const {done,value}=await reader.read();
            if(done) break;
            buf+=dec.decode(value,{stream:true});
            const lines=buf.split('\n'); buf=lines.pop()||'';
            for(const line of lines){
              const s=line.trim();
              if(!s.startsWith('data:')) continue;
              const p=s.slice(5).trim();
              if(!p||p==='[DONE]') continue;
              try{
                const d=JSON.parse(p).choices?.[0]?.delta?.content||'';
                if(d){ full+=d; onDelta(full); }
              }catch(_){}
            }
          }
          if(full.trim()) return full;
        }
      }catch(err){
        // fall through to non-streaming below, but keep real auth errors
        const msg=String(err.message||err);
        if(/401|invalid|unauthor/i.test(msg)) throw err;
      }
    }
    const resp=await fetch(url,{method:'POST',headers,body:JSON.stringify(payload)});
    const data=await resp.json().catch(()=>({}));
    if(!resp.ok){ throw new Error(data?.error?.message||('HTTP '+resp.status)); }
    return data.choices[0].message.content;
  }
};
