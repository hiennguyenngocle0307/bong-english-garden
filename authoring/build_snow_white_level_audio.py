"""Refresh just the A1 and B1 clips for the revised illustrated Snow White tale."""
import json,re,subprocess,time
from concurrent.futures import ThreadPoolExecutor,as_completed
from pathlib import Path
from hashlib import sha256
from gtts import gTTS
ROOT=Path(__file__).resolve().parents[1]
levels=json.loads((ROOT/'authoring/story-reader-levels.json').read_text())
folder=ROOT/'dist/assets/story-level-audio';folder.mkdir(exist_ok=True)
manifest_path=folder/'manifest.json';manifest=json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
jobs=[]
for level in ('a1','b1'):
 d=levels[level]['snow-white']
 for i,page in enumerate(d['pages']):
  for n,line in enumerate(s.strip() for s in re.findall(r'[^.!?]+[.!?]+(?:[”\'\"]|$)?|[^.!?]+$',page['en']) if s.strip()):
   jobs.append((f'snow-white-{level}-p{i}-s{n}',line,'en'))
  jobs.append((f'snow-white-{level}-p{i}-vi',page['vi'],'vi'))
def work(job):
 key,text,lang=job;digest=sha256(text.encode()).hexdigest();f=folder/(key+'.mp3')
 for attempt in range(4):
  try:
   if not f.exists() or manifest.get(key,{}).get('hash')!=digest:
    gTTS(text,lang=lang,timeout=25).save(str(f)+'.tmp');Path(str(f)+'.tmp').replace(f)
   seconds=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(f)]))
   if not .2<seconds<120:raise ValueError(key)
   return key,{'src':'assets/story-level-audio/'+f.name,'hash':digest,'language':lang,'seconds':round(seconds,2),'voice':'Synthetic educational reading'}
  except Exception:
   if attempt==3:raise
   time.sleep(attempt+1)
with ThreadPoolExecutor(max_workers=4) as pool:
 for future in as_completed([pool.submit(work,job) for job in jobs]):
  key,value=future.result();manifest[key]=value
manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=1)+'\n')
(ROOT/'dist/story-level-audio.js').write_text('export const storyLevelAudio = '+json.dumps(manifest,ensure_ascii=False,indent=1)+';\n')
print(f'Updated {len(jobs)} A1 and B1 Snow White clips.')
