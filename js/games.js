/* Two mini-games with the kitten:
   1) Draw & Guess (Pictionary) — you draw / cat draws, brush size & color, random word bank,
      5 rounds, 3 correct => +10 coins.
   2) Gomoku (five in a row) — 9x9 board, simple AI cat opponent. */
const Games = {
  WORDS: [
    {zh:'苹果',en:'apple',emoji:'🍎'},{zh:'小猫',en:'cat',emoji:'🐱'},{zh:'太阳',en:'sun',emoji:'☀️'},
    {zh:'雨伞',en:'umbrella',emoji:'☂️'},{zh:'房子',en:'house',emoji:'🏠'},{zh:' bananas',en:'banana',emoji:'🍌'},
    {zh:'爱心',en:'heart',emoji:'❤️'},{zh:'星星',en:'star',emoji:'⭐'},{zh:'花朵',en:'flower',emoji:'🌸'},
    {zh:'蛋糕',en:'cake',emoji:'🍰'},{zh:'小鱼',en:'fish',emoji:'🐟'},{zh:'气球',en:'balloon',emoji:'🎈'},
    {zh:'月亮',en:'moon',emoji:'🌙'},{zh:'树',en:'tree',emoji:'🌳'},{zh:'汽车',en:'car',emoji:'🚗'},
    {zh:'书',en:'book',emoji:'📖'},{zh:'雪人',en:'snowman',emoji:'⛄'},{zh:'蝴蝶',en:'butterfly',emoji:'🦋'},
    {zh:'冰淇淋',en:'ice cream',emoji:'🍦'},{zh:'茶杯',en:'teacup',emoji:'☕'},{zh:'云朵',en:'cloud',emoji:'☁️'},
    {zh:'草莓',en:'strawberry',emoji:'🍓'},{zh:'兔子',en:'rabbit',emoji:'🐰'},{zh:'彩虹',en:'rainbow',emoji:'🌈'}
  ],
  COLOR_LIST:['#4A3B38','#C98F85','#E8A882','#F3D28A','#9FC79B','#9FC1D4','#B9A6D4','#E8B4B0'],
  // ---- Draw & Guess state ----
  dg:null, canvas:null, ctx:null, drawing:false,

  pickWords(n){
    const pool=[...this.WORDS];
    const out=[];
    for(let i=0;i<n && pool.length;i++) out.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    return out;
  },
  startDraw(which){
    const words=this.pickWords(5);
    this.dg={ mode:which, words, idx:0, correct:0, answered:false, color:this.COLOR_LIST[0], size:4 };
    this.renderDraw();
  },
  word(w){ return currentLang==='zh'?w.zh:w.en; },

  renderDraw(){
    const d=this.dg, done=d.idx>=d.words.length;
    if(done){
      const win=d.correct>=3;
      const reward=win?10:0;
      if(reward) Store.addCoins(reward);
      Store.bumpStat('draw'); Store.bumpStat('drawCorrect', d.correct);
      Store.addMoment(`${currentLang==='zh'?'你画我猜':'Draw & Guess'} · ${d.correct}/5 ${currentLang==='zh'?'题答对':'correct'}（${d.mode==='me'?'我画猫猜':'猫画我猜'}）`);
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
    const w=d.words[d.idx];
    const isMe = d.mode==='me';
    // build 4 choices for the guesser
    const opts=[w];
    const others=this.WORDS.filter(x=>x!==w);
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
    if(!isMe) this.catDraw(w); // kitten draws a simple doodle to hint
  },
  setDrawView(html){ document.getElementById('view').innerHTML=html; window.scrollTo(0,0); },
  setColor(c){ this.dg.color=c; this.renderDraw(); },
  setSize(s){ this.dg.size=s; this.renderDraw(); },
  clearCanvas(){ if(this.ctx) this.ctx.clearRect(0,0,320,240); },

  bindCanvas(){
    const cv=document.getElementById('drawCanvas'); if(!cv) return;
    this.canvas=cv; this.ctx=cv.getContext('2d');
    this.ctx.lineCap='round'; this.ctx.lineJoin='round';
    const pos=e=>{ const r=cv.getBoundingClientRect(), p=e.touches?e.touches[0]:e;
      return { x:(p.clientX-r.left)*cv.width/r.width, y:(p.clientY-r.top)*cv.height/r.height }; };
    const down=e=>{ e.preventDefault(); this.drawing=true;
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

  // kitten "guesses" what you drew (generous, ~70% hit so 3/5 is achievable)
  catGuess(word){
    const d=this.dg, box=document.getElementById('catGuess');
    const ok=Math.random()<0.72;
    if(ok){
      d.correct++;
      if(box) box.innerHTML=`🐱 ${currentLang==='zh'?'喵！是「'+word+'」对不对～':'Meow! Is it "'+word+'"? ✓'}`;
    } else {
      const wrong=this.WORDS.filter(x=>this.word(x)!==word)[Math.floor(Math.random()*20)];
      if(box) box.innerHTML=`🐱 ${currentLang==='zh'?'唔…是「'+this.word(wrong)+'」吗？':'Hmm… is it "'+this.word(wrong)+'"?'} <span class="muted">(${currentLang==='zh'?'正确答案是':'it was'} ${word})</span>`;
    }
    setTimeout(()=>{ d.idx++; this.renderDraw(); }, 1400);
  },
  guess(ok, picked){
    const d=this.dg;
    if(ok){ d.correct++; App.toast(currentLang==='zh'?'猜对啦！':'Correct!'); }
    else App.toast(currentLang==='zh'?'不对哦～':'Not quite～');
    d.idx++; this.renderDraw();
  },
  // kitten draws a simple doodle hint for the word
  catDraw(w){
    const ctx=this.ctx; if(!ctx) return;
    ctx.clearRect(0,0,320,240);
    ctx.font='96px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillText(w.emoji||'🐱',160,120);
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
    const N=9, b=g.board;
    // 1) win if can, 2) block player, 3) take center / near existing stones
    let best=null;
    const scan=who=>{
      for(let r=0;r<N;r++) for(let c=0;c<N;c++){
        if(b[r][c]!==0) continue;
        b[r][c]=who; const w=this.winAt(b,r,c,who); b[r][c]=0;
        if(w) return {r,c};
      }
      return null;
    };
    best=scan(2) || scan(1);
    if(!best){
      const cand=[];
      for(let r=0;r<N;r++) for(let c=0;c<N;c++){
        if(b[r][c]!==0) continue;
        let score=0;
        for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){
          const nr=r+dr,nc=c+dc;
          if(nr>=0&&nr<N&&nc>=0&&nc<N&&b[nr][nc]!==0) score++;
        }
        score += (r===4&&c===4)?2:0;
        cand.push({r,c,score});
      }
      cand.sort((a,b)=>b.score-a.score);
      best=cand[Math.floor(Math.random()*Math.min(3,cand.length))];
    }
    if(best){
      b[best.r][best.c]=2;
      if(this.winAt(b,best.r,best.c,2)){ this.endGomoku(false); return; }
    }
    let full=true; for(let r=0;r<N;r++) for(let c=0;c<N;c++) if(b[r][c]===0) full=false;
    if(full){ g.over=true; g.msg=currentLang==='zh'?'平局，旗鼓相当～':'A draw — well matched～'; this.renderGomoku(); return; }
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
    this.renderGomoku();
  }
};
