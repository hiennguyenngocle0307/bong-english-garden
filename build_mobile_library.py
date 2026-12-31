"""Run after changing dist files, before publishing the optional offline library."""
import hashlib
import json
from pathlib import Path

root = Path(__file__).resolve().parent / "dist"
out = root / "offline-index.json"
items = []
for p in sorted(root.rglob("*")):
    if not p.is_file() or p == out or p.name in {".nojekyll", "service-worker.js", "garden-sw.js", "android-release.json"}:
        continue
    name = p.relative_to(root).as_posix()
    core = not name.startswith("assets/") or name.startswith(("assets/fashion-world/", "assets/world-culture-map.json", "assets/bong-bay/", "assets/life-town-stickers/", "assets/family-stickers/", "assets/sky/", "assets/words/")) or name == "assets/goldilocks-garden.webp"
    items.append([name, p.stat().st_size, hashlib.sha256(p.read_bytes()).hexdigest()[:20], int(core)])
items.sort(key=lambda entry: -entry[3])
out.write_text(json.dumps(items, ensure_ascii=False, separators=(",", ":"))+"\n")
print(len(items), "files,", sum(e[1] for e in items), "bytes")
