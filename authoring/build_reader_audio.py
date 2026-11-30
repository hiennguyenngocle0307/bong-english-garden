"""Bundle synthetic readings of our original bilingual storybook retellings."""
import json,re,subprocess,time
from concurrent.futures import ThreadPoolExecutor,as_completed
from pathlib import Path
from hashlib import sha256
from gtts import gTTS
ROOT=Path(__file__).resolve().parents[1]
editions=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{storyEditions}from'./dist/story-reader-content.js';import{openStoryEditions}from'./dist/story-open-books.js';process.stdout.write(JSON.stringify({...storyEditions,...openStoryEditions}))"],cwd=ROOT))
OUT=ROOT/'dist/assets/story-reader-audio';OUT.mkdir(exist_ok=True)
manifestfile=OUT/'manifest.json';manifest=json.loads(manifestfile.read_text()) if manifestfile.exists() else {}
jobs=[]
for book,d in editions.items():
 for i,p in enumerate(d['pages']):
  sentences=[s.strip() for s in re.findall(r'[^.!?]+[.!?]+(?:[”\'\"]|$)?|[^.!?]+$',p['en']) if s.strip()]
  for n,text in enumerate(sentences):jobs.append((f'{book}-p{i}-s{n}',text,'en'))
  jobs.append((f'{book}-p{i}-vi',p['vi'],'vi'))
def work(job):
 key,text,lang=job;digest=sha256(text.encode()).hexdigest();p=OUT/(key+'.mp3')
 if not p.exists() or manifest.get(key,{}).get('hash')!=digest:
  for n in range(4):
   try:gTTS(text,lang=lang,timeout=25).save(str(p)+'.tmp');Path(str(p)+'.tmp').replace(p);break
   except Exception:
    if n==3:raise
    time.sleep(1+n)
 seconds=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(p)]))
 assert .2<seconds<120,key
 return key,{'src':'assets/story-reader-audio/'+p.name,'seconds':round(seconds,2),'hash':digest,'language':lang,'voice':'Synthetic educational reading'}
with ThreadPoolExecutor(max_workers=4)as pool:
 for f in as_completed([pool.submit(work,j)for j in jobs]):
  k,v=f.result();manifest[k]=v;manifestfile.write_text(json.dumps(manifest,ensure_ascii=False,indent=1)+'\n');print(k,v['seconds'],flush=True)
(ROOT/'dist/story-reader-audio.js').write_text('export const storyReaderAudio = '+json.dumps(manifest,ensure_ascii=False,indent=1)+';\n')
print('Verified',len(jobs),'bilingual page/sentence MP3s.',flush=True)
