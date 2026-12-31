import {
  wantsExamSplit,
  examAnswerPane,
} from "./exam-spread.js?v=kids-levels-20261130-r1";
import {
  interactiveExamGroups,
  createPaperInteractions,
} from "./paper-interactions.js";
import {
  buildMapConfig,
  sourcePage,
  mapListeningTracks,
} from "./exam-map-config.js";
import { inlineFieldsHTML } from "./inline-paper.js";
import { pageImage } from "./paper-images.js";
export function gradeExam(groups, answers) {
  const normalize = (value) =>
    String(value ?? "")
      .toLowerCase()
      .trim()
      .replace(/[’‘]/g, "'")
      .replace(/[.,!?]/g, "")
      .replace(/\s+/g, " ");
  const items = [];
  for (const g of groups) {
    if (g.manual) continue;
    g.answers.forEach((alternatives, i) => {
      const value = answers[`${g.part}-${i}`] || "";
      items.push({
        part: g.part,
        question: i + 1,
        given: value,
        expected: alternatives.join(" / "),
        correct: alternatives.some(
          (answer) => normalize(answer) === normalize(value),
        ),
      });
    });
  }
  return {
    score: items.filter((x) => x.correct).length,
    total: items.length,
    items,
  };
}

export function createExamController(ctx) {
  const $ = (s) => document.querySelector(s),
    e = ctx.escapeHTML;
  let paperChoice = "v2",
    levelChoice = "starters",
    roomObserver = null,
    ownsFullscreen = false;
  let session = null,
    timer = null,
    audio = null,
    drawing = false,
    pen = "#8060b0",
    stroke = null,
    saveTimer = null,
    recordedTrack = 0,
    expired = false;
  function stopExamAudio(savePosition = true) {
    if (!audio) return;
    const old = audio;
    if (
      savePosition &&
      session &&
      !session.finished &&
      recordedTrack === session.track
    ) {
      session.audioTime = old.currentTime;
      session.audioPositions ??= {};
      session.audioPositions[recordedTrack] = old.currentTime;
    }
    audio = null;
    for (const key of [
      "onloadedmetadata",
      "onplaying",
      "onerror",
      "onended",
      "ontimeupdate",
    ])
      old[key] = null;
    old.pause();
  }
  function mapFor(id = session?.mapId) {
    return ctx.maps?.()?.maps?.find((m) => m.id === id);
  }
  function config(
    level = session.level,
    paper = session.paperId || "v2",
    mapId = session?.mapId,
  ) {
    const map = mapFor(mapId);
    return map
      ? buildMapConfig(ctx.content(), map)
      : {
          ...(ctx.content().examSets?.[paper]?.[level] ||
            ctx.content().exams[level]),
          sourcePaper: paper,
        };
  }
  function partSource(mode, part) {
    return (
      config().partSources?.[mode]?.[String(part)] || session.paperId || "v2"
    );
  }
  function matchingData() {
    return ctx.matching?.()?.[partSource("listening", 1)]?.[session.level];
  }
  function colourData() {
    const part = session.level === "starters" ? 4 : 5;
    return ctx.colours?.()?.[partSource("listening", part)]?.[session.level];
  }
  function pageMeta(p) {
    const info = sourcePage(p, session.paperId || "v2"),
      m = ctx.matching?.()?.[info.paper]?.[session.level],
      c = ctx.colours?.()?.[info.paper]?.[session.level];
    return {
      info,
      matching:
        session.mode === "listening" && m?.page === info.page ? m : null,
      colours: session.mode === "listening" && c?.page === info.page ? c : null,
    };
  }
  function tracksFor(
    level = session.level,
    paper = session.paperId || "v2",
    mapId = session?.mapId,
  ) {
    const map = mapFor(mapId);
    return map
      ? mapListeningTracks(map, ctx.manifest(), ctx.sections?.())
      : (paper === "v1" ? ctx.manifest().v1 : ctx.manifest())[level];
  }
  function pageSrc(p) {
    const info = sourcePage(p, session.paperId || "v2");
    return pageImage(
      info.paper === "v1" ? "assets/exam-v1" : "assets/exam",
      info.page,
    );
  }
  function groups() {
    return interactiveExamGroups(
      config(),
      session.mode,
      matchingData(),
      colourData(),
    );
  }
  function pages() {
    const parts = config().partPages?.[session.mode];
    return parts
      ? Object.values(parts).flat()
      : config()[session.mode + "Pages"] || [];
  }
  function shownGroups() {
    return session.focusPart
      ? groups().filter((g) => g.part === session.focusPart)
      : groups();
  }
  function partNav() {
    if (session.mode === "speaking") return "";
    return `<nav class="exam-part-nav" aria-label="Chọn Part của bài thi">${groups()
      .map(
        (g) =>
          `<button class="${g.part === session.focusPart ? "active" : ""}" data-action="exam-part" data-part="${g.part}" ${g.part === session.focusPart ? 'aria-current="step"' : ""}><b>Part ${g.part}</b><small>${g.manual ? "Làm cùng mẹ" : g.answers.filter((_, i) => String(session.answers[`${g.part}-${i}`] || "").trim()).length + "/" + g.answers.length + " câu"}</small></button>`,
      )
      .join("")}</nav>`;
  }
  function partPage(part) {
    return config().partPages?.[session.mode]?.[String(part)]?.[0];
  }
  function goPart(part) {
    const p = partPage(part);
    if (!p) return;
    if (wantsExamSplit(session.mode, part)) session.paperView = "split";
    else if (session.paperView === "split") session.paperView = "part";
    if (session.strict && $("#exam-room")) {
      session.focusPart = part;
      session.pageIndex = Math.max(0, pages().indexOf(p));
      persist();
      refreshRoom(true);
      return;
    }
    if (!session.strict) stopExamAudio(false);
    session.focusPart = part;
    if (!session.strict) {
      session.clipId = "whole";
      session.audioTime = 0;
    }
    session.pageIndex = Math.max(0, pages().indexOf(p));
    if (
      session.mode === "listening" &&
      !session.strict &&
      (session.paperId || "v2") === "v2"
    ) {
      session.track = part - 1;
      session.audioTime = 0;
    }
    persist();
    render();
  }
  function persist() {
    if (session) ctx.saveDraft(session);
  }
  function time() {
    return session.paused
      ? session.remaining
      : Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
  }
  function remainingLabel(t) {
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  }
  function load() {
    const d = ctx.getDraft();
    if (
      d &&
      ctx.content().exams[d.level] &&
      ["listening", "reading", "speaking"].includes(d.mode)
    ) {
      session = {
        answers: {},
        strokes: {},
        pageIndex: 0,
        track: 0,
        audioTime: 0,
        ...d,
      };
      if (!d.navigationVersion && d.mode !== "speaking") {
        const oldPage = config()[d.mode + "Pages"]?.[d.pageIndex || 0];
        session.pageIndex = Math.max(0, pages().indexOf(oldPage));
        session.navigationVersion = 1;
      }
      return true;
    }
    return false;
  }
  function lobby() {
    const d = ctx.getDraft();
    return `<div class="page-title"><div class="eyebrow">THỬ SỨC NHẸ NHÀNG, TỰ TIN HƠN MỖI NGÀY</div><h1>Phòng thi nhỏ của Bông ✦</h1><p>Hai bộ đề gốc Cambridge Sample Papers · Volume 1 và Volume 2 (2018). Có hướng dẫn tiếng Việt, đồng hồ, file nghe cùng bộ và nơi lưu bài làm trên thiết bị.</p></div>${["v2", "v1"].map((id) => `<button class="tab ${paperChoice === id ? "active" : ""}" data-action="exam-select-set" data-paper="${id}">Bộ mẫu ${id === "v1" ? "1" : "2"} · Volume ${id === "v1" ? "1" : "2"}</button>`).join(" ")}${d && !d.finished ? `<div class="sound-check banner"><span>🌱 Bông còn một bài ${ctx.content().exams[d.level]?.name || ""} đang làm.</span><button class="secondary" data-action="exam-resume">Tiếp tục bài đang làm</button></div>` : ""}<section class="exam-skills-lobby"><div class="section-heading"><div><h2>Hôm nay Bông luyện kỹ năng nào?</h2><p>Chọn cấp độ rồi bắt đầu một bài phù hợp.</p></div></div><div class="tabs">${["starters", "movers", "flyers"].map((l) => `<button class="tab ${levelChoice === l ? "active" : ""}" data-action="exam-level" data-level="${l}">${ctx.content().exams[l].name}</button>`).join("")}</div><div class="exam-four-skills">${[
      ["listening", "🎧", "Nghe", "Nghe và bấm chọn tranh"],
      ["speaking", "🎙", "Nói", "Nghe mẫu, ghi âm và luyện 4 Part"],
      ["reading", "📖", "Đọc", "Chọn từ, kéo thả và điền đáp án"],
      ["writing", "✎", "Viết", "Ghép mẫu, tự viết và nhận góp ý"],
    ]
      .map(
        ([id, icon, title, sub]) =>
          `<a class="exam-skill-card ${id}" href="${id === "listening" ? "#listening/" + levelChoice + "~1~" + paperChoice : id === "speaking" ? "#coach/" + levelChoice + "~speaking~" + paperChoice : "#reading/" + levelChoice + "~" + paperChoice + (id === "writing" ? "~writing" : "")}"><span>${icon}</span><h3>${title}</h3><p>${sub}</p><b>${ctx.content().exams[levelChoice].name}</b></a>`,
      )
      .join(
        "",
      )}</div></section><section class="exam-map-list"><div class="section-heading"><div><h2>10 bộ luyện Starters của Bông</h2><p>Mỗi bộ: Nghe 20 câu, Đọc & Viết 25 câu. Có câu lặp từ hai bộ Cambridge gốc.</p></div></div><div class="exam-map-grid">${(ctx.maps?.()?.maps || []).map((m) => `<article class="exam-map-card"><span>🌷</span><h3>${e(m.title)}</h3><p>45 câu · đúng nguồn đề và audio từng Part</p><button class="primary" data-action="exam-map-setup" data-map="${m.id}">Chọn bộ này</button></article>`).join("")}</div><p class="small-note">${e(ctx.maps?.()?.notice_vi || "")}</p></section><div class="section-heading"><h2>Đề thi đầy đủ từ sách mẫu</h2><p>Có đồng hồ và điều hướng từng Part.</p></div><section class="lesson-panel skills-entry"><div><h2>🌷 Bốn kỹ năng, học từng bước</h2><p>Chọn Nghe, Nói, Đọc hoặc Viết: có bài tương tác, hướng dẫn tiếng Việt và mẫu theo cấp.</p></div><div class="actions">${["starters", "movers", "flyers"].map((l) => `<a class="secondary" href="#skills/${l}~${paperChoice}">${ctx.content().exams[l].name}</a>`).join("")}</div></section><div class="exam-tiles">${Object.entries(
      ctx.content().examSets?.[paperChoice] || ctx.content().exams,
    )
      .map(
        ([level, c]) =>
          `<article class="exam-card"><span class="level-emblem">${c.emoji}</span><h3>${c.name} <span class="tag">${c.cefr}</span></h3><p>${level === "starters" ? "Những bước đầu làm quen với bài thi." : level === "movers" ? "Thêm một chút thử thách, thêm tự tin." : "Sẵn sàng cho một hành trình mới."}</p><button class="primary" data-action="exam-setup" data-paper="${paperChoice}" data-level="${level}" data-mode="listening">🎧 Luyện Nghe · ${paperChoice === "v1" ? "toàn bài" : tracksFor(level, paperChoice, null).length + " phần"}</button><button class="secondary" data-action="exam-setup" data-paper="${paperChoice}" data-level="${level}" data-mode="reading">✎ Đọc & Viết · ${c.readingMinutes} phút</button><button class="text-button" data-action="exam-setup" data-paper="${paperChoice}" data-level="${level}" data-mode="speaking">Tranh luyện Nói cùng mẹ</button><a class="secondary" href="#coach/${level}~writing~${paperChoice}">Luyện viết với AI</a><a class="secondary" href="#coach/${level}~speaking~${paperChoice}">Ghi âm & góp ý AI</a><a class="secondary" href="#coach/${level}~speaking~${paperChoice}~personal">Part 4 · hỏi–đáp & xem điểm</a><div class="small-note">Được nghỉ khi cần. Không quy đổi điểm luyện sang khiên Cambridge.</div></article>`,
      )
      .join(
        "",
      )}</div><section class="lesson-panel"><h3>Viết và nói cùng AI</h3><p class="translation">Luyện viết theo tranh, ghi âm câu trả lời và nhận góp ý khi mẹ kết nối khóa API. Bài làm vẫn lưu được khi chưa kết nối.</p><div class="actions"><a class="secondary" href="#coach/movers~writing~${paperChoice}">✎ Luyện viết & góp ý AI</a><a class="secondary" href="#coach/movers~speaking~${paperChoice}">🎙 Đề nói & góp ý AI</a></div></section><section class="lesson-panel"><h3>Mẹ giúp Bông chuẩn bị nhé</h3><p class="translation">Chọn một góc yên tĩnh. Kiểm tra loa hoặc tai nghe. Các câu nối tên, chọn tranh, tô màu, điền từ và câu trả lời đóng được chấm tự động. Câu viết mở cần mẹ hoặc AI góp ý.</p><p class="translation">Con chọn tên rồi người để nối; chọn màu rồi bấm đồ vật để tô. Nếu muốn làm trên giấy, mẹ có thể <a href="assets/cambridge-sample-volume${paperChoice === "v1" ? 1 : 2}.pdf" target="_blank" rel="noopener">mở sách đề gốc để in</a>.</p></section>`;
  }
  function setup(level, mode, paper = paperChoice, mapId = null) {
    if (
      !ctx.content().exams[level] ||
      !["listening", "reading", "speaking"].includes(mode)
    )
      return;
    const c = config(level, paper, mapId),
      d = ctx.getDraft();
    ctx.modal(
      `<h2 class="modal-title">${c.name} · ${c.paperLabel || "Volume 2"} · ${mode === "listening" ? "Luyện Nghe" : mode === "reading" ? "Đọc & Viết" : "Luyện Nói"}</h2><p class="modal-copy">${mode === "listening" ? "Con nghe audio chính thức theo đúng thứ tự. Mỗi phần có thể đã có lượt nghe lại trong bản gốc. Đồng hồ của phòng luyện dựa theo tổng thời lượng audio, có thêm 30 giây xem lại." : mode === "reading" ? `Con có ${c.readingMinutes} phút. Chỉ điền câu trả lời của mình, không cần chép lại ví dụ.` : "Mẹ đóng vai người hỏi, dùng tranh gốc và hướng dẫn trong sách. Bông có thể nói trực tiếp với mẹ. Phần nói không chấm tự động."}</p>${d && !d.finished ? '<div class="banner">Bắt đầu bài mới sẽ thay bản nháp đang làm. Mẹ có thể đóng cửa sổ này và bấm “Tiếp tục bài đang làm” để giữ bài cũ.</div>' : ""}${mode === "listening" ? `<audio id="exam-check-audio" controls preload="auto" src="${tracksFor(level, paper, mapId)[0].src}" style="width:100%"></audio><p id="exam-check-status" class="audio-status" role="status">Đang kiểm tra file nghe đầu tiên…</p><label style="display:block;font-size:.9rem;margin:15px 0"><input type="checkbox" id="exam-heard" disabled> Mẹ và Bông đã nghe rõ âm thanh.</label>` : ""}${mode !== "speaking" ? '<label class="exam-mode-select">Bông chọn cách làm<select id="exam-mode"><option value="practice">Luyện tập · được tạm nghỉ và nghe lại</option><option value="exam">Thi mô phỏng · có giờ, không phát lại audio</option></select></label><p class="small-note">Trong chế độ thi, đồng hồ tiếp tục chạy khi rời trang và tự nộp khi hết giờ. Nếu file nghe bị lỗi, bài được tạm nghỉ để khắc phục.</p>' : ""}<div class="actions"><button class="primary" id="exam-start-button" data-action="exam-start" data-paper="${paper}" data-level="${level}" data-mode="${mode}" data-map="${e(mapId || "")}" ${mode === "listening" ? "disabled" : ""}>${mode === "speaking" ? "Mở tranh luyện nói" : "Bắt đầu thật nhẹ nhàng"}</button><button class="secondary" data-action="close">Để lát nữa nhé</button></div>`,
    );
    if (mode === "listening") {
      const a = $("#exam-check-audio");
      a.oncanplay = () => {
        const s = $("#exam-check-status");
        if (s) {
          s.textContent =
            "✓ Đã tải file nghe. Bấm phát để kiểm tra tiếng trước khi bắt đầu.";
          s.className = "audio-status good";
        }
      };
      a.onplaying = () => {
        if ($("#exam-heard")) $("#exam-heard").disabled = false;
      };
      a.onerror = () => {
        if ($("#exam-check-status")) {
          $("#exam-check-status").textContent =
            "File chưa tải được. Mẹ kiểm tra mạng rồi mở lại nhé.";
          $("#exam-check-status").className = "audio-status error";
        }
      };
      $("#exam-heard").onchange = (x) =>
        ($("#exam-start-button").disabled = !x.target.checked);
    }
  }
  function start(
    level,
    mode,
    paper = "v2",
    strict = false,
    mapId = null,
    stage = null,
  ) {
    leave();
    const seconds =
      mode === "listening"
        ? Math.ceil(
            tracksFor(level, paper, mapId).reduce((a, t) => a + t.duration, 0),
          ) + 30
        : mode === "reading"
          ? ctx.content().exams[level].readingMinutes * 60
          : 0;
    session = {
      version: 1,
      navigationVersion: 1,
      strict: !!strict,
      mapId,
      mapStages: stage || {},
      checkedParts: {},
      audioHeard: {},
      audioPositions: {},
      level,
      mode,
      paperId: paper,
      pageIndex: 0,
      answers: {},
      strokes: {},
      track: 0,
      audioTime: 0,
      remaining: seconds,
      paused: false,
      deadline: Date.now() + seconds * 1000,
      finished: false,
    };
    expired = false;
    persist();
    $("#modal").close();
    if (location.hash === "#exam-run") render();
    else location.hash = "exam-run";
  }
  function referencePages() {
    return (
      config().partPages?.[session.mode]?.[String(session.focusPart)] || []
    ).filter((p) => p !== pages()[session.pageIndex]);
  }
  function fieldsFor(page) {
    const meta = pageMeta(page),
      base =
        ctx.fields?.()?.[meta.info.paper]?.[session.level]?.[session.mode]?.[
          String(meta.info.page)
        ] || [];
    return [
      ...base,
      ...(meta.colours?.targets || [])
        .filter((t) => t.kind === "text")
        .map((t) => ({ key: t.key, kind: "text", ...t.rect })),
    ];
  }
  const roomInteractions = [];
  const paperInteraction = {
    leave() {
      for (const item of roomInteractions) item.leave();
      roomInteractions.length = 0;
    },
    draw() {
      for (const item of roomInteractions) item.draw();
    },
  };
  function roomPartFor(p) {
    return (
      Number(
        Object.entries(config().partPages?.[session.mode] || {}).find(
          ([, ps]) => ps.includes(p),
        )?.[0],
      ) || 1
    );
  }
  function roomView() {
    return ["test", "part", "page", "split"].includes(session.paperView)
      ? session.paperView
      : session.practiceHub
        ? "part"
        : "test";
  }
  function roomPageHTML(p, i) {
    const info = sourcePage(p, session.paperId || "v2"),
      primary = i === session.pageIndex,
      part = roomPartFor(p);
    return `<article class="room-sheet" data-room-sheet="${i}" data-room-part="${part}" aria-label="Part ${part}, trang ${info.page}"><header class="room-sheet-label"><b>Part ${part}</b><span>Trang ${i + 1}/${pages().length}</span><button class="text-button" data-action="exam-page-focus" data-index="${i}">Xem riêng trang này</button></header><div class="room-page-palette" ${pageMeta(p).colours ? 'id="exam-colour-palette"' : ""} data-room-palette="${i}"></div><div class="paper-stage" ${primary ? 'id="paper-stage"' : ""}><img ${primary ? 'id="exam-page-image"' : ""} data-room-image="${i}" ${primary ? 'fetchpriority="high"' : 'loading="lazy"'} src="${pageSrc(p)}" alt="${config().name} ${session.mode} · trang PDF ${info.page}">${inlineFieldsHTML(fieldsFor(p), session.answers, e, !!session.paused)}<div class="paper-behaviour" ${primary ? 'id="paper-behaviour"' : ""} data-room-behaviour="${i}"></div></div></article>`;
  }
  function roomHelp() {
    const group = groups().find((g) => g.part === session.focusPart);
    return `<h3>🌷 Bông làm như thế nào?</h3><p>${session.mode === "speaking" ? "Mẹ và Bông quan sát tranh rồi trò chuyện." : session.mode === "reading" ? "Con đọc ví dụ, nhìn tranh và chọn hoặc gõ ngay trên đề." : "Con nghe audio của đúng Part, nhìn ví dụ rồi trả lời ngay trên tranh hoặc trong ô của đề."}</p><p>${e(group?.note || "Chọn một tên rồi chấm trên người để nối. Chọn màu rồi bấm đồ vật để tô. Con được đổi đáp án trước khi nộp.")}</p><p>Bấm tên Part để đến phần đó. “Trọn đề” hiện tất cả trang, “Hai khung” đặt đề ở bên trái và câu trả lời ở bên phải, cuộn riêng từng bên; A− / A+ đổi độ phóng đại. “Theo Part” giữ các trang của Part đang chọn, “Một trang” giữ một trang ở độ rộng dễ đọc. “Đề lớn” thu gọn thanh điều khiển. Trên điện thoại, con có thể vuốt ngang để xem đề rõ hơn.</p>${session.mode === "speaking" ? `<a class="primary" href="#coach/${session.level}~speaking~${session.paperId || "v2"}">Mở bài Nói có mẫu và tương tác</a>` : ""}`;
  }
  function roomHelpContent() {
    return (
      roomHelp() +
      (session.mode === "listening" && !session.strict
        ? chapterScriptHTML()
        : "") +
      (session.practiceHub
        ? `<a class="secondary" href="#listening-script/${session.level}~${session.focusPart}~${session.paperId || "v2"}">Lời thoại & bài điền từ bổ sung</a>`
        : "")
    );
  }
  function render() {
    paperInteraction.leave();
    roomObserver?.disconnect();
    clearInterval(timer);
    stopExamAudio();
    if (!session && !load()) {
      location.hash = "exam";
      return;
    }
    if (session.finished) {
      location.hash = session.readingHub
        ? "reading-result"
        : session.practiceHub
          ? "listening-result"
          : "exam-result";
      renderResult();
      return;
    }
    if (session.roomLayoutVersion !== 2) {
      if (session.paperView === "page")
        session.paperView = session.practiceHub ? "part" : "test";
      session.focusDesk = session.mode === "listening";
      session.roomLayoutVersion = 2;
    }
    const c = config(),
      mode = session.mode;
    session.pageIndex = Math.max(
      0,
      Math.min(session.pageIndex, pages().length - 1),
    );
    const p = pages()[session.pageIndex];
    session.focusPart = roomPartFor(p);
    if (
      mode === "listening" &&
      !session.strict &&
      (session.paperId || "v2") === "v2" &&
      session.track !== session.focusPart - 1
    ) {
      session.track = session.focusPart - 1;
      session.audioTime = 0;
    }
    document.body?.classList.add("exam-room-active");
    $("#main").innerHTML =
      `<section id="exam-room" class="exam-room ${session.focusDesk ? "room-focused" : ""} ${session.practiceHub ? "listening-room" : "virtual-exam-room"} ${mode === "reading" ? "complete-reading-room" : ""}" data-view="${roomView()}" aria-label="${session.practiceHub ? "Phòng luyện nghe" : "Phòng thi"} ${c.name}"><header class="room-chrome"><div class="room-topline"><a class="room-back" href="${session.readingHub ? "#skills/" + session.level + "~" + (session.paperId || "v2") : session.practiceHub ? "#listen/" + session.level : "#exam"}">Đóng bài</a>${islandLink()}<div class="room-title"><h1>🌼 ${c.name} · ${mode === "listening" ? "Nghe" : mode === "reading" ? "Đọc & Viết" : "Nói"}</h1><span>${session.strict ? "Thi mô phỏng" : session.practiceHub ? "Góc luyện nghe" : "Luyện tập"} · ${e(c.paperLabel || "Volume 2")}</span></div><div class="room-timer">${mode === "speaking" ? "<b>Cùng mẹ trò chuyện</b>" : `<b id="exam-timer">${remainingLabel(time())}</b><span id="timer-state">${session.paused ? "Đang nghỉ" : session.strict ? "Đang thi · tự nộp khi hết giờ" : "Thời gian tham khảo"}</span>`}</div><div class="room-top-actions">${mode !== "speaking" && !session.strict ? `<button class="secondary" data-action="exam-pause">${session.paused ? "Tiếp tục" : "Tạm nghỉ"}</button>` : ""}<button class="secondary" data-action="exam-fullscreen">Toàn màn hình</button><button class="primary" data-action="exam-finish">Nộp bài</button></div></div><div class="room-navigation">${partNav()}<div class="room-view-controls" aria-label="Cách xem đề">${[
        ["test", "Trọn đề"],
        ["part", "Theo Part"],
        ["split", "Hai khung"],
        ["page", "Một trang"],
      ]
        .map(
          ([id, label]) =>
            `<button data-action="exam-view" data-view="${id}" aria-pressed="${roomView() === id}">${label}</button>`,
        )
        .join(
          "",
        )}<button data-action="exam-focus" aria-pressed="${!!session.focusDesk}">${session.focusDesk ? "Hiện thêm điều khiển" : "Đề lớn"}</button><button data-action="exam-scale-down" aria-label="Thu nhỏ đề và chữ">A−</button><output id="room-scale">100%</output><button data-action="exam-scale-up" aria-label="Phóng to đề và chữ">A+</button><button data-action="exam-zoom">${session.zoom ? "Thu nhỏ" : "Phóng to"}</button><button data-action="exam-help" aria-expanded="false">Cách làm</button></div></div>${mode === "listening" ? audioHTML() : ""}<div class="room-question-strip"><p id="room-part-instruction"></p><nav id="room-question-nav" aria-label="Đến câu trả lời"></nav><b id="room-answer-progress"></b></div></header><div class="room-workspace">${readingOutline()}<div class="room-reader ${session.zoom ? "room-zoomed" : ""}" id="exam-reader" tabindex="0" aria-label="Toàn bộ các trang đề, con chọn đáp án ngay trên trang">${pages().map(roomPageHTML).join("")}</div><aside class="room-answer-dock" id="room-answer-dock" hidden aria-label="Khung câu hỏi và trả lời"></aside><aside class="room-drawer" id="exam-room-help" ${session.showHelp ? "" : "hidden"}><button class="secondary" data-action="exam-help-close">Đóng hướng dẫn</button><div id="room-help-content" class="room-help-content" data-part="${session.focusPart}">${roomHelpContent()}</div></aside></div><footer class="room-bottom"><div class="room-page-controls"><button data-action="paper-prev" ${session.pageIndex === 0 ? "disabled" : ""}>Trang trước</button><span id="room-page-count">Trang ${session.pageIndex + 1}/${pages().length}</span><button data-action="paper-next" ${session.pageIndex === pages().length - 1 ? "disabled" : ""}>Trang sau</button></div><p id="exam-interaction-status" role="status">Bông bấm chọn, nối hoặc gõ ngay trên đề. Bài làm được tự lưu.</p>${!session.strict && mode !== "speaking" ? '<button class="secondary" data-action="exam-check-part">Chấm Part đang luyện</button>' : ""}</footer></section>`;
    bindInputs();
    pages().forEach((p, i) => {
      const meta = pageMeta(p);
      if (!meta.matching && !meta.colours) return;
      const part = roomPartFor(p),
        interaction = createPaperInteractions({
          escapeHTML: e,
          answers: () => session.answers,
          answer: (key, value) => {
            setAnswer(key, value);
            persist();
          },
          disabled: () => session.paused || session.finished,
          review: () => session.checkedParts?.[part],
          status: (message) => {
            if ($("#exam-interaction-status"))
              $("#exam-interaction-status").textContent = message;
          },
        });
      interaction.render(
        $(`[data-room-behaviour="${i}"]`),
        meta.matching,
        meta.colours,
      );
      const palette = $(`[data-room-palette="${i}"]`);
      palette.innerHTML = interaction.toolbar();
      interaction.bindToolbar(palette);
      roomInteractions.push(interaction);
    });
    if (mode === "listening") bindAudio();
    const reader = $("#exam-reader");
    const selectSheet = (event) => {
      if (roomView() !== "test" || (mode === "listening" && !session.strict))
        return;
      const sheet = event.target.closest("[data-room-sheet]");
      if (sheet && Number(sheet.dataset.roomSheet) !== session.pageIndex) {
        session.pageIndex = Number(sheet.dataset.roomSheet);
        session.focusPart = Number(sheet.dataset.roomPart);
        persist();
        refreshRoom();
      }
    };
    reader.onpointerdown = selectSheet;
    reader.onfocusin = selectSheet;
    refreshRoom(true);
    if (typeof ResizeObserver !== "undefined") {
      roomObserver = new ResizeObserver(() => fitRoomPage());
      roomObserver.observe($("#exam-reader"));
    }
    for (const image of document.querySelectorAll("[data-room-image]"))
      image.onload = () => fitRoomPage();
    if (mode !== "speaking") {
      timer = setInterval(tick, 1000);
      tick();
    }
  }
  function fitRoomPage() {
    if (!$("#exam-room")) return;
    for (const sheet of document.querySelectorAll("[data-room-sheet]"))
      sheet.style.width = "";
  }
  function refreshRoom(scroll = false) {
    if (!$("#exam-room")) return;
    updateRoomProgress();
    $("#exam-room").dataset.view = roomView();
    $("#exam-room").classList.toggle("room-focused", !!session.focusDesk);
    const focus = $('[data-action="exam-focus"]');
    if (focus) {
      focus.textContent = session.focusDesk ? "Hiện thêm điều khiển" : "Đề lớn";
      focus.setAttribute("aria-pressed", String(!!session.focusDesk));
    }
    $("#exam-reader").classList.toggle("room-zoomed", !!session.zoom);
    for (const sheet of document.querySelectorAll("[data-room-sheet]")) {
      const index = Number(sheet.dataset.roomSheet);
      sheet.hidden =
        roomView() === "page"
          ? index !== session.pageIndex
          : ["part", "split"].includes(roomView())
            ? Number(sheet.dataset.roomPart) !== session.focusPart
            : false;
    }
    $("#exam-reader").classList.toggle(
      "room-spread",
      roomView() === "part" &&
        [...document.querySelectorAll("[data-room-sheet]")].filter(
          (s) => !s.hidden,
        ).length > 1,
    );
    for (const b of document.querySelectorAll('[data-action="exam-view"]'))
      b.setAttribute("aria-pressed", String(b.dataset.view === roomView()));
    for (const b of document.querySelectorAll('[data-action="exam-part"]')) {
      b.classList.toggle(
        "active",
        Number(b.dataset.part) === session.focusPart,
      );
      if (Number(b.dataset.part) === session.focusPart)
        b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    }
    $("#exam-page-image")?.removeAttribute("id");
    $("#paper-stage")?.removeAttribute("id");
    $("#paper-behaviour")?.removeAttribute("id");
    const image = $(`[data-room-image="${session.pageIndex}"]`);
    if (image) {
      image.id = "exam-page-image";
      image.parentElement.id = "paper-stage";
      image.parentElement.querySelector("[data-room-behaviour]").id =
        "paper-behaviour";
    }
    if ($("#room-page-count"))
      $("#room-page-count").textContent =
        `Trang ${session.pageIndex + 1}/${pages().length}`;
    const previous = $('[data-action="paper-prev"]'),
      next = $('[data-action="paper-next"]');
    if (previous) previous.disabled = session.pageIndex === 0;
    if (next) next.disabled = session.pageIndex === pages().length - 1;
    const help = $("#room-help-content");
    if (help && Number(help.dataset.part) !== session.focusPart) {
      help.innerHTML = roomHelpContent();
      help.dataset.part = session.focusPart;
    }
    for (const b of document.querySelectorAll(
      '[data-action="exam-help"],[data-action="exam-script"]',
    ))
      b.setAttribute("aria-expanded", String(!!session.showHelp));
    const mark = $('[data-action="exam-check-part"]');
    if (mark) mark.textContent = `Chấm Part ${session.focusPart}`;
    const zoom = $('[data-action="exam-zoom"]');
    if (zoom) zoom.textContent = session.zoom ? "Thu nhỏ" : "Phóng to";
    const split = roomView() === "split";
    $("#exam-room").classList.toggle("room-dual", split);
    const dock = $("#room-answer-dock");
    dock.hidden = !split;
    const dockKey = `${session.paperId}/${session.level}/${session.mode}/${session.focusPart}`;
    if (split && dock.dataset.partKey !== dockKey) {
      dock.dataset.partKey = dockKey;
      dock.innerHTML = examAnswerPane({
        paper: partSource(session.mode, session.focusPart),
        level: session.level,
        mode: session.mode,
        part: session.focusPart,
        pages: config().partPages[session.mode][session.focusPart] || [],
        source: (n) =>
          pageSrc(
            (config().partPages[session.mode][session.focusPart] || []).find(
              (p) => sourcePage(p, session.paperId || "v2").page === n,
            ) || n,
          ),
        fields: fieldsFor,
        answers: session.answers,
        escapeHTML: e,
        disabled: !!session.paused,
      });
      bindInputs();
      dock.scrollTop = 0;
    }
    const scale = Math.max(75, Math.min(175, session.paperScale || 100));
    $("#exam-room").style.setProperty("--paper-scale", scale / 100);
    $("#room-scale").textContent = scale + "%";
    fitRoomPage();
    if (scroll)
      $(`[data-room-sheet="${session.pageIndex}"]`)?.scrollIntoView?.({
        block: "start",
        behavior: "smooth",
      });
  }
  function updateRoomProgress() {
    if (!$("#room-question-nav")) return;
    const gg = groups(),
      group = gg.find((g) => g.part === session.focusPart),
      all = gg.flatMap((g) => g.answers.map((_, i) => `${g.part}-${i}`)),
      filled = (key) => !!String(session.answers[key] || "").trim();
    $("#room-answer-progress").textContent =
      `Đã làm ${all.filter(filled).length}/${all.length}`;
    $("#room-question-nav").innerHTML = (group?.answers || [])
      .map(
        (_, i) =>
          `<button data-action="exam-question" data-part="${group.part}" data-question="${i}" class="${filled(`${group.part}-${i}`) ? "answered" : ""}" aria-label="Part ${group.part}, câu ${i + 1}${filled(`${group.part}-${i}`) ? ", đã trả lời" : ""}">${i + 1}${filled(`${group.part}-${i}`) ? '<span aria-hidden="true">✓</span>' : ""}</button>`,
      )
      .join("");
    const instructions =
      session.mode === "speaking"
        ? "Quan sát tranh và trò chuyện cùng mẹ."
        : group?.interaction === "matching"
          ? "Chọn tên, rồi chọn đúng người trong tranh để nối."
          : group?.interaction === "colouring"
            ? "Chọn màu ở bảng màu, rồi bấm đồ vật trong tranh."
            : session.mode === "listening"
              ? "Bấm phát ở trên, rồi chọn hoặc gõ ngay trong đề."
              : "Đọc ví dụ, rồi chọn hoặc gõ ngay trong đề.";
    $("#room-part-instruction").textContent =
      `Part ${session.focusPart} · ${instructions}`;
  }
  function goQuestion(part, index) {
    const key = `${part}-${index}`;
    if (roomView() === "split" && part === session.focusPart) {
      const card = $(`[data-dock-question="${key}"]`);
      if (card) {
        card.scrollIntoView?.({ block: "nearest" });
        card.querySelector("input,textarea,button")?.focus();
        return;
      }
    }
    if (!groups().find((g) => g.part === part)?.answers[index]) return;
    const targetIndex = pages().findIndex(
      (p) =>
        fieldsFor(p).some((f) => f.key === key) ||
        pageMeta(p).matching?.names.some((n) => n.key === key) ||
        pageMeta(p).colours?.targets.some((t) => t.key === key),
    );
    if (targetIndex < 0) return;
    goToRoomPage(targetIndex);
    const sheet = $(`[data-room-sheet="${targetIndex}"]`),
      field = sheet?.querySelector(
        `[data-answer="${key}"],[data-key="${key}"]`,
      );
    field?.focus();
    if (!field) {
      const name = pageMeta(pages()[targetIndex]).matching?.names.find(
        (n) => n.key === key,
      );
      if (name) sheet?.querySelector(`[data-name-id="${name.id}"]`)?.focus();
    }
  }
  function goToRoomPage(index) {
    if (!Number.isInteger(index) || index < 0 || index >= pages().length)
      return;
    const part = roomPartFor(pages()[index]);
    if (part !== session.focusPart) {
      if (wantsExamSplit(session.mode, part)) session.paperView = "split";
      else if (session.paperView === "split") session.paperView = "part";
    }
    if (
      session.mode === "listening" &&
      !session.strict &&
      part !== session.focusPart
    ) {
      goPart(part);
      session.pageIndex = index;
      persist();
      refreshRoom(true);
      return;
    }
    session.pageIndex = index;
    session.focusPart = part;
    persist();
    refreshRoom(true);
  }
  function toggleRoomHelp(open) {
    const drawer = $("#exam-room-help");
    if (!drawer) return;
    drawer.hidden = open === undefined ? !drawer.hidden : !open;
    session.showHelp = !drawer.hidden;
    persist();
    for (const b of document.querySelectorAll(
      '[data-action="exam-help"],[data-action="exam-script"]',
    ))
      b.setAttribute("aria-expanded", String(!drawer.hidden));
  }
  function exitRoomFullscreen() {
    if (ownsFullscreen) {
      ownsFullscreen = false;
      if (document.fullscreenElement)
        document.exitFullscreen?.().catch(() => {});
    }
  }
  async function fullscreen() {
    if (!$("#exam-room")) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        ownsFullscreen = false;
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        ownsFullscreen = true;
      } else
        ctx.toast(
          "Khung đề đã mở rộng hết cửa sổ. Mẹ có thể dùng nút toàn màn hình của trình duyệt.",
        );
    } catch {
      ctx.toast(
        "Khung đề vẫn mở rộng hết cửa sổ; mẹ có thể dùng toàn màn hình của trình duyệt.",
      );
    }
  }

  function chapterPart() {
    const part = session.focusPart || session.track + 1,
      paper = partSource("listening", part);
    return ctx.sections?.()?.[paper]?.[session.level]?.parts?.[String(part)];
  }
  function audioSpec() {
    const full = tracksFor()[session.track];
    if (session.strict) return { ...full, kind: "test" };
    const p = chapterPart(),
      section = p?.sections?.find((s) => s.id === session.clipId);
    return section
      ? { ...section, kind: "section" }
      : p
        ? { src: p.src, duration: p.duration, kind: "part" }
        : { ...full, kind: "test" };
  }
  function audioHTML() {
    const tracks = tracksFor();
    session.track = Math.max(0, Math.min(session.track, tracks.length - 1));
    const played = !!session.audioHeard?.[session.track],
      spec = audioSpec(),
      chapter = chapterPart();
    return `<section class="room-audio exam-audio-dock" aria-label="Audio ở đầu đề"><b>🎧 ${session.strict ? (tracks[session.track].fullTest ? "Nghe toàn bài" : "Audio Part " + (session.track + 1)) : "Audio Part " + session.focusPart}</b><audio id="exam-audio" ${session.strict ? "" : "controls"} preload="auto" src="${spec.src}"></audio><div class="room-audio-buttons">${session.strict ? `<button class="primary" data-action="exam-audio-play" ${played ? "disabled" : ""}>${played ? "Đã nghe xong" : "Phát / tiếp tục nghe"}</button>` : '<button class="secondary" data-action="exam-audio-replay">Phát lại</button>'}</div>${
      !session.strict
        ? `<label class="room-part-picker"><span>Part</span><select id="exam-audio-part" aria-label="Chọn Part nghe">${Object.keys(
            config().partPages.listening,
          )
            .map(
              (p) =>
                `<option value="${Number(p) - 1}" ${Number(p) === session.focusPart ? "selected" : ""}>${p}</option>`,
            )
            .join("")}</select></label>`
        : ""
    }${!session.strict && chapter ? `<label class="room-chapter-picker"><span>Đoạn nghe</span><select id="exam-audio-section"><option value="whole" ${!session.clipId || session.clipId === "whole" ? "selected" : ""}>Cả Part</option>${chapter.sections.map((s) => `<option value="${s.id}" ${session.clipId === s.id ? "selected" : ""}>${e(s.label)}</option>`).join("")}</select></label><button class="secondary" data-action="exam-audio-next">Đoạn tiếp</button><button class="secondary" data-action="exam-script" aria-expanded="false">Lời thoại</button>` : ""}<p id="exam-audio-status" class="audio-status" role="status">Đang tải file nghe…</p><button class="secondary" data-action="exam-audio-retry" hidden>Thử tải lại audio</button></section>`;
  }
  function chapterScriptHTML() {
    if (session.strict) return "";
    const spec = audioSpec(),
      chapter = chapterPart();
    if (!spec.messages && chapter)
      spec.messages = chapter.sections.flatMap((s) => s.messages);
    if (!spec.messages) return "";
    spec.label ??= "Part " + session.focusPart;
    return `<details class="chapter-script"><summary>🌷 Xem lời thoại · ${e(spec.label)}</summary><p class="translation">Con nghe trước rồi mở chữ để hiểu thêm. Đây là lời thoại của đoạn đang chọn.</p><div class="script-dialogue">${spec.messages.map((m) => `<article class="script-turn ${m.speaker === "R" ? "narrator" : m.speaker.startsWith("M") ? "speaker-right" : "speaker-left"}"><span class="speaker-avatar" aria-hidden="true">${m.speaker === "R" ? "✦" : "🌼"}</span><div><div class="speaker-name">${m.speaker === "R" ? "Hướng dẫn" : m.speaker.endsWith("ch") ? "Bạn nhỏ" : "Người nói"}</div><p lang="en">${e(m.text)}</p></div></article>`).join("")}</div></details>`;
  }
  function bindAudio() {
    audio = $("#exam-audio");
    recordedTrack = session.track;
    const spec = audioSpec();
    audio.onloadedmetadata = () => {
      audio.currentTime = Math.min(
        session.strict
          ? (session.audioPositions?.[session.track] ?? session.audioTime ?? 0)
          : session.audioTime || 0,
        audio.duration,
      );
      const status = $("#exam-audio-status");
      if (status) {
        status.textContent = "✓ File nghe đã sẵn sàng. Bông bấm phát nhé.";
        status.className = "audio-status good";
      }
    };
    audio.onplaying = () => {
      if (session.paused) {
        audio.pause();
        ctx.toast("Bông bấm Tiếp tục để ra khỏi giờ nghỉ nhé.");
        return;
      }
      $("#exam-audio-status").textContent =
        "♬ Đang nghe " + (spec.label || "Part " + session.focusPart);
    };
    audio.onerror = () => {
      pause(true);
      const retry = $('[data-action="exam-audio-retry"]');
      if (retry) retry.hidden = false;
      const node = $("#exam-audio-status");
      if (node) {
        node.textContent =
          "File chưa tải được. Bài đã tạm nghỉ để mẹ kiểm tra mạng.";
        node.className = "audio-status error";
      }
    };
    audio.onended = () => {
      if (!session.strict) {
        $("#exam-audio-status").textContent =
          "✓ Đã nghe xong. Bông chọn đáp án hoặc bấm Đoạn tiếp theo nhé.";
        return;
      }
      session.audioHeard ??= {};
      session.audioHeard[session.track] = true;
      session.audioPositions ??= {};
      session.audioPositions[session.track] = audio.duration;
      if (session.track + 1 < tracksFor().length) {
        session.track++;
        session.audioTime = 0;
        session.pageIndex = Math.max(
          0,
          pages().indexOf(partPage(session.track + 1)),
        );
        persist();
        render();
        ctx.toast("Đã xong phần trước. Bông bấm phát phần kế tiếp nhé.");
      } else {
        $("#exam-audio-status").textContent =
          "✓ Đã nghe xong phần cuối. Bông xem lại và nộp bài.";
        if ($('[data-action="exam-audio-play"]'))
          $('[data-action="exam-audio-play"]').disabled = true;
        persist();
      }
    };
    audio.ontimeupdate = () => {
      if (Math.floor(audio.currentTime) % 8 === 0) {
        session.audioTime = audio.currentTime;
        persist();
      }
    };
    if ($("#exam-audio-part"))
      $("#exam-audio-part").onchange = (event) => {
        stopExamAudio(false);
        session.clipId = "whole";
        session.audioTime = 0;
        goPart(Number(event.target.value) + 1);
      };
    if ($("#exam-audio-section"))
      $("#exam-audio-section").onchange = (event) => {
        stopExamAudio(false);
        session.clipId = event.target.value;
        session.audioTime = 0;
        persist();
        render();
      };
  }
  function openPractice(arg) {
    const [rawLevel, rawPart, rawPaper] = String(arg || "").split("~"),
      level = ctx.content().exams[rawLevel] ? rawLevel : "starters",
      paper = rawPaper === "v1" ? "v1" : "v2",
      part = Number(rawPart) || 1;
    leave();
    const saved = ctx.getDraft();
    if (
      saved &&
      !saved.finished &&
      saved.level === level &&
      (saved.paperId || "v2") === paper &&
      saved.practiceHub
    ) {
      session = { ...saved, strict: false };
    } else {
      const seconds =
        Math.ceil(
          (paper === "v1" ? ctx.manifest().v1 : ctx.manifest())[level].reduce(
            (n, t) => n + t.duration,
            0,
          ),
        ) + 30;
      session = {
        version: 1,
        navigationVersion: 1,
        level,
        mode: "listening",
        paperId: paper,
        strict: false,
        practiceHub: true,
        mapId: null,
        answers: {},
        strokes: {},
        track: 0,
        audioTime: 0,
        audioPositions: {},
        audioHeard: {},
        checkedParts: {},
        pageIndex: 0,
        remaining: seconds,
        paused: false,
        deadline: Date.now() + seconds * 1000,
        finished: false,
      };
    }
    session.focusPart = part;
    session.paperView = wantsExamSplit("listening", part) ? "split" : "part";
    session.pageIndex = Math.max(0, pages().indexOf(partPage(part)));
    session.track = paper === "v2" ? part - 1 : 0;
    session.clipId = chapterPart()?.sections?.[0]?.id || "whole";
    session.audioTime = 0;
    session.paused = false;
    session.deadline = Date.now() + session.remaining * 1000;
    persist();
    render();
  }
  function openReading(arg, reset = false) {
    const [rawLevel, rawPaper, focus] = String(arg || "").split("~"),
      level = ctx.content().exams[rawLevel] ? rawLevel : "starters",
      paper = rawPaper === "v1" ? "v1" : "v2";
    leave();
    const saved = ctx.getDraft();
    if (
      !reset &&
      saved?.readingHub &&
      saved.level === level &&
      (saved.paperId || "v2") === paper
    )
      session = { ...saved };
    else {
      const seconds = ctx.content().exams[level].readingMinutes * 60;
      session = {
        version: 1,
        navigationVersion: 1,
        roomLayoutVersion: 2,
        level,
        mode: "reading",
        paperId: paper,
        strict: false,
        readingHub: true,
        practiceHub: false,
        answers: {},
        strokes: {},
        checkedParts: {},
        pageIndex: 0,
        track: 0,
        audioTime: 0,
        remaining: seconds,
        deadline: Date.now() + seconds * 1000,
        finished: false,
      };
    }
    session.paperView = "test";
    session.focusDesk = true;
    session.paused = false;
    session.deadline = Date.now() + session.remaining * 1000;
    if (focus === "writing") {
      const last = groups().at(-1)?.part;
      if (last) {
        session.pageIndex = Math.max(0, pages().indexOf(partPage(last)));
        if (wantsExamSplit("reading", last)) session.paperView = "split";
      }
    }
    persist();
    render();
  }
  function readingOutline() {
    if (session.mode !== "reading") return "";
    return `<aside class="room-outline" aria-label="Tất cả các phần Đọc và Viết"><header><b>ĐỌC & VIẾT ĐẦY ĐỦ</b><span>${groups().length} Parts · ${pages().length} trang đề</span></header>${groups()
      .map(
        (g) =>
          `<div class="outline-part"><button data-action="exam-part" data-part="${g.part}" class="${g.part === session.focusPart ? "active" : ""}"><b>Part ${g.part}</b><span>${g.answers.length} câu${g.manual ? " · tự viết" : ""}</span></button><div>${(config().partPages?.reading?.[g.part] || []).map((p, n) => `<button data-action="exam-outline-page" data-index="${pages().indexOf(p)}" aria-label="Part ${g.part}, trang ${n + 1}">Trang ${n + 1}</button>`).join("")}</div></div>`,
      )
      .join(
        "",
      )}<a class="secondary" href="#coach/${session.level}~writing~${session.paperId || "v2"}">Xưởng viết · hướng dẫn & sửa bài</a></aside>`;
  }
  function setAnswer(key, value) {
    if (session.paused || session.finished) return;
    const [p, i] = key.split("-").map(Number),
      g = groups().find((g) => g.part === p);
    if (!g || !Number.isInteger(i) || i < 0 || i >= g.answers.length) return;
    session.answers[key] = String(value).slice(0, 4000);
    for (const input of document.querySelectorAll(`[data-answer="${key}"]`))
      if (input.value !== session.answers[key])
        input.value = session.answers[key];
    for (const button of document.querySelectorAll(
      `[data-action="exam-choice"][data-key="${key}"]`,
    )) {
      const chosen =
        String(button.dataset.value).toLowerCase() ===
        session.answers[key].toLowerCase();
      button.classList.toggle("selected", chosen);
      button.setAttribute("aria-pressed", String(chosen));
    }
    updateRoomProgress();
    session.checkedParts ??= {};
    session.checkedParts[p] = false;
    const badge = $(`[data-action="exam-part"][data-part="${g.part}"] small`);
    if (!g.manual && badge)
      badge.textContent =
        g.answers.filter((_, n) =>
          String(session.answers[`${g.part}-${n}`] || "").trim(),
        ).length +
        "/" +
        g.answers.length +
        " câu";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 250);
  }
  function bindInputs() {
    document.querySelectorAll("[data-answer]").forEach((input) => {
      input.oninput = () => setAnswer(input.dataset.answer, input.value);
      input.onchange = input.oninput;
    });
    if ($("#pen-colour"))
      $("#pen-colour").oninput = (x) => (pen = x.target.value);
  }
  function tick() {
    if (!session || session.finished || session.mode === "speaking") return;
    const seconds = time();
    if ($("#exam-timer"))
      $("#exam-timer").textContent = remainingLabel(seconds);
    if (seconds <= 0 && session.strict && !session.paused && !expired) {
      expired = true;
      finish(true);
    }
  }
  function pause(force = false) {
    if (!session || session.mode === "speaking") return;
    if (session.strict && !force) return;
    if (!session.paused || force) {
      session.remaining = time();
      session.paused = true;
      if (audio) {
        session.audioTime = audio.currentTime;
        audio.pause();
      }
    } else {
      session.deadline = Date.now() + session.remaining * 1000;
      session.paused = false;
    }
    persist();
    const b = $('[data-action="exam-pause"]');
    if (b) b.textContent = session.paused ? "Tiếp tục" : "Tạm nghỉ";
    document
      .querySelectorAll('[data-answer],[data-action="exam-choice"]')
      .forEach((el) => (el.disabled = !!session.paused));
    if ($("#timer-state"))
      $("#timer-state").textContent = session.paused
        ? "Đang nghỉ"
        : "Đang làm bài";
  }
  // Opened from an island road: offer the way back beside "Đóng bài". Answers are kept the same way.
  function islandLink() {
    let road = "";
    try { road = sessionStorage.getItem("bong-sky-road") || ""; } catch {}
    return /^#island\/[a-z]+(~\d+)?$/.test(road) ? `<a class="room-back room-island" href="${road}">🏝️ Về đảo</a>` : "";
  }
  function leave() {
    exitRoomFullscreen();
    document.body?.classList.remove("exam-room-active");
    roomObserver?.disconnect();
    paperInteraction.leave();
    clearInterval(timer);
    clearTimeout(saveTimer);
    stopExamAudio();
    if (session && !session.finished) {
      if (!session.paused) {
        session.remaining = time();
        if (!session.strict) session.paused = true;
      }
      persist();
    }
  }
  function scoreAnswers() {
    return gradeExam(groups(), session.answers);
  }
  function confirmFinish() {
    if (session.mode === "speaking") {
      finish();
      return;
    }
    const blanks = groups()
      .filter((g) => !g.manual)
      .flatMap((g) =>
        g.answers.map((a, i) => session.answers[`${g.part}-${i}`]),
      )
      .filter((v) => !v?.trim()).length;
    ctx.modal(
      `<h2 class="modal-title">Bông đã sẵn sàng nộp bài?</h2><p class="modal-copy">${blanks ? `Còn ${blanks} câu chấm tự động chưa điền. ` : ""}Sau khi nộp, mình cùng xem điều đã làm được và học thêm điều mới nhé.</p><div class="actions"><button class="primary" data-action="exam-confirm-finish">Nộp bài và xem lại</button><button class="secondary" data-action="close">Con xem thêm một chút</button></div>`,
    );
  }
  function finish(timedOut = false) {
    if (!session || session.finished) return;
    clearInterval(timer);
    stopExamAudio();
    session.remaining = time();
    session.paused = true;
    session.finished = true;
    session.result =
      session.mode === "speaking"
        ? { score: 0, total: 0, items: [] }
        : scoreAnswers();
    session.timedOut = timedOut;
    persist();
    if (
      session.mode !== "speaking" &&
      (!session.mapId || session.mode === "reading")
    )
      ctx.finish({
        mapId: session.mapId,
        level: session.level,
        mode: session.mode,
        paperId: session.paperId || "v2",
        score:
          session.result.score +
          (session.mapStages?.listening?.result?.score || 0),
        total:
          session.result.total +
          (session.mapStages?.listening?.result?.total || 0),
      });
    if ($("#modal").open) $("#modal").close();
    location.hash = session.readingHub
      ? "reading-result"
      : session.practiceHub
        ? "listening-result"
        : "exam-result";
    renderResult();
  }
  function renderResult() {
    exitRoomFullscreen();
    document.body?.classList.remove("exam-room-active");
    roomObserver?.disconnect();
    if (!session && !load()) {
      location.hash = "exam";
      return;
    }
    if (!session.finished) {
      location.hash = session.readingHub
        ? "reading/" + session.level + "~" + (session.paperId || "v2")
        : "exam-run";
      return;
    }
    const c = config(),
      r = session.result,
      previous = session.mapStages?.listening?.result,
      combined = previous
        ? { score: r.score + previous.score, total: r.total + previous.total }
        : r;
    $("#main").innerHTML =
      `<div class="page-title"><div class="eyebrow">CON ĐÃ THỬ, THẾ LÀ ĐÁNG QUÝ RỒI</div><h1>${c.emoji} Một bước tiến của Bông</h1><p>${c.name} · ${session.mode === "listening" ? "Luyện Nghe" : session.mode === "reading" ? "Đọc & Viết" : "Luyện Nói"} · Cambridge Sample Papers ${c.paperLabel || "Volume 2"}</p></div><div class="score-hero"><div style="font-size:2.8rem">🌼</div><h2>${session.mode === "speaking" ? "Cảm ơn Bông đã kể chuyện cùng mẹ!" : "Bông đã hoàn thành lần thử sức này!"}</h2>${session.mode !== "speaking" ? `<div class="score">${combined.score}/${combined.total}</div><p>Câu đúng trong phần chấm tự động.<br>Các phần cần mẹ đối chiếu chưa tính vào điểm này.</p>` : "<p>Mẹ hãy nói với Bông một điều con đã làm tốt nhé.<br>Phần nói không có điểm tự động.</p>"}${session.timedOut ? "<small>Đồng hồ đã kết thúc. Những câu con đã điền được giữ lại.</small>" : ""}<p>Mẹ yêu con, vô điều kiện. ♡</p></div>${
        session.mode !== "speaking"
          ? `<section class="lesson-panel"><h3>Cùng xem lại từng câu</h3>${[...(previous?.items || []).map((i) => ({ ...i, stage: "Nghe" })), ...r.items.map((i) => ({ ...i, stage: session.mode === "listening" ? "Nghe" : "Đọc & Viết" }))].map((i) => `<div class="result-item ${i.correct ? "good" : "retry"}">${i.correct ? "✓" : "🌱"} <b>${i.stage} · Part ${i.part} · Câu ${i.question}</b> · Con điền: ${e(i.given) || "<i>chưa điền</i>"}${!i.correct ? `<br>Đáp án: <b>${e(i.expected)}</b>` : ""}</div>`).join("")}</section><section class="lesson-panel"><h3>Phần còn lại, mẹ xem cùng Bông nhé</h3>${groups()
              .filter((g) => g.manual)
              .map(
                (g) =>
                  `<div class="answer-group"><h4>Part ${g.part}</h4><p class="translation">${e(g.note)}</p>${g.answers.map((a, i) => `<div class="result-item">Câu ${i + 1}: ${session.answers[`${g.part}-${i}`] ? `<b>${e(session.answers[`${g.part}-${i}`])}</b><br>` : ""}<span class="translation">${e(a.join(" / "))}</span></div>`).join("")}</div>`,
              )
              .join(
                "",
              )}<details style="margin-top:20px"><summary>Xem đáp án gốc Cambridge</summary>${(c[session.mode + "Keys"] || [session.mode === "listening" ? c.listeningKey : c.readingKey]).map((key) => `<img class="key-image" src="${pageSrc(key)}" alt="Đáp án gốc ${c.name}">`).join("")}</details>${session.mode === "listening" ? `<details><summary>Đọc lời thoại gốc để ôn lại</summary>${c.transcriptPages.map((p) => `<img loading="lazy" src="${pageSrc(p)}" alt="Lời thoại nghe ${c.name}, trang ${p}">`).join("")}</details>` : ""}</section>`
          : ""
      }<div class="actions">${session.mapId && session.mode === "listening" ? '<button class="primary" data-action="exam-map-reading">Tiếp tục Đọc & Viết · 20 phút</button>' : ""}${session.readingHub ? '<button class="secondary" data-action="exam-reading-restart">Làm lại Đọc & Viết đầy đủ</button>' : ""}<button class="primary" data-action="exam-review">Xem lại bài làm trên đề</button><a class="secondary" href="#coach/${session.level}~${session.mode === "speaking" ? "speaking" : "writing"}~${session.paperId || "v2"}${session.mode === "reading" ? (session.readingHub ? "~full-paper" : "~exam") : ""}">AI góp ý phần Viết / Nói</a><a class="secondary" href="#exam">Về phòng thi nhỏ</a><a class="text-button" href="#learn/${session.level}">Học một chủ đề nhẹ nhàng</a></div>`;
    window.scrollTo(0, 0);
  }
  function review() {
    const snapshots = [
        ...(session.mapStages?.listening
          ? [
              {
                ...session,
                mapStages: {},
                mode: "listening",
                answers: session.mapStages.listening.answers,
              },
            ]
          : []),
        session,
      ],
      original = session;
    ctx.modal(
      `<h2 class="modal-title">Bài làm của Bông</h2><p class="modal-copy">Câu trả lời, đường nối và màu tô trên đề. Các đường nối xanh là đúng; màu hồng nhắc con xem lại.</p><div id="review-pages">${snapshots
        .map((snapshot, stage) => {
          session = snapshot;
          return (
            `<h3>${snapshot.mode === "listening" ? "Nghe" : "Đọc & Viết"}</h3>` +
            pages()
              .map(
                (p, i) =>
                  `<div class="paper-stage review-paper" style="touch-action:auto;margin:20px 0"><img loading="lazy" src="${pageSrc(p)}" alt="Bài làm trên trang ${sourcePage(p, snapshot.paperId).page}">${inlineFieldsHTML(fieldsFor(p), snapshot.answers, e, true)}<div class="paper-behaviour" id="review-behaviour-${stage}-${i}"></div></div>`,
              )
              .join("")
          );
        })
        .join("")}</div>`,
    );
    snapshots.forEach((snapshot, stage) => {
      session = snapshot;
      pages().forEach((p, i) => {
        const meta = pageMeta(p),
          interaction = createPaperInteractions({
            escapeHTML: e,
            answers: () => snapshot.answers,
            disabled: () => true,
            review: () => true,
            status() {},
            answer() {},
          });
        interaction.render(
          $("#review-behaviour-" + stage + "-" + i),
          meta.matching,
          meta.colours,
        );
      });
    });
    session = original;
  }
  function paint(canvas, strokes) {
    const c = canvas.getContext("2d");
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.lineCap = "round";
    c.lineJoin = "round";
    for (const s of strokes) {
      if (!s.points.length) continue;
      c.strokeStyle = s.colour;
      c.fillStyle = s.colour;
      c.lineWidth = canvas.width * 0.004;
      c.beginPath();
      s.points.forEach(([x, y], i) =>
        i
          ? c.lineTo(x * canvas.width, y * canvas.height)
          : c.moveTo(x * canvas.width, y * canvas.height),
      );
      if (s.points.length === 1) {
        const [x, y] = s.points[0];
        c.arc(
          x * canvas.width,
          y * canvas.height,
          c.lineWidth / 2,
          0,
          Math.PI * 2,
        );
        c.fill();
      } else c.stroke();
    }
  }
  function setupCanvas() {
    const canvas = $("#drawing-canvas"),
      img = $("#exam-page-image");
    if (!canvas) return;
    canvas.style.pointerEvents = drawing ? "auto" : "none";
    canvas.setAttribute("aria-hidden", drawing ? "false" : "true");
    const init = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      paint(canvas, session.strokes[pages()[session.pageIndex]] || []);
    };
    img.onload = init;
    if (img.complete) init();
    const point = (event) => {
      const r = canvas.getBoundingClientRect();
      return [
        Math.max(0, Math.min(1, (event.clientX - r.left) / r.width)),
        Math.max(0, Math.min(1, (event.clientY - r.top) / r.height)),
      ];
    };
    canvas.onpointerdown = (event) => {
      if (session.paused && session.mode !== "speaking") {
        ctx.toast("Bông bấm Tiếp tục để viết trên đề nhé.");
        return;
      }
      event.preventDefault();
      canvas.setPointerCapture(event.pointerId);
      stroke = { colour: pen, points: [point(event)] };
      const p = pages()[session.pageIndex];
      session.strokes[p] ??= [];
      session.strokes[p].push(stroke);
      paint(canvas, session.strokes[p]);
    };
    canvas.onpointermove = (event) => {
      if (!stroke) return;
      stroke.points.push(point(event));
      paint(canvas, session.strokes[pages()[session.pageIndex]]);
    };
    const end = () => {
      if (stroke) {
        stroke = null;
        persist();
      }
    };
    canvas.onpointerup = end;
    canvas.onpointercancel = end;
  }
  function changePage(delta) {
    goToRoomPage(session.pageIndex + delta);
  }
  function action(a, b) {
    switch (a) {
      case "exam-outline-page":
        goToRoomPage(Number(b.dataset.index));
        break;
      case "exam-reading-restart":
        openReading(session.level + "~" + (session.paperId || "v2"), true);
        break;
      case "exam-question":
        goQuestion(Number(b.dataset.part), Number(b.dataset.question));
        break;
      case "exam-focus":
        session.focusDesk = !session.focusDesk;
        persist();
        refreshRoom();
        break;
      case "exam-view":
        if (["test", "part", "page", "split"].includes(b.dataset.view)) {
          session.paperView = b.dataset.view;
          session.zoom = false;
          persist();
          refreshRoom(true);
        }
        break;
      case "exam-page-focus":
        session.paperView = "page";
        goToRoomPage(Number(b.dataset.index));
        break;
      case "exam-help":
        toggleRoomHelp();
        break;
      case "exam-script":
        toggleRoomHelp(true);
        $("#exam-room-help .chapter-script")?.setAttribute("open", "");
        break;
      case "exam-help-close":
        toggleRoomHelp(false);
        break;
      case "exam-fullscreen":
        fullscreen();
        break;
      case "exam-map-setup":
        setup("starters", "listening", "v2", b.dataset.map);
        break;
      case "exam-map-reading": {
        const stages = {
          ...session.mapStages,
          listening: {
            answers: { ...session.answers },
            result: session.result,
            mapId: session.mapId,
          },
        };
        start(
          session.level,
          "reading",
          "v2",
          session.strict,
          session.mapId,
          stages,
        );
        break;
      }
      case "exam-check-part":
        if (!session.strict) {
          const checked = groups().filter((g) => g.part === session.focusPart),
            r = gradeExam(checked, session.answers);
          session.checkedParts ??= {};
          session.checkedParts[session.focusPart] = true;
          paperInteraction.draw();
          $("#exam-interaction-status").textContent = r.total
            ? `${r.score}/${r.total} câu đóng đúng trong Part này. Con có thể đổi và thử lại.`
            : "Phần này có câu trả lời mở; mẹ hoặc AI góp ý sau khi con viết.";
          persist();
        }
        break;
      case "exam-reference":
        ctx.modal(
          `<h2 class="modal-title">Tranh / gợi ý · Part ${session.focusPart}</h2>${referencePages()
            .map(
              (p) =>
                `<img class="practice-zoom" src="${pageSrc(p)}" alt="Tranh hoặc gợi ý cùng Part">`,
            )
            .join(
              "",
            )}<button class="secondary" data-action="close">Về trang trả lời</button>`,
        );
        break;
      case "exam-scale-up":
      case "exam-scale-down":
        session.paperScale = Math.max(
          75,
          Math.min(
            175,
            (session.paperScale || 100) + (a === "exam-scale-up" ? 10 : -10),
          ),
        );
        persist();
        refreshRoom();
        break;
      case "exam-zoom":
        session.zoom = !session.zoom;
        if (session.zoom && roomView() === "page")
          session.paperView = session.practiceHub ? "part" : "test";
        persist();
        refreshRoom(true);
        if (b) b.textContent = session.zoom ? "Thu nhỏ" : "Phóng to";
        break;
      case "exam-choice":
        if (!session.paused) {
          setAnswer(b.dataset.key, b.dataset.value);
          document
            .querySelectorAll('[data-action="exam-choice"]')
            .forEach((el) => {
              const chosen =
                session.answers[el.dataset.key] === el.dataset.value;
              el.classList.toggle("selected", chosen);
              el.textContent = chosen ? "✓" : "";
              el.setAttribute("aria-pressed", String(chosen));
            });
          persist();
        }
        break;
      case "exam-audio-next":
        if (!session.strict) {
          const part = chapterPart(),
            at =
              part?.sections?.findIndex((s) => s.id === session.clipId) ?? -1;
          if (part && at + 1 < part.sections.length) {
            stopExamAudio(false);
            session.clipId = part.sections[at + 1].id;
            session.audioTime = 0;
            persist();
            render();
          } else goPart(Math.min(groups().length, session.focusPart + 1));
        }
        break;
      case "exam-audio-retry":
        if (session.paused) {
          session.paused = false;
          session.deadline = Date.now() + session.remaining * 1000;
          persist();
          render();
        }
        break;
      case "exam-audio-replay":
        if (audio && !session.strict && !session.paused) {
          audio.currentTime = 0;
          session.audioTime = 0;
          session.audioPositions ??= {};
          session.audioPositions[session.track] = 0;
          audio
            .play()
            .catch(() => ctx.toast("Bông bấm phát trên thanh nghe nhé."));
        }
        break;
      case "exam-audio-play":
        if (audio && !session.paused && !session.audioHeard?.[session.track])
          audio
            .play()
            .catch(() => ctx.toast("Bông bấm phát thêm một lần nhé."));
        break;
      case "exam-level":
        if (ctx.content().exams[b.dataset.level]) levelChoice = b.dataset.level;
        $("#main").innerHTML = lobby();
        break;
      case "exam-part":
        goPart(Number(b.dataset.part));
        break;
      case "exam-select-set":
        paperChoice = ["v1", "v2"].includes(b.dataset.paper)
          ? b.dataset.paper
          : "v2";
        $("#main").innerHTML = lobby();
        break;
      case "exam-setup":
        setup(b.dataset.level, b.dataset.mode, b.dataset.paper);
        break;
      case "exam-start":
        start(
          b.dataset.level,
          b.dataset.mode,
          b.dataset.paper,
          $("#exam-mode")?.value === "exam" || b.dataset.strict === "true",
          b.dataset.map || null,
        );
        break;
      case "exam-resume":
        load();
        if (session) {
          if (!session.strict || session.paused)
            session.deadline = Date.now() + session.remaining * 1000;
          session.paused = false;
          persist();
          if (location.hash === "#exam-run") render();
          else location.hash = "exam-run";
        }
        break;
      case "exam-pause":
        pause();
        break;
      case "exam-finish":
        confirmFinish();
        break;
      case "exam-confirm-finish":
        finish();
        break;
      case "exam-review":
        review();
        break;
      case "paper-prev":
        changePage(-1);
        break;
      case "paper-next":
        changePage(1);
        break;
      case "draw-toggle":
        drawing = !drawing;
        render();
        break;
      case "draw-undo": {
        const s = session.strokes[pages()[session.pageIndex]];
        if (s) s.pop();
        persist();
        paint($("#drawing-canvas"), s || []);
        break;
      }
      case "draw-clear":
        session.strokes[pages()[session.pageIndex]] = [];
        persist();
        paint($("#drawing-canvas"), []);
        break;
    }
  }
  window.addEventListener("pagehide", () => {
    if (session && !session.finished) {
      if (audio) session.audioTime = audio.currentTime;
      session.remaining = time();
      if (!session.strict) session.paused = true;
      persist();
    }
  });
  return {
    lobby,
    render,
    renderResult,
    action,
    leave,
    openPractice,
    openReading,
  };
}
