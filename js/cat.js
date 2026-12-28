/* cat.js — 程序化 Q 版 3D 小猫的装配与驱动（配合 cat_model.js / cat_anim.js）
 * 对外 API 保持不变：portrait / preloadPortraits / svg / mount / stop / play /
 * pooledActions / actions / shopActions / coat / moveTo / ACTION_EMOJI ...
 */
const Cat = {
  renderer:null, scene:null, camera:null, model:null, holder:null,
  cur:null, action:null, actionT:0, actionDur:0, actionLoop:false,
  ready:false, t:0, raf:null, dragYaw:0, yaw:0, moveTimer:null, _idleT:null,
  _portraitCache:{}, _pRenderer:null, _pScene:null, _pCam:null, _buildKey:null,
  SCALE:0.56,

  actions: [
    '伸懒腰','打哈欠','舔爪子','洗洗脸','玩毛线球','追尾巴','打滚','轻盈一跳',
    '蜷着睡','眯眼打盹','伸出手','慢慢眨眼','乖乖坐','开心蹦','害羞捂脸',
    '晕乎乎','吃小鱼干','抓蝴蝶','歪头看看','委屈巴巴','得意扬扬','呼噜呼噜',
    '摇尾巴','抖抖毛','伸舌头','蹭蹭你'
  ],
  // 商店动作：key = Catalog 动作商品 id，value = 对应动画名（动作面板/待机随机池都会用到）
  shopActions: {
    act_spin:'转圈圈', act_backflip:'后空翻', act_dance:'扭扭舞', act_sing:'喵喵唱', act_beg:'讨小鱼干',
    act_hug:'蹭蹭你', act_yawn:'打哈欠', act_stretch:'伸懒腰', act_sleep:'蜷着睡', act_nap:'眯眼打盹',
    act_purr:'呼噜呼噜', act_tail:'追尾巴', act_jump:'开心蹦', act_dizzy:'晕乎乎', act_wash:'洗洗脸',
    act_lick:'舔爪子', act_proud:'得意扬扬', act_sad:'委屈巴巴', act_cover:'害羞捂脸', act_paw:'玩毛线球',
    act_butterfly:'抓蝴蝶'
  },
  ACTION_EMOJI:{
    '抓蝴蝶':'🦋','玩毛线球':'🧶','吃小鱼干':'🐟','讨小鱼干':'🐟','追尾巴':'💨',
    '打滚':'🌀','害羞捂脸':'😳','晕乎乎':'💫','打哈欠':'😴','蜷着睡':'💤',
    '呼噜呼噜':'💗','蹭蹭你':'💗','扭扭舞':'🎵','喵喵唱':'🎤','后空翻':'✨','转圈圈':'✨'
  },
  // 动作播放时长（秒），让气泡文案和动作对上节奏
  DUR:{ '伸懒腰':2.8,'打哈欠':3.4,'舔爪子':2.6,'洗洗脸':2.8,'玩毛线球':3.0,'追尾巴':3.0,'打滚':2.8,'轻盈一跳':1.2,
    '蜷着睡':6.0,'眯眼打盹':3.4,'伸出手':2.0,'慢慢眨眼':2.6,'乖乖坐':4.2,'开心蹦':1.8,'害羞捂脸':2.6,'晕乎乎':3.0,
    '吃小鱼干':3.4,'抓蝴蝶':3.2,'歪头看看':2.4,'委屈巴巴':2.6,'得意扬扬':2.4,'呼噜呼噜':5.0,'摇尾巴':2.4,'抖抖毛':1.3,
    '伸舌头':2.0,'蹭蹭你':3.0,'转圈圈':1.8,'后空翻':1.5,'扭扭舞':3.0,'喵喵唱':3.0,'讨小鱼干':3.0,'踱步':1.4 },

  coat(){ return Catalog.cats[(Store.getGame().breed)||'calico']||Catalog.cats.calico; },
  breed(){ return Store.getGame().breed||'calico'; },

  // ---------- live 3D kitten ----------
  _fallback(holder, why){
    // WebGL 初始化失败 / 上下文丢失时，退回到静态肖像图（或 emoji），保证手机上至少能看到小猫
    if(!holder) return;
    try{ console.warn('cat 3D fallback:', why); }catch(e){}
    holder.innerHTML = this.svg() || '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:56px">🐱</div>';
  },
  init3D(holder){
    this.renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    this.renderer.outputEncoding=THREE.sRGBEncoding;
    this.renderer.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none;cursor:grab;';
    holder.appendChild(this.renderer.domElement);
    const el0 = this.renderer.domElement;
    el0.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ready=false; this._fallback(holder, 'context lost'); }, false);
    el0.addEventListener('webglcontextrestored', () => { this.ready=true; if(this.model){ this.model.view.visible=true; } this._resize(holder); }, false);

    this.scene=new THREE.Scene();
    this.camera=new THREE.PerspectiveCamera(30,1,0.05,40);
    this.camera.position.set(0,0.56,1.58); this.camera.lookAt(0,0.34,0);
    this.scene.add(new THREE.HemisphereLight(0xFFF6EC,0xC9A78C,0.62));
    const dl=new THREE.DirectionalLight(0xFFF3E2,0.72); dl.position.set(1.6,3.2,2.6); this.scene.add(dl);
    const fill=new THREE.DirectionalLight(0xFFE2D2,0.16); fill.position.set(-2,1.2,1.5); this.scene.add(fill);

    // 首次挂载也要按容器实际尺寸设置画布（之前只在二次 mount 才 resize，手机竖屏方形容器里缓冲是 300x150 被拉伸）
    this._resize(holder);
    this._bindResize(holder);
    this._buildModel();
    this.cur=Object.assign({},CatAnim.DEFAULT,CatAnim.SIT);
    this.action='乖乖坐'; this.actionT=0;
    this.ready=true;

    // drag to spin the kitten around
    const el=this.renderer.domElement;
    let down=false, sx=0, moved=0;
    el.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;moved=0;el.style.cursor='grabbing';});
    el.addEventListener('pointermove',e=>{ if(!down) return; const dx=e.clientX-sx; moved+=Math.abs(dx); this.dragYaw=Math.max(-0.5,Math.min(0.5,this.dragYaw+dx*0.009)); sx=e.clientX; }); // 只允许小幅转头看，别把整只猫转过去露出后背
    const up=()=>{ down=false; el.style.cursor='grab'; };
    el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
    el.addEventListener('pointerleave',up);
    this.loop();
  },
  _buildModel(){
    if(this.model && this.model.view && this.model.view.parent) this.model.view.parent.remove(this.model.view);
    this.model=CatModel.build(this.breed());
    this.model.view.scale.setScalar(this.SCALE);
    this.scene.add(this.model.view);
    this._buildKey=this.breed();
    this.syncOutfit();
  },
  syncOutfit(){
    if(!this.model||!this.model.acc) return;
    const o=Store.getGame().outfit||'';
    Object.keys(this.model.acc).forEach(k=>{ this.model.acc[k].visible=(k===o); });
  },
  rebuildIfNeeded(){
    if(this.ready && this._buildKey!==this.breed()) this._buildModel();
  },
  mount(holder){
    if(!holder) return;
    try{
      if(!this.renderer){
        this.init3D(holder);
      } else {
        holder.innerHTML=''; holder.appendChild(this.renderer.domElement);
        this.rebuildIfNeeded(); this.syncOutfit();
        this._resize(holder); this._bindResize(holder);
      }
    }catch(err){
      // 手机浏览器不支持 WebGL / 创建上下文失败：退回静态肖像，别让整个小家变空白
      this.renderer=null; this.ready=false;
      this._fallback(holder, err && err.message);
      return;
    }
    this.holder=holder;
    this.idle();
  },
  _bindResize(holder){
    if(this._ro){ try{ this._ro.disconnect(); }catch(e){} }
    const doResize=()=>{ if(this.renderer && holder && holder.clientWidth) this._resize(holder); };
    if(window.ResizeObserver){ this._ro=new ResizeObserver(doResize); this._ro.observe(holder); }
    if(!this._winResize){ this._winResize=()=>{ if(this.holder) this._resize(this.holder); }; window.addEventListener('resize', this._winResize); window.addEventListener('orientationchange', this._winResize); }
  },
  _resize(holder){
    const w=holder.clientWidth||150, h=holder.clientHeight||150;
    this.renderer.setSize(w,h,false);
    this.camera.aspect=w/h; this.camera.updateProjectionMatrix();
  },
  face(){}, pose(){},
  moveTo(pct, sec){
    const holder=document.getElementById('catHolder');
    if(holder){ holder.style.left=pct+'%'; holder.style.transition='left '+(sec||1.3)+'s cubic-bezier(.4,.1,.3,1)'; }
  },
  curPos(){ const h=document.getElementById('catHolder'); return h ? (parseFloat(h.style.left)||50) : 50; },
  walkTo(pct, ms){ this.moveTo(pct, (ms||2400)/1000); },
  pooledActions(){
    const extra=Object.keys(this.shopActions).filter(k=>(Store.getGame().ownedActions||[]).includes(k));
    return [...this.actions, ...extra.map(k=>this.shopActions[k])];
  },
  idle(){
    clearTimeout(this.moveTimer);
    const loop=()=>{
      if(!this.ready || !document.body.contains(this.renderer.domElement)) return;
      // 只有在“空闲”（乖乖坐）时才自动找点事做，别打断正在播的动作
      if(this.action==='乖乖坐' && !this._userAction){
        if(Math.random()<0.45){
          // 在房间里走一走：挑一个和当前位置有明显距离的点，边走边换位置
          const cur=this.curPos();
          let pct=cur; for(let i=0;i<6;i++){ const c=16+Math.random()*66; if(Math.abs(c-cur)>18){ pct=c; break; } }
          const ms=2200+Math.random()*1000;
          this.walkTo(pct, ms);
          this.play('踱步');
          setTimeout(()=>{ if(this.action==='踱步'){ this.action='乖乖坐'; this.actionT=0; this.actionDur=CatAnim.A['乖乖坐'].dur; this.actionLoop=true; this._userAction=false; this._wrapCur(); } }, ms);
        } else {
          const pool=this.pooledActions().filter(a=>a!=='乖乖坐' && a!=='踱步');
          this.play(pool[Math.floor(Math.random()*pool.length)]);
        }
      }
      this.moveTimer=setTimeout(loop, 6500+Math.random()*5500);
    };
    this.moveTimer=setTimeout(loop, 3600);
  },
  stop(){ clearTimeout(this.moveTimer); },

  play(name){
    if(!this.ready) return;
    this.rebuildIfNeeded();
    const anim=CatAnim.A[name]?name:'乖乖坐';
    this._userAction = (name && name!=='乖乖坐');
    this.actionName=name||anim;
    this.action=anim; this.actionT=0;
    this.actionDur=(CatAnim.A[anim]&&CatAnim.A[anim].dur)||this.DUR[anim]||2.5;
    this.actionLoop=!!(CatAnim.A[anim]&&CatAnim.A[anim].loop);
    const b=document.getElementById('catBubble');
    if(b && name && name!=='乖乖坐' && CatAnim.A[name]) b.textContent=(this.ACTION_EMOJI[name]?this.ACTION_EMOJI[name]+' ':'🐾 ')+name;
    if(['玩毛线球','追尾巴','蹭蹭你','抓蝴蝶','扭扭舞','转圈圈'].includes(name)) this.moveTo(28+Math.random()*40);
    else if(['乖乖坐','蜷着睡','眯眼打盹'].includes(name)) this.moveTo(44+Math.random()*8);
    // 用户指定的动作结束后回到待机状态（不保留用户锁定）
    else if(name && name!=='踱步' && name!=='乖乖坐') this._userAction=false;
  },

  loop(){
    if(this._looping) return;
    this._looping=true;
    let last=performance.now();
    const L=(now)=>{
      this.raf=requestAnimationFrame(L);
      if(!this.renderer) return;
      let dt=(now-last)/1000; last=now;
      if(!(dt>0)) dt=0.016; if(dt>0.05) dt=0.05;
      this.t+=dt;
      if(this.model){
        // 推进当前动作；一次性动作播完自动回到「乖乖坐」
        if(this.action){ this.actionT+=dt; if(!this.actionLoop && this.actionT>=this.actionDur){ this.action='乖乖坐'; this.actionT=0; this.actionDur=CatAnim.A['乖乖坐'].dur; this.actionLoop=true; this._userAction=false; this._wrapCur(); } }
        else { this.action='乖乖坐'; this.actionT=0; this.actionDur=CatAnim.A['乖乖坐'].dur; this.actionLoop=true; }
        const target=CatAnim.sample(this.action, this.actionT);
        CatAnim.blend(this.cur, target, dt, 13);
        CatAnim.apply(this.model, this.cur, this.t, dt);
        // 拖动旋转（松手后慢慢转回正面）
        this.dragYaw*=Math.pow(0.06, dt); // 松手后很快转回正面，不会停在侧/背面
        this.model.view.rotation.y=this.yaw+this.dragYaw;
      }
      this.renderer.render(this.scene,this.camera);
    };
    this.raf=requestAnimationFrame(L);
  },
  _wrapCur(){
    // 转圈/后空翻结束时把累计角度归一化，避免回坐姿时反向转一大圈
    const W=Math.PI*2, w=v=>{ v=v%W; if(v>Math.PI) v-=W; if(v<-Math.PI) v+=W; return v; };
    if(!this.cur) return;
    this.cur.ry=w(this.cur.ry); this.cur.rx=w(this.cur.rx);
  },

  // ---------- portraits (rendered once, cached) ----------
  _initPortrait(){
    if(this._pRenderer) return;
    const cv=document.createElement('canvas'); cv.width=256; cv.height=256;
    this._pRenderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});
    this._pRenderer.setPixelRatio(1); this._pRenderer.setSize(256,256,false);
    this._pRenderer.outputEncoding=THREE.sRGBEncoding;
    this._pScene=new THREE.Scene();
    this._pCam=new THREE.PerspectiveCamera(30,1,0.05,40);
    this._pCam.position.set(0,0.55,1.50); this._pCam.lookAt(0,0.36,0);
    this._pScene.add(new THREE.HemisphereLight(0xFFF6EC,0xC9A78C,0.62));
    const dl=new THREE.DirectionalLight(0xFFF3E2,0.72); dl.position.set(1.6,3.2,2.6); this._pScene.add(dl);
    const fill=new THREE.DirectionalLight(0xFFE2D2,0.16); fill.position.set(-2,1.2,1.5); this._pScene.add(fill);
  },
  _renderPortrait(breed){
    try{
      this._initPortrait();
      const m=CatModel.build(breed); m.view.scale.setScalar(0.56);
      this._pScene.add(m.view);
      const p=CatAnim.sample('乖乖坐',0.9);
      CatAnim.apply(m,p,0.9,0.016);
      this._pRenderer.render(this._pScene,this._pCam);
      const url=this._pRenderer.domElement.toDataURL('image/png');
      this._pScene.remove(m.view);
      return url;
    }catch(e){ return ''; }
  },
  portrait(breed){
    breed=breed||this.breed();
    if(this._portraitCache[breed]) return this._portraitCache[breed];
    if(!window.THREE || typeof CatModel==='undefined' || typeof CatAnim==='undefined') return '';
    const url=this._renderPortrait(breed);
    if(url) this._portraitCache[breed]=url;
    return url;
  },
  preloadPortraits(done){
    if(!window.THREE || typeof CatModel==='undefined' || typeof CatAnim==='undefined'){ if(done) done(); return; }
    Object.keys(Catalog.cats).forEach(b=>{ if(!this._portraitCache[b]){ const u=this._renderPortrait(b); if(u) this._portraitCache[b]=u; } });
    if(done) done();
  },
  svg(){
    const url=this.portrait();
    return url?`<img src="${url}" style="width:100%;height:100%;object-fit:contain;display:block">`
      :`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:44px">🐱</div>`;
  }
};