// Personal MP3s stay on this device, outside progress exports and public hosting.
export const requestedSongs = [
  { id: "local-raining-tacos", name: "Raining Tacos", artist: "Parry Gripp" },
  { id: "local-alone", name: "Alone", artist: "Alan Walker" },
  { id: "local-cinderella", name: "Cinderella", artist: "Bản MP3 mẹ chọn" },
  { id: "local-dance-monkey", name: "Dance Monkey", artist: "Tones and I" },
  {
    id: "local-alan-walker",
    name: "Alan Walker · bài khác",
    artist: "Bản MP3 mẹ chọn",
  },
];
export const personalMusicLimit = 30;
export const isPersonalMusicId = (id) =>
  typeof id === "string" &&
  (requestedSongs.some((s) => s.id === id) ||
    /^local-file-[0-9]{13}-[a-z0-9]{6,10}$/.test(id));
const cleanText = (value, fallback, max = 100) =>
  typeof value === "string"
    ? value
        .replace(/[\u0000-\u001f\u007f]/g, "")
        .trim()
        .slice(0, max) || fallback
    : fallback;
export function cleanMusicMetadata(song) {
  if (!song || !isPersonalMusicId(song.id)) return null;
  const preset = requestedSongs.find((s) => s.id === song.id);
  return {
    id: song.id,
    name: preset?.name || cleanText(song.name, "Bài MP3 của Bông"),
    artist: preset?.artist || cleanText(song.artist, "MP3 trên thiết bị", 80),
    local: true,
  };
}
export function newMusicMetadata(file) {
  let suffix = "";
  while (suffix.length < 6) suffix += Math.random().toString(36).slice(2);
  return cleanMusicMetadata({
    id: "local-file-" + Date.now() + "-" + suffix.slice(0, 8),
    name: String(file?.name || "Bài MP3 của Bông").replace(/\.mp3$/i, ""),
    artist: "MP3 trên thiết bị",
  });
}
export async function validateMusicFile(file) {
  if (!file || file.size < 1000 || file.size > 30 * 1024 * 1024)
    throw Error("Con chọn file MP3 từ 1 KB đến 30 MB nhé.");
  const p = new Uint8Array(await file.slice(0, 3).arrayBuffer());
  if (
    !(
      (p[0] === 73 && p[1] === 68 && p[2] === 51) ||
      (p[0] === 255 && (p[1] & 224) === 224)
    )
  )
    throw Error(
      "File này chưa đúng định dạng MP3. Đổi đuôi tên file không chuyển được định dạng nhé.",
    );
  return true;
}
export function createMusicFileStore() {
  let dbPromise;
  const db = () =>
    (dbPromise ??= new Promise((resolve, reject) => {
      if (!globalThis.indexedDB) {
        reject(Error("Thiết bị chưa hỗ trợ lưu MP3."));
        return;
      }
      const r = indexedDB.open("bong-music-files-v1", 1);
      r.onupgradeneeded = () =>
        r.result.createObjectStore("songs", { keyPath: "id" });
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    }));
  async function run(mode, operation) {
    const d = await db();
    return new Promise((resolve, reject) => {
      const tx = d.transaction("songs", mode),
        r = operation(tx.objectStore("songs"));
      let value;
      r.onsuccess = () => (value = r.result);
      tx.oncomplete = () => resolve(value);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () =>
        reject(tx.error || Error("Không đủ dung lượng để lưu MP3."));
    });
  }
  return {
    async list() {
      return (await run("readonly", (s) => s.getAll())).map(
        ({ blob, ...meta }) => meta,
      );
    },
    get: (id) => run("readonly", (s) => s.get(id)),
    async put(song, file) {
      await validateMusicFile(file);
      song = cleanMusicMetadata(song);
      if (!song) throw Error("Thông tin bài MP3 chưa hợp lệ.");
      return run("readwrite", (s) =>
        s.put({
          ...song,
          local: true,
          blob: file,
          size: file.size,
          added: Date.now(),
        }),
      );
    },
    remove: (id) => run("readwrite", (s) => s.delete(id)),
  };
}
