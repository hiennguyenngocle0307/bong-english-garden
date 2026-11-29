"""Encode source-audio practice chapters from checked source timestamps.

Timings were derived from provided Cambridge recordings, aligned to the supplied
PDF tapescripts using local Whisper tiny.en word timings and source silence
boundaries. No synthetic speech replaces the original recordings. The fixed
alignment manifest makes rebuilds require ffmpeg, not an ASR model download.
The original full exam recordings are deliberately unchanged.
"""
import concurrent.futures,hashlib,json,subprocess
from pathlib import Path
ROOT=Path(__file__).parent/'dist';BASE=Path(__file__).parent
TIMINGS=json.loads((BASE/'audio-section-timings.json').read_text());SCRIPTS=json.loads((ROOT/'listening-content.json').read_text());OUT=ROOT/'assets/audio-sections';OUT.mkdir(parents=True,exist_ok=True)
METHOD='PDF transcript and source-silence alignment using local Whisper tiny.en word timestamps; first pass only.'
ENCODING='mp3-48k-mono-22050-v2'
def duration(path):
 return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(path)],text=True))
def cut(job):
 src,start,end,rel=job;target=ROOT/rel
 if not target.exists():
  subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{start:.3f}','-i',str(ROOT/src),'-t',f'{end-start:.3f}','-ac','1','-ar','22050','-c:a','libmp3lame','-b:a','48k',str(target)],check=True)
 assert target.stat().st_size>1000
 subprocess.run(['ffmpeg','-v','error','-i',str(target),'-f','null','-'],stdout=subprocess.DEVNULL,stderr=subprocess.PIPE,check=True)
 return rel,duration(target)
def filename(paper,level,part,section,src,start,end):
 digest=hashlib.sha256(f'{HASHES[src]}|{start:.3f}|{end:.3f}|{ENCODING}'.encode()).hexdigest()[:12]
 return f'assets/audio-sections/{paper}-{level}-part-{part}-{section}-{digest}.mp3'
HASHES={src:hashlib.sha256((ROOT/src).read_bytes()).hexdigest() for src in {p['sourceSrc'] for ls in TIMINGS.values() for l in ls.values() for p in l['parts'].values()}}
result={'v1':{},'v2':{}};jobs=[]
for paper,levels in TIMINGS.items():
 for level,group in levels.items():
  result[paper][level]={'parts':{}}
  for part,timing in group['parts'].items():
   src=timing['sourceSrc'];start=timing['sourceStart'];end=timing['sourceEnd']
   full=src if paper=='v2' else filename(paper,level,part,'full',src,start,end)
   if paper=='v1':jobs.append((src,start,end,full))
   cfg=dict(src=full,duration=round(end-start,3),sourceSrc=src,sourceStart=start,sourceEnd=end,sourceSha256=HASHES[src],label=f'Nghe toàn Part {part}',sections=[],notice_vi='Các đoạn tự luyện dùng giọng đọc gốc ở lượt nghe đầu; file toàn Part giữ cả lượt lặp của đề.')
   result[paper][level]['parts'][part]=cfg
   raw=SCRIPTS[paper][level]['parts'][part]['messages'];stop=next((i for i,m in enumerate(raw) if m['speaker']=='R' and m['text'].lower().startswith('now listen to part') and 'again' in m['text'].lower()),len(raw));msgs=raw[:stop]
   for clip in timing['sections']:
    a,b=round(clip['start'],3),round(clip['end'],3);assert start<=a<b<=end
    rel=filename(paper,level,part,clip['id'],src,a,b);jobs.append((src,a,b,rel));selected=[msgs[i] for i in clip['messageIndices']]
    cfg['sections'].append(dict(id=clip['id'],label=clip['label'],question=clip.get('question'),src=rel,start=round(a-start,3),end=round(b-start,3),sourceStart=a,sourceEnd=b,duration=round(b-a,3),messages=selected,transcript='\n'.join(m['speaker']+': '+m['text'] for m in selected),alignmentCoverage=clip['alignmentCoverage'],sourcePass=1))
    assert clip['alignmentCoverage']>=.8
print('Encoding/checking',len(jobs),'source clips…',flush=True)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for at,(rel,actual) in enumerate(pool.map(cut,jobs),1):
  for levels in result.values():
   for level in levels.values():
    for part in level['parts'].values():
     if part['src']==rel:part['duration']=round(actual,3)
     for section in part['sections']:
      if section['src']==rel:section['duration']=round(actual,3)
  if at%12==0:print('Verified',at,'/',len(jobs),flush=True)
# Remove stale clips from earlier timings only after every current cut validates.
expected={rel for _,_,_,rel in jobs}
for old in OUT.glob('*.mp3'):
 if str(old.relative_to(ROOT)) not in expected:old.unlink()
(ROOT/'audio-sections.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
print('DONE:',len(jobs),'MP3 files;',sum(len(p['sections']) for ls in result.values() for l in ls.values() for p in l['parts'].values()),'practice sections; 28 Parts.',flush=True)
