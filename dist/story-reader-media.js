import { createLiveSpeech } from './live-speech.js';
// Reading practice only. Clip duration is never treated as pronunciation or comprehension.
export function createReaderMedia({ music, store, toast }) {
  let epoch = 0,
    speech = null,
    player = null,
    recorder = null,
    stream = null,
    pending = false,
    limit = null,
    clock = null,
    urls = [];
  let liveTextCallback = null, liveStatusCallback = null;
  const captions = createLiveSpeech({onText:text=>liveTextCallback?.(text),onStatus:text=>liveStatusCallback?.(text)});
  const busy = () => pending || !!recorder;
  function stopRead() {
    epoch++;
    window.speechSynthesis?.cancel();
    if (player) {
      player.pause();
      player.onended = null;
      player.onerror = null;
      player = null;
    }
    speech = null;
  }
  function clearRecord() {
    clearTimeout(limit);
    clearInterval(clock);
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  function leave() {
    captions.cancel();
    liveTextCallback = liveStatusCallback = null;
    stopRead();
    pending = false;
    const r = recorder;
    recorder = null;
    if (r?.state === "recording") r.stop();
    clearRecord();
    for (const u of urls) URL.revokeObjectURL(u);
    urls = [];
  }
  async function speak(text, lang = "en", callbacks = {}) {
    if (busy()) return;
    stopRead();
    music.hold("Nhạc tạm nghỉ để Bông nghe đọc rõ hơn.");
    const ticket = epoch;
    if (callbacks.src) {
      player = document.createElement("audio");
      player.src = callbacks.src;
      player.preload = "auto";
      player.playbackRate = callbacks.rate || 1;
      player.onended = () => {
        if (ticket === epoch) callbacks.end?.();
      };
      player.onerror = () => {
        if (ticket !== epoch) return;
        speak(text, lang, { ...callbacks, src: null });
      };
      try {
        callbacks.start?.();
        const current = player;
        await current.play();
        if (ticket !== epoch) current.pause();
      } catch {
        if (ticket === epoch) toast("Con bấm Nghe lại để bắt đầu audio nhé.");
      }
      return;
    }
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      toast(
        "Thiết bị chưa có giọng đọc này. Con vẫn xem được nghĩa và nghe file truyện có sẵn.",
      );
      callbacks.unavailable?.();
      return;
    }
    const u = new window.SpeechSynthesisUtterance(text);
    speech = u;
    u.lang = lang === "vi" ? "vi-VN" : "en-GB";
    u.rate = (lang === "vi" ? 0.92 : 0.82) * (callbacks.rate || 1);
    u.voice =
      window.speechSynthesis
        .getVoices?.()
        .find((v) => v.lang.startsWith(lang)) || null;
    u.onstart = () => {
      if (ticket === epoch) callbacks.start?.();
    };
    u.onboundary = (event) => {
      if (ticket === epoch)
        callbacks.boundary?.(event.charIndex, event.charLength || 1);
    };
    u.onend = () => {
      if (ticket === epoch) callbacks.end?.();
    };
    u.onerror = () => {
      if (ticket === epoch) {
        callbacks.unavailable?.();
        toast("Giọng đọc chưa sẵn sàng. Con thử nghe lại nhé.");
      }
    };
    window.speechSynthesis.speak(u);
  }
  async function record({ id, slot, onStart, onClock, onSaved, onError, onTranscript, onSpeechStatus }) {
    if (busy()) return;
    stopRead();
    music.hold("Nhạc tạm nghỉ để ghi giọng kể của Bông.");
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      onError?.(
        "Mẹ mở bằng Chrome qua HTTPS và cho phép micro để Bông ghi âm nhé.",
      );
      return;
    }
    const ticket = epoch;
    pending = true;
    onStart?.("pending");
    try {
      const media = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (ticket !== epoch) {
        media.getTracks().forEach((t) => t.stop());
        return;
      }
      stream = media;
      const current = new window.MediaRecorder(media),
        chunks = [];
      recorder = current;
      let failed = false;
      const start = Date.now();
      current.ondataavailable = (e) => {
        if (e.data?.size) chunks.push(e.data);
      };
      current.onerror = () => {
        failed = true;
        if (current.state === "recording") current.stop();
      };
      current.onstop = async () => {
        if (ticket !== epoch) {
          media.getTracks().forEach((t) => t.stop());
          return;
        }
        const seconds = Math.min(180, (Date.now() - start) / 1000);
        pending = true;
        clearTimeout(limit); clearInterval(clock);
        const finishing = captions.finish();
        media.getTracks().forEach(t=>t.stop());
        const recognized = await finishing;
        const blob = new Blob(chunks, { type: current.mimeType || "audio/webm" });
        if (recorder === current) recorder = null;
        clearRecord();
        if (ticket !== epoch) return;
        pending = true;
        if (
          failed ||
          blob.size < 200 ||
          seconds < 0.5 ||
          blob.size > 15 * 1024 * 1024
        ) {
          pending = false;
          onError?.(
            "Bản thu chưa đủ rõ dữ liệu. Con thử nói lại rồi bấm Dừng nhé.",
          );
          return;
        }
        const key = `reader-${id}-${slot}-${Date.now()}/audio`,
          local = await store.put(key, blob);
        if (ticket !== epoch) return;
        pending = false;
        onSaved?.(
          { clip: key, seconds, bytes: blob.size, local, at: Date.now(), transcript:recognized.text, speechError:recognized.error },
          blob,
        );
      };
      current.start();
      liveTextCallback = text=>{if(ticket===epoch)onTranscript?.(text)};
      liveStatusCallback = text=>{if(ticket===epoch)onSpeechStatus?.(text)};
      captions.start();
      pending = false;
      onStart?.("recording");
      clock = setInterval(
        () => onClock?.(Math.floor((Date.now() - start) / 1000)),
        1000,
      );
      limit = setTimeout(() => {
        if (current.state === "recording") current.stop();
      }, 180000);
    } catch {
      if (ticket !== epoch) return;
      pending = false;
      clearRecord();
      onError?.(
        "Chưa mở được micro. Mẹ cho phép microphone rồi Bông thử lại nhé.",
      );
    }
  }
  function stopRecord() {
    if (recorder?.state === "recording") recorder.stop();
  }
  async function playback(key) {
    const ticket = epoch,
      blob = await store.get(key);
    if (ticket !== epoch || !blob?.size) return null;
    const url = URL.createObjectURL(blob);
    urls.push(url);
    return { url, type: blob.type };
  }
  return { speak, stopRead, record, stopRecord, busy, playback, leave };
}
