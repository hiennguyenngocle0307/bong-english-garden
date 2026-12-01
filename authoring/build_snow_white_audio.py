"""Refresh only the revised Snow White reader audio and retain other cached clips."""
import json,re,subprocess,time
from concurrent.futures import ThreadPoolExecutor,as_completed
from pathlib import Path
from hashlib import sha256
from gtts import gTTS
ROOT=Path(__file__).resolve().parents[1]
raw=subprocess.check_output(['node','--input-type=module','-e',"import{storyEditions}from'./dist/story-reader-content.js';process.stdout.write(JSON.stringify(storyEditions['snow-white']))"],cwd=ROOT)
book=json.loads(raw)
out=ROOT/'dist/assets/story-reader-audio';out.mkdir(exist_ok=True)
manifest_file=out/'manifest.json';manifest=json.loads(manifest_file.read_text()) if manifest_file.exists() else {}
jobs=[]
for i,p in enumerate(book['pages']):
 for n,text in enumerate(s.strip() for s in re.findall(r'[^.!?]+[.!?]+(?:[”\'\"]|$)?|[^.!?]+$',p['en']) if s.strip()):jobs.append((f'snow-white-p{i}-s{n}',text,'en'))
 jobs.append((f'snow-white-p{i}-vi',p['vi'],'vi'))
def work(job):
 key,text,lang=job;digest=sha256(text.encode()).hexdigest();path=out/(key+'.mp3')
 for attempt in range(4):
  try:
   if not path.exists() or manifest.get(key,{}).get('hash')!=digest:
    gTTS(text,lang=lang,timeout=25).save(str(path)+'.tmp');Path(str(path)+'.tmp').replace(path)
   seconds=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(path)]))
   if not .2<seconds<120:raise ValueError(key)
   return key,{'src':'assets/story-reader-audio/'+path.name,'seconds':round(seconds,2),'hash':digest,'language':lang,'voice':'Synthetic educational reading'}
  except Exception:
   if attempt==3:raise
   time.sleep(attempt+1)
with ThreadPoolExecutor(max_workers=4) as pool:
 for future in as_completed([pool.submit(work,j) for j in jobs]):
  key,value=future.result();manifest[key]=value
manifest_file.write_text(json.dumps(manifest,ensure_ascii=False,indent=1)+'\n')
(ROOT/'dist/story-reader-audio.js').write_text('export const storyReaderAudio = '+json.dumps(manifest,ensure_ascii=False,indent=1)+';\n')
print(f'Updated {len(jobs)} Snow White audio clips.')
