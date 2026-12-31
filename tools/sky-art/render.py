"""Render the sky world's islands, planets, pets and icons.

python tools/sky-art/render.py [name ...] [--quick]
Pictures go to dist/assets/sky/. Uses the installed Microsoft Edge through Playwright.
"""
import base64, functools, http.server, io, sys, threading, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
dist = here.parent.parent / "dist"
out = dist / "assets" / "sky"
out.mkdir(parents=True, exist_ok=True)

class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        path = path.split("?")[0].lstrip("/")
        return str(dist / path if path.startswith("city/") else here / path)
    def log_message(self, *a): pass

args = [a for a in sys.argv[1:] if not a.startswith("--")]
samples = 24 if "--quick" in sys.argv else 128
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    page = b.new_page()
    page.set_default_timeout(180000)
    page.on("console", lambda m: print("console", m.text[:300]))
    page.on("pageerror", lambda m: print("ERROR", m))
    page.goto(f"http://127.0.0.1:{server.server_port}/render.html")
    names = [n for n in page.evaluate("names()") if not args or any(n.startswith(a) for a in args)]
    for n in names:
        t = time.time()
        data = page.evaluate("([n,s])=>shoot(n,s)", [n, samples])
        im = Image.open(io.BytesIO(base64.b64decode(data.split(",")[1])))
        im.save(out / f"{n}.webp", quality=80 if n.startswith("land") else 86, method=6, alpha_quality=90)
        print(n, round(time.time() - t, 1), "s", (out / f"{n}.webp").stat().st_size // 1024, "KB", flush=True)
    b.close()
