import { localMusicTracks } from "./music-library.js?v=kids-levels-20261130-r1";
import {
  requestedSongs,
  createMusicFileStore,
  isPersonalMusicId,
  cleanMusicMetadata,
  newMusicMetadata,
  personalMusicLimit,
} from "./music-files.js?v=kids-levels-20261130-r1";
export const musicTracks = localMusicTracks;
const aliases = {
  tacos: "carefree",
  alone: "riley",
  dance: "pixelland",
  gentle: "carefree",
};
const valid = (id) => musicTracks.some((t) => t.id === id);
export function sanitizeAppMusic(raw = {}) {
  raw = raw && typeof raw === "object" ? raw : {};
  return {
    enabled: raw.enabled !== false,
    volume: Number.isFinite(raw.volume)
      ? Math.max(0.03, Math.min(0.45, raw.volume))
      : 0.1,
    track:
      valid(raw.track) || isPersonalMusicId(raw.track)
        ? raw.track
        : Object.hasOwn(aliases, raw.track)
          ? aliases[raw.track]
          : "carefree",
    custom: [],
  };
}
export function createAppMusic(ctx) {
  const files = ctx.files || createMusicFileStore();
  let personal = [],
    importing = false,
    personalReady = null;
  const playlist = () => [...musicTracks, ...personal];
  const $ = (s) => document.querySelector(s),
    e = (s) =>
      String(s ?? "").replace(
        /[&<>"']/g,
        (c) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          })[c],
      );
  let prefs = sanitizeAppMusic(ctx.progress()),
    panel = null,
    audio = null,
    held = false,
    unlocked = false,
    ducked = false,
    view = 0,
    blobURL = null,
    downloading = false,
    stopped = false,
    notice = "Chạm Bật nhạc để nghe MP3 nhẹ nhàng.";
  const playing = () =>
    !!audio && audio.paused === false && prefs.enabled && !held;
  const track = () =>
      playlist().find((t) => t.id === prefs.track) || musicTracks[1],
    save = () => ctx.save({ ...prefs }),
    cacheName = "bong-music-mp3-v1";
  async function source(t, download = false) {
    if (t.local) {
      const song = await files.get(t.id);
      if (!song?.blob?.size) throw Error("missing-local");
      return URL.createObjectURL(song.blob);
    }
    try {
      if (!globalThis.caches) return t.src;
      const cache = await caches.open(cacheName),
        url = new URL(t.src, document.baseURI || location.href).href;
      let response = await cache.match(url);
      if (!response && download) {
        response = await fetch(url);
        if (!response.ok) throw Error("download");
        const blob = await response.clone().blob();
        if (blob.size < 100000 || blob.size > 16 * 1024 * 1024)
          throw Error("size");
        const p = new Uint8Array(await blob.slice(0, 3).arrayBuffer());
        if (!(p[0] === 73 && p[1] === 68 && p[2] === 51) && p[0] !== 255)
          throw Error("format");
        await cache.put(url, response.clone());
      }
      if (response) return URL.createObjectURL(await response.blob());
    } catch {}
    return t.src;
  }
  function release() {
    if (blobURL) {
      URL.revokeObjectURL(blobURL);
      blobURL = null;
    }
  }
  function controlsHTML() {
    return `<div class="game-music"><button data-action="music-toggle" aria-pressed="${playing()}">${playing() ? "♫ Tắt nhạc nền" : "♫ Bật nhạc nền"}</button><button data-action="music-open">Chọn MP3</button></div>`;
  }
  function boot() {
    if ($("#app-music-launcher")) return;
    const root = document.createElement("div");
    root.id = "app-music-shell";
    root.innerHTML = `<button id="app-music-launcher" data-action="music-open" aria-expanded="false"><span>♫</span> Nhạc MP3 của Bông</button><aside id="app-music-panel" hidden aria-label="Nhạc MP3 của Bông"><header><div><small>NHẠC MP3 · THƯ VIỆN & FILE CỦA MẸ</small><h2>Những giai điệu vui</h2></div><button data-action="music-minimize">Thu gọn</button><button data-action="music-close" aria-label="Dừng nhạc và đóng">✕</button></header><label class="app-music-mp3-search">Tìm trong thư viện MP3<input id="app-music-query" maxlength="100" placeholder="Tên bài, ví dụ Carefree" autocomplete="off"></label><div class="app-music-tracks">${musicTracks.map((t) => `<button data-action="music-track" data-track="${t.id}"><span>♫</span><div><b>${e(t.name)}</b><small>${e(t.artist)} · MP3 không lời</small></div></button>`).join("")}</div><div class="app-music-controls"><button data-action="music-toggle" class="primary">Bật nhạc</button><label>Âm lượng<input data-app-volume type="range" min="3" max="45" value="${Math.round(prefs.volume * 100)}"></label><button data-action="music-next" class="secondary">Bài tiếp</button></div><audio id="app-music-audio" preload="none" controls></audio><p id="app-music-status" role="status"></p><div class="app-music-download"><button data-action="music-download">Tải sẵn ${musicTracks.length} bài trên thiết bị</button><a id="app-music-file" download>Tải file MP3 bài này</a></div><details class="app-music-credits"><summary>Nghệ sĩ & nguồn nhạc</summary><p>Kevin MacLeod (incompetech.com) · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. File MP3 gốc, không chỉnh sửa. Nhạc không lời không có ca từ.</p>${musicTracks.map((t) => `<p><b>${e(t.name)}</b> · <a href="${t.source}" target="_blank" rel="noopener noreferrer">Nguồn nghệ sĩ</a></p>`).join("")}</details><p class="app-music-copy">Phát MP3 trực tiếp trong web. Chạm để mở nhạc; hết bài tự chuyển tiếp. Nhạc tạm dừng khi nghe bài, ghi âm hoặc làm bài thi.</p></aside>`;
    document.body.append(root);
    panel = $("#app-music-panel");
    const personalBox = document.createElement("details");
    personalBox.className = "app-music-personal";
    personalBox.innerHTML = `<summary>＋ Thêm MP3 mẹ yêu thích · Raining Tacos, Alone…</summary><h3>MP3 gia đình yêu thích</h3><p>Chọn file MP3 mẹ đã có. File chỉ lưu trên thiết bị này, không tải lên GitHub hay gửi AI.</p><div id="app-music-wanted"></div><div id="app-music-personal-list"></div><label>Bài hát của file MP3<select id="app-music-slot"><option value="new">Thêm các bài khác vào thư viện riêng</option>${requestedSongs.map((t) => `<option value="${t.id}">${e(t.name)} · ${e(t.artist)}</option>`).join("")}</select></label><label class="app-music-import-button">＋ Thêm file MP3<input id="app-music-import" type="file" accept=".mp3,audio/mpeg" multiple></label><small>Mẹ có thể chọn nhiều file vào thư viện riêng, tối đa 30 bài trên thiết bị. Với ô tên bài có sẵn, chọn một file để thêm hoặc thay bản cũ. Mỗi file tối đa 30 MB.</small>`;
    const list = panel.querySelector(".app-music-tracks");
    list.before(
      panel.querySelector(".app-music-controls"),
      panel.querySelector("audio"),
      panel.querySelector("#app-music-status"),
    );
    list.after(personalBox);
    panel.querySelector(".app-music-copy").textContent =
      `${musicTracks.length} MP3 không lời đã có sẵn. Bấm vào game để nghe; hết bài tự chuyển tiếp. Nhạc tạm dừng khi học nghe, ghi âm hoặc thi.`;
    $("#app-music-import").onchange = (event) =>
      importFiles([...(event.target.files || [])]);
    personalReady = refreshPersonal();
    audio = $("#app-music-audio");
    audio.volume = prefs.volume;
    audio.onplay = () => {
      if (stopped) {
        audio.pause();
        return;
      }
      if (audio.paused === false) {
        held = false;
        prefs.enabled = true;
        save();
      }
      update();
    };
    audio.onpause = update;
    audio.onended = () => {
      if (prefs.enabled && !held) action("music-next");
    };
    audio.onerror = () => {
      notice =
        "Bài MP3 chưa tải được. Con chọn bài khác hoặc kiểm tra mạng nhé.";
      held = true;
      update();
    };
    $("#app-music-query").oninput = filterTracks;
    for (const input of root.querySelectorAll("[data-app-volume]"))
      input.oninput = () => {
        prefs.volume = Math.max(
          0.03,
          Math.min(0.45, Number(input.value) / 100),
        );
        audio.volume = prefs.volume * (ducked ? 0.12 : 1);
        save();
      };
    document.addEventListener("pointerdown", unlock, true);
    document.addEventListener("keydown", unlock, true);
    document.addEventListener("play", mediaPlay, true);
    document.addEventListener("click", recordClick, true);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", destroy);
    update();
  }
  function personalHTML() {
    const root = $("#app-music-wanted");
    if (!root) return;
    root.innerHTML = requestedSongs
      .map(
        (t) =>
          `<div class="app-music-request"><span><b>${e(t.name)}</b><small>${e(t.artist)}</small></span>${personal.some((p) => p.id === t.id) ? `<button data-action="music-track" data-track="${t.id}">▶ Nghe MP3</button><button data-action="music-remove" data-track="${t.id}" aria-label="Xóa MP3 ${e(t.name)} khỏi thiết bị">✕</button>` : `<button data-action="music-import-slot" data-track="${t.id}">Chọn file MP3</button>`}</div>`,
      )
      .join("");
    const extra = personal.filter(
      (t) => !requestedSongs.some((s) => s.id === t.id),
    );
    $("#app-music-personal-list").innerHTML =
      `<h4>Thư viện riêng · ${personal.length}/${personalMusicLimit} bài</h4>${extra.map((t) => `<div class="app-music-request"><span><b>${e(t.name)}</b><small>${e(t.artist)}</small></span><button data-action="music-track" data-track="${t.id}">▶ Nghe MP3</button><button data-action="music-remove" data-track="${t.id}" aria-label="Xóa MP3 ${e(t.name)} khỏi thiết bị">✕</button></div>`).join("")}`;
    filterTracks();
  }
  function filterTracks() {
    const fold = (s) =>
      String(s || "")
        .toLocaleLowerCase("vi")
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .replace(/đ/g, "d");
    const q = fold($("#app-music-query")?.value.trim());
    for (const b of document.querySelectorAll(
      ".app-music-tracks>button,.app-music-request",
    ))
      b.hidden = !fold(b.textContent).includes(q);
  }
  async function refreshPersonal() {
    try {
      personal = (await files.list())
        .map(cleanMusicMetadata)
        .filter(Boolean)
        .slice(0, personalMusicLimit);
      if (stopped) return;
      personalHTML();
      update();
    } catch {
      if (!stopped) personalHTML();
    }
  }
  async function importFiles(selection) {
    if (!selection.length || importing) return;
    const slot = $("#app-music-slot").value,
      preset = requestedSongs.find((s) => s.id === slot);
    if (slot !== "new" && !preset) return;
    if (preset && selection.length > 1) {
      notice =
        "Ô tên bài cần một file MP3. Mẹ chọn Thư viện riêng để thêm nhiều bài cùng lúc.";
      update();
      return;
    }
    importing = true;
    notice = "Đang lưu MP3 trên thiết bị…";
    update();
    let count = 0,
      failed = 0,
      reason = "";
    try {
      await personalReady;
      for (const file of selection.slice(0, personalMusicLimit)) {
        if (stopped) break;
        const meta = preset || newMusicMetadata(file);
        if (
          !personal.some((t) => t.id === meta.id) &&
          personal.length >= personalMusicLimit
        ) {
          failed++;
          reason = "Thư viện đã đủ 30 bài; mẹ xóa một bài để thêm bài mới.";
          continue;
        }
        try {
          await files.put(meta, file);
          if (stopped) return;
          count++;
          if (meta.id === prefs.track) {
            hold("Đã thay MP3. Con bấm Nghe MP3 để nghe bản mới.");
            release();
            audio.src = "";
          }
          personal = personal.filter((t) => t.id !== meta.id);
          personal.push({ ...meta, local: true });
        } catch (err) {
          failed++;
          reason =
            err.message ||
            "Chưa lưu được MP3. Mẹ kiểm tra dung lượng thiết bị nhé.";
        }
      }
      if (selection.length > personalMusicLimit) {
        failed += selection.length - personalMusicLimit;
        reason = "Mỗi lần chọn tối đa 30 file nhé.";
      }
      await refreshPersonal();
      notice = `${count ? "✓ Đã lưu " + count + " MP3 trên thiết bị. Bấm Nghe MP3 để phát. " : ""}${failed ? failed + " file chưa được thêm. " + reason : ""}`;
    } catch (err) {
      notice =
        err.message ||
        "Chưa lưu được MP3. Mẹ kiểm tra dung lượng thiết bị nhé.";
    } finally {
      importing = false;
      if (stopped) return;
      if ($("#app-music-import")) $("#app-music-import").value = "";
      update();
    }
  }
  function update() {
    if (!panel) return;
    for (const b of document.querySelectorAll('[data-action="music-toggle"]')) {
      b.textContent = playing() ? "♫ Tắt nhạc nền" : "♫ Bật nhạc nền";
      b.setAttribute("aria-pressed", String(playing()));
    }
    for (const b of document.querySelectorAll('[data-action="music-track"]'))
      b.setAttribute("aria-pressed", String(b.dataset.track === prefs.track));
    $("#app-music-status").textContent = notice;
    if ($("#app-music-import")) $("#app-music-import").disabled = importing;
    if ($("#app-music-slot")) $("#app-music-slot").disabled = importing;
    for (const button of document.querySelectorAll(
      '[data-action="music-remove"]',
    ))
      button.disabled = importing;
    $("#app-music-launcher").setAttribute(
      "aria-expanded",
      String(!panel.hidden),
    );
    const link = $("#app-music-file");
    link.hidden = !!track().local;
    if (!track().local) link.href = track().src;
    link.download = track().name + ".mp3";
    panel.querySelector("h2").textContent = track().name;
    $('[data-action="music-download"]').disabled = downloading;
  }
  async function choose(id, automatic = false) {
    id = aliases[id] || id;
    if ((!valid(id) && !isPersonalMusicId(id)) || stopped) return;
    if (!audio) boot();
    const epoch = ++view;
    audio.pause();
    held = false;
    if (isPersonalMusicId(id)) {
      await personalReady;
      if (epoch !== view || held || stopped) return;
    }
    if (!playlist().some((t) => t.id === id)) {
      held = true;
      notice = "Bài MP3 chưa có trên thiết bị này. Mẹ thêm file để nghe nhé.";
      update();
      return;
    }
    prefs.track = id;
    prefs.enabled = true;
    held = false;
    unlocked = true;
    save();
    release();
    notice = "Đang mở " + track().name + "…";
    if (!automatic) panel.hidden = false;
    update();
    let src;
    try {
      src = await source(track());
    } catch {
      if (epoch !== view || stopped) return;
      held = true;
      notice = "File MP3 không còn trên thiết bị. Mẹ chọn lại file nhé.";
      update();
      return;
    }
    if (epoch !== view || held || stopped) {
      if (src.startsWith("blob:")) URL.revokeObjectURL(src);
      return;
    }
    if (src.startsWith("blob:")) blobURL = src;
    audio.src = src;
    audio.volume = prefs.volume * (ducked ? 0.12 : 1);
    try {
      await audio.play();
      if (epoch === view) {
        notice = "♫ " + track().name + " · Hết bài tự chuyển tiếp.";
        update();
      }
    } catch {
      if (epoch === view) {
        held = true;
        notice = "Con bấm Bật nhạc hoặc nút phát để nghe MP3 nhé.";
        update();
      }
    }
  }
  function hold(message) {
    view++;
    held = true;
    audio?.pause();
    notice = message || "Đã tạm dừng nhạc.";
    update();
  }
  function unlock(event) {
    if (
      unlocked ||
      (event.type === "keydown" &&
        !["Enter", " ", "ArrowDown", "ArrowUp"].includes(event.key))
    )
      return;
    unlocked = true;
    if (
      prefs.enabled &&
      !held &&
      !event.target.closest?.(
        'input,textarea,select,audio,video,[data-action^="music-"],[data-action*="record"],[data-action*="listen"],[data-action*="audio"]',
      )
    )
      choose(prefs.track, true);
  }
  function mediaPlay(event) {
    if (event.target.matches?.("#main audio,#main video"))
      hold("Nhạc tạm nghỉ để con nghe bài hoặc bản thu rõ hơn.");
  }
  function recordClick(event) {
    const a = event.target.closest?.("[data-action]")?.dataset.action;
    if (
      a &&
      !a.startsWith("music-") &&
      !/stop|output|select|return/.test(a) &&
      (a === "word" ||
        /record|mic-test|audio|listen|model-clip|tutor-speak|shadow-play|shadow-all|shadow-line/.test(
          a,
        ))
    )
      hold(
        /record|mic-test/.test(a)
          ? "Nhạc tạm nghỉ để ghi đúng giọng của Bông."
          : "Nhạc tạm nghỉ để nghe câu mẫu rõ hơn.",
      );
  }
  function visibility() {
    if (document.hidden) hold("Nhạc tạm nghỉ khi ứng dụng ở nền.");
  }
  async function downloadAll() {
    if (downloading) return;
    if (!globalThis.caches) {
      ctx.toast(
        "Trình duyệt chưa lưu được nhạc để nghe lại. Mẹ có thể tải từng file MP3 về máy.",
      );
      return;
    }
    downloading = true;
    update();
    try {
      const cache = await caches.open(cacheName);
      for (const [i, t] of musicTracks.entries()) {
        notice = `Đang tải sẵn ${i + 1}/${musicTracks.length}: ${t.name}`;
        update();
        const src = await source(t, true);
        if (src.startsWith("blob:")) URL.revokeObjectURL(src);
        if (
          !(await cache.match(
            new URL(t.src, document.baseURI || location.href).href,
          ))
        )
          throw Error("cache");
      }
      notice = `✓ Đã lưu sẵn ${musicTracks.length} bài MP3 trên thiết bị để nghe lại.`;
    } catch {
      notice =
        "Chưa tải đủ nhạc. Con nghe trực tiếp hoặc bấm tải lại khi mạng ổn định.";
    } finally {
      downloading = false;
      update();
    }
  }
  async function action(name, b = { dataset: {} }) {
    if (!panel) boot();
    if (name === "music-open") {
      panel.hidden = false;
      update();
    } else if (name === "music-minimize") {
      panel.hidden = true;
      update();
    } else if (name === "music-close") {
      prefs.enabled = false;
      save();
      hold("Đã tắt nhạc.");
      panel.hidden = true;
      update();
    } else if (name === "music-import-slot") {
      $("#app-music-slot").value = b.dataset.track;
      $("#app-music-import").click();
    } else if (name === "music-remove") {
      if (!personal.some((t) => t.id === b.dataset.track)) return;
      try {
        await files.remove(b.dataset.track);
        if (stopped) return;
        if (prefs.track === b.dataset.track) {
          hold("Đã xóa MP3 cá nhân khỏi thiết bị.");
          release();
          audio.src = "";
          prefs.track = "carefree";
          save();
        }
        await refreshPersonal();
      } catch {
        notice = "Chưa xóa được file. Mẹ thử lại nhé.";
        update();
      }
    } else if (name === "music-track") return choose(b.dataset.track);
    else if (name === "music-next")
      return choose(
        playlist()[
          (playlist().findIndex((t) => t.id === prefs.track) + 1) %
            playlist().length
        ].id,
        true,
      );
    else if (name === "music-download") return downloadAll();
    else if (name === "music-toggle") {
      if (playing()) {
        prefs.enabled = false;
        save();
        hold("Đã tắt nhạc.");
      } else return choose(prefs.track);
    }
  }
  function destroy() {
    stopped = true;
    view++;
    audio?.pause();
    if (audio) audio.src = "";
    release();
    document.removeEventListener("pointerdown", unlock, true);
    document.removeEventListener("keydown", unlock, true);
    document.removeEventListener("play", mediaPlay, true);
    document.removeEventListener("click", recordClick, true);
    document.removeEventListener("visibilitychange", visibility);
  }
  return {
    boot,
    controlsHTML,
    bind: update,
    action,
    choose,
    hold,
    enter() {},
    leave() {},
    setRoute(base) {
      if (
        ["story-world", "princess-world", "princess-salon"].includes(base) &&
        !playing() &&
        unlocked &&
        prefs.enabled &&
        !document.hidden
      ) {
        choose(prefs.track, true);
      }
      if (["exam-run", "reading", "listening"].includes(base)) {
        hold("Nhạc tạm nghỉ trong bài thi.");
        if (panel) panel.hidden = true;
      }
      update();
    },
    duck(value) {
      ducked = value === true;
      if (audio) audio.volume = prefs.volume * (ducked ? 0.12 : 1);
    },
    focusActivity(message) {
      hold(message);
      if (panel) panel.hidden = true;
    },
    destroy,
  };
}
