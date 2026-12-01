import {
  pictureScenes,
  oppositePairs,
} from "./story-picture-data.js?v=opposites-150-20261201-r1";
import { pictureAnswer } from "./story-picture-state.js?v=opposites-150-20261201-r1";
import { oppositeArt } from "./story-opposite-art.js?v=kids-levels-20261130-r1";
export function createPictureActivities(ctx) {
  const e = ctx.escapeHTML,
    $ = (s) => document.querySelector(s);
  const oppositeCardArt = (p, side) => {
    const word = side === "a" ? p.a : p.b;
    const emoji = side === "a" ? p.emojiA : p.emojiB;
    return emoji
      ? `<div class="opposite-emoji-art" role="img" aria-label="Tranh minh họa ${e(word)}"><span aria-hidden="true">${e(emoji)}</span></div>`
      : oppositeArt(side === "a" ? p.artA : p.artB, p.id);
  };
  let active = false,
    scene = pictureScenes[0],
    mode = "explore",
    index = 0,
    selected = null,
    notice = "",
    answer = "",
    oppositeAt = 0,
    revealed = false,
    group = "all",
    checked = false,
    oppositeTask = "learn",
    oppositeSide = "a",
    oppositeChecked = false;
  const state = () => ctx.state().learning.pictures,
    save = () => ctx.save(),
    key = (w) => scene.id + "/" + w.id;
  const record = (id) =>
    (state()[id] ??= {
      labelled: false,
      spelled: false,
      matched: false,
      attempts: 0,
      draft: "",
    });
  const item = () => scene.items[index],
    pair = () => oppositePairs[oppositeAt];
  function open(id = "bathroom") {
    active = true;
    scene = pictureScenes.find((s) => s.id === id) || pictureScenes[0];
    mode = id.startsWith("opposites") ? "opposites" : "explore";
    const pairIndex = Number(id.split("-")[1]);
    if (Number.isInteger(pairIndex) && oppositePairs[pairIndex])
      oppositeAt = pairIndex;
    index = 0;
    selected = null;
    notice = "";
    revealed = false;
    answer = "";
    render();
  }
  function art(s) {
    const rect = s.rect || [
        (s.tile % 2) * 631.5,
        Math.floor(s.tile / 2) * 623,
        631.5,
        623,
      ],
      src =
        s.atlas === "topics"
          ? "assets/story-topic-sticker-atlas.png"
          : "assets/story-home-sticker-atlas.png",
      width = s.atlas === "topics" ? 1536 : 1263,
      height = s.atlas === "topics" ? 1024 : 1246;
    return `<svg class="picture-scene-art" viewBox="${rect.join(" ")}" role="img" aria-label="${e(s.title[1])}"><image href="${src}" width="${width}" height="${height}"/></svg>`;
  }

  const pOptions = () => {
    const p = pair(),
      pool = [
        ...new Map(
          oppositePairs
            .filter((q) => q.b !== p.b && q.b !== p.a && q.group !== p.group)
            .map((q) => [q.b, q]),
        ).values(),
      ],
      start = oppositeAt % pool.length,
      wrong = [pool[start], pool[(start + 1) % pool.length]];
    return [
      { word: p.b, vi: p.bv, correct: true },
      ...wrong.map((q) => ({ word: q.b, vi: q.bv, correct: false })),
    ].sort(
      (a, b) =>
        ((a.word.charCodeAt(0) + oppositeAt) % 7) -
        ((b.word.charCodeAt(0) + oppositeAt) % 7),
    );
  };
  function oppositesHTML() {
    const p = pair(),
      term = oppositeSide === "a" ? p.a : p.b,
      meaning = oppositeSide === "a" ? p.av : p.bv,
      examples = oppositeSide === "a" ? p.examplesA : p.examplesB,
      cardKey = p.id + "-" + oppositeSide,
      r = record(cardKey);
    const groupNames = {
      time: "Thời gian",
      home: "Trong nhà",
      colours: "Màu sắc",
      health: "Sức khỏe",
      feelings: "Cảm xúc",
      weather: "Thời tiết",
      size: "Kích thước",
      movement: "Di chuyển",
      strength: "Sức mạnh",
      sound: "Âm thanh",
      position: "Vị trí",
      direction: "Phương hướng",
      actions: "Hành động",
      height: "Độ cao",
      weight: "Cân nặng",
      texture: "Bề mặt",
      order: "Thứ tự",
      town: "Thị trấn",
      "daily-life": "Hằng ngày",
      games: "Trò chơi",
      "story-life": "Trong truyện",
      age: "Độ tuổi",
      safety: "An toàn",
      friendship: "Tình bạn",
      learning: "Học tập",
      food: "Đồ ăn",
      nature: "Thiên nhiên",
      science: "Khoa học",
      technology: "Công nghệ",
      shapes: "Hình dạng",
      clothes: "Quần áo",
      appearance: "Ngoại hình",
      position: "Vị trí",
      texture: "Bề mặt",
    };
    let task =
      oppositeTask === "learn"
        ? `<h3>4 cách dùng “${e(term)}”</h3><div class="opposite-single-examples">${examples.map((x, i) => `<article><button data-action="picture-opposite-example" data-side="${oppositeSide === "a" ? "examplesA" : "examplesB"}" data-index="${i}" aria-label="Nghe câu ví dụ ${i + 1}">♫</button><div><p lang="en">${e(x[0])}</p><small>${e(x[1])}</small></div></article>`).join("")}</div><p class="reader-small">Chọn thẻ bên trái để học bốn câu của từ còn lại.</p>`
        : oppositeTask === "quiz"
          ? `<h3 lang="en">What is the opposite of “${e(p.a)}”?</h3><p>Chọn từ trái nghĩa với ${e(p.av)}.</p><div class="picture-choice-options">${pOptions()
              .map(
                (o) =>
                  `<button data-action="picture-opposite-answer" data-word="${e(o.word)}">${e(o.word)}<small>${e(o.vi)}</small></button>`,
              )
              .join(
                "",
              )}</div><button data-action="picture-opposite-flip">${revealed ? "Giấu" : "Lật"} thẻ để xem gợi ý</button>`
          : `<h3>Nhìn tranh, gõ từ tiếng Anh</h3><p class="picture-example">Ví dụ: nhìn hình mặt trời, con nhớ từ <b>day</b>. Bây giờ con tự nhớ từ của thẻ đang chọn nhé.</p><b class="picture-spelling-clue">${e(meaning)}</b><form id="picture-opposite-spell-form"><input id="picture-opposite-input" maxlength="50" value="${e(r.draft)}" autocomplete="off" spellcheck="false" aria-label="Gõ từ trái nghĩa đang chọn"><button class="story-primary" type="submit">Kiểm tra</button></form>${oppositeChecked && !r.spelled ? `<p class="picture-correction">Từ đúng là <b>${e(term)}</b>. Con tự gõ sửa nhé.</p>` : ""}`;
    return `<div class="picture-opposites picture-opposites-focused"><header><div><span class="story-eyebrow">300 THẺ · 150 CẶP · 1.200 CÂU VÍ DỤ</span><h2>Opposites · Từ trái nghĩa</h2><a class="picture-family-link" href="#flashcards/starters~starters-family">Thẻ gia đình · brother, sister…</a></div><label>Nhóm từ<select id="picture-opposite-group"><option value="all">Tất cả nhóm</option>${[...new Set(oppositePairs.map((x) => x.group))].map((g) => `<option value="${g}" ${group === g ? "selected" : ""}>${e(groupNames[g] || g)}</option>`).join("")}</select></label></header><nav class="opposite-task-tabs">${[
      ["learn", "📖 Thẻ từ & ví dụ"],
      ["quiz", "✦ Ghép cặp"],
      ["spell", "⌨ Gõ & nhớ"],
    ]
      .map(
        ([id, label]) =>
          `<button data-action="picture-opposite-task" data-task="${id}" aria-pressed="${oppositeTask === id}">${label}</button>`,
      )
      .join(
        "",
      )}<button data-action="picture-opposite-speak">🎙 Nói hai câu</button></nav><div class="opposite-focused-body"><div class="opposite-card-pair">${[
      "a",
      "b",
    ]
      .map((side) => {
        const conceal = oppositeTask === "quiz" && side === "b" && !revealed,
          hiddenWord =
            oppositeTask === "spell" &&
            !(
              oppositeChecked &&
              oppositeSide === side &&
              record(p.id + "-" + side).spelled
            );
        return `<article class="opposite-card ${oppositeSide === side ? "is-current" : ""}">${conceal ? '<div class="opposite-question-mark">?</div>' : oppositeCardArt(p, side)}<button data-action="picture-opposite-card" data-side="${side}" aria-pressed="${oppositeSide === side}" aria-label="Nghe và học từ ${e(side === "a" ? p.a : p.b)}"><b>${conceal || hiddenWord ? "Nhớ từ này" : e(side === "a" ? p.a : p.b)}</b>${conceal || hiddenWord ? "" : " ♫"}</button><span>${conceal ? "Từ nào đối nghĩa?" : e(side === "a" ? p.av : p.bv)}</span></article>`;
      })
      .join(
        "",
      )}</div><section class="opposite-focused-task">${task}<p class="picture-feedback" role="status">${e(notice)}</p></section></div><footer><button data-action="picture-opposite-prev">Cặp trước</button><span>Cặp ${oppositeAt + 1}/${oppositePairs.length} · ${Object.values(state()).filter((x) => x.matched).length} cặp đã ghép</span><button class="story-primary" data-action="picture-opposite-next">Cặp tiếp</button></footer></div>`;
  }
  function render() {
    if (!active) return;
    const w = item(),
      p = pair();
    let content = "";
    if (mode === "opposites") content = oppositesHTML();
    else
      content = `<nav class="picture-scene-tabs">${pictureScenes.map((s) => `<button data-action="picture-scene" data-scene="${s.id}" aria-pressed="${scene.id === s.id}">${e(s.title[1])}</button>`).join("")}</nav><div class="picture-workspace"><section class="picture-board" style="--scene-colour:${scene.colour};aspect-ratio:${scene.rect ? scene.rect[2] + "/" + scene.rect[3] : "631.5/623"}">${art(scene)}${scene.items.map((x, i) => `<button class="picture-hotspot ${i === index && mode !== "explore" ? "is-target" : ""} ${selected === i ? "selected" : ""}" style="left:${x.x}%;top:${x.y}%" data-action="picture-hotspot" data-index="${i}" aria-label="Vị trí đồ vật ${i + 1}">${record(key(x)).labelled || (mode === "explore" && selected === i) ? e(x.en) : i + 1}</button>`).join("")}</section><section class="picture-task"><span class="story-eyebrow">LOOK · LISTEN · REMEMBER</span><h2>${e(scene.title[0])}</h2>${
        mode === "explore"
          ? `<p>Chạm một đồ vật trong tranh để nghe tên và xem câu mẫu.</p>${selected !== null ? `<div class="picture-word-detail"><h3>${e(scene.items[selected].en)}</h3><b>${e(scene.items[selected].vi)}</b><p lang="en">${e(scene.items[selected].line[0])}</p><p>${e(scene.items[selected].line[1])}</p><button data-action="picture-say-word" data-word="${e(scene.items[selected].en)}">♫ Nghe từ</button><button data-action="picture-listen-example">♫ Nghe câu</button></div>` : '<div class="picture-example"><b>Ví dụ</b><p>Chạm vào một vòng tròn trong tranh, nghe rồi nói lại tên đồ vật.</p></div>'}`
          : mode === "label"
            ? `<div class="picture-example"><b>Cách chơi</b><p>Chọn một nhãn rồi chạm đúng đồ vật. Có thể kéo nhãn tới vị trí trong tranh.</p></div><div class="picture-label-tray">${[
                ...scene.items,
              ]
                .sort((a, b) => a.en.localeCompare(b.en))
                .map(
                  (x) =>
                    `<button draggable="true" data-label="${x.id}" data-action="picture-select-label" data-word="${x.id}" aria-pressed="${selected === x.id}">${e(x.en)}</button>`,
                )
                .join("")}</div>`
            : `<p class="picture-example"><b>Ví dụ:</b> nhìn đồ vật đang sáng, nhớ từ tiếng Anh và gõ vào ô. Con được dùng chữ hoa hoặc chữ thường.</p><b class="picture-spelling-clue">${e(w.vi)}</b><form id="picture-spell-form"><input id="picture-spell-input" maxlength="50" value="${e(record(key(w)).draft)}" autocomplete="off" spellcheck="false" aria-label="Gõ từ tiếng Anh"><button class="story-primary" type="submit">Kiểm tra từ</button></form><button data-action="picture-hint">Gợi ý chữ đầu</button>${checked && !record(key(w)).spelled ? `<p class="picture-correction">Từ đúng: <b>${e(w.en)}</b>. Con nhìn lại rồi tự gõ sửa nhé.</p>` : ""}<div class="picture-word-steps">${scene.items.map((x, i) => `<button data-action="picture-word-step" data-index="${i}" aria-label="Đồ vật ${i + 1}" aria-pressed="${i === index}">${i + 1}${record(key(x)).spelled ? " ✓" : ""}</button>`).join("")}</div>`
      }<p class="picture-feedback" role="status">${e(notice)}</p><div class="picture-task-bottom"><button data-action="picture-say-question">♫ Nghe yêu cầu</button><button class="story-primary" data-action="picture-next-word">Đồ vật tiếp</button><button data-action="picture-speak">🎙 Kể về bức tranh</button></div><span class="picture-earned-sticker">${scene.items.every((x) => record(key(x)).spelled) ? "🌟 Sticker Nhà thám hiểm: đã nhớ đủ từ trong phòng!" : scene.items.filter((x) => record(key(x)).spelled).length + "/" + scene.items.length + " từ đã gõ đúng"}</span></section></div>`;
    ctx.layer(
      mode === "opposites"
        ? "Flashcards trái nghĩa"
        : "Khám phá tranh & luyện nhớ",
      `<section class="picture-activities"><nav class="picture-modes" aria-label="Chọn hoạt động">${[
        ["explore", "👀 Khám phá"],
        ["label", "✦ Dán nhãn"],
        ["spell", "⌨ Gõ & nhớ"],
        ["opposites", "↔ Từ trái nghĩa"],
      ]
        .map(
          ([id, label]) =>
            `<button data-action="picture-mode" data-mode="${id}" aria-pressed="${mode === id}">${label}</button>`,
        )
        .join("")}</nav>${content}</section>`,
      "story-picture-panel",
    );
    const oppInput = $("#picture-opposite-input");
    if (oppInput)
      oppInput.oninput = () => {
        record(pair().id + "-" + oppositeSide).draft = oppInput.value.slice(
          0,
          50,
        );
        save();
      };
    const oppForm = $("#picture-opposite-spell-form");
    if (oppForm)
      oppForm.onsubmit = (event) => {
        event.preventDefault();
        action("picture-opposite-check", { dataset: {} });
      };
    const input = $("#picture-spell-input");
    if (input)
      input.oninput = () => {
        record(key(item())).draft = input.value.slice(0, 50);
        save();
      };
    const form = $("#picture-spell-form");
    if (form)
      form.onsubmit = (ev) => {
        ev.preventDefault();
        action("picture-check", { dataset: {} });
      };
    const filter = $("#picture-opposite-group");
    if (filter)
      filter.onchange = () => {
        group = filter.value;
        const n = oppositePairs.findIndex(
          (p) => group === "all" || p.group === group,
        );
        if (n >= 0) oppositeAt = n;
        revealed = false;
        notice = "";
        render();
      };
    for (const label of document.querySelectorAll("[data-label]"))
      label.ondragstart = (ev) => {
        ev.dataTransfer?.setData("text/plain", label.dataset.label);
        selected = label.dataset.label;
      };
    for (const spot of document.querySelectorAll(".picture-hotspot")) {
      spot.ondragover = (ev) => ev.preventDefault();
      spot.ondrop = (ev) => {
        ev.preventDefault();
        const value = ev.dataTransfer?.getData("text/plain");
        if (scene.items.some((w) => w.id === value)) selected = value;
        action("picture-hotspot", spot);
      };
    }
  }
  function takeNext(direction = 1) {
    const matches = oppositePairs
        .map((p, i) => ({ p, i }))
        .filter((x) => group === "all" || x.p.group === group)
        .map((x) => x.i),
      at = matches.indexOf(oppositeAt);
    oppositeAt = matches[(at + direction + matches.length) % matches.length];
    revealed = false;
    oppositeChecked = false;
    if (
      oppositeTask === "spell" &&
      record(pair().id + "-" + oppositeSide).spelled
    )
      record(pair().id + "-" + oppositeSide).draft = "";
    notice = "";
  }
  function speakScene() {
    const lines = scene.items.slice(0, 4).map((x) => ({
      en: x.line[0],
      vi: x.line[1],
      character: "luna",
      key: [x.en, x.vi],
    }));
    ctx.openReading({
      id: "picture-" + scene.id,
      title: scene.title,
      colour: scene.colour,
      pages: lines,
      questions: [
        {
          q: ["What is this picture about?", "Bức tranh này nói về chủ đề gì?"],
          options: [
            scene.title,
            ["A space station", "Một trạm vũ trụ"],
            ["A deep ocean", "Một đại dương sâu"],
          ],
          correct: 0,
          explanation: [
            "Look at the objects in this room.",
            "Nhìn các đồ vật trong căn phòng này.",
          ],
        },
      ],
    });
  }
  async function action(name, b) {
    if (!active) return;
    const w = item();
    if (
      name === "picture-opposite-task" &&
      ["learn", "quiz", "spell"].includes(b.dataset.task)
    ) {
      oppositeTask = b.dataset.task;
      oppositeSide = oppositeTask === "spell" ? "b" : "a";
      if (
        oppositeTask === "spell" &&
        record(pair().id + "-" + oppositeSide).spelled
      )
        record(pair().id + "-" + oppositeSide).draft = "";
      revealed = false;
      oppositeChecked = false;
      notice = "";
      render();
      return;
    }
    if (
      name === "picture-opposite-card" &&
      ["a", "b"].includes(b.dataset.side)
    ) {
      oppositeSide = b.dataset.side;
      if (
        oppositeTask === "spell" &&
        record(pair().id + "-" + oppositeSide).spelled
      )
        record(pair().id + "-" + oppositeSide).draft = "";
      oppositeChecked = false;
      notice = "";
      if (oppositeTask === "learn") ctx.say(pair()[oppositeSide]);
      render();
      return;
    }
    if (name === "picture-opposite-check") {
      const p = pair(),
        r = record(p.id + "-" + oppositeSide),
        term = oppositeSide === "a" ? p.a : p.b;
      if (!r.draft.trim()) {
        notice = "Con gõ một từ trước nhé.";
        render();
        return;
      }
      r.attempts++;
      r.spelled =
        r.draft.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ") ===
        term;
      oppositeChecked = true;
      notice = r.spelled
        ? "✓ Đúng rồi! Con thử nói một câu với từ này nhé."
        : "Nhìn từ đúng rồi tự gõ sửa nhé.";
      save();
      render();
      return;
    }
    if (name === "picture-say-word") {
      ctx.say(b.dataset.word);
      return;
    }
    if (name === "picture-listen-example" && selected !== null) {
      ctx.say(scene.items[Number(selected)]?.line[0] || "");
      return;
    }
    if (name === "picture-say-question") {
      ctx.say(
        mode === "spell"
          ? "Look at the glowing object. Write its English name."
          : mode === "label"
            ? "Choose a word. Put its label on the correct object."
            : "Touch an object. Listen and say its name.",
      );
      return;
    }
    if (
      name === "picture-mode" &&
      ["explore", "label", "spell", "opposites"].includes(b.dataset.mode)
    ) {
      mode = b.dataset.mode;
      selected = null;
      notice = "";
      checked = false;
    } else if (name === "picture-scene") {
      const s = pictureScenes.find((s) => s.id === b.dataset.scene);
      if (s) {
        scene = s;
        index = 0;
        selected = null;
        checked = false;
        notice = "";
      }
    } else if (name === "picture-hotspot") {
      const i = Number(b.dataset.index);
      if (!scene.items[i]) return;
      if (mode === "label") {
        if (selected === scene.items[i].id) {
          record(key(scene.items[i])).labelled = true;
          notice =
            "✓ Đúng rồi! " + scene.items[i].en + " · " + scene.items[i].vi;
          ctx.say(scene.items[i].en);
        } else
          notice = selected
            ? "Nhãn chưa khớp. Con tìm lại đồ vật nhé."
            : "Con chọn một nhãn ở bên phải trước nhé.";
      } else if (mode === "explore") {
        selected = i;
        ctx.say(scene.items[i].en);
      } else {
        index = i;
        checked = false;
        notice = "";
      }
    } else if (name === "picture-select-label") {
      selected = b.dataset.word;
      ctx.say(scene.items.find((w) => w.id === selected)?.en || "");
    } else if (name === "picture-check") {
      const r = record(key(w));
      if (!r.draft.trim()) {
        notice = "Con gõ một từ trước nhé.";
        render();
        return;
      }
      r.attempts++;
      r.spelled = pictureAnswer(w, r.draft);
      checked = true;
      notice = r.spelled
        ? "✓ Con nhớ đúng rồi! " + w.line[1]
        : "Mình nhìn lại từ, rồi Bông tự gõ sửa nhé.";
    } else if (name === "picture-hint")
      notice =
        "Từ bắt đầu bằng “" +
        w.en[0] +
        "”, có " +
        w.en.replace(/ /g, "").length +
        " chữ cái.";
    else if (name === "picture-word-step") {
      const i = Number(b.dataset.index);
      if (scene.items[i]) {
        index = i;
        checked = false;
        notice = "";
      }
    } else if (name === "picture-next-word") {
      if (mode === "spell" && !record(key(w)).spelled) {
        notice = "Con gõ đúng từ này rồi mình sang từ tiếp nhé.";
      } else {
        if (mode === "spell" && record(key(w)).spelled)
          record(key(w)).draft = "";
        index = (index + 1) % scene.items.length;
        if (mode === "explore") {
          selected = index;
          ctx.say(scene.items[index].en);
        }
        if (mode === "label") {
          selected = scene.items[index].id;
          ctx.say(scene.items[index].en);
        }
        checked = false;
        notice = "";
      }
    } else if (name === "picture-opposite-flip") revealed = !revealed;
    else if (name === "picture-opposite-answer") {
      const p = pair();
      record(p.id).attempts++;
      if (b.dataset.word === p.b) {
        record(p.id).matched = true;
        revealed = true;
        notice = "✓ Đúng rồi! " + p.a + " ↔ " + p.b;
        ctx.say(p.a + ". " + p.b);
      } else
        notice = "Chưa khớp. Con thử một từ khác, hoặc lật thẻ để học nhé.";
    } else if (name === "picture-opposite-next") takeNext(1);
    else if (name === "picture-opposite-prev") takeNext(-1);
    else if (name === "picture-opposite-example") {
      const line = pair()[b.dataset.side]?.[Number(b.dataset.index)];
      if (line) ctx.say(line[0]);
      return;
    } else if (name === "picture-speak") {
      speakScene();
      return;
    } else if (name === "picture-opposite-speak") {
      const p = pair();
      ctx.openReading({
        id: "picture-" + p.id,
        title: ["Opposites in my day", "Từ trái nghĩa trong ngày của con"],
        colour: "#a047ce",
        pages: [
          {
            en: p.examplesA[0][0],
            vi: p.examplesA[0][1],
            character: "luna",
            key: [p.a, p.av],
          },
          {
            en: p.examplesB[0][0],
            vi: p.examplesB[0][1],
            character: "luna",
            key: [p.b, p.bv],
          },
        ],
        questions: [
          {
            q: [
              `What is the opposite of ${p.a}?`,
              `Từ trái nghĩa với ${p.a} là gì?`,
            ],
            options: pOptions().map((o) => [o.word, o.vi]),
            correct: pOptions().findIndex((o) => o.correct),
            explanation: [
              `${p.a} and ${p.b} are opposites.`,
              `${p.av} và ${p.bv} là hai nghĩa đối nhau.`,
            ],
          },
        ],
      });
      return;
    }
    save();
    render();
  }
  return {
    open,
    action,
    leave() {
      active = false;
    },
    resume() {
      active = true;
      render();
    },
    active: () => active,
  };
}
