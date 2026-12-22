/* Real 3D kitten: rigged CC0 model (Vuena, public domain) with 12 skeletal
   animations, driven by Three.js + GLTFLoader. No hand-built spheres, no
   puffed cheeks, no broken joints, no floor clipping. */
const Cat = {
  renderer:null, scene:null, camera:null, model:null, mixer:null, clips:{},
  currentAction:null, animEl:null, moveTimer:null, ready:false,
  x:50, yaw:0.35, dragYaw:0, t:0, raf:null, _portraitCache:{},
  MODEL_URL:'assets/animal_cat.glb',

  actions: [
    '伸懒腰','打哈欠','舔爪子','洗洗脸','玩毛线球','追尾巴','打滚','轻盈一跳',
    '蜷着睡','眯眼打盹','伸出手','慢慢眨眼','乖乖坐','开心蹦','害羞捂脸',
    '晕乎乎','吃小鱼干','抓蝴蝶','歪头看看','委屈巴巴','得意扬扬','呼噜呼噜',
    '摇尾巴','抖抖毛','伸舌头','蹭蹭你'
  ],
  shopActions: { spin:'转圈圈', backflip:'后空翻', dance:'扭扭舞', sing:'喵喵唱', beg:'讨小鱼干' },

  // map our 31 showy action names onto the model's real skeletal clips
  ACTION_CLIP:{
    '伸懒腰':'idle_alt','打哈欠':'idle_alt','舔爪子':'eat','洗洗脸':'eat',
    '玩毛线球':'attack','追尾巴':'run','打滚':'jump','轻盈一跳':'jump',
    '蜷着睡':'sleep','眯眼打盹':'sleep','伸出手':'attack','慢慢眨眼':'idle',
    '乖乖坐':'sit','开心蹦':'jump','害羞捂脸':'sit','晕乎乎':'hit',
    '吃小鱼干':'eat','抓蝴蝶':'attack','歪头看看':'idle_alt','委屈巴巴':'idle_alt',
    '得意扬扬':'call','呼噜呼噜':'idle','摇尾巴':'idle_alt','抖抖毛':'idle_alt',
    '伸舌头':'eat','蹭蹭你':'walk',
    '转圈圈':'run','后空翻':'jump','扭扭舞':'idle_alt','喵喵唱':'call','讨小鱼干':'sit'
  },
  ACTION_EMOJI:{
    '抓蝴蝶':'🦋','玩毛线球':'🧶','吃小鱼干':'🐟','讨小鱼干':'🐟','追尾巴':'💨',
    '打滚':'🌀','害羞捂脸':'😳','晕乎乎':'💫','打哈欠':'😴','蜷着睡':'💤'
  },
  // gentle tint so the 4 adoption coats look distinct on the same rigged model
  TINTS:{ calico:0xFFE2B8, tabby:0x7E6B58, orange:0xFF9A3C, tuxedo:0x4A464E },

  coat(){ return Catalog.cats[(Store.getGame().breed)||'calico']||Catalog.cats.calico; },
  tint(){ return this.TINTS[(Store.getGame().breed)||'calico']||0xffffff; },

  init3D(holder){
    const w=holder.clientWidth||300, h=holder.clientHeight||300;
    this.renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    this.renderer.setSize(w,h);
    this.renderer.outputEncoding=THREE.sRGBEncoding;
    this.renderer.shadowMap.enabled=true;
    this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    holder.innerHTML=''; holder.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none;cursor:grab;';

    this.scene=new THREE.Scene();
    this.camera=new THREE.PerspectiveCamera(32,w/h,0.1,50);
    this.camera.position.set(0,0.78,1.72); this.camera.lookAt(0,0.3,0);

    this.scene.add(new THREE.HemisphereLight(0xFFF4E8,0xBFA68E,0.85));
    const dl=new THREE.DirectionalLight(0xFFF0DE,1.0); dl.position.set(2,4,3);
    dl.castShadow=true; dl.shadow.mapSize.set(512,512); this.scene.add(dl);
    const fill=new THREE.DirectionalLight(0xFFE0D0,0.3); fill.position.set(-2,1.5,-2); this.scene.add(fill);
    const sh=new THREE.Mesh(new THREE.CircleGeometry(0.34,24),
      new THREE.MeshBasicMaterial({color:0x8A6E5C,transparent:true,opacity:0.14}));
    sh.rotation.x=-Math.PI/2; sh.position.y=0.004; this.scene.add(sh);

    // load the real rigged cat
    const loader=new THREE.GLTFLoader();
    loader.load(this.MODEL_URL, (gltf)=>{
      this.model=gltf.scene;
      this.model.traverse(o=>{
        if(o.isMesh){ o.castShadow=true; o.receiveShadow=true; }
      });
      this.model.scale.setScalar(1.0);
      this.model.rotation.y=0;
      this.scene.add(this.model);
      this.mixer=new THREE.AnimationMixer(this.model);
      this.clips={};
      (gltf.animations||[]).forEach(c=>{ this.clips[c.name]=c; });
      this.applyTint();
      this.ready=true;
      this._buildKey=(Store.getGame().breed)||'calico';
      this.playClip('sit',0);
    }, undefined, (err)=>{
      const b=document.getElementById('catBubble');
      if(b) b.textContent=currentLang==='zh'?'猫咪加载中…':'Loading kitten…';
    });

    // drag to rotate the kitten
    const el=this.renderer.domElement;
    let down=false, sx=0, moved=0;
    el.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;moved=0;el.style.cursor='grabbing';});
    el.addEventListener('pointermove',e=>{ if(!down)return; const dx=e.clientX-sx; moved+=Math.abs(dx); this.dragYaw+=dx*0.014; sx=e.clientX; });
    const up=()=>{ down=false; el.style.cursor='grab'; if(moved<6 && this.onTap) this.onTap(); };
    el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
    this.loop();
  },

  applyTint(){
    if(!this.model) return;
    const col=this.tint();
    this.model.traverse(o=>{ if(o.isMesh && o.material){ o.material.color.setHex(col); } });
  },

  playClip(name, fade){
    if(!this.mixer||!this.clips[name]) return;
    const clip=this.clips[name], f=fade===undefined?0.28:fade;
    const action=this.mixer.clipAction(clip);
    if(this.currentAction===action) return;
    action.reset(); action.setLoop(THREE.LoopRepeat,Infinity); action.fadeIn(f).play();
    if(this._prevAction) this._prevAction.fadeOut(f);
    this._prevAction=action; this.currentAction=action;
  },

  mount(holder){
    if(!holder) return;
    if(!this.renderer) this.init3D(holder);
    if(this.ready) this.applyTint();
    this.animEl=holder;
    this.idle();
  },
  rebuildIfNeeded(){
    const key=(Store.getGame().breed)||'calico';
    if(this._buildKey===key) return;
    this._buildKey=key; this.applyTint();
  },
  face(){},
  pose(){},
  moveTo(pct){
    this.x=pct;
    const holder=document.getElementById('catHolder');
    if(holder){ holder.style.left=pct+'%'; holder.style.transition='left 1.4s ease'; }
  },
  pooledActions(){
    const extra=Object.keys(this.shopActions).filter(k=>(Store.getGame().ownedActions||[]).includes(k));
    return [...this.actions, ...extra.map(k=>this.shopActions[k])];
  },
  idle(){
    clearTimeout(this.moveTimer);
    const loop=()=>{
      if(!this.ready) return;
      const pool=this.pooledActions();
      this.play(pool[Math.floor(Math.random()*pool.length)]);
      this.moveTimer=setTimeout(loop, 8500+Math.random()*7000);
    };
    this.moveTimer=setTimeout(loop, 3500);
  },
  stop(){ clearTimeout(this.moveTimer); },

  play(name){
    if(!this.ready) return;
    this.rebuildIfNeeded();
    this.actionName=name;
    const clip=this.ACTION_CLIP[name]||'idle';
    this.playClip(clip);
    const b=document.getElementById('catBubble');
    if(b) b.textContent=(this.ACTION_EMOJI[name]?this.ACTION_EMOJI[name]+' ':'🐾 ')+name;
    if(['玩毛线球','追尾巴','蹭蹭你','抓蝴蝶'].includes(name)) this.moveTo(28+Math.random()*44);
    setTimeout(()=>this.playClip('sit',0.4), 3500);
  },

  loop(){
    const L=()=>{
      this.raf=requestAnimationFrame(L);
      if(!this.renderer) return;
      this.t+=0.016;
      if(this.mixer) this.mixer.update(0.016);
      if(this.model) this.model.rotation.y=this.yaw+this.dragYaw;
      this.renderer.render(this.scene,this.camera);
    };
    L();
  },

  // real 3D portrait rendered offscreen (cached) for adoption & story cards
  portrait(breed){
    breed=breed||Store.getGame().breed||'calico';
    if(this._portraitCache[breed]) return this._portraitCache[breed];
    if(!window.THREE || !THREE.GLTFLoader) return '';
    try{
      // reuse a hidden renderer, render the actual GLB with this tint
      if(!this._pRenderer){
        const cv=document.createElement('canvas'); cv.width=220; cv.height=220;
        this._pRenderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});
        this._pRenderer.setSize(220,220); this._pRenderer.outputEncoding=THREE.sRGBEncoding;
        this._pScene=new THREE.Scene();
        this._pCam=new THREE.PerspectiveCamera(32,1,0.1,50); this._pCam.position.set(0,0.8,1.9); this._pCam.lookAt(0,0.32,0);
        this._pScene.add(new THREE.HemisphereLight(0xFFF4E8,0xBFA68E,0.85));
        const d=new THREE.DirectionalLight(0xFFF0DE,1.0); d.position.set(2,4,3); this._pScene.add(d);
      }
      if(!this._pModel){
        // synchronous-ish: load once from the cached GLB via a fresh loader
        return ''; // filled asynchronously by preloadPortraits()
      }
      this._pModel.traverse(o=>{ if(o.isMesh&&o.material) o.material.color.setHex(this.TINTS[breed]||0xffffff); });
      this._pRenderer.render(this._pScene,this._pCam);
      const url=this._pRenderer.domElement.toDataURL('image/png');
      this._portraitCache[breed]=url;
      return url;
    }catch(e){ return ''; }
  },
  // load GLB once for portraits, then render all 4 coats
  preloadPortraits(done){
    const loader=new THREE.GLTFLoader();
    loader.load(this.MODEL_URL,(gltf)=>{
      if(!this._pRenderer){
        const cv=document.createElement('canvas'); cv.width=220; cv.height=220;
        this._pRenderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});
        this._pRenderer.setSize(220,220); this._pRenderer.outputEncoding=THREE.sRGBEncoding;
        this._pScene=new THREE.Scene();
        this._pCam=new THREE.PerspectiveCamera(30,1,0.1,50); this._pCam.position.set(0,0.78,1.65); this._pCam.lookAt(0,0.3,0);
        this._pScene.add(new THREE.HemisphereLight(0xFFF4E8,0xBFA68E,0.9));
        const d=new THREE.DirectionalLight(0xFFF0DE,1.05); d.position.set(2,4,3); this._pScene.add(d);
      }
      this._pModel=gltf.scene;
      this._pScene.add(this._pModel);
      // pose it sitting if the clip exists
      const sit=(gltf.animations||[]).find(c=>c.name==='sit');
      const mx=new THREE.AnimationMixer(this._pModel);
      if(sit){ const a=mx.clipAction(sit); a.play(); mx.update(0.5); }
      Object.keys(this.TINTS).forEach(b=>{
        this._pModel.traverse(o=>{ if(o.isMesh&&o.material) o.material.color.setHex(this.TINTS[b]); });
        this._pRenderer.render(this._pScene,this._pCam);
        this._portraitCache[b]=this._pRenderer.domElement.toDataURL('image/png');
      });
      this._pScene.remove(this._pModel);
      if(done) done();
    });
  },
  svg(){
    const url=this.portrait();
    return url?`<img src="${url}" style="width:100%;height:100%;object-fit:contain;display:block">`
      :`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px">🐱</div>`;
  }
};
