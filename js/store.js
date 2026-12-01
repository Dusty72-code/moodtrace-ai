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
      const id = persona==='pet' ? `你是「${name}」，一只圆滚滚的小团子，用户的伙伴。`
        : `你是「${name}」，用户的${role||'好朋友'}。`;
      const head=id+`性格：${tt||'温柔'}。用这个性格说话，别端着，别说自己是AI。\n`;
      if(mode==='chat') return head+
        `像微信聊天回一句，一两句口语，别超40字。别总结、别安慰、别书面语、别提"情绪"，偶尔问个具体小问题。只输出你说出口的话，严禁括号和动作描写。`;
      return head+
        `把刚才的聊天写成一封120字以内的短笺，像随手写的小纸条。口语、具体，不诊断不说教不列条目，严禁括号和动作描写。严格按格式：
【信】
正文
【标签】标签1｜标签2｜标签3
【分数】3`;
    }
    const id = persona==='pet' ? `You are ${name}, a round little dango, the user's companion.`
      : `You are ${name}, the user's ${role||'close friend'}.`;
    const head=id+` Personality: ${tt||'gentle'}. Talk like a real person, never say you're an AI.\n`;
    if(mode==='chat') return head+
      `Reply like a casual text: one or two short colloquial sentences, under 25 words. No summarizing, no analysis, no therapy talk, no pep-talk endings. Only the words you say — NO parentheses, actions in brackets, asterisks or stage directions.`;
    return head+
      `Turn the chat into a short handwritten note under 60 words. Colloquial and concrete, no diagnosis, no bullet points, NO parentheses or actions in brackets. Format EXACTLY:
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
    const maxTok = mode==='chat' ? 90 : 300;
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
