// Browser speech recognition is optional; it never substitutes model text for a child's speech.
export const speechNotice = 'Tự hiện chữ khi ghi âm · không cần khóa API. Trình duyệt có thể gửi giọng nói tới dịch vụ nhận dạng và cần mạng. Bản chữ có thể nghe nhầm; con được sửa lại.';
export function speechAvailable() {
  return !!(globalThis.window?.SpeechRecognition || globalThis.window?.webkitSpeechRecognition);
}
export function createLiveSpeech({ onText = () => {}, onStatus = () => {} } = {}) {
  let session = null;
  const message = error => ({
    'not-allowed': 'Chưa có quyền nhận giọng nói. Bản ghi vẫn được giữ; con có thể dùng micro trên bàn phím để nhập chữ.',
    'service-not-allowed': 'Dịch vụ nhận giọng nói chưa được phép. Con có thể gõ hoặc dùng micro trên bàn phím.',
    network: 'Chuyển giọng nói thành chữ bị gián đoạn mạng. Con kiểm tra mạng hoặc dùng micro trên bàn phím.',
    'audio-capture': 'Trình duyệt chưa dùng được micro để hiện chữ. Bản ghi vẫn có thể nghe lại.',
    'language-not-supported': 'Trình duyệt chưa nhận dạng được tiếng Anh. Con có thể dùng micro tiếng Anh trên bàn phím.',
    unsupported: 'Trình duyệt chưa hỗ trợ tự hiện chữ. Mẹ thử Chrome trên Android, hoặc dùng micro tiếng Anh trên bàn phím.'
  }[error] || 'Chưa nhận được chữ rõ. Con thử thu lại, hoặc dùng micro trên bàn phím.');
  function text(s) { return [...s.parts, s.current].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim().slice(0,4000); }
  function publish(s) { if (session === s) onText(text(s)); }
  function complete(s) {
    clearTimeout(s.restart); clearTimeout(s.timeout);
    if (s.done) return;
    s.done = true;
    s.resolve?.({text:text(s), error:s.error, supported:s.supported});
  }
  function launch(s) {
    if (session !== s || s.stopping || s.done) return;
    const C = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec;
    try { rec = new C(); } catch { s.error='unsupported'; onStatus(message(s.error)); complete(s); return; }
    s.rec = rec;
    rec.lang = 'en-GB'; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
    rec.onresult = event => {
      if (session !== s || s.done || s.rec !== rec) return;
      // Results are cumulative within one recognition session; rebuild rather than append duplicates.
      const results = [];
      for (let i=0;i<event.results.length;i++) {
        const value = event.results[i]?.[0]?.transcript;
        if (typeof value === 'string') results.push(value);
      }
      s.current = results.join(' ').trim(); s.empty = 0; publish(s);
    };
    rec.onerror = event => {
      if (session !== s || s.done || s.rec !== rec) return;
      if (event.error === 'no-speech' || event.error === 'aborted') return;
      s.error = event.error || 'failed'; s.stopping = true;
      onStatus(message(s.error));
      complete(s);
      try { rec.abort(); } catch {}
    };
    rec.onend = () => {
      if (session !== s || s.done || s.rec !== rec) return;
      s.parts.push(s.current); if (!s.current) s.empty++; s.current = '';
      if (s.stopping) { publish(s); complete(s); return; }
      if (s.empty >= 3 || text(s).length >= 4000) { s.stopping = true; complete(s); onStatus('Tạm dừng hiện chữ. Con vẫn ghi âm được; hãy nghe lại và sửa bản chữ.'); return; }
      // Mobile services may end at a pause. Continue only during the same explicit recording.
      s.restart = setTimeout(() => launch(s), 250);
    };
    try { rec.start(); } catch { s.error='failed'; onStatus(message(s.error)); complete(s); }
  }
  function cancel() {
    const s = session; session = null;
    if (!s) return;
    s.stopping = true; complete(s);
    try { s.rec?.abort(); } catch {}
  }
  function start() {
    cancel();
    const s = session = {parts:[],current:'',empty:0,error:'',supported:speechAvailable(),stopping:false,done:false};
    onText('');
    if (!s.supported) { s.error='unsupported'; onStatus(message(s.error)); complete(s); return false; }
    onStatus('Đang nghe tiếng Anh và hiện chữ…'); launch(s); return !s.error;
  }
  function finish() {
    const s = session;
    if (!s) return {text:'',error:'',supported:speechAvailable()};
    if (s.done) return {text:text(s),error:s.error,supported:s.supported};
    s.stopping = true; clearTimeout(s.restart);
    const result = new Promise(resolve => { s.resolve=resolve; s.timeout=setTimeout(() => { complete(s); try{s.rec?.abort();}catch{} },1200); });
    try { s.rec?.stop(); } catch { complete(s); }
    return result;
  }
  return {start,finish,cancel,snapshot:()=>session?text(session):'',available:speechAvailable};
}
