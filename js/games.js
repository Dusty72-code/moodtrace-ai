/* Two mini-games with the kitten:
   1) Draw & Guess (Pictionary) — you draw / cat draws with real doodle strokes,
      brush size & color, random word bank, 5 rounds, 3 correct => +10 coins.
   2) Gomoku (five in a row) — 9x9 board, simple AI cat opponent. */
const Games = {
  WORDS: [
    {zh:'苹果',en:'apple',emoji:'🍎'},{zh:'小猫',en:'cat',emoji:'🐱'},{zh:'太阳',en:'sun',emoji:'☀️'},
    {zh:'雨伞',en:'umbrella',emoji:'☂️'},{zh:'房子',en:'house',emoji:'🏠'},{zh:'香蕉',en:'banana',emoji:'🍌'},
    {zh:'爱心',en:'heart',emoji:'❤️'},{zh:'星星',en:'star',emoji:'⭐'},{zh:'花朵',en:'flower',emoji:'🌸'},
    {zh:'蛋糕',en:'cake',emoji:'🍰'},{zh:'小鱼',en:'fish',emoji:'🐟'},{zh:'气球',en:'balloon',emoji:'🎈'},
    {zh:'月亮',en:'moon',emoji:'🌙'},{zh:'树',en:'tree',emoji:'🌳'},{zh:'汽车',en:'car',emoji:'🚗'},
    {zh:'书',en:'book',emoji:'📖'},{zh:'雪人',en:'snowman',emoji:'⛄'},{zh:'蝴蝶',en:'butterfly',emoji:'🦋'},
    {zh:'冰淇淋',en:'ice cream',emoji:'🍦'},{zh:'茶杯',en:'teacup',emoji:'☕'},{zh:'云朵',en:'cloud',emoji:'☁️'},
    {zh:'草莓',en:'strawberry',emoji:'🍓'},{zh:'兔子',en:'rabbit',emoji:'🐰'},{zh:'彩虹',en:'rainbow',emoji:'🌈'},
    {zh:'小狗',en:'dog',emoji:'🐶'},{zh:'熊猫',en:'panda',emoji:'🐼'},{zh:'大象',en:'elephant',emoji:'🐘'},
    {zh:'小鸟',en:'bird',emoji:'🐦'},{zh:'乌龟',en:'turtle',emoji:'🐢'},{zh:'螃蟹',en:'crab',emoji:'🦀'},
    {zh:'章鱼',en:'octopus',emoji:'🐙'},{zh:'蜜蜂',en:'bee',emoji:'🐝'},{zh:'蜗牛',en:'snail',emoji:'🐌'},
    {zh:'企鹅',en:'penguin',emoji:'🐧'},{zh:'刺猬',en:'hedgehog',emoji:'🦔'},{zh:'鲸鱼',en:'whale',emoji:'🐳'},
    {zh:'狮子',en:'lion',emoji:'🦁'},{zh:'青蛙',en:'frog',emoji:'🐸'},{zh:'猴子',en:'monkey',emoji:'🐵'},
    {zh:'蛋糕卷',en:'cake roll',emoji:'🍥'},{zh:'甜甜圈',en:'donut',emoji:'🍩'},{zh:'汉堡',en:'burger',emoji:'🍔'},
    {zh:'披萨',en:'pizza',emoji:'🍕'},{zh:'薯条',en:'fries',emoji:'🍟'},{zh:'西瓜',en:'watermelon',emoji:'🍉'},
    {zh:'葡萄',en:'grapes',emoji:'🍇'},{zh:'橘子',en:'orange',emoji:'🍊'},{zh:'菠萝',en:'pineapple',emoji:'🍍'},
    {zh:'樱桃',en:'cherry',emoji:'🍒'},{zh:'柠檬',en:'lemon',emoji:'🍋'},{zh:'玉米',en:'corn',emoji:'🌽'},
    {zh:'胡萝卜',en:'carrot',emoji:'🥕'},{zh:'蘑菇',en:'mushroom',emoji:'🍄'},{zh:'煎蛋',en:'fried egg',emoji:'🍳'},
    {zh:'面包',en:'bread',emoji:'🍞'},{zh:'棒棒糖',en:'lollipop',emoji:'🍭'},{zh:'糖果',en:'candy',emoji:'🍬'},
    {zh:'爆米花',en:'popcorn',emoji:'🍿'},{zh:'热气球',en:'hot air balloon',emoji:'🎈'},{zh:'飞机',en:'airplane',emoji:'✈️'},
    {zh:'火车',en:'train',emoji:'🚂'},{zh:'轮船',en:'ship',emoji:'🚢'},{zh:'自行车',en:'bicycle',emoji:'🚲'},
    {zh:'火箭',en:'rocket',emoji:'🚀'},{zh:'公交车',en:'bus',emoji:'🚌'},{zh:'直升机',en:'helicopter',emoji:'🚁'},
    {zh:'帆船',en:'sailboat',emoji:'⛵'},{zh:'雨滴',en:'raindrop',emoji:'💧'},{zh:'雪花',en:'snowflake',emoji:'❄️'},
    {zh:'闪电',en:'lightning',emoji:'⚡'},{zh:'火焰',en:'fire',emoji:'🔥'},{zh:'海浪',en:'wave',emoji:'🌊'},
    {zh:'石头',en:'rock',emoji:'🪨'},{zh:'高山',en:'mountain',emoji:'⛰️'},{zh:'小岛',en:'island',emoji:'🏝️'},
    {zh:'仙人掌',en:'cactus',emoji:'🌵'},{zh:'枫叶',en:'maple leaf',emoji:'🍁'},{zh:'四叶草',en:'clover',emoji:'🍀'},
    {zh:'向日葵',en:'sunflower',emoji:'🌻'},{zh:'郁金香',en:'tulip',emoji:'🌷'},{zh:'玫瑰',en:'rose',emoji:'🌹'},
    {zh:'蘑菇屋',en:'mushroom house',emoji:'🏠'},{zh:'城堡',en:'castle',emoji:'🏰'},{zh:'帐篷',en:'tent',emoji:'⛺'},
    {zh:'桥',en:'bridge',emoji:'🌉'},{zh:'灯塔',en:'lighthouse',emoji:'🗼'},{zh:'风车',en:'windmill',emoji:'🎡'},
    {zh:'铅笔',en:'pencil',emoji:'✏️'},{zh:'剪刀',en:'scissors',emoji:'✂️'},{zh:'钟表',en:'clock',emoji:'🕐'},
    {zh:'钥匙',en:'key',emoji:'🔑'},{zh:'雨靴',en:'rain boots',emoji:'👢'},{zh:'帽子',en:'hat',emoji:'🎩'},
    {zh:'皇冠',en:'crown',emoji:'👑'},{zh:'眼镜',en:'glasses',emoji:'👓'},{zh:'雨伞树',en:'umbrella tree',emoji:'🌴'},
    {zh:'灯泡',en:'light bulb',emoji:'💡'},{zh:'气球狗',en:'balloon dog',emoji:'🐩'},{zh:'风筝',en:'kite',emoji:'🪁'},
    {zh:'铃铛',en:'bell',emoji:'🔔'},{zh:'礼物盒',en:'gift box',emoji:'🎁'},{zh:'电视机',en:'tv',emoji:'📺'},
    {zh:'相机',en:'camera',emoji:'📷'},{zh:'吉他',en:'guitar',emoji:'🎸'},{zh:'钢琴',en:'piano',emoji:'🎹'},
    {zh:'足球',en:'soccer ball',emoji:'⚽'},{zh:'篮球',en:'basketball',emoji:'🏀'},{zh:'羽毛球',en:'badminton',emoji:'🏸'},
    {zh:'滑板',en:'skateboard',emoji:'🛹'},{zh:'冰淇淋车',en:'ice cream truck',emoji:'🚚'},{zh:'机器人',en:'robot',emoji:'🤖'},
    {zh:'恐龙',en:'dinosaur',emoji:'🦕'},{zh:'独角兽',en:'unicorn',emoji:'🦄'},{zh:'小精灵',en:'elf',emoji:'🧚'},
    {zh:'雪糕',en:'popsicle',emoji:'🍦'},{zh:'咖啡杯',en:'coffee cup',emoji:'☕'},{zh:'煎饼',en:'pancake',emoji:'🥞'},
    {zh:'寿司',en:'sushi',emoji:'🍣'},{zh:'拉面',en:'ramen',emoji:'🍜'},{zh:'饺子',en:'dumpling',emoji:'🥟'},
    {zh:'西瓜片',en:'melon slice',emoji:'🍉'},{zh:'桃子',en:'peach',emoji:'🍑'},{zh:'梨',en:'pear',emoji:'🍐'},
    {zh:'椰子',en:'coconut',emoji:'🥥'},{zh:'牛油果',en:'avocado',emoji:'🥑'},{zh:'番茄',en:'tomato',emoji:'🍅'}
  ],
  COLOR_LIST:['#4A3B38','#C98F85','#E8A882','#F3D28A','#9FC79B','#9FC1D4','#B9A6D4','#E8B4B0'],
  dg:null, canvas:null, ctx:null, drawing:false, hasInk:false,

  // Simple doodle stroke programs (320x240 canvas), drawn by the kitten
  DOODLES: {
    '苹果':[['c',160,132,54],['l',160,80,166,60],['e',178,66,16,8],['a',150,82,14,3.4,5.6]],
    '小猫':[['c',160,130,54],['p',[[116,100],[112,56],[146,84]]],['p',[[204,100],[208,56],[174,84]]],['f',142,124,5],['f',178,124,5],['p',[[154,142],[160,148],[166,142]]],['l',94,138,126,142],['l',94,152,126,150],['l',194,142,226,138],['l',194,150,226,152]],
    '太阳':[['c',160,120,42],['l',160,52,160,32],['l',160,188,160,208],['l',92,120,72,120],['l',228,120,248,120],['l',112,72,98,58],['l',208,168,222,182],['l',208,72,222,58],['l',112,168,98,182]],
    '雨伞':[['a',160,126,72,Math.PI,0],['l',160,54,160,186],['a',160,186,16,0,Math.PI],['a',160,126,34,Math.PI,0],['l',88,126,160,54],['l',232,126,160,54]],
    '房子':[['p',[[92,126],[160,70],[228,126]]],['p',[[108,126],[108,198],[212,198],[212,126]]],['p',[[144,198],[144,152],[176,152],[176,198]]],['c',196,170,4]],
    '香蕉':[['a',165,120,66,0.3,2.6],['a',172,116,50,0.35,2.5],['l',112,150,106,140],['l',222,148,228,138]],
    '爱心':[['a',136,104,26,Math.PI,0],['a',184,104,26,Math.PI,0],['p',[[110,104],[160,178],[210,104]]]],
    '星星':[['p',[[160,52],[176,102],[228,102],[186,134],[202,186],[160,154],[118,186],[134,134],[92,102],[144,102],[160,52]]]],
    '花朵':[['c',160,90,20],['c',198,118,20],['c',184,160,20],['c',136,160,20],['c',122,118,20],['c',160,130,16],['l',160,150,160,208],['e',140,184,18,9],['e',180,184,18,9]],
    '蛋糕':[['p',[[104,140],[216,140],[216,200],[104,200],[104,140]]],['a',130,140,24,Math.PI,0],['a',178,140,24,Math.PI,0],['l',160,140,160,100],['f',160,96,6],['l',132,170,188,170]],
    '小鱼':[['e',150,120,56,34],['p',[[202,120],[240,92],[240,148],[202,120]]],['f',120,112,5],['a',150,120,24,0.3,2.8]],
    '气球':[['e',160,100,44,54],['p',[[152,154],[160,162],[168,154]]],['p',[[160,162],[152,190],[168,210],[158,226]]]],
    '月亮':[['a',160,120,58,0.6,5.6],['a',186,120,48,0.8,5.4]],
    '树':[['p',[[148,198],[148,140],[172,140],[172,198]]],['c',160,110,44],['c',126,132,28],['c',194,132,28]],
    '汽车':[['p',[[82,160],[96,126],[148,126],[164,104],[216,104],[238,160],[238,184],[82,184],[82,160]]],['c',122,184,18],['c',206,184,18],['p',[[164,104],[164,126],[216,126]]]],
    '书':[['p',[[160,88],[100,72],[100,180],[160,196]]],['p',[[160,88],[220,72],[220,180],[160,196]]],['l',160,88,160,196],['l',114,104,146,112],['l',114,128,146,136],['l',174,112,206,104],['l',174,136,206,128]],
    '雪人':[['c',160,152,40],['c',160,98,28],['p',[[132,76],[188,76],[188,84],[132,84]]],['p',[[144,76],[152,54],[168,54],[176,76]]],['f',150,94,3],['f',170,94,3],['p',[[160,102],[176,112],[160,116],[144,112],[160,102]]],['l',160,152,160,188],['l',160,170,144,158],['l',160,170,176,158]],
    '蝴蝶':[['e',132,104,32,24],['e',188,104,32,24],['e',138,150,24,18],['e',182,150,24,18],['l',160,104,160,168],['l',156,100,140,76],['l',164,100,180,76]],
    '冰淇淋':[['p',[[128,132],[160,214],[192,132]]],['c',160,116,34],['a',160,116,34,0,Math.PI],['l',132,164,188,164]],
    '茶杯':[['p',[[112,116],[112,176],[192,176],[192,116]]],['a',204,146,22,-1.4,1.4],['l',96,186,208,186],['p',[[138,100],[134,84],[144,70]]],['p',[[168,100],[164,84],[174,70]]]],
    '云朵':[['a',126,138,26,Math.PI,0],['a',160,118,36,Math.PI,0],['a',196,138,26,Math.PI,0],['l',100,138,222,138]],
    '草莓':[['p',[[120,110],[160,190],[200,110]]],['a',160,110,40,Math.PI,0],['p',[[136,104],[160,80],[184,104]]],['l',160,80,160,66],['f',144,132,3],['f',176,132,3],['f',160,150,3]],
    '兔子':[['c',160,148,44],['e',136,86,14,42],['e',184,86,14,42],['f',144,142,4],['f',176,142,4],['p',[[154,160],[160,166],[166,160]]],['l',108,152,128,154],['l',192,154,212,152]],
    '彩虹':[['a',160,196,96,Math.PI,0],['a',160,196,76,Math.PI,0],['a',160,196,56,Math.PI,0],['a',160,196,36,Math.PI,0]]
  },

  pickWords(n){
    const pool=[...this.WORDS], out=[];
    for(let i=0;i<n && pool.length;i++) out.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    return out;
  },
  startDraw(which){
    const words=this.pickWords(5);
    this.dg={ mode:which, words, idx:0, correct:0, color:this.COLOR_LIST[0], size:4 };
    this.renderDraw();
  },
  word(w){ return currentLang==='zh'?w.zh:w.en; },

  renderDraw(){
    const d=this.dg, done=d.idx>=d.words.length;
    if(done){
      const win=d.correct>=3;
      if(win) Store.addCoins(10);
      Store.bumpStat('draw'); Store.bumpStat('drawCorrect', d.correct);
      Store.addMoment(`${currentLang==='zh'?'你画我猜':'Draw & Guess'} · ${d.correct}/5 ${currentLang==='zh'?'题答对':'correct'}（${d.mode==='me'?'我画猫猜':'猫画我猜'}）`);
      Store.bumpDaily('draw');
      if(App.completeQuest) App.completeQuest('draw');
      this.setDrawView(`
        <div class="card center">
          <div style="font-size:46px">${win?'🎉':'🐱'}</div>
          <h2 style="margin-top:6px">${win?(currentLang==='zh'?'答对 3 题，奖励 10 金币！':'3 correct — +10 coins!'):(currentLang==='zh'?'差一点点，再来一局吧～':'So close, try again～')}</h2>
          <p>${currentLang==='zh'?'本局答对':'Correct this round'} ${d.correct} / 5</p>
          <button class="btn primary block big" onclick="Games.startDraw('${d.mode}')">${currentLang==='zh'?'再来一局':'Play again'}</button>
          <button class="btn ghost block" style="margin-top:8px" onclick="App.go('games')">${currentLang==='zh'?'返回游戏':'Back to games'}</button>
        </div>`);
      return;
    }
    const w=d.words[d.idx], isMe=d.mode==='me';
    const opts=[w], others=this.WORDS.filter(x=>x!==w);
    for(let i=0;i<3 && others.length;i++) opts.push(others.splice(Math.floor(Math.random()*others.length),1)[0]);
    opts.sort(()=>Math.random()-0.5);
    const tools=`
      <div class="draw-tools">
        <div class="tool-row">${this.COLOR_LIST.map(c=>`<span class="swatch ${c===d.color?'sel':''}" style="background:${c}" onclick="Games.setColor('${c}')"></span>`).join('')}</div>
        <div class="tool-row">
          ${[2,4,8,14].map(s=>`<button class="size-btn ${s===d.size?'sel':''}" onclick="Games.setSize(${s})"><span style="width:${s+4}px;height:${s+4}px"></span></button>`).join('')}
          <button class="btn ghost" style="padding:6px 10px;font-size:12px" onclick="Games.clearCanvas()">🧽 ${currentLang==='zh'?'清空':'Clear'}</button>
        </div>
      </div>`;
    const guessArea=isMe
      ? `<p class="muted center">${currentLang==='zh'?'你画，小猫来猜～':'You draw, the kitten guesses～'}</p>
         <div class="cat-guess" id="catGuess">${currentLang==='zh'?'小猫歪着头认真看着…':'The kitten tilts its head…'}</div>`
      : `<p class="muted center">${currentLang==='zh'?'小猫画，你来猜是什么～':'The kitten draws, you guess～'}</p>
         <div class="guess-opts">${opts.map(o=>`<button class="guess-opt" onclick="Games.guess('${o===w}','${this.word(o).replace(/'/g,"\\'")}')">${this.word(o)}</button>`).join('')}</div>`;

    this.setDrawView(`
      <div class="card">
        <div class="row" style="justify-content:space-between">
          <b>${currentLang==='zh'?'你画我猜':'Draw & Guess'}</b>
          <span class="muted">${d.idx+1} / 5 · ✓${d.correct}</span></div>
        ${isMe?`<div class="word-pill">${currentLang==='zh'?'要画的词':'Draw'}: <b>${this.word(w)}</b></div>`:''}
        <canvas id="drawCanvas" class="draw-canvas" width="320" height="240"></canvas>
        ${tools}
        ${guessArea}
        ${isMe?`<button class="btn primary block" style="margin-top:10px" onclick="Games.catGuess('${this.word(w).replace(/'/g,"\\'")}')">${currentLang==='zh'?'画好了，让小猫猜':'Done — let the kitten guess'}</button>`:''}
      </div>`);
    this.bindCanvas();
    this.hasInk=false;
    if(!isMe) this.catDraw(w);
  },
  setDrawView(html){ document.getElementById('view').innerHTML=html; window.scrollTo(0,0); },
  // update tool selection WITHOUT rebuilding the canvas (keeps the drawing!)
  setColor(c){
    this.dg.color=c;
    const idx=this.COLOR_LIST.indexOf(c);
    document.querySelectorAll('.swatch').forEach((el,i)=>el.classList.toggle('sel',i===idx));
  },
  setSize(s){
    this.dg.size=s;
    const arr=[2,4,8,14], idx=arr.indexOf(s);
    document.querySelectorAll('.size-btn').forEach((el,i)=>el.classList.toggle('sel',i===idx));
  },
  clearCanvas(){ if(this.ctx){ this.ctx.clearRect(0,0,320,240); this.hasInk=false; } },

  bindCanvas(){
    const cv=document.getElementById('drawCanvas'); if(!cv) return;
    this.canvas=cv; this.ctx=cv.getContext('2d');
    this.ctx.lineCap='round'; this.ctx.lineJoin='round';
    const pos=e=>{ const r=cv.getBoundingClientRect(), p=e.touches?e.touches[0]:e;
      return { x:(p.clientX-r.left)*cv.width/r.width, y:(p.clientY-r.top)*cv.height/r.height }; };
    const down=e=>{ e.preventDefault(); this.drawing=true; this.hasInk=true;
      const p=pos(e); this.ctx.beginPath(); this.ctx.moveTo(p.x,p.y); };
    const move=e=>{ if(!this.drawing) return; e.preventDefault();
      const p=pos(e); this.ctx.strokeStyle=this.dg.color; this.ctx.lineWidth=this.dg.size;
      this.ctx.lineTo(p.x,p.y); this.ctx.stroke(); };
    const up=()=>{ this.drawing=false; };
    cv.addEventListener('mousedown',down); cv.addEventListener('mousemove',move);
    window.addEventListener('mouseup',up);
    cv.addEventListener('touchstart',down,{passive:false}); cv.addEventListener('touchmove',move,{passive:false});
    cv.addEventListener('touchend',up);
  },

  // kitten guesses what you drew — 接了 AI 时把画布当图片发给模型看图猜；没配 Key 时退回本地粗略判断并提示
  async catGuess(word){
    const d=this.dg, box=document.getElementById('catGuess');
    if(!this.hasInk){
      if(box) box.innerHTML=currentLang==='zh'?'🐱 你还没画呢，先画两笔吧～':'🐱 Draw a little something first～';
      return;
    }
    const zh=currentLang==='zh';
    if(box) box.innerHTML=zh?'🐱 小猫歪着头认真看着…':'🐱 The kitten squints at your drawing…';
    const names=this.WORDS.map(x=>zh?x.zh:x.en);
    let aiWord=null, usedAI=false;
    try{
      const cfg=Store.getConfig();
      if(cfg.api_key){
        // 白底快照，避免透明背景被模型当成黑图
        const cv=this.canvas;
        const tmp=document.createElement('canvas'); tmp.width=320; tmp.height=240;
        const tc=tmp.getContext('2d'); tc.fillStyle='#ffffff'; tc.fillRect(0,0,320,240); tc.drawImage(cv,0,0);
        const img=tmp.toDataURL('image/png');
        const prompt=zh
          ? `这是一张手绘的简笔画。请从下面的候选词里选出最像的一个（只能选一个）：${names.join('、')}`
          : `This is a hand-drawn doodle. Pick the single most likely word from: ${names.join(', ')}`;
        const ask=Store.chat([{role:'user',content:prompt}], 'guess', img);
        const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')), 6500));
        const reply=await Promise.race([ask, timeout]);
        const hit=names.find(n=>reply.indexOf(n)>=0);
        if(hit){ aiWord=hit; usedAI=true; }
      }
    }catch(err){ console.warn('catGuess AI failed', err); }
    let ok;
    if(usedAI){
      ok=(aiWord===word);
      if(!ok) aiWord=aiWord||this.word(this.WORDS[Math.floor(Math.random()*this.WORDS.length)]);
    } else {
      // 没有 API Key：无法真正看图，给一个偏保守的随机结果，并提示配置 Key 后可以真正识别
      ok=Math.random()<0.35;
    }
    if(ok){
      d.correct++;
      if(box) box.innerHTML=`🐱 ${zh?'喵！是「'+word+'」对不对～ ✓':'Meow! Is it "'+word+'"? ✓'}`;
    } else {
      let wrong=aiWord;
      if(!wrong){
        const pool=names.filter(n=>n!==word);
        wrong=pool[Math.floor(Math.random()*pool.length)];
      }
      const tip=(!usedAI && !Store.getConfig().api_key)
        ? `<div class="muted" style="font-size:12px;margin-top:4px">${zh?'（在「设置 → AI 设置」里填 API Key 后，小猫就能真正看图猜画啦）':'(Add an API key in Settings → AI to let the kitten actually see your drawing)'}</div>`:'';
      if(box) box.innerHTML=`🐱 ${zh?'唔…是「'+wrong+'」吗？':'Hmm… is it "'+wrong+'"?'} <span class="muted">(${zh?'正确答案是':'it was'} ${word})</span>${tip}`;
    }
    setTimeout(()=>{ d.idx++; this.renderDraw(); }, 1600);
  },
  guess(ok){
    const d=this.dg;
    if(ok){ d.correct++; App.toast(currentLang==='zh'?'猜对啦！':'Correct!'); }
    else App.toast(currentLang==='zh'?'不对哦～':'Not quite～');
    d.idx++; this.renderDraw();
  },

  // kitten draws real doodle strokes on the canvas (not an emoji)
  catDraw(w){
    const ctx=this.ctx; if(!ctx) return;
    const prog=this.DOODLES[w.zh]||this.DOODLES['小猫'];
    ctx.clearRect(0,0,320,240);
    ctx.strokeStyle='#7A6A5E'; ctx.fillStyle='#C98F85';
    ctx.lineWidth=3; ctx.lineCap='round'; ctx.lineJoin='round';
    // reveal stroke by stroke for a "kitten is drawing" feel
    let k=0;
    const step=()=>{
      ctx.clearRect(0,0,320,240);
      ctx.strokeStyle='#7A6A5E'; ctx.fillStyle='#C98F85'; ctx.lineWidth=3;
      for(let i=0;i<Math.min(k,prog.length);i++){
        const cmd=prog[i], t=cmd[0]; ctx.beginPath();
        if(t==='c'){ ctx.arc(cmd[1],cmd[2],cmd[3],0,Math.PI*2); ctx.stroke(); }
        else if(t==='e'){ ctx.ellipse(cmd[1],cmd[2],cmd[3],cmd[4],0,0,Math.PI*2); ctx.stroke(); }
        else if(t==='a'){ ctx.arc(cmd[1],cmd[2],cmd[3],cmd[4],cmd[5]); ctx.stroke(); }
        else if(t==='l'){ ctx.moveTo(cmd[1],cmd[2]); ctx.lineTo(cmd[3],cmd[4]); ctx.stroke(); }
        else if(t==='p'){ ctx.moveTo(cmd[1][0],cmd[1][1]); for(let i=1;i<cmd[1].length;i++) ctx.lineTo(cmd[1][i][0],cmd[1][i][1]); ctx.stroke(); }
        else if(t==='f'){ ctx.arc(cmd[1],cmd[2],cmd[3],0,Math.PI*2); ctx.fill(); }
      }
      k++;
      if(k<=prog.length) setTimeout(step, 90);
    };
    step();
  },

  // ---- Gomoku (9x9) ----
  gomoku:null,
  startGomoku(){
    this.gomoku={ board:Array.from({length:9},()=>Array(9).fill(0)), turn:1, over:false, msg:'' };
    this.renderGomoku();
  },
  renderGomoku(){
    const g=this.gomoku, N=9;
    let cells='';
    for(let r=0;r<N;r++) for(let c=0;c<N;c++){
      const v=g.board[r][c];
      cells+=`<div class="g-cell" onclick="Games.place(${r},${c})">${v===1?'<i class="g-stone black"></i>':v===2?'<i class="g-stone white"></i>':''}</div>`;
    }
    this.setDrawView(`
      <div class="card">
        <div class="row" style="justify-content:space-between">
          <b>${currentLang==='zh'?'和猫咪下五子棋':'Gomoku with the kitten'}</b>
          <span class="muted">${g.turn===1?(currentLang==='zh'?'轮到你':'Your turn'):(currentLang==='zh'?'小猫在想…':'Kitten thinking…')}</span></div>
        <div class="g-board">${cells}</div>
        <div class="g-legend"><span><i class="g-stone black"></i> ${currentLang==='zh'?'你':'You'}</span><span><i class="g-stone white"></i> 🐱</span></div>
        ${g.msg?`<div class="g-msg">${g.msg}</div>`:''}
        <button class="btn ghost block" onclick="Games.startGomoku()">${currentLang==='zh'?'重新开局':'New game'}</button>
      </div>`);
  },
  place(r,c){
    const g=this.gomoku; if(!g || g.over || g.board[r][c]!==0 || g.turn!==1) return;
    g.board[r][c]=1;
    if(this.winAt(g.board,r,c,1)){ this.endGomoku(true); return; }
    g.turn=2; this.renderGomoku();
    setTimeout(()=>this.catMove(), 380);
  },
  catMove(){
    const g=this.gomoku; if(!g || g.over) return;
    const N=9, b=g.board, dirs=[[1,0],[0,1],[1,1],[1,-1]];
    // 某个空位落子后，这一子对 who 一方的棋型价值（连子长度 + 两端开口）
    const lineScore=(r,c,who)=>{
      let total=0;
      for(const [dr,dc] of dirs){
        let len=1, open=0;
        for(const s of [1,-1]){
          let rr=r+dr*s, cc=c+dc*s;
          while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr][cc]===who){ len++; rr+=dr*s; cc+=dc*s; }
          if(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr][cc]===0) open++;
        }
        let sc=0;
        if(len>=5) sc=1e8;
        else if(len===4) sc=open===2?5e4:(open===1?8e3:0);
        else if(len===3) sc=open===2?6e3:(open===1?600:0);
        else if(len===2) sc=open===2?260:(open===1?40:0);
        else sc=open===2?12:0;
        total+=sc;
      }
      return total;
    };
    const scan=who=>{
      for(let r=0;r<N;r++) for(let c=0;c<N;c++){
        if(b[r][c]!==0) continue;
        b[r][c]=who; const w=this.winAt(b,r,c,who); b[r][c]=0;
        if(w) return {r,c};
      }
      return null;
    };
    let best=scan(2) || scan(1); // 自己能五连先赢；对方要五连必须堵
    if(!best){
      let bestScore=-1, cands=[];
      for(let r=0;r<N;r++) for(let c=0;c<N;c++){
        if(b[r][c]!==0) continue;
        // 只考虑已有棋子附近的空位，开局下天元
        let near=false;
        for(let dr=-2;dr<=2&&!near;dr++) for(let dc=-2;dc<=2;dc++){
          const nr=r+dr,nc=c+dc;
          if(nr>=0&&nr<N&&nc>=0&&nc<N&&b[nr][nc]!==0){ near=true; break; }
        }
        if(!near) continue;
        const atk=lineScore(r,c,2), def=lineScore(r,c,1);
        // 防守权重略高：对方活三/冲四必须优先封堵；自己成四/活三时进攻略占优
        let score=atk*1.05+def*1.25;
        score+=(r===4&&c===4)?6:0;
        score+=Math.random()*2; // 同分时带点随机，不死板
        if(score>bestScore){ bestScore=score; cands=[{r,c}]; }
        else if(Math.abs(score-bestScore)<0.001){ cands.push({r,c}); }
      }
      if(!cands.length) cands=[{r:4,c:4}];
      best=cands[Math.floor(Math.random()*cands.length)];
    }
    if(best){
      b[best.r][best.c]=2;
      if(this.winAt(b,best.r,best.c,2)){ this.endGomoku(false); return; }
    }
    let full=true; for(let r=0;r<N;r++) for(let c=0;c<N;c++) if(b[r][c]===0) full=false;
    if(full){ g.over=true; g.msg=currentLang==='zh'?'平局，旗鼓相当～':'A draw — well matched～'; Store.bumpDaily('gomoku'); if(App.completeQuest) App.completeQuest('gomoku'); this.renderGomoku(); return; }
    g.turn=1; this.renderGomoku();
  },
  winAt(b,r,c,who){
    const N=b.length, dirs=[[1,0],[0,1],[1,1],[1,-1]];
    for(const [dr,dc] of dirs){
      let n=1;
      for(const s of [1,-1]){
        let rr=r+dr*s, cc=c+dc*s;
        while(rr>=0&&rr<N&&cc>=0&&cc<N&&b[rr][cc]===who){ n++; rr+=dr*s; cc+=dc*s; }
      }
      if(n>=5) return true;
    }
    return false;
  },
  endGomoku(playerWon){
    const g=this.gomoku; g.over=true;
    Store.bumpStat('gomoku');
    if(playerWon){
      Store.bumpStat('gomokuWins');
      Store.addCoins(10);
      Store.addMoment(currentLang==='zh'?'五子棋赢了小猫一局':'Won a game of Gomoku against the kitten');
      g.msg='🎉 '+(currentLang==='zh'?'你赢啦！奖励 10 金币':'You won! +10 coins');
    } else {
      g.msg='🐱 '+(currentLang==='zh'?'小猫赢啦，再来一局？':'The kitten won — rematch?');
    }
    Store.bumpDaily('gomoku');
    if(App.completeQuest) App.completeQuest('gomoku');
    this.renderGomoku();
  },

  // ================= 通用：停止正在运行的小游戏 =================
  _active:null,
  stopAll(){
    if(this._active){
      try{ cancelAnimationFrame(this._active.raf); }catch(e){}
      if(this._active.keydown) window.removeEventListener('keydown',this._active.keydown);
      if(this._active.keyup) window.removeEventListener('keyup',this._active.keyup);
      if(this._active.cleanup) this._active.cleanup();
      this._active=null;
    }
  },
  _canvas(id,w,h){
    if(window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect){
      CanvasRenderingContext2D.prototype.roundRect=function(x,y,ww,hh,r){ r=Math.min(r,ww/2,hh/2); this.moveTo(x+r,y); this.arcTo(x+ww,y,x+ww,y+hh,r); this.arcTo(x+ww,y+hh,x,y+hh,r); this.arcTo(x,y+hh,x,y,r); this.arcTo(x,y,x+ww,y,r); this.closePath(); return this; };
    }
    const cv=document.getElementById(id); if(!cv) return null;
    const dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=w*dpr; cv.height=h*dpr;
    cv.style.width='100%'; cv.style.aspectRatio=w+' / '+h; cv.style.height='auto'; cv.style.display='block';
    const ctx=cv.getContext('2d'); ctx.setTransform(dpr,0,0,dpr,0,0);
    return {cv,ctx,w,h};
  },

  // ================= 打飞机（24 种随机关卡） =================
  PLANE_LEVELS:[
    {name:'横排小队',count:4,pat:'line',sp:52,gap:.5},
    {name:'五机编队',count:5,pat:'line',sp:58,gap:.45},
    {name:'V 字来袭',count:5,pat:'v',sp:60,gap:.55},
    {name:'双斜线',count:6,pat:'diag',sp:62,gap:.42},
    {name:'左右夹击',count:6,pat:'pairs',sp:66,gap:.5},
    {name:'蛇形长龙',count:7,pat:'zig',sp:58,gap:.4},
    {name:'中央突破',count:5,pat:'center',sp:76,gap:.5},
    {name:'弧形包围',count:7,pat:'arc',sp:64,gap:.45},
    {name:'散兵游勇',count:8,pat:'scatter',sp:68,gap:.42},
    {name:'三列纵队',count:6,pat:'columns',sp:72,gap:.5},
    {name:'波浪推进',count:8,pat:'wave',sp:70,gap:.4},
    {name:'快攻小队',count:5,pat:'diag',sp:96,gap:.35},
    {name:'密集横排',count:8,pat:'line',sp:60,gap:.32},
    {name:'V 形疾风',count:7,pat:'v',sp:84,gap:.4},
    {name:'双翼包抄',count:8,pat:'pairs',sp:78,gap:.38},
    {name:'蛇形急袭',count:9,pat:'zig',sp:74,gap:.32},
    {name:'中路强攻',count:6,pat:'center',sp:92,gap:.4},
    {name:'大弧形',count:9,pat:'arc',sp:74,gap:.36},
    {name:'乱散阵',count:10,pat:'scatter',sp:78,gap:.34},
    {name:'四列纵队',count:8,pat:'columns',sp:82,gap:.42},
    {name:'叠浪',count:10,pat:'wave',sp:80,gap:.32},
    {name:'三角阵',count:9,pat:'arc',sp:88,gap:.32},
    {name:'极速横排',count:7,pat:'line',sp:110,gap:.3},
    {name:'终极编队',count:12,pat:'wave',sp:88,gap:.28}
  ],
  startPlane(){
    this.stopAll();
    const W=360,H=480, groundY=414, TOTAL=50;
    const best0=Store.getGame().planeBest||0;
    this.setDrawView(`
      <div class="card" style="padding:12px">
        <div class="row" style="justify-content:space-between;align-items:center">
          <button class="btn ghost" style="padding:6px 12px;font-size:13px" onclick="App.go('games')">‹ ${currentLang==='zh'?'游戏':'Games'}</button>
          <b>✈️ ${currentLang==='zh'?'小猫打飞机':'Kitten Sky Defense'}</b>
          <span style="font-size:12px;font-weight:700;color:#C9757A">🏆 ${currentLang==='zh'?'最快':'Best'} <span id="plBest">${best0?best0.toFixed(1)+'s':'--'}</span></span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#8B6F63;margin:8px 2px 0">
          <span id="plStage"></span>
          <span>🎯 <span id="plKill">0</span>/${TOTAL}</span>
          <span>⏱ <span id="plTime">0.0</span>s</span>
        </div>
        <div style="display:flex;justify-content:center;margin-top:6px"><span id="plHud" style="font-size:14px;font-weight:700;color:#C9757A">❤️❤️❤️</span></div>
        <div style="position:relative;margin-top:4px">
          <canvas id="planeCv"></canvas>
          <div id="plTip" style="position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:12px;color:#8B6F63;pointer-events:none">${currentLang==='zh'?'按住屏幕左右拖动 / 方向键 ← → 移动，飞机会自动开炮':'Drag left/right or use ← → — your plane fires automatically'}</div>
        </div>
        <div id="plEnd" style="display:none;margin-top:10px;text-align:center"></div>
      </div>`);
    const c=this._canvas('planeCv',W,H); if(!c) return;
    const L=this.PLANE_LEVELS[Math.floor(Math.random()*this.PLANE_LEVELS.length)]; // 每次开局随机抽一种编队方式
    const g={
      ready:true, x:180, y:400, lives:3, killed:0, spawned:0, total:TOTAL,
      bullets:[], enemies:[], parts:[], queue:[], level:L,
      cooldown:0, t:0, elapsed:0, over:false, won:false, started:false
    };
    const cols=['#F3A6A0','#F7D98A','#A9CFA8','#CDBBE3','#9FC1D4'];
    const keys={left:false,right:false};
    const kd=e=>{ if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A') keys.left=true; if(e.key==='ArrowRight'||e.key==='d'||e.key==='D') keys.right=true; };
    const ku=e=>{ if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A') keys.left=false; if(e.key==='ArrowRight'||e.key==='d'||e.key==='D') keys.right=false; };
    window.addEventListener('keydown',kd); window.addEventListener('keyup',ku);
    let dragging=false;
    const moveX=e=>{ const r=c.cv.getBoundingClientRect(); const px=(e.touches?e.touches[0].clientX:e.clientX); g.x=Math.max(26,Math.min(W-26,(px-r.left)/r.width*W)); };
    const pd=e=>{ dragging=true; moveX(e); e.preventDefault(); };
    const pm=e=>{ if(dragging){ moveX(e); e.preventDefault(); } };
    const pu=()=>{ dragging=false; };
    c.cv.addEventListener('pointerdown',pd); c.cv.addEventListener('pointermove',pm);
    window.addEventListener('pointerup',pu); window.addEventListener('pointercancel',pu);

    // 按所选编队方式生成一组飞机（数量 2~L.count 随机），队列攒够 50 架就不再补
    const enqueueGroup=()=>{
      const remain=g.total-g.spawned-g.queue.length;
      if(remain<=0) return;
      const n=Math.min(remain, Math.max(2, Math.min(L.count, 2+Math.floor(Math.random()*Math.max(1,L.count-1)))));
      const baseT=Math.max(g.t, g.queue.length?g.queue[g.queue.length-1].tAt:g.t)+0.05;
      const pat=L.pat;
      for(let k=0;k<n;k++){
        let x=180, d=k*L.gap, y0=-30;
        if(pat==='line'){ x=n===1?180:44+(k/(n-1))*(W-88); }
        else if(pat==='v'){ const m=(n-1)/2; x=180+(k-m)*26; d=Math.abs(k-m)*0.28+Math.floor(k/2)*0.12; }
        else if(pat==='zig'){ x=180+Math.sin(k*1.15)*112; }
        else if(pat==='diag'){ x=52+(k/Math.max(1,n-1))*256; }
        else if(pat==='pairs'){ x=(k%2===0)?74:286; x+=Math.floor(k/4)*((k%2===0)?24:-24); }
        else if(pat==='center'){ x=180+(k%2===0?1:-1)*Math.ceil(k/2)*20; d=k*0.2; }
        else if(pat==='arc'){ x=50+(k/Math.max(1,n-1))*260; y0=-30-Math.abs(x-180)*0.55; }
        else if(pat==='scatter'){ x=42+Math.random()*(W-84); d=Math.random()*L.gap*n*0.7; }
        else if(pat==='columns'){ x=[72,180,288][k%3]+Math.floor(k/3)*10; }
        else if(pat==='wave'){ x=180+Math.sin(k*0.95)*118; }
        g.queue.push({x, y0, tAt:baseT+d, vy:L.sp, col:cols[(g.spawned+k)%cols.length], hp:1});
      }
      g.queue.sort((a,b)=>a.tAt-b.tAt);
      g.spawned+=n;
    };
    const elStage=document.getElementById('plStage'); if(elStage) elStage.textContent=(currentLang==='zh'?'编队：':'Formation: ')+L.name;

    const drawCloud=(ctx,x,y,s)=>{ ctx.fillStyle='rgba(255,255,255,.75)'; ctx.beginPath(); ctx.arc(x,y,16*s,0,7); ctx.arc(x+18*s,y-6*s,20*s,0,7); ctx.arc(x+40*s,y,15*s,0,7); ctx.fill(); };
    const drawPlane=(ctx,x,y)=>{ ctx.save(); ctx.translate(x,y);
      ctx.fillStyle='#B9D9EA'; ctx.strokeStyle='#7FA6BE'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(0,-24); ctx.quadraticCurveTo(13,-8,12,16); ctx.lineTo(-12,16); ctx.quadraticCurveTo(-13,-8,0,-24); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#9FC1D4'; ctx.beginPath(); ctx.moveTo(-10,4); ctx.lineTo(-30,14); ctx.lineTo(-28,20); ctx.lineTo(-10,16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10,4); ctx.lineTo(30,14); ctx.lineTo(28,20); ctx.lineTo(10,16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle='#F7D98A'; ctx.beginPath(); ctx.moveTo(-9,14); ctx.lineTo(0,6); ctx.lineTo(9,14); ctx.lineTo(6,22); ctx.lineTo(-6,22); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#FFF3E4'; ctx.beginPath(); ctx.ellipse(0,-10,6,8,0,0,7); ctx.fill();
      ctx.fillStyle='#4A3833'; ctx.beginPath(); ctx.arc(-2.2,-11,1.3,0,7); ctx.arc(2.2,-11,1.3,0,7); ctx.fill();
      ctx.restore(); };
    const drawEnemy=(ctx,e)=>{ ctx.save(); ctx.translate(e.x,e.y);
      ctx.fillStyle=e.col; ctx.strokeStyle='rgba(90,70,60,.55)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(0,18); ctx.quadraticCurveTo(11,4,10,-12); ctx.lineTo(-10,-12); ctx.quadraticCurveTo(-11,4,0,18); ctx.fill(); ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.55)';
      ctx.beginPath(); ctx.moveTo(-8,-4); ctx.lineTo(-24,-10); ctx.lineTo(-21,2); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(8,-4); ctx.lineTo(24,-10); ctx.lineTo(21,2); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#FFFDF8'; ctx.beginPath(); ctx.arc(0,-2,5,0,7); ctx.fill();
      ctx.fillStyle='#4A3833'; ctx.beginPath(); ctx.arc(-1.8,-2,1.5,0,7); ctx.arc(1.8,-2,1.5,0,7); ctx.fill();
      ctx.restore(); };

    const render=()=>{
      const ctx=c.ctx; ctx.clearRect(0,0,W,H);
      for(let i=0;i<4;i++){ const y=((g.t*14+i*130)%(H+80))-60; drawCloud(ctx,(i*97+40)%340, y, 0.8+(i%2)*0.3); }
      if(!g.over || g.lives>0) drawPlane(ctx,g.x,g.y);
      ctx.fillStyle='#F7D98A'; for(const b of g.bullets){ ctx.beginPath(); ctx.arc(b.x,b.y,3.2,0,7); ctx.fill(); }
      for(const e of g.enemies) drawEnemy(ctx,e);
      for(const p of g.parts){ ctx.globalAlpha=Math.max(0,p.life*2); ctx.fillStyle=p.col; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill(); } ctx.globalAlpha=1;
    };

    const finishRun=(won)=>{
      if(g.over) return; g.over=true; g.won=won;
      const time=Math.round(g.elapsed*10)/10;
      let newRec=false;
      if(won){
        const prev=Store.getGame().planeBest||0;
        if(!prev || time<prev){ Store.patchGame({planeBest:time}); newRec=true; }
      }
      Store.bumpStat('gamesPlayed'); Store.bumpDaily('play');
      if(App.completeQuest) App.completeQuest('play');
      Store.addMoment(won?(currentLang==='zh'?`打飞机 50 架全部击落，用时 ${time.toFixed(1)} 秒`:`Sky defense: all 50 down in ${time.toFixed(1)}s`):(currentLang==='zh'?`打飞机击落 ${g.killed}/50 架`:`Sky defense: ${g.killed}/50`));
      const bestNow=Store.getGame().planeBest||best0;
      const be=document.getElementById('plBest'); if(be) be.textContent=bestNow?bestNow.toFixed(1)+'s':'--';
      const box=document.getElementById('plEnd');
      if(box){ box.style.display='block'; box.innerHTML=`<div style="font-size:15px;font-weight:700;margin-bottom:6px">${won?(currentLang==='zh'?`🎉 50 架全部击落！用时 ${time.toFixed(1)} 秒`:`All 50 down! Time ${time.toFixed(1)}s`):(currentLang==='zh'?`🛬 被击落了，已击落 ${g.killed}/50 架`:`Shot down — ${g.killed}/50 cleared`)}</div>
        ${newRec?`<div style="font-size:13px;color:#C9757A;font-weight:700;margin-bottom:8px">🏆 ${currentLang==='zh'?'新纪录！':'New record!'}</div>`:`<div style="font-size:13px;color:#8B6F63;margin-bottom:8px">🏆 ${currentLang==='zh'?'最快纪录':'Best time'}：${bestNow?bestNow.toFixed(1)+'s':'--'}</div>`}
        <button class="btn primary block" onclick="Games.startPlane()">${currentLang==='zh'?'再来一局':'Play again'}</button>
        <button class="btn ghost block" style="margin-top:8px" onclick="App.go('games')">${currentLang==='zh'?'返回游戏':'Back to games'}</button>`; }
    };

    const update=(dt)=>{
      if(g.over) return;
      g.t+=dt; g.elapsed+=dt;
      if(keys.left) g.x-=230*dt; if(keys.right) g.x+=230*dt;
      g.x=Math.max(26,Math.min(W-26,g.x));
      g.cooldown-=dt; if(g.cooldown<=0){ g.cooldown=0.13; g.bullets.push({x:g.x-6,y:g.y-26},{x:g.x+6,y:g.y-26}); }
      for(const b of g.bullets) b.y-=430*dt;
      g.bullets=g.bullets.filter(b=>b.y>-10);
      // 持续补队列：源源不断直到 50 架
      if(!g.queue.length && g.spawned<g.total) enqueueGroup();
      while(g.queue.length && g.queue[0].tAt<=g.t){ const q=g.queue.shift(); g.enemies.push({x:q.x,y:q.y0-16,vy:q.vy,col:q.col,hp:q.hp,ph:Math.random()*6}); }
      for(const e of g.enemies){ e.y+=e.vy*dt; e.ph+=dt*4; e.x+=Math.sin(e.ph)*0.4; }
      for(const b of g.bullets){
        if(b.dead) continue;
        for(const e of g.enemies){ if(e.dead) continue;
          if(Math.abs(b.x-e.x)<15 && Math.abs(b.y-e.y)<17){ b.dead=true; e.dead=true; g.killed++; for(let k=0;k<8;k++) g.parts.push({x:e.x,y:e.y,vx:(Math.random()-0.5)*120,vy:(Math.random()-0.5)*120,r:2+Math.random()*3,life:.35,col:e.col}); break; }
        }
      }
      g.bullets=g.bullets.filter(b=>!b.dead);
      for(const e of g.enemies){ if(e.dead) continue;
        const sameLevel=Math.abs(e.y-g.y)<20 && Math.abs(e.x-g.x)<26;
        if(e.y>=groundY-12 || sameLevel){
          e.dead=true; g.lives--;
          for(let k=0;k<10;k++) g.parts.push({x:e.x,y:Math.min(e.y,groundY),vx:(Math.random()-0.5)*160,vy:(Math.random()-0.5)*160,r:2+Math.random()*3,life:.4,col:'#F3A6A0'});
          const hud=document.getElementById('plHud'); if(hud) hud.textContent='❤️'.repeat(Math.max(0,g.lives))+'🤍'.repeat(Math.max(0,3-g.lives));
          if(g.lives<=0){ finishRun(false); break; }
        }
      }
      g.enemies=g.enemies.filter(e=>!e.dead);
      for(const p of g.parts){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=180*dt; p.life-=dt; }
      g.parts=g.parts.filter(p=>p.life>0);
      const ke=document.getElementById('plKill'); if(ke) ke.textContent=g.killed;
      const te=document.getElementById('plTime'); if(te) te.textContent=g.elapsed.toFixed(1);
      // 50 架全部出场且场上清空（全部击落才算破纪录通关）
      if(g.spawned>=g.total && !g.queue.length && !g.enemies.length) finishRun(g.killed>=g.total);
    };

    let last=performance.now();
    const tick=(now)=>{
      if(!g.ready) return;
      let dt=(now-last)/1000; last=now; if(!(dt>0)) dt=0.016; if(dt>0.05) dt=0.05;
      update(dt); render();
      g.raf=requestAnimationFrame(tick);
      if(this._active) this._active.raf=g.raf;
    };
    g.raf=requestAnimationFrame(tick);
    this._active={ raf:g.raf, keydown:kd, keyup:ku, cleanup:()=>{ g.ready=false; cancelAnimationFrame(g.raf); c.cv.removeEventListener('pointerdown',pd); c.cv.removeEventListener('pointermove',pm); window.removeEventListener('pointerup',pu); window.removeEventListener('pointercancel',pu); } };
  },

  // ================= 跳蛋糕（60 秒计分 + 最高纪录） =================
  startCake(){
    this.stopAll();
    const W=360,H=480, groundY=408;
    const best0=Store.getGame().cakeBest||0;
    this.setDrawView(`
      <div class="card" style="padding:12px">
        <div class="row" style="justify-content:space-between;align-items:center">
          <button class="btn ghost" style="padding:6px 12px;font-size:13px" onclick="App.go('games')">‹ ${currentLang==='zh'?'游戏':'Games'}</button>
          <b>🎂 ${currentLang==='zh'?'小猫跳蛋糕':'Kitten Cake Hop'}</b>
          <span style="width:64px"></span>
        </div>
        <div id="ckWrap" style="position:relative;margin-top:8px;touch-action:none;-webkit-user-select:none;user-select:none">
          <canvas id="cakeCv"></canvas>
          <div style="position:absolute;top:8px;left:10px;background:rgba(255,255,255,.88);border-radius:14px;padding:4px 10px;font-size:13px;font-weight:700;color:#8B6F63">
            ⏱ <span id="ckTime">60</span>s
          </div>
          <div style="position:absolute;top:8px;right:10px;background:rgba(255,246,230,.95);border:1px solid #F0D9BC;border-radius:14px;padding:4px 10px;font-size:13px;font-weight:700;color:#C9757A">
            🏆 ${currentLang==='zh'?'最高':'Best'} <span id="ckBest">${best0}</span>
          </div>
          <div id="ckTip" style="position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:12px;color:#8B6F63;pointer-events:none">${currentLang==='zh'?'点屏幕 / 按空格跳跃，跳到路过的蛋糕上 +1':'Tap or press Space to jump onto passing cakes · +1 each'}</div>
        </div>
        <div id="ckEnd" style="display:none;margin-top:10px;text-align:center"></div>
      </div>`);
    const c=this._canvas('cakeCv',W,H); if(!c) return;
    c.cv.style.touchAction='none';
    // 用用户自己选的那只小猫的 3D 形象（同款毛色/花色）来做主角
    const portraitSrc=(typeof Cat!=='undefined'&&Cat.portrait)?Cat.portrait():'';
    const catImg=new Image(); let catImgReady=false;
    catImg.onload=()=>{ catImgReady=true; };
    if(portraitSrc) catImg.src=portraitSrc;
    const g={ ready:true, time:60, score:0, best:best0, over:false, jumpBuf:0,
      cat:{x:78, y:groundY, vy:0, onGround:true, squash:1},
      cakes:[], parts:[], spawnT:0.6, t:0, speed:150, lastTickScore:-1 };
    const doJump=()=>{ if(g.over) return; const cat=g.cat; cat.vy=-560; cat.onGround=false; cat.squash=0.84; g.jumpBuf=0; };
    let lastJumpAt=0;
    const jump=()=>{ if(g.over) return; const now=performance.now(); if(now-lastJumpAt<90) return; lastJumpAt=now; if(g.cat.onGround) doJump(); else g.jumpBuf=0.24; };
    const kd=e=>{ if(e.code==='Space'||e.key===' '||e.key==='ArrowUp'||e.key==='w'||e.key==='W'){ e.preventDefault(); jump(); } };
    window.addEventListener('keydown',kd);
    const wrap=document.getElementById('ckWrap');
    const pd=e=>{ jump(); if(e && e.preventDefault) e.preventDefault(); };
    (wrap||c.cv).addEventListener('pointerdown',pd,{passive:false});
    (wrap||c.cv).addEventListener('touchstart',e=>{ e.preventDefault(); jump(); },{passive:false});

    const themes=[['#F7C7BF','#FBEBD2','#F3A6A0'],['#FBE29B','#FFF6E0','#F7C7BF'],['#CDBBE3','#F3EAFB','#F7D98A'],['#A9CFA8','#EEF7EC','#F7D98A'],['#B9D9EA','#EFF8FC','#F7C7BF']];

    const drawCake=(ctx,ck)=>{
      const w=ck.w, h=ck.h, x=ck.x, base=groundY; const th=ck.th;
      ctx.save(); ctx.translate(x,0);
      ctx.fillStyle='rgba(150,110,80,.16)'; ctx.beginPath(); ctx.ellipse(0,base+3,w/2,6,0,0,7); ctx.fill();
      const layers=3, lh=h/layers;
      for(let i=0;i<layers;i++){
        const lw=w*(1-i*0.17), ly=base-lh*(i+1);
        ctx.fillStyle= i%2===0? th[0] : th[2];
        ctx.strokeStyle='rgba(120,90,70,.35)'; ctx.lineWidth=1.6;
        ctx.beginPath(); ctx.roundRect(-lw/2, ly, lw, lh+1, 5); ctx.fill(); ctx.stroke();
        // 奶油顶
        ctx.fillStyle=th[1]; ctx.beginPath(); ctx.roundRect(-lw/2, ly, lw, 5.5, 4); ctx.fill();
        ctx.fillStyle=th[1]; for(let d=-lw/2+6; d<lw/2-4; d+=10){ ctx.beginPath(); ctx.arc(d+4, ly+6, 3, 0, 7); ctx.fill(); }
      }
      // 顶层樱桃
      ctx.fillStyle='#F3A6A0'; ctx.beginPath(); ctx.arc(0,base-h-4,4.6,0,7); ctx.fill();
      ctx.strokeStyle='#8FA36B'; ctx.lineWidth=1.6; ctx.beginPath(); ctx.moveTo(0,base-h-8); ctx.quadraticCurveTo(3,base-h-15,8,base-h-16); ctx.stroke();
      // 小糖粒
      ctx.fillStyle='#FFF3C4'; for(let k=0;k<3;k++){ ctx.beginPath(); ctx.arc(-w/4+k*w/4, base-lh*1.5, 1.6,0,7); ctx.fill(); }
      ctx.restore(); };

    const drawCat=(ctx,cat)=>{
      const coat=(typeof Cat!=='undefined'&&Cat.coat)?Cat.coat():{base:'#FFF8F0',patch1:'#E8A882',patch2:'#5A4A44'};
      const sq=cat.squash, x=cat.x, y=cat.y;
      // 优先画玩家自己的小猫形象（3D 渲染的真实毛色），加载失败才退回手绘
      if(catImgReady){
        ctx.save(); ctx.translate(x,y+4);
        ctx.fillStyle='rgba(150,110,80,.15)'; ctx.beginPath(); ctx.ellipse(0,-2,26,6,0,0,7); ctx.fill();
        ctx.scale(1/sq, sq);
        const h=104+Math.max(0,(groundY-cat.y))*0.16, w=h;
        ctx.drawImage(catImg, -w/2, -h+16, w, h);
        ctx.restore(); return;
      }
      ctx.save(); ctx.translate(x,y);
      // 影子
      ctx.fillStyle='rgba(150,110,80,.15)'; ctx.beginPath(); ctx.ellipse(0,2,22,6,0,0,7); ctx.fill();
      ctx.scale(1/sq, sq);
      // 身体
      ctx.fillStyle=coat.base; ctx.strokeStyle=coat.patch2; ctx.lineWidth=2.2;
      ctx.beginPath(); ctx.ellipse(0,-18,17,20,0,0,7); ctx.fill(); ctx.stroke();
      // 尾巴
      ctx.beginPath(); ctx.moveTo(-14,-14); ctx.quadraticCurveTo(-34,-20,-30,-40); ctx.strokeStyle=coat.patch2; ctx.lineWidth=5; ctx.lineCap='round'; ctx.stroke();
      // 头
      ctx.fillStyle=coat.base; ctx.strokeStyle=coat.patch2; ctx.lineWidth=2.2;
      ctx.beginPath(); ctx.moveTo(-16,-52); ctx.lineTo(-16,-76); ctx.lineTo(2,-62); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16,-52); ctx.lineTo(16,-76); ctx.lineTo(-2,-62); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0,-46,26,22,0,0,7); ctx.fill(); ctx.stroke();
      // 补丁花色
      ctx.save(); ctx.beginPath(); ctx.ellipse(0,-46,25,21,0,0,7); ctx.clip();
      ctx.fillStyle=coat.patch1; ctx.beginPath(); ctx.ellipse(-16,-58,14,12,0,0,7); ctx.fill();
      ctx.fillStyle='#FBDAD3'; ctx.beginPath(); ctx.ellipse(-12,-66,6,5,0,0,7); ctx.fill();
      ctx.restore();
      // 眼睛腮红嘴
      ctx.fillStyle='#4A3833'; ctx.beginPath(); ctx.arc(-9,-47,3.2,0,7); ctx.arc(9,-47,3.2,0,7); ctx.fill();
      ctx.fillStyle='#FFFFFF'; ctx.beginPath(); ctx.arc(-10,-48,1.1,0,7); ctx.arc(8,-48,1.1,0,7); ctx.fill();
      ctx.fillStyle='#F3A6A0'; ctx.beginPath(); ctx.ellipse(-16,-40,4.5,2.8,0,0,7); ctx.ellipse(16,-40,4.5,2.8,0,0,7); ctx.fill();
      ctx.strokeStyle='#8A5A4A'; ctx.lineWidth=1.8; ctx.beginPath(); ctx.arc(-3,-41,3.4,0.15*Math.PI,0.85*Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(3,-41,3.4,0.15*Math.PI,0.85*Math.PI); ctx.stroke();
      ctx.restore(); };

    const render=()=>{
      const ctx=c.ctx; ctx.clearRect(0,0,W,H);
      // 地面
      ctx.fillStyle='#F6E3CC'; ctx.fillRect(0,groundY,W,H-groundY);
      ctx.fillStyle='#EBD3B3'; ctx.fillRect(0,groundY,W,4);
      for(const ck of g.cakes) drawCake(ctx,ck);
      drawCat(ctx,g.cat);
      for(const p of g.parts){ ctx.globalAlpha=Math.max(0,p.life*2.4); ctx.fillStyle=p.col; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,7); ctx.fill(); } ctx.globalAlpha=1;
      // 当前得分（画布中上方）
      ctx.fillStyle='#C9757A'; ctx.font='bold 20px system-ui,sans-serif'; ctx.textAlign='center';
      ctx.fillText('🎂 '+g.score, W/2, 46); ctx.textAlign='left';
    };

    const finish=()=>{
      g.over=true;
      if(g.score>g.best){ g.best=g.score; Store.patchGame({cakeBest:g.best}); }
      Store.bumpStat('cakeGames'); Store.bumpDaily('play');
      if(App.completeQuest) App.completeQuest('play');
      Store.addMoment(currentLang==='zh'?`跳蛋糕 1 分钟跳了 ${g.score} 个`:`Cake hop: ${g.score} cakes in 60s`);
      const box=document.getElementById('ckEnd');
      const isNew=g.score>=g.best && g.score>0;
      if(box){ box.style.display='block'; box.innerHTML=`<div style="font-size:15px;font-weight:700;margin-bottom:6px">${currentLang==='zh'?`⏰ 时间到！跳到了 ${g.score} 个蛋糕`:`Time's up! You hopped ${g.score} cakes`}</div>
        <div style="font-size:13px;color:#8B6F63;margin-bottom:8px">🏆 ${currentLang==='zh'?'最高纪录':'Best record'}：${g.best} ${isNew&&g.score>0?(currentLang==='zh'?' · 新纪录！':' · New record!'):''}</div>
        <button class="btn primary block" onclick="Games.startCake()">${currentLang==='zh'?'再来一局':'Play again'}</button>
        <button class="btn ghost block" style="margin-top:8px" onclick="App.go('games')">${currentLang==='zh'?'返回游戏':'Back to games'}</button>`; }
    };

    const update=(dt)=>{
      if(g.over) return;
      g.t+=dt; g.time-=dt;
      if(g.time<=0){ g.time=0; const te=document.getElementById('ckTime'); if(te) te.textContent='0'; finish(); return; }
      // 难度随时间略升
      const prog=1-g.time/60; g.speed=150+prog*80;
      // 生成蛋糕
      g.spawnT-=dt;
      if(g.spawnT<=0){
        const gap=Math.max(0.62, 1.05-prog*0.35);
        g.spawnT=gap+Math.random()*0.25;
        const w=56+Math.random()*22, h=30+Math.random()*14;
        g.cakes.push({x:W+w/2, w, h, th:themes[Math.floor(Math.random()*themes.length)], scored:false});
      }
      // 蛋糕左移
      for(const ck of g.cakes) ck.x-=g.speed*dt;
      g.cakes=g.cakes.filter(ck=>ck.x+ck.w/2>-20);
      // 猫
      const cat=g.cat;
      g.jumpBuf=Math.max(0,g.jumpBuf-dt);
      if(cat.onGround && g.jumpBuf>0) doJump();
      cat.vy+=1600*dt; cat.y+=cat.vy*dt; cat.squash+=(1-cat.squash)*Math.min(1,dt*12);
      if(cat.onGround) cat.squash=1;
      // 落到蛋糕上判定（下落时脚碰到蛋糕顶）
      if(!cat.onGround && cat.vy>0){
        for(const ck of g.cakes){
          if(ck.scored) continue;
          const top=groundY-ck.h;
          if(cat.y>=top && cat.y<=top+ck.h+8 && Math.abs(cat.x-ck.x)<ck.w/2+12){
            ck.scored=true; g.score++; g.parts.push({x:ck.x,y:top,life:.5,col:'#F7D98A',r:5,vx:-30,vy:-80});
            for(let k=0;k<6;k++) g.parts.push({x:cat.x+(Math.random()-0.5)*30,y:top-4,vx:(Math.random()-0.5)*90,vy:-70-Math.random()*70,r:2.5,life:.45,col:k%2?'#F7D98A':'#F3A6A0'});
            cat.vy=-340; cat.squash=0.88; break;
          }
        }
      }
      if(cat.y>=groundY){ cat.y=groundY; cat.vy=0; if(!cat.onGround){ cat.onGround=true; cat.squash=0.82; } }
      for(const p of g.parts){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=250*dt; p.life-=dt; }
      g.parts=g.parts.filter(p=>p.life>0);
      if(g.score!==g.lastTickScore){ g.lastTickScore=g.score; }
      const te=document.getElementById('ckTime'); if(te) te.textContent=Math.ceil(g.time);
      const be=document.getElementById('ckBest'); if(be) be.textContent=Math.max(g.best,g.score);
    };

    let last=performance.now();
    const tick=(now)=>{
      if(!g.ready) return;
      let dt=(now-last)/1000; last=now; if(!(dt>0)) dt=0.016; if(dt>0.05) dt=0.05;
      update(dt); render();
      g.raf=requestAnimationFrame(tick);
      if(this._active) this._active.raf=g.raf;
    };
    g.raf=requestAnimationFrame(tick);
    this._active={ raf:g.raf, keydown:kd, cleanup:()=>{ g.ready=false; cancelAnimationFrame(g.raf); if(wrap) wrap.removeEventListener('pointerdown',pd); } };
  }
};
