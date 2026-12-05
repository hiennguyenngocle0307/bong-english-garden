"""Pre-record the family-talk lines, each person with their own voice (Microsoft neural voices, edge-tts).

    node tools/family_voice_collect.mjs     # -> tools/family-voice-jobs.json
    python tools/make_family_voice.py       # -> dist/assets/family-voice/*.mp3 + manifest.json

Ba = a man's voice (Guy), Mẹ = Jenny, Sữa = the child voice Ana, a little higher.
Ba also reads Bông's lines as the model sentence. Only new or changed lines are generated.
This sends the dialogue text to Microsoft's online speech service.
"""
import asyncio
import json
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
JOBS = ROOT / "tools" / "family-voice-jobs.json"
OUT = ROOT / "dist" / "assets" / "family-voice"
VOICES = {
    "dad": ("en-US-GuyNeural", "-10%", "+0Hz"),
    "mom": ("en-US-JennyNeural", "-12%", "+0Hz"),
    "sua": ("en-US-AnaNeural", "-8%", "+25Hz"),
}


async def speak(role, text):
    name, rate, pitch = VOICES[role]
    data = bytearray()
    async for chunk in edge_tts.Communicate(text, name, rate=rate, pitch=pitch).stream():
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
                path.write_bytes(await asyncio.wait_for(speak(job["role"], job["text"]), 45))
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
    manifest = {role: {} for role in VOICES}
    for j, r in zip(jobs, results):
        if r != "failed":
            manifest[j["role"]][j["key"]] = j["file"]
    (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print({r: results.count(r) for r in set(results)}, "removed", removed)


if __name__ == "__main__":
    asyncio.run(main())
