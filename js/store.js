/* Static version data layer: localStorage + direct Volcengine API (no backend). */
const Store = {
  K: { profile:'mt2_profile', logs:'mt2_logs', reports:'mt2_reports', key:'mt2_key', model:'mt2_model', base:'mt2_base' },
  async init(){
    this.profile=this.get('profile',null);
    this.logs=this.get('logs',[]);
    this.reports=this.get('reports',[]);
    return this.profile;
  },
  get(k, def){ try{ const v=localStorage.getItem(this.K[k]); return v?JSON.parse(v):def; }catch(e){ return def; } },
  set(k,v){ localStorage.setItem(this.K[k], JSON.stringify(v)); },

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
      const id = persona==='pet' ? `你是一只叫「${name}」的可爱小宠物，是用户的小伙伴。`
        : `你是用户设定的人物伙伴「${name}」，身份是${role||'好朋友'}。`;
      const head=id+`性格是${tt||'温柔'}。全程以这个身份说话，像真实伙伴，绝不说自己是AI/模型/程序，不用冰冷机器口吻。\n`;
      if(mode==='chat') return head+`现在陪用户聊TA分享的照片/心情。循序渐进像聊天：先自然回应氛围，再问一个具体轻松的小问题引导多说一点；每次只问一个问题，2-3句话，简短温柔，不要长篇分析和总结。等用户说结束才进入报告。
重要：只输出你亲口说的话，像真实聊天一样。严禁使用任何括号、动作描写、舞台提示（例如"（耳朵竖起来）""（歪头）""*笑了*"），不要描述你做了什么动作或表情，直接说话就行。绝不肉麻、绝不做心理诊断。`;
      return head+`请根据下面的对话，写一封『写给TA的信』作为今天的情绪日志。温暖、有画面感、像伙伴手写，不要条目化冷冰冰分析，不做心理诊断。自然融入氛围、复合情绪、一两个很小很轻的建议。最后给出3个简短情绪标签和1-5分情绪分。严格按格式：\n【信】\n（信件正文，温柔一点、可稍长）\n【标签】标签1｜标签2｜标签3\n【分数】3`;
    }
    const id = persona==='pet' ? `You are a cute pet named ${name}, the user's companion.`
      : `You are ${name}, the user's companion, who is their ${role||'close friend'}.`;
    const head=id+` Your personality is ${tt||'gentle'}. Stay fully in character, never say you are AI/model/program.\n`;
    if(mode==='chat') return head+`Chat with the user about their photo/mood step by step: react warmly, then ask ONE specific light question. Only one question at a time, 2-3 short sentences, never long analysis. Report comes later.
IMPORTANT: Output ONLY the words you say out loud, like a real chat. NEVER use parentheses, action descriptions, or stage directions (e.g. "(ears perk up)", "*smiles*"). Do not describe actions or expressions — just talk. Never mushy, never diagnose.`;
    return head+`Based on the conversation, write a heartfelt LETTER to the user as today's journal. Warm, vivid, like a note from a companion, not a clinical list, no diagnosis. Weave in the mood, mixed feelings, one or two tiny suggestions. Then 3 short tags and a 1-5 score. Format EXACTLY:\n【LETTER】\n(warm letter body)\n【TAGS】tag1 | tag2 | tag3\n【SCORE】3`;
  },
  async chat(messages, mode, image){
    const cfg=this.getConfig();
    if(!cfg.api_key) throw new Error('no_key');
    const lang=currentLang;
    // attach image to first user message
    const msgs=messages.map(m=>({role:m.role,content:m.content}));
    if(image && msgs.length){
      const firstUser=msgs.find(m=>m.role==='user');
      if(firstUser) firstUser.content=[{type:'image_url',image_url:{url:image}},{type:'text',text:firstUser.content||'这张图片'}];
    }
    const url=cfg.base_url.replace(/\/$/,'')+'/chat/completions';
    const resp=await fetch(url,{
      method:'POST',
      headers:{'Authorization':'Bearer '+cfg.api_key,'Content-Type':'application/json'},
      body:JSON.stringify({model:cfg.model,messages:[{role:'system',content:this.buildSystem(this.profile,lang,mode)},...msgs],temperature:0.8,max_tokens:1200})
    });
    const data=await resp.json().catch(()=>({}));
    if(!resp.ok){ throw new Error(data?.error?.message||('HTTP '+resp.status)); }
    return data.choices[0].message.content;
  }
};
