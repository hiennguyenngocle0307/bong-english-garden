"""Pre-record Mom's lines for "Học cùng Mẹ" with a woman's voice (Microsoft neural voices via edge-tts).

    node tools/mom_voice_collect.mjs      # -> tools/mom-voice-jobs.json
    python tools/make_mom_voice.py        # -> dist/assets/mom-voice/*.mp3 + manifest.json

English lines: en-US-JennyNeural, a little slower than normal for a young child.
Vietnamese lines: vi-VN-HoaiMyNeural; any English phrase inside “quotes” is read by Jenny,
so Bông never hears English with a Vietnamese accent.
Only new or changed lines are generated (existing files are kept). Lines no longer used are deleted.
This sends the lesson text to Microsoft's online speech service.
"""
import asyncio
import json
import re
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
JOBS = ROOT / "tools" / "mom-voice-jobs.json"
OUT = ROOT / "dist" / "assets" / "mom-voice"
EN = ("en-US-JennyNeural", "-12%")
VI = ("vi-VN-HoaiMyNeural", "-6%")
QUOTE = re.compile(r"“([^”]+)”")
ENGLISHY = re.compile(r"^[A-Za-z0-9 ’'?!.,…\-–_/()]+$")


def segments(text, lang):
    if lang == "en":
        return [(EN, text)]
    out, at = [], 0
    for m in QUOTE.finditer(text):
        inner = m.group(1).strip()
        if not (ENGLISHY.match(inner) and re.search(r"[A-Za-z]{3}", inner)):
            continue
        before = text[at:m.start()].strip()
        if before:
            out.append((VI, before))
        spoken = re.sub(r"\s+([?!.,])", r"\1", inner.replace("…", "").replace("___", "")).strip()
        out.append((EN, spoken or inner))
        at = m.end()
    rest = text[at:].strip(" ,")
    if rest:
        out.append((VI, rest))
    return [s for s in out if re.search(r"\w", s[1])]


async def speak(voice, text):
    data = bytearray()
    com = edge_tts.Communicate(text, voice[0], rate=voice[1])
    async for chunk in com.stream():
        if chunk["type"] == "audio":
            data += chunk["data"]
    if not data:
        raise RuntimeError(f"no audio for {text!r}")
    return bytes(data)


async def make(job, sem):
    path = OUT / job["file"]
    if path.exists() and path.stat().st_size > 0:
        return "kept"
    async with sem:
        for attempt in range(4):
            try:
                parts = [await asyncio.wait_for(speak(v, t), 45) for v, t in segments(job["text"], job["lang"])]
                path.write_bytes(b"".join(parts))  # same mp3 format for every part, so they join cleanly
                return "made"
            except Exception as err:  # network hiccups: retry
                if attempt == 3:
                    print("FAILED", job["file"], job["text"][:60], err, file=sys.stderr)
                    return "failed"
                await asyncio.sleep(2 + attempt * 3)


async def main():
    jobs = json.loads(JOBS.read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    sem = asyncio.Semaphore(4)
    results = await asyncio.gather(*(make(j, sem) for j in jobs))
    keep = {j["file"] for j in jobs}
    removed = 0
    for f in OUT.glob("*.mp3"):
        if f.name not in keep:
            f.unlink()
            removed += 1
    ok = [j for j, r in zip(jobs, results) if r != "failed"]
    manifest = {"en": {}, "vi": {}}
    for j in ok:
        manifest[j["lang"]][j["key"]] = j["file"]
    (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print({r: results.count(r) for r in set(results)}, "removed", removed)


if __name__ == "__main__":
    asyncio.run(main())
