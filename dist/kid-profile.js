// Hồ sơ của bé: tên + bé trai/bé gái cho cả khu vườn, lối vào Thành phố Tiếng Anh 3D và trang Hướng dẫn.
// The garden was written for Bông; this module lets any child use it. It is stored in
// localStorage `bong-garden-profile` (shared with city/) and only rewrites visible text nodes.
const KEY = 'bong-garden-profile';
const CITY_KEY = 'bong-city-v1';
const DEFAULT = { name: 'Bông', gender: 'girl' };

export function readProfile(store = globalThis.localStorage) {
  try {
    const p = JSON.parse(store?.getItem(KEY) || '{}') || {};
    const name = String(p.name || '').replace(/[<>"'`]/g, '').trim().slice(0, 16);
    return { name: name || DEFAULT.name, gender: p.gender === 'boy' ? 'boy' : 'girl' };
  } catch { return { ...DEFAULT }; }
}
export function writeProfile(p, store = globalThis.localStorage) {
  const clean = { name: String(p.name || '').replace(/[<>"'`]/g, '').trim().slice(0, 16) || DEFAULT.name, gender: p.gender === 'boy' ? 'boy' : 'girl' };
  try { store?.setItem(KEY, JSON.stringify(clean)); } catch {}
  return clean;
}
// Text rules applied to what the child sees. Default profile (Bông, girl) changes nothing.
export function personalize(text, p) {
  if (!text || (p.name === 'Bông' && p.gender === 'girl')) return text;
  const boy = p.gender === 'boy';
  if (!text.includes('Bông') && !(boy && /công chúa|bông hoa nhỏ/i.test(text))) return text;
  let t = text;
  if (boy) {
    t = t.replace(/([Cc])ông chúa Bông/g, (_, c) => (c === 'C' ? 'Hoàng' : 'hoàng') + ' tử ' + p.name)
      .replace(/Vương quốc nhỏ của công chúa/g, 'Vương quốc nhỏ của hoàng tử')
      .replace(/([Bb])ông hoa nhỏ/g, (_, c) => (c === 'B' ? 'Nhà' : 'nhà') + ' thám hiểm nhỏ');
  }
  return t.replace(/Bông/g, p.name);
}

function cityStats(store = globalThis.localStorage) {
  let s = {}; try { s = JSON.parse(store?.getItem(CITY_KEY) || '{}') || {}; } catch {}
  const stars = s.stars && typeof s.stars === 'object' ? s.stars : {};
  const done = lvl => Object.entries(stars).filter(([id, v]) => id.startsWith(lvl + '-') && ['learn', 'listen', 'read', 'speak'].every(k => v?.[k])).length;
  return { starters: done('starters'), movers: done('movers'), flyers: done('flyers'), coins: Number.isFinite(s.coins) ? s.coins : 0, streak: s.streak?.count || 0, started: !!s.tutorial };
}

export function createKidProfile({ escapeHTML: e, toast, modal, setTheme, familyPhotos }) {
  let profile = readProfile();
  let observer = null, applying = false;

  function walk(root) {
    if (!root || typeof document.createTreeWalker !== 'function') return;
    const tw = document.createTreeWalker(root, 4, { acceptNode: n => (n.parentElement && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)) ? 2 : 1 });
    const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
    for (const n of nodes) { const v = personalize(n.nodeValue, profile); if (v !== n.nodeValue) n.nodeValue = v; }
  }
  function heroFix(root) {
    if (profile.gender !== 'boy') return;
    const img = (root?.querySelector ? root : document).querySelector('.hero img[src*="goldilocks-garden"]');
    if (!img) return;
    img.src = 'city/hero-boy.webp';
    img.alt = 'Bạn nhỏ đội mũ xanh cùng chú cún đứng trước những ngôi nhà học tiếng Anh';
    const hero = img.closest('.hero'); hero?.setAttribute('aria-label', 'Thành phố Tiếng Anh chào đón ' + profile.name);
    const p = hero?.querySelector('.hero-copy p');
    if (p) p.innerHTML = 'Mỗi ngôi nhà là một câu chuyện mới,<br>nghe, đọc, nói thật vui, ' + e(profile.name) + ' nhé.';
  }
  function apply() {
    document.body.dataset.kid = profile.gender;
    const av = document.querySelector('.topbar .avatar');
    if (av) { av.innerHTML = familyPhotos ? `${familyPhotos.sticker('bong', 'profile-family-sticker', 'Bông')} ${familyPhotos.sticker('sua', 'profile-family-sticker', 'Sữa')}` : (profile.gender === 'boy' ? '👦' : '👧'); av.classList.toggle('avatar-family', !!familyPhotos); av.setAttribute('aria-label', 'Hồ sơ của Bông và Sữa'); av.title = 'Hồ sơ của Bông và Sữa'; }
    document.title = personalize('Khu vườn tiếng Anh của Bông', profile);
    applying = true; walk(document.body); heroFix(document); applying = false;
  }
  function boot() {
    apply();
    document.querySelector('.topbar .avatar')?.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openModal(); } });
    if (typeof MutationObserver !== 'undefined' && !observer) {
      observer = new MutationObserver(muts => {
        if (applying || (profile.name === 'Bông' && profile.gender === 'girl')) return;
        applying = true;
        for (const m of muts) {
          if (m.type === 'characterData') { const v = personalize(m.target.nodeValue, profile); if (v !== m.target.nodeValue) m.target.nodeValue = v; }
          m.addedNodes?.forEach(n => n.nodeType === 3 ? (n.nodeValue = personalize(n.nodeValue, profile)) : n.nodeType === 1 && walk(n));
        }
        heroFix(document);
        applying = false;
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }
  function openModal() {
    modal(`<h2 class="modal-title">Hồ sơ của Bông và Sữa</h2><div class="kid-family-pair">${familyPhotos?.sticker('bong', 'kid-profile-sticker', 'Bông')} ${familyPhotos?.sticker('sua', 'kid-profile-sticker', 'Sữa')}</div><p class="modal-copy">Bông là nhân vật chính trong thành phố; em Sữa cùng theo con khám phá. Hồ sơ bên dưới giữ tên người chơi và hình đại diện đã chọn.</p>
      <label class="kid-field">Tên của bé <input id="kid-name" maxlength="16" value="${e(profile.name)}" autocomplete="off"></label>
      <div class="kid-gender" role="group" aria-label="Bé trai hay bé gái"><button class="kid-choice ${profile.gender === 'girl' ? 'active' : ''}" data-action="kid-gender" data-gender="girl"><span>👧</span>Bé gái</button><button class="kid-choice ${profile.gender === 'boy' ? 'active' : ''}" data-action="kid-gender" data-gender="boy"><span>👦</span>Bé trai</button></div>
      <p class="modal-copy">Tiến độ học giữ nguyên khi đổi tên hoặc nhân vật.</p>
      <div class="actions"><button class="primary" data-action="kid-save">Lưu hồ sơ</button><a class="secondary" href="#guide" data-action="close">Xem hướng dẫn</a></div>`);
  }
  function action(a, b) {
    if (a === 'kid-profile') { openModal(); return true; }
    if (a === 'kid-gender') { document.querySelectorAll('.kid-choice').forEach(x => x.classList.toggle('active', x === b)); b.closest('.kid-gender').dataset.pick = b.dataset.gender; const field = document.querySelector('#kid-name'); if (field && ((profile.gender === 'girl' && profile.name === 'Bông' && b.dataset.gender === 'boy') || (profile.gender === 'boy' && profile.name === 'Thịnh' && b.dataset.gender === 'girl'))) field.value = b.dataset.gender === 'boy' ? 'Thịnh' : 'Bông'; return true; }
    if (a === 'kid-save') {
      const pick = document.querySelector('.kid-gender')?.dataset.pick || profile.gender, before = profile.gender;
      profile = writeProfile({ name: document.querySelector('#kid-name')?.value, gender: pick });
      if (before !== profile.gender) setTheme?.(profile.gender === 'boy' ? 'sky' : 'lavender');
      document.querySelector('#modal')?.close();
      // Re-render with fresh text (original strings come back from the app's templates).
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      apply(); toast(`Chào ${profile.name}! Khu vườn đã sẵn sàng.`); return true;
    }
    return false;
  }

  function cityCardHTML() {
    const s = cityStats(), total = s.starters + s.movers + s.flyers;
    return `<section class="city-entry" aria-label="Thành phố Tiếng Anh 3D"><div class="city-entry-art"><img src="assets/city-learning-cover.webp" alt="Cú Ollie và Bông khám phá quảng trường thành phố đầy màu sắc" loading="lazy"><span class="city-entry-ribbon">Gặp cú Ollie 🦉</span><i class="city-entry-sparkle one">✦</i><i class="city-entry-sparkle two">✨</i></div><div class="city-entry-copy"><span class="eyebrow">MỚI · GAME 3D · STARTERS → MOVERS → FLYERS</span><h2>Thành phố Tiếng Anh</h2><p>Màn sương xám đã lấy mất màu của 60 ngôi nhà. Mỗi nhà là một chủ đề: con học 4 từ, nghe, đọc – viết và nói để trả lại màu cho nhà. Cú Ollie nhắc con ôn đúng lúc để nhớ lâu.</p>
      <div class="city-progress">${[['starters', '🌱', 'Starters'], ['movers', '🦋', 'Movers'], ['flyers', '🌟', 'Flyers']].map(([id, ico, n]) => `<div><b>${ico} ${n}</b><span class="city-bar"><i style="width:${s[id] / 20 * 100}%"></i></span><small>${s[id]}/20 nhà</small></div>`).join('')}</div>
      <div class="actions"><a class="primary" href="city/">${total ? '▶ Chơi tiếp' : '🚀 Vào thành phố'}</a><a class="secondary" href="#guide">❓ Hướng dẫn cho ${e(profile.name)}</a>${s.streak ? `<span class="city-streak">🔥 ${s.streak} ngày liên tiếp</span>` : ''}</div></div></section>`;
  }

  function guidePageHTML() {
    const n = e(profile.name);
    const step = (ico, title, text) => `<li class="guide-step"><span class="guide-ico">${ico}</span><div><h3>${title}</h3><p>${text}</p></div></li>`;
    return `<div class="page-title"><div class="eyebrow">DỄ HIỂU · DỄ LÀM · MỖI NGÀY 15 PHÚT</div><h1>Hướng dẫn cho ${n}</h1><p>Con chỉ cần nhớ 3 việc: <b>vào Thành phố</b>, <b>giúp một ngôi nhà</b>, <b>ôn bài với Ollie</b>.</p></div>
      <section class="guide-block"><h2>🏙️ Mỗi ngày con làm thế này</h2><ol class="guide-steps">
        ${step('1️⃣', 'Bấm “Vào thành phố”', 'Ở trang đầu khu vườn có ô <b>Thành phố Tiếng Anh</b>. Bấm nút màu tím để vào.')}
        ${step('⭐', 'Bấm “🚀 Đến ngay”', 'Nút màu vàng ở trên cùng đưa con bay tới ngôi nhà cần giúp. Ngôi nhà đó có ngôi sao vàng.')}
        ${step('🏠', 'Làm 4 bước trong nhà', '<b>👀 Học từ</b>: bấm từng thẻ để nghe. <b>🎧 Nghe</b>: nghe rồi chọn tranh. <b>📖 Đọc & Viết</b>: chọn Yes/No, xếp chữ, xếp câu. <b>🎤 Nói</b>: nghe mẫu rồi nói to theo.')}
        ${step('🌈', 'Nhà có lại màu sắc', 'Đủ 4 ⭐ là nhà sáng đèn, hoa nở, cờ bay. Con được 🪙 để mua mũ và thú cưng trong 🛍️ Cửa hàng.')}
        ${step('🦉', 'Ôn bài với Ollie', 'Bấm nút <b>🦉 Ôn bài</b>. Số màu đỏ là số từ cần ôn hôm nay. Ôn đúng lúc giúp con nhớ rất lâu.')}
      </ol></section>
      <section class="guide-block"><h2>🎯 Mục tiêu nhỏ mỗi ngày</h2><div class="guide-goals"><div><b>3 ⭐</b><span>mỗi ngày (khoảng 15 phút)</span></div><div><b>🔥</b><span>học mỗi ngày để giữ ngọn lửa</span></div><div><b>🦉</b><span>ôn bài trước khi học nhà mới</span></div></div>
        <p>Đi hết 20 nhà ở <b>🌱 Starters</b> là nhận bằng khen. Giúp 10 nhà là mở được <b>🦋 Movers</b>, rồi <b>🌟 Flyers</b>.</p></section>
      <section class="guide-block"><h2>🕹️ Cách điều khiển</h2><ul class="guide-list"><li><b>Điện thoại, máy tính bảng:</b> kéo nút tròn màu vàng để đi, vuốt màn hình để xoay, bấm vào nhà hoặc bạn để nói chuyện.</li><li><b>Máy tính:</b> phím W A S D hoặc mũi tên để đi, phím cách để nhảy, phím E để nói chuyện.</li><li>Bị lạc? Bấm ⛲ để về quảng trường, hoặc 🚀 Đến ngay.</li></ul></section>
      <section class="guide-block"><h2>📚 Đảo truyện tranh</h2><ol class="guide-steps">
        ${step('📖', 'Xem bảng từ có hình', 'Trước khi đọc, chạm từng hình để nghe từ mới. Trong truyện, hình nhỏ nằm ngay giữa câu để con nhớ từ.')}
        ${step('👧', 'Nhân vật hiện ra nói chuyện', 'Đọc tới đoạn của mình, nhân vật bật lên và nói một câu. Chạm vào ảnh nhân vật để gặp lại bạn ấy.')}
        ${step('🔊', 'Nghe cả trang', 'Bấm 🔊 để máy đọc to. Con chỉ tay theo từng chữ và đọc lại.')}
        ${step('❓', 'Trả lời 5 câu hỏi', 'Đúng từ 3 câu trở lên là qua vòng và mở truyện tiếp theo.')}
        ${step('🧚', 'Bà Tiên dẫn đường', 'Bà Tiên bay ở góc màn hình, chỉ vào nút cần bấm bằng vòng sáng và mũi tên vàng. Chạm vào đồ vật và nhân vật trong tranh để nghe tiếng Anh. Trả lời đúng từ 3 câu thì cánh cổng phép thuật mở sang truyện mới.')}
        ${step('🏝️', 'Đảo truyện và cửa phép', 'Đảo truyện 3D có 5 vùng đất: chạm vào một vùng để chọn truyện. Thành phố, Vương quốc và Đảo truyện nối nhau bằng cửa phép 🌀 ở lâu đài, cuốn sách khổng lồ và tháp đồng hồ: chạm vào cửa phép để sang thế giới kia.')}
      </ol></section>
      <section class="guide-block"><h2>🌷 Các góc khác trong khu vườn</h2><ul class="guide-list"><li><b>Cùng học nhé</b>: bài theo chủ đề, flashcard, Everybody Up.</li><li><b>Góc luyện nghe</b> và <b>Phòng thi nhỏ</b>: đề Starters, Movers, Flyers thật.</li><li><b>Trò chơi</b>: Storyverse, đường đua vườn hoa và thế giới phiêu lưu.</li></ul></section>
      <section class="guide-block parent"><h2>👩‍👧 Dành cho bố mẹ</h2><ul class="guide-list"><li>Đổi tên và chọn <b>bé trai / bé gái</b>: bấm hình đại diện ở góc phải trên cùng. Thành phố 3D dùng chung hồ sơ này.</li><li>Bé đã học trước Movers/Flyers? Trong Thành phố, vào <b>👩‍👧 Bố mẹ → Mở tất cả khu</b>.</li><li>Xem từ bé hay nhầm, chuỗi ngày học và số từ đến hạn ôn ở <b>👩‍👧 Bố mẹ</b> trong Thành phố.</li><li>Tiến độ lưu trên trình duyệt của máy này. Nút 🎤 cần cho phép micro; nếu máy không nghe được, bé nói to theo mẫu rồi tự bấm “Con đã nói xong”.</li></ul></section>
      <div class="actions"><a class="primary" href="city/">🚀 Vào Thành phố Tiếng Anh</a><a class="secondary" href="#rounds">📚 Đảo truyện tranh</a><a class="secondary" href="city/?guide=1">Xem hướng dẫn bằng hình trong game</a><button class="secondary" data-action="kid-profile">Đổi tên / bé trai – bé gái</button></div>`;
  }

  return { boot, apply, action, cityCardHTML, guidePageHTML, get profile() { return profile; } };
}
