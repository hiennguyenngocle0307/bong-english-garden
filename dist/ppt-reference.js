// Private reference presentations stay on this device, outside progress exports.
export async function readPptx(file) {
  if (!file || file.size < 100 || file.size > 50 * 1024 * 1024)
    throw Error("Chọn PowerPoint tối đa 50 MB.");
  const bytes = new Uint8Array(await file.arrayBuffer()),
    v = new DataView(bytes.buffer);
  let end = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--)
    if (v.getUint32(i, true) === 0x06054b50) {
      end = i;
      break;
    }
  if (end < 0)
    throw Error(
      "PPTX chưa hợp lệ. Mẹ mở bằng PowerPoint và lưu lại dạng .pptx nhé.",
    );
  const count = v.getUint16(end + 10, true);
  if (count > 6000) throw Error("Bài giảng có quá nhiều thành phần.");
  let pos = v.getUint32(end + 16, true),
    total = 0;
  const entries = new Map(),
    decoder = new TextDecoder();
  for (let i = 0; i < count; i++) {
    if (pos + 46 > bytes.length || v.getUint32(pos, true) !== 0x02014b50)
      throw Error("Cấu trúc PowerPoint chưa hợp lệ.");
    const method = v.getUint16(pos + 10, true),
      size = v.getUint32(pos + 20, true),
      raw = v.getUint32(pos + 24, true),
      len = v.getUint16(pos + 28, true),
      off = v.getUint32(pos + 42, true),
      name = decoder.decode(bytes.slice(pos + 46, pos + 46 + len));
    pos += 46 + len + v.getUint16(pos + 30, true) + v.getUint16(pos + 32, true);
    total += raw;
    if (
      total > 180 * 1024 * 1024 ||
      raw > 30 * 1024 * 1024 ||
      off + 30 > bytes.length
    )
      throw Error("Bài giảng vượt giới hạn đọc trong web.");
    const start =
      off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true);
    if (start + size > bytes.length)
      throw Error("File PowerPoint bị thiếu dữ liệu.");
    entries.set(name, { method, size, raw, start });
  }
  async function get(name) {
    const f = entries.get(name);
    if (!f) return null;
    const data = bytes.slice(f.start, f.start + f.size);
    if (f.method === 0) return data;
    if (f.method !== 8 || typeof DecompressionStream === "undefined")
      throw Error(
        "Trình duyệt chưa đọc được tệp nén này. Mẹ vẫn tải và mở bằng PowerPoint.",
      );
    const stream = new Blob([data])
      .stream()
      .pipeThrough(new DecompressionStream("deflate-raw"));
    const r = stream.getReader();
    let n = 0,
      parts = [];
    for (;;) {
      const { done, value } = await r.read();
      if (done) break;
      n += value.length;
      if (n > f.raw || n > 30 * 1024 * 1024) {
        await r.cancel();
        throw Error("Tệp nén vượt giới hạn.");
      }
      parts.push(value);
    }
    const out = new Uint8Array(n);
    let at = 0;
    for (const p of parts) {
      out.set(p, at);
      at += p.length;
    }
    return out;
  }
  const paths = [...entries.keys()]
    .filter((p) => /^ppt\/slides\/slide\d+\.xml$/.test(p))
    .sort(
      (a, b) =>
        Number(a.match(/slide(\d+)/)[1]) - Number(b.match(/slide(\d+)/)[1]),
    );
  if (!paths.length || paths.length > 250)
    throw Error("Bài giảng cần có từ 1 đến 250 slide.");
  return {
    count: paths.length,
    async slide(index) {
      const path = paths[index];
      if (!path) throw Error("Slide không tồn tại.");
      const parser = new DOMParser(),
        doc = parser.parseFromString(
          decoder.decode(await get(path)),
          "application/xml",
        );
      const text = [...doc.getElementsByTagName("a:p")]
        .map((p) =>
          [...p.getElementsByTagName("a:t")].map((t) => t.textContent).join(""),
        )
        .filter(Boolean);
      const relDoc = parser.parseFromString(
        decoder.decode(
          (await get(path.replace("slides/", "slides/_rels/") + ".rels")) ||
            new Uint8Array(),
        ),
        "application/xml",
      );
      const images = [];
      for (const rel of relDoc.getElementsByTagName("Relationship")) {
        if (
          rel.getAttribute("TargetMode") === "External" ||
          !/\/image$/.test(rel.getAttribute("Type") || "")
        )
          continue;
        const target = rel.getAttribute("Target") || "";
        const url = new URL(
          target,
          "https://reference.invalid/" + path,
        ).pathname.slice(1);
        if (
          !/^ppt\/media\/[\w. -]+\.(png|jpe?g|webp|gif)$/i.test(url) ||
          images.length >= 12
        )
          continue;
        const data = await get(url);
        if (data)
          images.push(
            new Blob([data], {
              type: /\.png$/i.test(url)
                ? "image/png"
                : /\.webp$/i.test(url)
                  ? "image/webp"
                  : /\.gif$/i.test(url)
                    ? "image/gif"
                    : "image/jpeg",
            }),
          );
      }
      return { text, images };
    },
  };
}
export function createPptReference({
  escapeHTML: e,
  toast,
  store: customStore,
}) {
  let dbPromise,
    active = null,
    deck = null,
    at = 0,
    urls = [],
    epoch = 0;
  const $ = (s) => document.querySelector(s),
    release = () => {
      for (const u of urls) URL.revokeObjectURL(u);
      urls = [];
    };
  const db = () =>
    (dbPromise ??= new Promise((yes, no) => {
      if (!globalThis.indexedDB)
        return no(Error("Trình duyệt chưa hỗ trợ lưu bài giảng."));
      const r = indexedDB.open("bong-ppt-reference-v1", 1);
      r.onupgradeneeded = () =>
        r.result.createObjectStore("decks", { keyPath: "id" });
      r.onsuccess = () => yes(r.result);
      r.onerror = () => no(r.error);
    }));
  const run = async (mode, fn) => {
    const d = await db();
    return new Promise((yes, no) => {
      const tx = d.transaction("decks", mode),
        r = fn(tx.objectStore("decks"));
      let out;
      r.onsuccess = () => (out = r.result);
      tx.oncomplete = () => yes(out);
      tx.onerror = () => no(tx.error);
      tx.onabort = () =>
        no(tx.error || Error("Không đủ dung lượng lưu bài giảng."));
    });
  };
  const store = customStore || {
    list: () => run("readonly", (s) => s.getAll()),
    get: (id) => run("readonly", (s) => s.get(id)),
    put: (d) => run("readwrite", (s) => s.put(d)),
  };
  function html() {
    return `<section class="ppt-reference-box"><div><span class="eyebrow">POWERPOINT THAM CHIẾU · HIỆN SẴN</span><h2>Bài giảng của mẹ</h2><p>Thêm PPT/PPTX để mở lại khi học. Tệp riêng được giữ trên thiết bị này.</p></div><label class="primary ppt-upload-label">＋ Thêm PowerPoint<input type="file" id="ppt-reference-upload" accept=".ppt,.pptx" hidden></label><p id="ppt-reference-status" role="status"></p><div id="ppt-reference-list"></div><section id="ppt-reference-preview" hidden></section><p class="translation">PPTX xem tham chiếu chữ và ảnh theo từng slide. Mở tệp gốc bằng PowerPoint để xem bố cục, hiệu ứng và chỉnh sửa đầy đủ. Các bài giảng có sẵn nằm ngay bên dưới.</p></section>`;
  }
  async function mount() {
    const input = $("#ppt-reference-upload");
    if (!input || input.dataset.referenceBound) return;
    input.dataset.referenceBound = "true";
    epoch++;
    release();
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      input.disabled = true;
      try {
        if (!/\.pptx?$/i.test(file.name) || file.size > 50 * 1024 * 1024)
          throw Error("Chọn tệp .ppt hoặc .pptx, tối đa 50 MB.");
        if (/\.pptx$/i.test(file.name)) await readPptx(file);
        else {
          const h = new Uint8Array(await file.slice(0, 8).arrayBuffer());
          if (h[0] !== 0xd0 || h[1] !== 0xcf)
            throw Error("Tệp .ppt chưa đúng định dạng.");
        }
        const id =
          "ppt-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
        await store.put({ id, name: file.name.slice(0, 140), blob: file });
        await list();
        if ($("#ppt-reference-status"))
          $("#ppt-reference-status").textContent =
            "✓ Đã lưu bài giảng trên thiết bị. Bấm Mở tham chiếu để xem.";
      } catch (error) {
        toast(error.message);
      } finally {
        input.disabled = false;
        input.value = "";
      }
    };
    await list();
  }
  async function list() {
    try {
      const items = await store.list(),
        root = $("#ppt-reference-list");
      if (root)
        root.innerHTML = items.length
          ? items
              .map(
                (d) =>
                  `<article><b>${e(d.name)}</b><button class="secondary" data-action="ppt-reference-open" data-id="${e(d.id)}">Mở tham chiếu</button></article>`,
              )
              .join("")
          : "<p>Chưa thêm tệp riêng. Mẹ vẫn học được các PPT có sẵn bên dưới.</p>";
    } catch (error) {
      const root = $("#ppt-reference-status");
      if (root) root.textContent = error.message;
    }
  }
  async function show() {
    const ticket = ++epoch;
    let slide = null,
      previewError = "";
    try {
      slide = deck ? await deck.slide(at) : null;
    } catch (error) {
      previewError = error.message;
    }

    if (ticket !== epoch || !$("#ppt-reference-preview")) return;
    release();
    const original = URL.createObjectURL(active.blob);
    urls.push(original);
    const images = (slide?.images || [])
      .map((blob) => {
        const u = URL.createObjectURL(blob);
        urls.push(u);
        return `<img src="${u}" alt="Tranh trong slide ${at + 1}">`;
      })
      .join("");
    const root = $("#ppt-reference-preview");
    root.hidden = false;
    root.innerHTML = `<header><h3>${e(active.name)}</h3><a class="primary" href="${original}" download="${e(active.name)}">Mở / tải tệp gốc</a></header>${slide ? `<nav><button data-action="ppt-reference-prev" ${at === 0 ? "disabled" : ""}>← Slide trước</button><b>Slide ${at + 1}/${deck.count}</b><button data-action="ppt-reference-next" ${at === deck.count - 1 ? "disabled" : ""}>Slide sau →</button></nav><div class="ppt-reference-content"><div>${slide.text.map((t) => `<p>${e(t)}</p>`).join("") || "<p>Slide này không có chữ để trích đọc.</p>"}</div><div>${images}</div></div>` : previewError ? `<p>${e(previewError)}</p><p>Tệp gốc vẫn được giữ đầy đủ ở nút Mở / tải tệp gốc.</p>` : "<p>Tệp PPT cũ đã được lưu. Mẹ mở bằng PowerPoint, hoặc lưu thành PPTX để xem chữ và ảnh ngay trong web.</p>"}`;
  }
  async function action(name, b) {
    try {
      if (name === "ppt-reference-open") {
        active = await store.get(b.dataset.id);
        if (!active) return;
        deck = /\.pptx$/i.test(active.name)
          ? await readPptx(active.blob)
          : null;
        at = 0;
        await show();
        $("#ppt-reference-preview")?.scrollIntoView?.({ block: "start" });
      } else if (name === "ppt-reference-prev" && deck && at > 0) {
        at--;
        await show();
      } else if (name === "ppt-reference-next" && deck && at + 1 < deck.count) {
        at++;
        await show();
      }
    } catch (error) {
      toast(error.message);
    }
  }
  window.addEventListener("pagehide", release);
  return { html, mount, action };
}
