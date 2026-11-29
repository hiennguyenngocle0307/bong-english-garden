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
