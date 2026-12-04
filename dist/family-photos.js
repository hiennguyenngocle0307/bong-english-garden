const STORAGE_KEY = "bong-family-photos-v1";
const PEOPLE = {
  dad: { name: "Ba Thắng", emoji: "👨🏻", src: "assets/family-stickers/dad.webp", shape: "circle" },
  mom: { name: "Mẹ Hiền", emoji: "👩🏻", src: "assets/family-stickers/mom.webp", shape: "heart" },
  bong: { name: "Bông", emoji: "🌸", src: "assets/family-stickers/bong.webp", shape: "circle" },
  sua: { name: "Sữa", emoji: "🧸", src: "assets/family-stickers/sua.webp", shape: "star" },
  uncleNam: { name: "Chú Nam", emoji: "👨🏻‍🍳", src: "", shape: "circle" },
};

function escapeAttr(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function createFamilyPhotos({ toast = () => {} } = {}) {
  let dialog;
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return value && typeof value === "object" ? value : {};
    } catch { return {}; }
  };
  const photos = read();
  const source = (person) => photos[person] || PEOPLE[person]?.src || "";

  function sticker(person, className = "", label = "") {
    const p = PEOPLE[person];
    if (!p) return "";
    const hasUpload = !!photos[person];
    const hasSourceSticker = !!p.src && !hasUpload;
    const image = source(person) ? `<img class="family-photo" src="${escapeAttr(source(person))}" alt="${escapeAttr(label || p.name)}" data-person="${person}" loading="lazy">` : "";
    return `<span class="family-sticker family-${person} ${p.shape} ${escapeAttr(className)} ${hasUpload ? "has-photo" : ""} ${hasSourceSticker ? "source-sticker" : ""}" data-family-sticker="${person}" role="img" aria-label="${escapeAttr(label || p.name)}"><span class="family-photo-placeholder" aria-hidden="true">${p.emoji}</span>${image}<i aria-hidden="true">${person === "mom" ? "💛" : "✨"}</i></span>`;
  }

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(photos)); return true; }
    catch { toast("Ảnh chưa được lưu. Mẹ thử ảnh nhỏ hơn nhé."); return false; }
  }

  function refresh() {
    for (const sticker of document.querySelectorAll(".family-sticker[data-family-sticker]")) {
      const person = sticker.dataset.familySticker, next = source(person);
      let img = sticker.querySelector("img.family-photo");
      if (next && !img) {
        img = document.createElement("img"); img.className = "family-photo"; img.alt = sticker.getAttribute("aria-label") || PEOPLE[person]?.name || ""; img.dataset.person = person; img.loading = "lazy"; sticker.insertBefore(img, sticker.querySelector("i"));
      }
      if (img && next && img.getAttribute("src") !== next) img.src = next;
      sticker.classList.toggle("has-photo", !!photos[person]);
      sticker.classList.toggle("source-sticker", !!PEOPLE[person]?.src && !photos[person]);
    }
  }

  function markLoaded(event) {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.matches("img.family-photo")) return;
    img.closest(".family-sticker")?.classList.toggle("has-photo", img.naturalWidth > 0);
  }
  document.addEventListener("load", markLoaded, true);
  document.addEventListener("error", markLoaded, true);

  function html() {
    return `<dialog class="family-photo-dialog" aria-labelledby="family-photo-title"><form method="dialog" class="family-photo-dialog-head"><div><span>GÓC ẢNH GIA ĐÌNH</span><h2 id="family-photo-title">Ảnh sticker của gia đình 📷</h2></div><button aria-label="Đóng">✕</button></form><p>Chọn ảnh từ điện thoại hoặc máy tính. Ảnh được thu nhỏ và lưu trên thiết bị này.</p><div class="family-photo-slots">${Object.entries(PEOPLE).map(([id, p]) => `<section class="family-photo-slot"><div class="family-photo-preview">${sticker(id, "family-photo-large")}</div><b>${p.name}</b><label class="family-upload-button" for="family-upload-${id}">📷 Chọn ảnh</label><input id="family-upload-${id}" data-family-upload="${id}" type="file" accept="image/*" hidden>${photos[id] ? `<button type="button" class="family-reset-button" data-action="family-photo-reset" data-person="${id}">Dùng ảnh mặc định</button>` : `<small>Ảnh chưa được thêm</small>`}</section>`).join("")}</div><small class="family-photo-note">Ảnh ở lại trong trình duyệt và không được gửi lên website.</small></dialog>`;
  }

  function ensureDialog() {
    if (dialog?.isConnected) return dialog;
    if (!dialog || !dialog.isConnected) {
      const holder = document.createElement("div");
      holder.innerHTML = html();
      dialog = holder.firstElementChild;
      document.body.append(dialog);
      dialog.addEventListener("change", onChange);
      dialog.addEventListener("close", () => {
        // Updating a photo closes and immediately reopens the same dialog.
        // Ignore the queued close event if it has already been reopened.
        if (!dialog?.open) { dialog?.remove(); dialog = null; }
      });
    }
    return dialog;
  }

  function open() {
    const dlg = ensureDialog();
    if (!dlg.open) dlg.showModal();
  }

  function imageData(file) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) return reject(new Error("Mẹ chọn một ảnh nhé."));
      if (file.size > 12 * 1024 * 1024) return reject(new Error("Ảnh hơi lớn. Mẹ chọn ảnh dưới 12 MB nhé."));
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        const scale = Math.min(1, 640 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) return reject(new Error("Ảnh chưa xử lý được trên thiết bị này."));
        context.fillStyle = "#fffaf5";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        let result = canvas.toDataURL("image/webp", 0.8);
        if (!result.startsWith("data:image/webp")) result = canvas.toDataURL("image/jpeg", 0.78);
        resolve(result);
      };
      image.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Ảnh chưa mở được. Mẹ thử chọn ảnh khác nhé.")); };
      image.src = url;
    });
  }

  async function onChange(event) {
    const input = event.target.closest("[data-family-upload]");
    if (!input || !input.files?.[0]) return;
    const person = input.dataset.familyUpload;
    try {
      const previous = photos[person];
      photos[person] = await imageData(input.files[0]);
      if (!persist()) { if (previous) photos[person] = previous; else delete photos[person]; return; }
      toast(`Đã lưu ảnh ${PEOPLE[person].name} trên thiết bị này.`);
      const wasOpen = !!dialog?.open;
      if (wasOpen) {
        dialog.close();
        open();
      }
      refresh();
      document.dispatchEvent(new CustomEvent("familyphotoschange", { detail: { person } }));
    } catch (error) {
      toast(error.message || "Chưa nạp được ảnh. Mẹ thử lại nhé.");
    }
  }

  function resetPhoto(person) {
    if (!PEOPLE[person]) return;
    delete photos[person];
    if (!persist()) return;
    const wasOpen = !!dialog?.open;
    if (wasOpen) { dialog.close(); open(); }
    refresh();
    document.dispatchEvent(new CustomEvent("familyphotoschange", { detail: { person } }));
    toast(`Đã khôi phục khung ảnh ${PEOPLE[person].name}.`);
  }

  function action(name, button) {
    if (name === "family-photo-open") open();
    if (name === "family-photo-reset") resetPhoto(button?.dataset.person);
  }

  return { sticker, open, action, refresh, get: (person) => photos[person] || null };
}
