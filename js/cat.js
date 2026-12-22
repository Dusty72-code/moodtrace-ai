/* 3D kitten built with Three.js — real volume, four legs with paws, articulated
   joints, soft fur texture (no hard color blocks), and 26+ animated actions.
   Public API kept compatible with App: mount / play / idle / stop / pose / moveTo / svg. */
const Cat = {
  renderer:null, scene:null, camera:null, root:null,
  parts:{}, animEl:null, faceTimer:null, moveTimer:null, raf:null,
  actionName:'', x:50, yaw:0, dragYaw:0,
  startPos:{x:0,y:0}, t:0, current:null, target:null,
  mounted:false,

  actions: [
    '伸懒腰','打哈欠','舔爪子','洗洗脸','玩毛线球','追尾巴','打滚','轻盈一跳',
    '蜷着睡','眯眼打盹','伸出手','慢慢眨眼','乖乖坐','开心蹦','害羞捂脸',
    '晕乎乎','吃小鱼干','抓蝴蝶','歪头看看','委屈巴巴','得意扬扬','呼噜呼噜',
    '摇尾巴','抖抖毛','伸舌头','蹭蹭你'
  ],
  shopActions: { spin:'转圈圈', backflip:'后空翻', dance:'扭扭舞', sing:'喵喵唱', beg:'讨小鱼干' },
  coat(){ return Catalog.cats[(Store.getGame().breed)||'calico']||Catalog.cats.calico; },

  // ---- soft fur texture (feathered patches, fine grain) ----
  furTexture(breed){
    const c=Catalog.cats[breed]||Catalog.cats.calico;
    const cv=document.createElement('canvas'); cv.width=256; cv.height=256;
    const g=cv.getContext('2d');
    g.fillStyle=c.base; g.fillRect(0,0,256,256);
    // soft radial patches instead of hard-edged polygons, but rich & visible
    const spots = breed==='calico'
      ? [[58,66,88,c.patch1],[200,52,72,c.patch2],[158,196,84,c.patch1],[32,196,58,c.patch2]]
      : breed==='tabby'
      ? [[128,30,130,c.patch1],[54,180,86,c.patch2],[206,180,86,c.patch2]]
      : breed==='orange'
      ? [[128,60,130,c.patch1],[128,210,100,c.patch2]]
      : [[128,66,104,c.patch1],[44,196,78,c.patch2],[214,196,78,c.patch2]];
    for(const [x,y,r,col] of spots){
      const grd=g.createRadialGradient(x,y,2,x,y,r);
      grd.addColorStop(0,col); grd.addColorStop(0.62,col); grd.addColorStop(0.82,col+'aa'); grd.addColorStop(1,col+'00');
      g.fillStyle=grd; g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill();
    }
    // tabby / orange stripes
    if(breed==='tabby'||breed==='orange'){
      g.strokeStyle=c.patch2; g.globalAlpha=0.45; g.lineWidth=10; g.lineCap='round';
      for(let i=0;i<5;i++){ const x=30+i*48; g.beginPath(); g.moveTo(x,20); g.quadraticCurveTo(x+14,60,x,104); g.stroke(); }
      g.globalAlpha=1;
    }
    // fine fur grain
    for(let i=0;i<2600;i++){
      const x=Math.random()*256, y=Math.random()*256;
      g.fillStyle=Math.random()>0.5?'rgba(255,255,255,.06)':'rgba(90,70,60,.05)';
      g.fillRect(x,y,1.4,1.4);
    }
    const tex=new THREE.CanvasTexture(cv);
    tex.colorSpace=THREE.SRGBColorSpace; tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
    return tex;
  },

  mat(color, tex, extra){
    return new THREE.MeshStandardMaterial(Object.assign({
      color: color||0xffffff, map: tex||null, roughness:0.88, metalness:0.0
    }, extra||{}));
  },
  // ellipsoid helper
  ball(rx,ry,rz,mat,seg){
    const m=new THREE.Mesh(new THREE.SphereGeometry(1,seg||24,seg||18),mat);
    m.scale.set(rx,ry,rz); m.castShadow=true; m.receiveShadow=true; return m;
  },
  // tapered limb capsule
  limb(r,len,mat){
    const m=new THREE.Mesh(new THREE.CapsuleGeometry(r,len,6,14),mat);
    m.castShadow=true; return m;
  },

  build(){
    const c=this.coat();
    const tex=this.furTexture(Store.getGame().breed);
    const fur=this.mat(0xffffff,tex);
    const base=this.mat(new THREE.Color(c.base).getHex());
    const patch=this.mat(new THREE.Color(c.patch1).getHex());
    const dark=this.mat(new THREE.Color(c.patch2).getHex());
    const pink=this.mat(0xF0B2A8,null,{roughness:0.7});
    const eyeMat=this.mat(0x241C1A,null,{roughness:0.18});
    const shine=new THREE.MeshBasicMaterial({color:0xffffff});

    const root=new THREE.Group(); this.root=root;
    const bodyPivot=new THREE.Group(); root.add(bodyPivot);
    this.parts.bodyPivot=bodyPivot;

    // ---- torso (plump oval) ----
    const torso=this.ball(0.72,0.62,0.92,fur,32);
    torso.position.set(0,0.86,0); bodyPivot.add(torso);
    const chest=this.ball(0.56,0.5,0.4,base); chest.position.set(0,0.82,0.62); bodyPivot.add(chest);

    // ---- head pivot ----
    const headPivot=new THREE.Group(); headPivot.position.set(0,1.42,0.62); bodyPivot.add(headPivot);
    this.parts.head=headPivot;
    const head=this.ball(0.66,0.6,0.62,fur,32); headPivot.add(head);
    // cheeks
    const cheekL=this.ball(0.28,0.22,0.24,base); cheekL.position.set(-0.4,-0.16,0.36); headPivot.add(cheekL);
    const cheekR=this.ball(0.28,0.22,0.24,base); cheekR.position.set(0.4,-0.16,0.36); headPivot.add(cheekR);
    // ears (rounded triangular cones)
    const earGeo=new THREE.ConeGeometry(0.26,0.5,4);
    const earL=new THREE.Mesh(earGeo,fur); earL.position.set(-0.4,0.58,0.02); earL.rotation.set(-0.18,0.4,-0.24); earL.castShadow=true; headPivot.add(earL);
    const earR=new THREE.Mesh(earGeo,fur); earR.position.set(0.4,0.58,0.02); earR.rotation.set(-0.18,-0.4,0.24); earR.castShadow=true; headPivot.add(earR);
    const innerGeo=new THREE.ConeGeometry(0.15,0.32,4);
    const inL=new THREE.Mesh(innerGeo,pink); inL.position.set(-0.4,0.55,0.09); inL.rotation.copy(earL.rotation); headPivot.add(inL);
    const inR=new THREE.Mesh(innerGeo,pink); inR.position.set(0.4,0.55,0.09); inR.rotation.copy(earR.rotation); headPivot.add(inR);
    // eyes (shiny beads + highlight)
    const eyeL=this.ball(0.115,0.145,0.09,eyeMat,18); eyeL.position.set(-0.25,0.06,0.56); eyeL.userData.baseY=0.145; headPivot.add(eyeL);
    const eyeR=this.ball(0.115,0.145,0.09,eyeMat,18); eyeR.position.set(0.25,0.06,0.56); eyeR.userData.baseY=0.145; headPivot.add(eyeR);
    const hlL=this.ball(0.036,0.036,0.02,shine,10); hlL.position.set(-0.21,0.11,0.635); headPivot.add(hlL);
    const hlR=this.ball(0.036,0.036,0.02,shine,10); hlR.position.set(0.29,0.11,0.635); headPivot.add(hlR);
    this.parts.eyes=[eyeL,eyeR,hlL,hlR];
    // nose & mouth
    const nose=new THREE.Mesh(new THREE.SphereGeometry(0.075,12,10),pink); nose.scale.set(1,0.7,0.7); nose.position.set(0,-0.1,0.62); headPivot.add(nose);
    // whiskers
    const wMat=new THREE.LineBasicMaterial({color:0x9A887E});
    for(const s of [-1,1]) for(let i=-1;i<=1;i++){
      const pts=[new THREE.Vector3(s*0.34,-0.1+i*0.05,0.5),new THREE.Vector3(s*0.78,-0.06+i*0.11,0.4)];
      headPivot.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),wMat));
    }

    // ---- four legs with paws (each on its own pivot) ----
    const mkLeg=(x,z,front)=>{
      const pivot=new THREE.Group(); pivot.position.set(x,0.62,z); bodyPivot.add(pivot);
      const upper=this.limb(front?0.16:0.19,0.42,fur); upper.position.y=-0.28; pivot.add(upper);
      const paw=this.ball(0.2,0.14,0.24,base); paw.position.set(0,-0.54,0.08); pivot.add(paw);
      const pad=this.ball(0.1,0.05,0.1,pink); pad.position.set(0,-0.65,0.14); pivot.add(pad);
      return pivot;
    };
    this.parts.legFL=mkLeg(-0.38,0.5,true);
    this.parts.legFR=mkLeg(0.38,0.5,true);
    this.parts.legBL=mkLeg(-0.38,-0.48,false);
    this.parts.legBR=mkLeg(0.38,-0.48,false);

    // ---- tail (3 segments on pivots) ----
    const tailBase=new THREE.Group(); tailBase.position.set(0,0.9,-0.82); bodyPivot.add(tailBase);
    const t1=this.limb(0.11,0.42,patch); t1.position.set(0,0.14,-0.2); t1.rotation.x=0.6; tailBase.add(t1);
    const tailMid=new THREE.Group(); tailMid.position.set(0,0.32,-0.38); tailBase.add(tailMid);
    const t2=this.limb(0.095,0.36,patch); t2.position.set(0,0.16,-0.08); t2.rotation.x=0.2; tailMid.add(t2);
    const tailTip=new THREE.Group(); tailTip.position.set(0,0.34,-0.14); tailMid.add(tailTip);
    const t3=this.ball(0.11,0.15,0.11,base); t3.position.set(0,0.1,0); tailTip.add(t3);
    this.parts.tail=[tailBase,tailMid,tailTip];

    // ---- accessories anchor (for doodle props: butterfly / yarn / fish) ----
    const prop=new THREE.Group(); prop.position.set(0,1.3,1.15); bodyPivot.add(prop);
    this.parts.prop=prop;

    root.rotation.y=0.35;
    this.scene.add(root);
  },

  makeProp(kind){
    const p=this.parts.prop; if(!p) return;
    while(p.children.length) p.remove(p.children[0]);
    if(kind==='butterfly'){
      const b=this.mat(0xF29BA8);
      const w1=this.ball(0.13,0.1,0.025,b); w1.position.set(-0.13,0,0);
      const w2=this.ball(0.13,0.1,0.025,b); w2.position.set(0.13,0,0);
      const body=this.ball(0.03,0.1,0.03,this.mat(0x5A4A44));
      p.add(w1,w2,body); p.userData.flap=[w1,w2];
    } else if(kind==='yarn'){
      p.add(this.ball(0.18,0.18,0.18,this.mat(0xE8A79E)));
    } else if(kind==='fish'){
      const f=this.ball(0.16,0.08,0.06,this.mat(0x9FC1D4));
      const tail=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.14,4),this.mat(0x9FC1D4));
      tail.rotation.z=Math.PI/2; tail.position.x=-0.2;
      p.add(f,tail);
    } else {
      p.userData.flap=null;
    }
    p.visible=!!kind;
    // place prop near the raised paw, within frame and off the face
    p.position.set(kind==='butterfly'?0.34:0.3, kind==='butterfly'?1.5:1.12, 0.95);
    p.scale.setScalar(0.75);
  },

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
    this.camera=new THREE.PerspectiveCamera(34,w/h,0.1,100);
    this.camera.position.set(0,2.2,5.6); this.camera.lookAt(0,1.1,0);

    this.scene.add(new THREE.HemisphereLight(0xFFF4E8,0xBFA68E,0.72));
    const dl=new THREE.DirectionalLight(0xFFF0DE,0.95); dl.position.set(2.5,5,4);
    dl.castShadow=true; dl.shadow.mapSize.set(512,512); this.scene.add(dl);
    const fill=new THREE.DirectionalLight(0xFFE0D0,0.22); fill.position.set(-3,2,-2); this.scene.add(fill);
    // soft ground shadow disc
    const sh=new THREE.Mesh(new THREE.CircleGeometry(0.85,32),
      new THREE.MeshBasicMaterial({color:0x8A6E5C,transparent:true,opacity:0.14}));
    sh.rotation.x=-Math.PI/2; sh.position.y=0.01; this.scene.add(sh);

    this.build();
    this.mounted=true;
    this.target=this.poseTemplate('乖乖坐');
    this.current=Object.assign({},this.target);

    // drag to rotate the kitten
    const el=this.renderer.domElement;
    let down=false, sx=0, moved=0;
    el.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;moved=0;el.style.cursor='grabbing';});
    el.addEventListener('pointermove',e=>{ if(!down)return; const dx=e.clientX-sx; moved+=Math.abs(dx); this.dragYaw+=dx*0.012; sx=e.clientX; });
    const up=()=>{ down=false; el.style.cursor='grab'; if(moved<6 && this.onTap) this.onTap(); };
    el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);

    this.loop();
  },

  // pose template: joint angles + body offsets
  poseTemplate(name){
    const p={ bpY:0,bpX:0,bpZ:0, bpRX:0,bpRY:0,bpRZ:0,
      headX:0,headY:0,headZ:0,
      fl:0,fr:0,bl:0,br:0, flZ:0,frZ:0, // front legs X swing & Z raise
      tail:0, tailZ:0, eye:1, prop:'', walk:0 };
    const set=(o)=>Object.assign(p,o);
    switch(name){
      case '伸懒腰': set({bpY:-0.12,bpRX:0.32,headX:-0.25,flZ:-0.9,frZ:-0.9,fl:-0.6,fr:-0.6,tail:0.35}); break;
      case '打哈欠': set({headX:-0.35,eye:0.1,bpY:-0.05,flZ:-0.3,frZ:-0.3}); break;
      case '舔爪子': set({headX:0.42,headZ:0.22,frZ:-1.15,fr:-0.5,eye:0.4}); break;
      case '洗洗脸': set({headX:0.3,flZ:-1.0,frZ:-1.0,fl:-0.35,fr:0.35,eye:0.4}); break;
      case '玩毛线球': set({headX:0.5,flZ:-0.8,frZ:-0.6,walk:1,prop:'yarn'}); break;
      case '追尾巴': set({headY:-0.9,headZ:0.35,bpRY:-0.4,tail:0.7,walk:1}); break;
      case '打滚': set({bpRZ:Math.PI*2,bpY:-0.18,flZ:-0.5,frZ:-0.5,tail:0.4}); break;
      case '轻盈一跳': set({bpY:0.7,flZ:-0.5,frZ:-0.5,bl:0.5,br:0.5,tail:-0.3}); break;
      case '蜷着睡': set({bpY:-0.42,bpRX:0.25,bpRY:0.4,headX:0.55,flZ:-0.8,frZ:-0.8,bl:0.9,br:0.9,tail:0.9,eye:0.05}); break;
      case '眯眼打盹': set({bpY:-0.16,headX:0.18,eye:0.08,tail:0.15}); break;
      case '伸出手': set({frZ:-1.25,fr:-0.3,headX:-0.1,headZ:-0.18}); break;
      case '慢慢眨眼': set({eye:0.1,headZ:0.08}); break;
      case '乖乖坐': set({bl:0.7,br:0.7,bpY:0.02}); break;
      case '开心蹦': set({bpY:0.45,flZ:-0.9,frZ:-0.9,bl:0.4,br:0.4,tail:0.5,headX:-0.15}); break;
      case '害羞捂脸': set({headX:0.25,flZ:-1.1,frZ:-1.1,fl:0.4,fr:-0.4,eye:0.3}); break;
      case '晕乎乎': set({headZ:0.45,bpRZ:0.2,bpY:-0.08,eye:0.4,tail:0.3}); break;
      case '吃小鱼干': set({headX:0.3,frZ:-0.8,eye:0.5,prop:'fish'}); break;
      case '抓蝴蝶': set({bpY:0.2,bpRX:-0.18,headX:-0.35,headY:0.2,frZ:-1.5,fr:-0.45,flZ:-0.5,tail:0.4,prop:'butterfly'}); break;
      case '歪头看看': set({headZ:0.35,headY:0.25,eye:1.15}); break;
      case '委屈巴巴': set({headX:0.3,headZ:-0.15,eye:0.7,bpY:-0.08,flZ:-0.2,frZ:-0.2}); break;
      case '得意扬扬': set({headX:-0.2,headZ:0.2,bpY:0.05,tail:0.6,eye:0.6}); break;
      case '呼噜呼噜': set({bpY:-0.1,eye:0.2,tail:0.25,headX:0.1}); break;
      case '摇尾巴': set({tail:0.9,tailZ:0.6}); break;
      case '抖抖毛': set({bpRZ:0.15,flZ:-0.3,frZ:-0.3,tail:0.5,walk:1}); break;
      case '伸舌头': set({headX:-0.1,eye:0.7,flZ:-0.3,frZ:-0.3}); break;
      case '蹭蹭你': set({bpY:-0.15,bpRX:0.3,headZ:0.3,eye:0.4,tail:0.3,walk:1}); break;
      case '转圈圈': set({bpRY:Math.PI*2,bpY:0.2,flZ:-0.4,frZ:-0.4,tail:0.5,walk:1}); break;
      case '后空翻': set({bpRX:Math.PI*2,bpY:0.4,flZ:-0.8,frZ:-0.8}); break;
      case '扭扭舞': set({bpRZ:0.25,headZ:-0.25,flZ:-0.6,frZ:-0.6,tail:0.7,walk:1}); break;
      case '喵喵唱': set({headX:-0.3,eye:0.5,flZ:-0.5,frZ:-0.5,tail:0.5}); break;
      case '讨小鱼干': set({bpY:0.25,flZ:-1.4,frZ:-1.4,headX:-0.2,prop:'fish'}); break;
      default: break;
    }
    return p;
  },

  mount(holder){
    if(!holder) return;
    clearTimeout(this.moveTimer);
    if(!this.mounted) this.init3D(holder);
    // rebuild model if breed / outfit changed
    this.rebuildIfNeeded();
    this.animEl=holder;
    this.idle();
  },
  rebuildIfNeeded(){
    const key=(Store.getGame().breed||'calico')+'|'+(Store.getGame().outfit||'');
    if(this._buildKey===key) return;
    this._buildKey=key;
    if(this.root) this.scene.remove(this.root);
    this.build();
    this.target=this.poseTemplate('乖乖坐');
    this.current=Object.assign({},this.target);
  },

  face(name, ms){
    const b=document.getElementById('catBubble');
    if(b && name!=='normal') b.textContent='🐾 '+name;
    clearTimeout(this.faceTimer);
  },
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
      const pool=this.pooledActions();
      const a=pool[Math.floor(Math.random()*pool.length)];
      this.play(a);
      this.moveTimer=setTimeout(loop, 8500+Math.random()*7000);
    };
    this.moveTimer=setTimeout(loop, 3500);
  },
  stop(){ clearTimeout(this.moveTimer); clearTimeout(this.faceTimer); },

  play(name){
    if(!this.mounted) return;
    this.rebuildIfNeeded();
    this.actionName=name;
    this.target=this.poseTemplate(name);
    this.makeProp(this.target.prop);
    const b=document.getElementById('catBubble'); if(b) b.textContent='🐾 '+name;
    // occasional stroll
    if(['玩毛线球','追尾巴','蹭蹭你','抓蝴蝶','摇尾巴'].includes(name)) this.moveTo(28+Math.random()*44);
    setTimeout(()=>{
      this.target=this.poseTemplate('乖乖坐');
      this.makeProp('');
    }, 2600);
  },

  loop(){
    const L=()=>{
      this.raf=requestAnimationFrame(L);
      if(!this.mounted||!this.renderer) return;
      this.t+=0.016;
      const P=this.parts, cur=this.current, tgt=this.target;
      const k=0.12;
      for(const key in tgt){
        if(typeof tgt[key]==='number') cur[key]+=(tgt[key]-cur[key])*k;
      }
      const wave=Math.sin(this.t*3.2)*0.06;
      P.bodyPivot.position.set(cur.bpX, cur.bpY + (cur.walk?Math.abs(Math.sin(this.t*8))*0.06:0), cur.bpZ);
      P.bodyPivot.rotation.set(cur.bpRX, cur.bpRY, cur.bpRZ + (cur.walk?Math.sin(this.t*8)*0.04:0));
      P.head.rotation.set(cur.headX, cur.headY, cur.headZ);
      // legs: swing when walking, else apply action angles
      const sw=cur.walk?Math.sin(this.t*8)*0.5:0;
      P.legFL.rotation.x=cur.fl+sw; P.legFR.rotation.x=cur.fr-sw;
      P.legBL.rotation.x=cur.bl-sw; P.legBR.rotation.x=cur.br+sw;
      P.legFL.rotation.z=cur.flZ; P.legFR.rotation.z=cur.frZ;
      P.tail[0].rotation.x=cur.tail+wave; P.tail[0].rotation.z=cur.tailZ+Math.sin(this.t*2)*0.12;
      P.tail[1].rotation.x=wave*1.2; P.tail[2].rotation.z=Math.sin(this.t*2.2)*0.15;
      // blink / squint
      const sy=Math.max(0.06,cur.eye);
      P.eyes.forEach((e,i)=>{ if(i<2) e.scale.y=(e.userData.baseY||0.145)*sy; });
      // prop flutter
      const pr=P.prop;
      if(pr && pr.userData.flap){
        pr.userData.flap[0].rotation.y=Math.sin(this.t*14)*0.6;
        pr.userData.flap[1].rotation.y=-Math.sin(this.t*14)*0.6;
        pr.position.y=1.5+Math.sin(this.t*3)*0.08;
      }
      this.root.rotation.y=0.35+this.dragYaw;
      this.renderer.render(this.scene,this.camera);
    };
    L();
  },

  // render a real 3D portrait of a breed to a dataURL (cached), for adoption & story cards
  _portraitCache:{},
  portrait(breed){
    breed=breed||Store.getGame().breed||'calico';
    if(this._portraitCache[breed]) return this._portraitCache[breed];
    try{
      const cv=document.createElement('canvas'); cv.width=220; cv.height=220;
      const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true});
      r.setSize(220,220); r.outputEncoding=THREE.sRGBEncoding;
      const sc=new THREE.Scene();
      const cam=new THREE.PerspectiveCamera(34,1,0.1,100); cam.position.set(0,2.0,5.0); cam.lookAt(0,1.15,0);
      sc.add(new THREE.HemisphereLight(0xFFF4E8,0xBFA68E,0.72));
      const dl=new THREE.DirectionalLight(0xFFF0DE,0.95); dl.position.set(2.5,5,4); sc.add(dl);
      // temporarily build with this breed
      const saveBreed=Store.getGame().breed;
      Store.patchGame({breed});
      const saveScene=this.scene; this.scene=sc;
      this.build();
      this.root.rotation.y=0.35;
      r.render(sc,cam);
      const url=cv.toDataURL('image/png');
      this._portraitCache[breed]=url;
      sc.remove(this.root);
      this.scene=saveScene;
      Store.patchGame({breed:saveBreed});
      r.dispose();
      return url;
    }catch(e){ return ''; }
  },
  svg(){
    const url=this.portrait();
    return url?`<img src="${url}" style="width:100%;height:100%;object-fit:contain;display:block">`
      :`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px">🐱</div>`;
  }
};
