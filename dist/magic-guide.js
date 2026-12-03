// Bà Tiên dẫn đường (the Fairy Guide), magic portals and sparkle bursts.
// Shared by the story island (#rounds), the princess kingdom and the English City.
//   const f = fairy();             one fairy per page, created on first use
//   f.say(text, { target, voice }) speech bubble (+ Vietnamese voice when the device has one)
//   f.point(el) / f.clear()        glowing ring + bouncing arrow on the thing to tap
//   f.idle(ms, fn)                 call fn when the child has not tapped anything for ms
//   f.show(place) / f.hide()       place: 'br' bottom-right (default), 'bl', 'tl', 'tr'
//   sparkleBurst(x, y)             little stars where the child tapped
//   portalGo(go, { x, y, label })  swirl of light, then go() (a function or an href)
// Everything is original artwork drawn in SVG/CSS.

const VOICE_KEY = 'bong-fairy-voice';
const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return true; } };
const kidName = () => { try { const p = JSON.parse(localStorage.getItem('bong-garden-profile') || '{}'); const n = String(p.name || '').replace(/[<>"'`&]/g, '').trim().slice(0, 16); return n || 'Bông'; } catch { return 'Bông'; } };
export const callKid = () => `Bé ${kidName()} ơi`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const CSS = `
.mg-fairy-box{position:fixed;z-index:1800;right:12px;bottom:calc(12px + var(--mg-lift,0px));display:flex;align-items:flex-end;gap:6px;flex-direction:row-reverse;pointer-events:none;max-width:min(460px,calc(100vw - 24px));transition:opacity .3s,transform .3s}
.mg-fairy-box.bl{right:auto;left:12px;flex-direction:row}.mg-fairy-box.tl{right:auto;left:12px;bottom:auto;top:calc(12px + var(--mg-drop,0px));flex-direction:row;align-items:flex-start}
.mg-fairy-box.tr{bottom:auto;top:calc(12px + var(--mg-drop,0px));align-items:flex-start}
.mg-fairy-box[hidden]{display:none}
.mg-fairy-box.dodge{bottom:auto;top:12px;align-items:flex-start}.mg-fairy-box.dodge .mg-bubble{margin:36px 0 0}
.mg-fairy-box.away{opacity:0;transform:translateY(20px)}
.mg-fairy{pointer-events:auto;flex:none;width:86px;height:100px;border:0;background:none;padding:0;cursor:pointer;filter:drop-shadow(0 8px 10px #4a2a7044);animation:mg-float 3.2s ease-in-out infinite}
.mg-fairy svg{width:100%;height:100%;overflow:visible}
.mg-fairy .mg-wing{transform-box:fill-box;transform-origin:100% 60%;animation:mg-wing .5s ease-in-out infinite alternate}
.mg-fairy .mg-wing.r{transform-origin:0 60%}
.mg-fairy .mg-wand{transform-box:view-box;transform-origin:84px 78px;animation:mg-wand 2.6s ease-in-out infinite}
.mg-fairy-box.talking .mg-wand{animation-duration:.7s}
.mg-fairy .mg-glint{animation:mg-glint 1.4s ease-in-out infinite}
@keyframes mg-float{50%{transform:translateY(-9px) rotate(-2deg)}}
@keyframes mg-wing{to{transform:scaleX(.72)}}
@keyframes mg-wand{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(16deg)}}
@keyframes mg-glint{50%{opacity:.25;transform:scale(.6)}}
.mg-bubble{pointer-events:auto;position:relative;background:#fff;border-radius:22px;padding:12px 14px 10px;box-shadow:0 10px 28px #3a206044,inset 0 0 0 3px #f3e3ff;color:#43305e;font-weight:800;font-size:1.02rem;line-height:1.45;margin-bottom:46px;animation:mg-pop .35s cubic-bezier(.3,1.6,.5,1)}
.mg-fairy-box.tl .mg-bubble,.mg-fairy-box.tr .mg-bubble{margin:40px 0 0}
.mg-bubble[hidden]{display:none}
.mg-bubble b.mg-who{display:block;font-size:.72rem;letter-spacing:.08em;color:#b17ad8;text-transform:uppercase}
.mg-bubble p{margin:2px 0 6px}
.mg-bubble .mg-row{display:flex;gap:6px;justify-content:flex-end}
.mg-bubble button{border:0;border-radius:12px;background:#f4ecfb;color:#6b4f80;font:inherit;font-size:.85rem;font-weight:900;padding:6px 10px;cursor:pointer;min-height:36px}
@keyframes mg-pop{from{opacity:0;transform:translateY(10px) scale(.9)}}
.mg-ring{position:fixed;z-index:1700;pointer-events:none;border-radius:18px;box-shadow:0 0 0 4px #ffd84a,0 0 24px 8px #ffe98acc;animation:mg-ring 1.1s ease-in-out infinite;transition:left .25s,top .25s,width .25s,height .25s}
.mg-ring[hidden],.mg-arrow[hidden]{display:none}
@keyframes mg-ring{50%{box-shadow:0 0 0 7px #ffd84a,0 0 36px 14px #fff1a8}}
.mg-arrow{position:fixed;z-index:1750;pointer-events:none;width:46px;height:54px;margin-left:-23px;animation:mg-bounce .8s ease-in-out infinite;filter:drop-shadow(0 4px 6px #0004);transition:left .25s,top .25s}
.mg-arrow.up{transform:rotate(180deg)}
@keyframes mg-bounce{50%{translate:0 -12px}}
.mg-spark{position:fixed;z-index:2100;pointer-events:none;width:14px;height:14px;margin:-7px;background:radial-gradient(circle,#fff 0 25%,var(--c,#ffd84a) 30% 55%,transparent 60%);clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:mg-spark .8s ease-out forwards}
@keyframes mg-spark{to{transform:translate(var(--dx),var(--dy)) rotate(160deg) scale(.2);opacity:0}}
.mg-portal{position:fixed;inset:0;z-index:3000;pointer-events:all;display:grid;place-items:center;background:radial-gradient(circle at var(--x) var(--y),#fffbe8 0,#ffd6f5 18%,#a98cff 42%,#3b2a8a 75%);clip-path:circle(0 at var(--x) var(--y));animation:mg-open .8s cubic-bezier(.6,0,.3,1) forwards}
.mg-portal::before{content:'';position:absolute;width:160vmax;height:160vmax;left:calc(var(--x) - 80vmax);top:calc(var(--y) - 80vmax);background:repeating-conic-gradient(from 0deg,#ffffff38 0 8deg,transparent 8deg 22deg);border-radius:50%;animation:mg-swirl 2.4s linear infinite;mask:radial-gradient(circle,transparent 0 6%,#000 30%,transparent 70%)}
.mg-portal b{position:relative;color:#fff;font-size:clamp(1.3rem,4vw,2.2rem);text-shadow:0 3px 12px #3b2a8a;padding:0 20px;text-align:center;animation:mg-pop .5s .25s both}
.mg-portal i{position:absolute;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px #fff6b0;animation:mg-fly 1.2s ease-in infinite}
.mg-portal.out{animation:mg-close .55s ease forwards}
@keyframes mg-open{to{clip-path:circle(150% at var(--x) var(--y))}}
@keyframes mg-close{to{opacity:0}}
@keyframes mg-swirl{to{transform:rotate(360deg)}}
@keyframes mg-fly{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}
@media(max-width:640px){.mg-fairy{width:62px;height:72px}.mg-bubble{font-size:.88rem;line-height:1.35;padding:8px 10px 6px;margin-bottom:30px;border-radius:18px}.mg-bubble b.mg-who{display:none}.mg-bubble button{min-height:32px;padding:4px 8px;font-size:.78rem}}
@media(prefers-reduced-motion:reduce){.mg-fairy,.mg-fairy *,.mg-arrow,.mg-ring{animation:none!important}}
`;

// An original little fairy godmother: silver bun, lilac gown, glassy wings, star wand.
const FAIRY_SVG = `<svg viewBox="0 0 120 140" aria-hidden="true">
<defs><radialGradient id="mgw" cx=".3" cy=".3"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#bfe6ff" stop-opacity=".55"/></radialGradient>
<linearGradient id="mgd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a6ff"/><stop offset="1" stop-color="#8f6ce8"/></linearGradient>
<radialGradient id="mgs"><stop offset="0" stop-color="#fffbe0"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>
<g class="mg-wing"><path d="M52 66C30 40 8 46 12 64c3 14 22 16 40 8z" fill="url(#mgw)" stroke="#9fd2f5" stroke-width="1.5"/><path d="M52 74C34 82 20 98 30 104c10 5 20-12 24-26z" fill="url(#mgw)" stroke="#9fd2f5" stroke-width="1.5"/></g>
<g class="mg-wing r"><path d="M68 66C90 40 112 46 108 64c-3 14-22 16-40 8z" fill="url(#mgw)" stroke="#9fd2f5" stroke-width="1.5"/><path d="M68 74C86 82 100 98 90 104c-10 5-20-12-24-26z" fill="url(#mgw)" stroke="#9fd2f5" stroke-width="1.5"/></g>
<path d="M44 128C46 100 50 78 60 72c10 6 14 28 16 56z" fill="url(#mgd)" stroke="#6a4fb8" stroke-width="2" stroke-linejoin="round"/>
<path d="M44 128q16 8 32 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>
<path d="M52 78q8 6 16 0l-2 10h-12z" fill="#fff1fb" stroke="#6a4fb8" stroke-width="1.5"/>
<path d="M50 84q-10 6-12 16" stroke="#ffe0c8" stroke-width="6" stroke-linecap="round" fill="none"/>
<path d="M70 84q10 0 14-6" stroke="#ffe0c8" stroke-width="6" stroke-linecap="round" fill="none"/>
<circle cx="60" cy="52" r="18" fill="#ffe3cf" stroke="#c98d70" stroke-width="1.5"/>
<path d="M42 50c0-16 10-22 18-22s18 6 18 22c-4-8-10-11-18-11s-14 3-18 11z" fill="#f3f1fa" stroke="#b9b3cc" stroke-width="1.5"/>
<circle cx="60" cy="26" r="8" fill="#f3f1fa" stroke="#b9b3cc" stroke-width="1.5"/>
<path d="M60 12l2.4 5 5.4.6-4 3.6 1.2 5.3L60 24l-5 2.5 1.2-5.3-4-3.6 5.4-.6z" fill="#ffd84a" stroke="#d9a400" stroke-width="1"/>
<path d="M51 53q3-3 6 0M63 53q3-3 6 0" stroke="#4a3340" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<circle cx="49" cy="59" r="3.4" fill="#ff9fb8" opacity=".7"/><circle cx="71" cy="59" r="3.4" fill="#ff9fb8" opacity=".7"/>
<path d="M54 61q6 6 12 0" stroke="#b0405e" stroke-width="2.2" fill="#ff8fa8" stroke-linecap="round"/>
<g class="mg-wand"><path d="M84 78L100 40" stroke="#8a5a36" stroke-width="3" stroke-linecap="round"/>
<circle cx="101" cy="37" r="12" fill="url(#mgs)" class="mg-glint"/><path d="M101 27l3 7 7 .8-5.3 4.6 1.6 7L101 43l-6.3 3.4 1.6-7L91 34.8l7-.8z" fill="#ffe36a" stroke="#d9a400" stroke-width="1.2"/></g>
<circle cx="20" cy="40" r="2" fill="#fff6b0" class="mg-glint"/><circle cx="106" cy="94" r="2.4" fill="#fff6b0" class="mg-glint" style="animation-delay:.6s"/></svg>`;
const ARROW_SVG = `<svg viewBox="0 0 46 54" width="46" height="54" aria-hidden="true"><path d="M15 2h16v24h12L23 52 3 26h12z" fill="#ffd84a" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M19 6h4v22" stroke="#fff6c4" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;

let styled = false;
function style() { if (styled) return; styled = true; const s = document.createElement('style'); s.id = 'mg-style'; s.textContent = CSS; document.head.appendChild(s); }

// ---------- sounds ----------
let ac = null;
export function magicSound(kind = 'sparkle') {
  try {
    const A = window.AudioContext || window.webkitAudioContext; ac = ac || new A(); const now = ac.currentTime;
    const notes = kind === 'portal' ? [523, 659, 784, 1047, 1319, 1568] : kind === 'flip' ? [880, 1175] : [1319, 1760];
    notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = now + i * (kind === 'portal' ? 0.07 : 0.05); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kind === 'flip' ? 0.05 : 0.09, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.4); });
  } catch {}
}

// ---------- sparkles ----------
export function sparkleBurst(x, y, { n = 12, colors = ['#ffd84a', '#ff9fd6', '#9fe0ff', '#c9a6ff'] } = {}) {
  if (reduced()) return; style();
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = i / n * Math.PI * 2 + Math.random() * 0.4, d = 34 + Math.random() * 46;
    s.className = 'mg-spark'; s.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--c:${colors[i % colors.length]}`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 850);
  }
}

// ---------- portal transition ----------
export function portalGo(go, { x, y, label = '✨ Cánh cổng phép thuật ✨' } = {}) {
  const run = () => { if (typeof go === 'function') go(); else location.href = go; };
  if (reduced() || !document.body) { run(); return; }
  style(); fairyIf()?.clear();
  const o = document.createElement('div'); o.className = 'mg-portal';
  o.style.setProperty('--x', (x ?? innerWidth / 2) + 'px'); o.style.setProperty('--y', (y ?? innerHeight / 2) + 'px');
  o.innerHTML = `<b>${esc(label)}</b>` + Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return `<i style="left:50%;top:50%;--dx:${Math.cos(a) * 60}vmax;--dy:${Math.sin(a) * 60}vmax;animation-delay:${(i % 5) * 0.12}s"></i>`; }).join('');
  document.body.appendChild(o); magicSound('portal');
  setTimeout(() => {
    run();
    // in-page routes: fade the light away once the new scene is drawn
    setTimeout(() => { o.classList.add('out'); setTimeout(() => o.remove(), 600); }, 380);
  }, 900);
}
if (typeof window !== 'undefined' && window.addEventListener) window.addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('.mg-portal').forEach(o => o.remove()); });

// ---------- the fairy ----------
let one = null;
const fairyIf = () => one;
// stand-in for places without a real page (tests, very old browsers)
const quiet = new Proxy({}, { get: (t, k) => (k === 'el' ? null : () => quiet) });
export function fairy() {
  if (one) return one;
  if (typeof document === 'undefined' || !document.body || typeof document.createElement !== 'function' || typeof requestAnimationFrame !== 'function') return quiet;
  style();
  const box = document.createElement('div'); box.className = 'mg-fairy-box'; box.hidden = true;
  box.innerHTML = `<button class="mg-fairy" type="button" aria-label="Bà Tiên: nghe lại hướng dẫn">${FAIRY_SVG}</button><div class="mg-bubble" role="status" aria-live="polite" hidden><b class="mg-who">✨ Bà Tiên</b><p></p><div class="mg-row"><button type="button" data-mg="voice"></button><button type="button" data-mg="close">Đã hiểu</button></div></div>`;
  const ring = document.createElement('div'); ring.className = 'mg-ring'; ring.hidden = true;
  const arrow = document.createElement('div'); arrow.className = 'mg-arrow'; arrow.hidden = true; arrow.innerHTML = ARROW_SVG;
  document.body.append(ring, arrow, box);
  const bubble = box.querySelector('.mg-bubble'), text = bubble.querySelector('p'), vbtn = bubble.querySelector('[data-mg="voice"]');
  let last = '', target = null, raf = 0, hideT = 0, idleT = 0, idleFn = null, idleMs = 0, talkT = 0;
  const voiceOn = () => { try { return localStorage.getItem(VOICE_KEY) !== 'off'; } catch { return true; } };
  const viVoice = () => { try { return speechSynthesis.getVoices().find(v => /^vi/i.test(v.lang)); } catch { return null; } };
  const paintVoice = () => { vbtn.textContent = voiceOn() ? '🔊 Bà Tiên nói' : '🔇 Tắt tiếng'; vbtn.hidden = !('speechSynthesis' in window); };
  function speak(t) {
    if (!voiceOn() || !('speechSynthesis' in window)) return;
    const v = viVoice(); if (!v) return; // no Vietnamese voice on this device: bubble only
    try { if (speechSynthesis.speaking) speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/[✨👆👇⭐🌟📚🏝️🔊]/gu, '')); u.lang = v.lang; u.voice = v; u.rate = 0.95; u.pitch = 1.25; speechSynthesis.speak(u); } catch {}
  }
  function track() {
    cancelAnimationFrame(raf);
    if (!target || !target.isConnected) { ring.hidden = arrow.hidden = true; target = null; return; }
    const r = target.getBoundingClientRect();
    if (!r.width && !r.height) { ring.hidden = arrow.hidden = true; raf = requestAnimationFrame(track); return; }
    const pad = 6, vh = innerHeight;
    Object.assign(ring.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    ring.hidden = r.bottom < 0 || r.top > vh;
    const cx = Math.min(innerWidth - 26, Math.max(26, r.left + r.width / 2));
    if (r.top > vh - 40) { arrow.classList.remove('up'); arrow.style.left = cx + 'px'; arrow.style.top = vh - 70 + 'px'; }
    else if (r.bottom < 40) { arrow.classList.add('up'); arrow.style.left = cx + 'px'; arrow.style.top = '12px'; }
    else if (r.top > 70) { arrow.classList.remove('up'); arrow.style.left = cx + 'px'; arrow.style.top = r.top - 62 + 'px'; }
    else { arrow.classList.add('up'); arrow.style.left = cx + 'px'; arrow.style.top = r.bottom + 8 + 'px'; }
    arrow.hidden = false;
    if (!box.hidden) {
      const b = box.getBoundingClientRect(), hit = !(r.right < b.left || r.left > b.right || r.bottom < b.top || r.top > b.bottom);
      const top = box.classList.contains('dodge');
      if (hit && !top && b.height < innerHeight * 0.45) box.classList.add('dodge');
      else if (top && !hit && r.top > innerHeight * 0.55) box.classList.remove('dodge');
    }
    raf = requestAnimationFrame(track);
  }
  function arm() { clearTimeout(idleT); if (idleFn && idleMs) idleT = setTimeout(() => { const f = idleFn; f?.(); }, idleMs); }
  const onAct = e => { arm(); if (target && e.target instanceof Node && target.contains(e.target)) api.clear(); };
  addEventListener('pointerdown', onAct, true); addEventListener('keydown', onAct, true);
  box.querySelector('.mg-fairy').addEventListener('click', () => { if (last) api.say(last, { target, voice: true }); sparkleAt(box.querySelector('.mg-fairy')); });
  bubble.addEventListener('click', e => {
    const b = e.target.closest('[data-mg]'); if (!b) return;
    if (b.dataset.mg === 'close') { bubble.hidden = true; clearTimeout(hideT); }
    if (b.dataset.mg === 'voice') { try { localStorage.setItem(VOICE_KEY, voiceOn() ? 'off' : 'on'); } catch {} paintVoice(); if (voiceOn()) speak(last); else try { speechSynthesis.cancel(); } catch {} }
  });
  function sparkleAt(el) { const r = el.getBoundingClientRect(); sparkleBurst(r.left + r.width * 0.8, r.top + r.height * 0.3, { n: 8 }); }
  const api = {
    get el() { return box; },
    show(place = 'br') { box.className = 'mg-fairy-box ' + place + (box.classList.contains('dodge') ? ' dodge' : ''); box.hidden = false; return api; },
    hide() { box.hidden = true; bubble.hidden = true; api.clear(); idleFn = null; clearTimeout(idleT); return api; },
    say(t, { target: tg = null, voice = true, hold = 9000 } = {}) {
      last = t; text.textContent = t; paintVoice(); bubble.hidden = false;
      bubble.style.animation = 'none'; void bubble.offsetWidth; bubble.style.animation = '';
      box.classList.add('talking'); clearTimeout(talkT); talkT = setTimeout(() => box.classList.remove('talking'), 2600);
      clearTimeout(hideT); if (hold) hideT = setTimeout(() => { bubble.hidden = true; }, hold);
      if (tg !== undefined) api.point(tg);
      if (voice) speak(t);
      if (!box.hidden) sparkleAt(box.querySelector('.mg-fairy'));
      return api;
    },
    point(el) { target = typeof el === 'string' ? document.querySelector(el) : el; track(); return api; },
    clear() { target = null; box.classList.remove('dodge'); cancelAnimationFrame(raf); ring.hidden = arrow.hidden = true; return api; },
    idle(ms, fn) { idleMs = ms; idleFn = fn; arm(); return api; },
    lift(px = 0) { box.style.setProperty('--mg-lift', px + 'px'); return api; },
    // sit above whatever fixed or sticky bar covers the bottom-right corner (app tab bar, story buttons)
    avoidBottom() {
      let lift = 0;
      try { for (const [px, py] of [[40, 6], [40, 26], [140, 26], [40, 48]]) for (const el of document.elementsFromPoint(innerWidth - px, innerHeight - py)) { if (box.contains(el)) continue; let n = el; while (n && n !== document.body) { const pos = getComputedStyle(n).position; if (pos === 'fixed' || pos === 'sticky') { lift = Math.max(lift, innerHeight - n.getBoundingClientRect().top - 4); break; } n = n.parentElement; } } } catch {}
      return api.lift(Math.min(lift, innerHeight * 0.4));
    },
    drop(px = 0) { box.style.setProperty('--mg-drop', px + 'px'); return api; },
  };
  try { speechSynthesis.getVoices(); } catch {}
  one = api; return api;
}
