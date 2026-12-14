import { createPptReference } from "./ppt-reference.js?v=kids-levels-20261130-r1";
import { pageImage } from "./paper-images.js";
import { MOM_UNITS_FOR_DECK } from "./mom-lessons-data.js?v=mom-20261207-r1";
const momButtons = (d, cls = "ppt-mom-link") =>
  d.generated ? `<a class="${cls}" href="#mom-lesson/mom-${d.unitId}">Học 5 bước cùng Mẹ</a>` :
  /^revision/i.test(d.title) ? `<a class="${cls}" href="#mom-review/units-${d.level}">Dò từng Unit cùng Mẹ</a>` :
  MOM_UNITS_FOR_DECK(d.level, d.unit, d.lesson)
    .map((u) => `<a class="${cls}" href="#mom-lesson/${u.id}">👩‍👧 Làm bài tập từng bước cùng Mẹ${u.lesson ? " · Lesson " + u.lesson : ""}</a>`)
    .join("");
const LEVELS = ["starters", "movers", "flyers"];
const NAMES = { starters: "Starters", movers: "Movers", flyers: "Flyers" };
const normalize = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/đ/g, "d");
const natural = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

export function buildPresentationIndex(catalog, generated = []) {
  const grouped = new Map();
  for (const f of catalog) {
    if (
      !/presentation|powerpoint/i.test(f.mime_type || "") &&
      !/\.pptx?$/i.test(f.title || "")
    )
      continue;
    let source;
    try {
      source = new URL(f.url);
      if (
        source.protocol !== "https:" ||
        !["drive.google.com", "docs.google.com"].includes(source.hostname)
      )
        continue;
    } catch {
      continue;
    }
    const level = /movers?/i.test(f.title)
      ? "movers"
      : /flyers?/i.test(f.title)
        ? "flyers"
        : /starters?/i.test(f.title)
          ? "starters"
          : f.level;
    if (!LEVELS.includes(level) || !f.id) continue;
    const title = f.title.replace(/\.pptx?$/i, "").trim();
    const match = (title + " " + f.folderPath).match(
      /\bunit[\s_:.-]*(\d+)|(?:^|[-_\s])U(\d+)(?=[-_\s]|$)/i,
    );
    const unit = match
      ? Number(match[1] || match[2])
      : /hello/i.test(title + " " + f.folderPath)
        ? 0
        : /revision|review/i.test(title + " " + f.folderPath)
          ? "revision"
          : "other";
    const lesson =
      title.match(
        /(?:^|[-_\s])L(?:esson)?[\s_-]*(\d+(?:\s*[+&]\s*\d+)*)/i,
      )?.[1] || "";
    const key = level + "|" + title.toLowerCase().replace(/\s+/g, " ");
    if (!grouped.has(key))
      grouped.set(key, { level, title, unit, lesson, variants: [] });
    const deck = grouped.get(key);
    if (!deck.variants.some((x) => x.id === f.id))
      deck.variants.push({ ...f, level });
  }
  const originals = [...grouped.values()]
    .map((d) => {
      d.variants.sort(
        (a, b) =>
          String(b.modified_time || b.updated_at || "").localeCompare(
            a.modified_time || a.updated_at || "",
          ) || natural.compare(a.id, b.id),
      );
      return { ...d, id: d.variants[0].id };
    })
    .sort(
      (a, b) =>
        LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) ||
        (typeof a.unit === "number" ? a.unit : 1000) -
          (typeof b.unit === "number" ? b.unit : 1000) ||
        natural.compare(a.lesson, b.lesson) ||
        natural.compare(a.title, b.title),
    );
  const authored = generated
    .filter(
      (d) =>
        d.generated === true &&
        d.level === "movers" &&
        typeof d.pptx === "string" &&
        d.pptx.startsWith("assets/movers-ppt/") &&
        !d.pptx.includes("..") &&
        d.pptx.endsWith(".pptx"),
    )
    .map((d) => ({
      ...d,
      variants: [
        {
          id: d.id,
          title: d.title,
          url: d.pptx,
          level: d.level,
          origin: "bong",
          folderPath: d.sourceLabel || "Biên soạn cho Bông",
        },
      ],
    }));
  return [...originals, ...authored];
}

export function createPresentations(ctx) {
  const $ = (s) => document.querySelector(s),
    e = ctx.escapeHTML;
  const reference = createPptReference({ escapeHTML: e, toast: ctx.toast });
  let level = "starters",
    query = "",
    unit = "all",
    page = 0,
    index = [],
    activeDeck = null,
    slideAt = 0;
  const unitLabel = (u) =>
    u === "revision"
      ? "Ôn tập"
      : String(u).startsWith("bong-")
        ? "Chủ đề " + String(u).slice(5)
        : u === "other"
          ? "Bài giảng khác"
          : Number(u) === 0
            ? "Unit 0 · Hello"
            : "Unit " + u;
  const updateIndex = () =>
    (index = buildPresentationIndex(ctx.catalog(), ctx.generated()));
  const done = (d) => d.variants.some((v) => ctx.completed().includes(v.id));
  function tabs(active) {
    return `<div class="tabs ppt-levels">${LEVELS.map((l) => `<a class="tab ${l === active ? "active" : ""}" href="#ppt/${l}">${NAMES[l]} <span class="ppt-count">${index.filter((d) => d.level === l).length}</span></a>`).join("")}</div>`;
  }
  function hub(requested = "starters") {
    updateIndex();
    requested = LEVELS.includes(requested) ? requested : "starters";
    if (level !== requested) {
      level = requested;
      query = "";
      unit = "all";
      page = 0;
    }
    const list = index.filter((d) => d.level === level),
      units = [...new Set(list.map((d) => d.unit))];
    const recent = ctx
      .recent()
      .map((r) => ({
        record: r,
        deck: index.find((d) => d.variants.some((v) => v.id === r.id)),
      }))
      .find((x) => x.deck?.level === level);
    return `<div class="page-title"><div class="eyebrow">MỞ MỘT BÀI GIẢNG, KHÁM PHÁ MỘT ĐIỀU MỚI</div><h1>Bài giảng PowerPoint của Bông 🎨</h1><p>Chọn đúng cấp, rồi học theo Unit và Lesson. Có PPT gốc từ Drive và bài mới biên soạn từ các trang sách dành cho Bông.</p></div>${tabs(level)}${reference.html()}<div class="ppt-summary"><div><strong>${list.length}</strong><span>bài PPT theo tên</span></div><div><strong>${list.reduce((n, d) => n + d.variants.length, 0)}</strong><span>tệp PowerPoint</span></div><div><strong>${list.filter(done).length}</strong><span>bài Bông đã đánh dấu học</span></div></div><div class="ppt-learning-tabs"><a href="#learn/${level}" class="secondary">🌱 Bài học & trò chơi</a><a href="#shadow/${level}" class="secondary">🎙 Shadowing cùng Bông</a></div>${recent ? `<section class="ppt-resume banner"><div><b>Bài mở gần đây</b><p>${e(recent.deck.title)}</p></div><a class="primary" href="#ppt-view/${e(recent.record.id)}">Mở lại bài này</a></section>` : ""}<div class="search-row"><input id="ppt-search" class="search-input" type="search" placeholder="Tìm Unit, Lesson hoặc tên bài…" aria-label="Tìm bài giảng PowerPoint" value="${e(query)}"><select id="ppt-unit" aria-label="Chọn Unit PowerPoint"><option value="all">Tất cả Unit</option>${units.map((u) => `<option value="${u}" ${String(u) === unit ? "selected" : ""}>${unitLabel(u)}</option>`).join("")}</select></div><p class="ppt-source-note">${level === "movers" ? "Movers có 1 PPT gốc từ Drive và 20 bài mới bám từng trang trong sách Cambridge Sample Papers. Bài mới có nhãn “Biên soạn cho Bông” và xem trực tiếp trong web. " : " "}Các tệp trùng tên được gộp vào cùng một bài; mẹ vẫn mở được từng bản gốc.</p><div id="ppt-results"></div>`;
  }
  function renderList() {
    if (!$("#ppt-results")) return;
    reference.mount();
    const q = normalize(query);
    const all = index.filter(
      (d) =>
        d.level === level &&
        (unit === "all" || String(d.unit) === unit) &&
        (!q ||
          normalize(
            d.title + " " + d.variants.map((v) => v.folderPath).join(" "),
          ).includes(q)),
    );
    const pageCount = Math.max(1, Math.ceil(all.length / 16));
    page = Math.min(page, pageCount - 1);
    $("#ppt-results").innerHTML =
      `<div class="section-heading"><h2>${NAMES[level]} · Bài giảng theo thứ tự</h2><small>${all.length} bài phù hợp</small></div><div class="ppt-grid">${
        all
          .slice(page * 16, page * 16 + 16)
          .map(
            (d) =>
              `<article class="ppt-card"><div class="ppt-card-top"><span class="ppt-art" aria-hidden="true">${{ starters: "🌱", movers: "🦋", flyers: "🌟" }[d.level]}</span><span class="tag">${unitLabel(d.unit)}</span></div><h3>${d.lesson ? "Lesson " + e(d.lesson) : e(d.title)}</h3><p class="ppt-file-name">${e(d.title)}</p><div class="ppt-card-meta">${d.generated ? "Biên soạn cho Bông · có trang sách nguồn" : d.variants.length > 1 ? `${d.variants.length} bản cùng tên trên Drive` : "PPT gốc từ Drive"}</div>${done(d) ? '<span class="done-badge">✓ Bông đã học bài này</span>' : '<span class="ppt-card-meta">Học cùng mẹ theo nhịp của con</span>'}${momButtons(d)}<div class="actions"><a class="primary" href="#ppt-view/${e(d.id)}">Mở bài giảng</a><a class="text-button" target="_blank" rel="noopener noreferrer" href="${e(d.variants[0].url)}">${d.generated ? "Tệp PPTX" : "Bản gốc"}</a></div></article>`,
          )
          .join("") ||
        '<div class="empty">Chưa thấy bài giảng phù hợp. Mẹ thử Unit hoặc từ khóa khác nhé.</div>'
      }</div><div class="pagination"><button class="secondary" data-action="ppt-prev" ${page === 0 ? "disabled" : ""}>Trang trước</button><small>${page + 1} / ${pageCount}</small><button class="secondary" data-action="ppt-next" ${page + 1 >= pageCount ? "disabled" : ""}>Trang sau</button></div>`;
  }
  function reader(id) {
    updateIndex();
    const deck = index.find((d) => d.variants.some((v) => v.id === id));
    if (!deck)
      return `<div class="empty"><h2>Bài giảng này chưa có trong tủ PPT</h2><a class="secondary" href="#ppt/${level}">Chọn một bài giảng khác</a></div>`;
    level = deck.level;
    if (deck.generated) {
      activeDeck = deck;
      slideAt = 0;
      ctx.opened(deck.id);
      return generatedReader();
    }
    const file = deck.variants.find((v) => v.id === id) || deck.variants[0];
    ctx.opened(file.id);
    const preview = new URL(
      `https://drive.google.com/file/d/${encodeURIComponent(file.id)}/preview`,
    );
    const resourceKey = new URL(file.url).searchParams.get("resourcekey");
    if (resourceKey) preview.searchParams.set("resourcekey", resourceKey);
    return `<a class="text-button" href="#ppt/${level}">Bài giảng PPT / ${NAMES[level]} / ${unitLabel(deck.unit)}</a><div class="page-title ppt-reader-title"><div class="eyebrow">CÙNG MẸ HỌC MỘT BÀI NHỎ</div><h1>${e(deck.title)}</h1><p>${NAMES[level]} · ${unitLabel(deck.unit)}${deck.lesson ? " · Lesson " + e(deck.lesson) : ""}</p></div><div class="ppt-reader-actions"><a class="primary" href="${e(file.url)}" target="_blank" rel="noopener noreferrer">Mở PPT gốc trên Drive</a><button class="secondary" data-action="ppt-fullscreen">Xem toàn màn hình</button><button class="secondary" data-action="ppt-complete" data-id="${e(file.id)}">${done(deck) ? "✓ Bông đã học bài này" : "🌸 Con đã học bài này"}</button></div>${momButtons(deck, "ppt-mom-link big")}<section class="ppt-viewer" id="ppt-viewer"><iframe title="Xem trước PowerPoint ${e(deck.title)}" src="${e(preview.href)}" allow="autoplay; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></section><div class="banner ppt-preview-note">Bản xem trước do Google Drive cung cấp. Nếu khung trống hoặc yêu cầu đăng nhập, mẹ bấm <a href="${e(file.url)}" target="_blank" rel="noopener noreferrer"><b>Mở PPT gốc trên Drive</b></a> bằng tài khoản có quyền xem. Để dùng đầy đủ hiệu ứng hoặc âm thanh nhúng, mẹ mở tệp bằng PowerPoint.</div>${deck.variants.length > 1 ? `<details class="lesson-panel"><summary>Các bản cùng tên trên Drive (${deck.variants.length})</summary><div class="resource-list">${deck.variants.map((v, i) => `<div class="resource-card"><div class="resource-info"><h3>Bản ${i + 1}${v.id === file.id ? " · đang xem" : ""}</h3><p>${e(v.folderPath || "Drive")}</p></div><a class="secondary" href="#ppt-view/${e(v.id)}">Xem bản này</a><a class="text-button" href="${e(v.url)}" target="_blank" rel="noopener noreferrer">Bản gốc</a></div>`).join("")}</div></details>` : ""}<div class="actions"><a class="secondary" href="#ppt/${level}">Chọn bài PPT khác</a><a class="secondary" href="#learn/${level}">Bài học theo cấp</a><a class="text-button" href="#shadow/${level}">Nhại cùng Bông</a></div>`;
  }
  function generatedReader() {
    const d = activeDeck,
      slide = d.slides[slideAt],
      clips = slide.audio || [];
    return `<a class="text-button" href="#ppt/movers">Tủ PPT / Movers / ${unitLabel(d.unit)}</a><div class="page-title ppt-reader-title"><div class="eyebrow">BIÊN SOẠN CHO BÔNG TỪ TRANG SÁCH</div><h1>${e(d.title)}</h1><p>${e(d.sourceLabel)}</p></div>${momButtons(d,"ppt-mom-link big")}${clips.length ? `<section class="audio-box ppt-slide-audio"><h2>🎧 Bông bấm nghe ở đây</h2><audio id="ppt-slide-audio" controls preload="metadata" src="${e(clips[0].src)}"></audio><div class="actions">${clips.map((a, i) => `<button class="secondary" data-action="ppt-audio" data-clip="${i}">♬ ${e(a.label)}</button>`).join("")}</div><p class="translation">Giọng đọc tổng hợp cho bài biên soạn. File nghe nằm cùng khu vườn.</p></section>` : ""}<div class="ppt-reader-actions"><a class="primary" download href="${e(d.pptx)}">Tải PowerPoint (.pptx)</a><button class="secondary" data-action="ppt-fullscreen">Xem toàn màn hình</button><button class="secondary" data-action="ppt-complete" data-id="${e(d.id)}">${done(d) ? "✓ Bông đã học bài này" : "🌸 Con đã học bài này"}</button></div><div class="paper-controls"><button data-action="ppt-slide-prev" ${slideAt === 0 ? "disabled" : ""}>Trang trước</button><span>Slide ${slideAt + 1} / ${d.slides.length} · ${e(slide.title)}</span><button data-action="ppt-slide-next" ${slideAt === d.slides.length - 1 ? "disabled" : ""}>Trang sau</button></div><section class="ppt-viewer ppt-generated" id="ppt-viewer"><img src="${e(slide.image)}" alt="${e(slide.alt)}"></section><details open class="lesson-panel"><summary>Trang sách gốc để mẹ dạy cùng Bông</summary><p class="translation">${e(d.sourceLabel)}</p>${d.sourcePages.map((p) => `<img loading="lazy" src="${pageImage(d.sourcePaper === "v1" ? "assets/exam-v1" : "assets/exam", p)}" alt="Trang sách nguồn PDF ${p}">`).join("")}<a href="${e(d.sourcePdf)}#page=${d.sourcePages[0]}" target="_blank" rel="noopener">Mở sách gốc</a></details><div class="actions"><a class="secondary" href="#coach/movers~writing~${d.sourcePaper}~book-${d.unitId}">✎ Luyện viết từ bài này</a><a class="secondary" href="#coach/movers~speaking~${d.sourcePaper}~book-${d.unitId}">🎙 Luyện nói từ bài này</a></div><div class="banner">Đây là PPT mới biên soạn cho Bông, tham khảo cách dạy mẫu câu và luyện tập của nguồn Starters/Flyers, không phải PPT gốc GRF. Trong tệp PowerPoint, nút nghe mở audio trên khu vườn và cần mạng.</div>`;
  }
  function showSlide(delta) {
    if (
      !activeDeck ||
      slideAt + delta < 0 ||
      slideAt + delta >= activeDeck.slides.length
    )
      return;
    $("#ppt-slide-audio")?.pause();
    slideAt += delta;
    $("#main").innerHTML = generatedReader();
  }
  function action(a, b) {
    if (a.startsWith("ppt-reference-")) {
      reference.action(a, b);
      return;
    }
    switch (a) {
      case "ppt-slide-prev":
        showSlide(-1);
        break;
      case "ppt-slide-next":
        showSlide(1);
        break;
      case "ppt-audio": {
        const clip =
            activeDeck?.slides[slideAt]?.audio?.[Number(b.dataset.clip)],
          audio = $("#ppt-slide-audio");
        if (clip && audio) {
          audio.src = clip.src;
          audio
            .play()
            .catch(() => ctx.toast("Bông bấm phát trên thanh nghe nhé."));
        }
        break;
      }
      case "ppt-prev":
        page--;
        renderList();
        break;
      case "ppt-next":
        page++;
        renderList();
        break;
      case "ppt-complete":
        ctx.complete(b.dataset.id);
        b.textContent = "✓ Bông đã học bài này";
        ctx.toast("Mẹ đã lưu thêm một bài học của Bông.");
        break;
      case "ppt-fullscreen": {
        const el = $("#ppt-viewer");
        if (el?.requestFullscreen)
          el.requestFullscreen().catch(() =>
            ctx.toast(
              "Thiết bị chưa mở được toàn màn hình. Mẹ có thể mở bản gốc trên Drive.",
            ),
          );
        else
          ctx.toast(
            "Thiết bị chưa hỗ trợ toàn màn hình ở đây. Mẹ mở bản gốc trên Drive nhé.",
          );
        break;
      }
    }
  }
  function input(target) {
    if (target.id === "ppt-search") {
      query = target.value;
      page = 0;
      renderList();
    }
    if (target.id === "ppt-unit") {
      unit = target.value;
      page = 0;
      renderList();
    }
  }
  function count(requested) {
    updateIndex();
    return index.filter((d) => d.level === requested).length;
  }
  return { hub, renderList, reader, action, input, count };
}
