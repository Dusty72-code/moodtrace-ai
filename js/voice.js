/* Voice input via Web Speech API. */
const Voice = {
  rec: null,
  supported(){ return !!(window.SpeechRecognition || window.webkitSpeechRecognition); },
  start(onResult, onEnd){
    if(!this.supported()){ if(onEnd) onEnd(null, true); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = currentLang === 'zh' ? 'zh-CN' : 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    let finalText = '';
    rec.onresult = (e) => {
      let interim = '';
      for(let i=e.resultIndex;i<e.results.length;i++){
        const txt = e.results[i][0].transcript;
        if(e.results[i].isFinal) finalText += txt; else interim += txt;
      }
      if(onResult) onResult(finalText || interim, false);
    };
    rec.onerror = () => { if(onEnd) onEnd(finalText, true); };
    rec.onend = () => { if(onEnd) onEnd(finalText, false); };
    this.rec = rec;
    try{ rec.start(); }catch(e){ if(onEnd) onEnd('', true); }
  },
  stop(){ if(this.rec){ try{ this.rec.stop(); }catch(e){} } }
};
