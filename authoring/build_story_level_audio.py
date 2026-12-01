"""Bundle accurate synthetic MP3s for the reviewed A1/B1 story editions."""
import argparse,json,re,subprocess,time
from pathlib import Path
from hashlib import sha256
from concurrent.futures import ThreadPoolExecutor,as_completed
from gtts import gTTS
ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--levels',nargs='+',default=['a1','b1']);p.add_argument('--prune-only',action='store_true',help='Remove manifest entries whose audio no longer matches the published text; the web app will use its built-in voice.');args=p.parse_args()
data={}
for name,kind in [('story-reader-levels.json','reader'),('story-quest-levels.json','quest')]:
 f=ROOT/'authoring'/name
 if f.exists():data[kind]=json.loads(f.read_text())
OUT=ROOT/'dist/assets/story-level-audio';OUT.mkdir(exist_ok=True)
manifest_file=OUT/'manifest.json';manifest=json.loads(manifest_file.read_text()) if manifest_file.exists() else {}
jobs=[]
for level in args.levels:
 for id,d in data.get('reader',{}).get(level,{}).items():
  for i,pg in enumerate(d.get('pages',[])):
   lines=[s.strip() for s in re.findall(r'[^.!?]+[.!?]+(?:[”\'\"]|$)?|[^.!?]+$',pg['en']) if s.strip()]
   jobs.extend((f'{id}-{level}-p{i}-s{n}',text,'en') for n,text in enumerate(lines))
   jobs.append((f'{id}-{level}-p{i}-vi',pg['vi'],'vi'))
 for id,d in data.get('quest',{}).get(level,{}).items():
  for i,lang in enumerate(['en','vi']):
   parts=[d['story'][i],d['fact'][i]]
   if d.get('virtue'):parts += [d['virtue']['name'][i],d['virtue']['meaning'][i],d['virtue']['example'][i]]
   jobs.append((f'{id}-{level}-{lang}','\n\n'.join(parts),lang))
def save():
 tmp=manifest_file.with_suffix('.json.tmp');tmp.write_text(json.dumps(manifest,ensure_ascii=False,indent=1)+'\n');tmp.replace(manifest_file)
 tmp=ROOT/'dist/story-level-audio.js.tmp';tmp.write_text('export const storyLevelAudio = '+json.dumps(manifest,ensure_ascii=False,indent=1)+';\n');tmp.replace(ROOT/'dist/story-level-audio.js')
if args.prune_only:
 stale=[]
 for key,text,lang in jobs:
  if key in manifest and manifest[key].get('hash')!=sha256(text.encode()).hexdigest():
   stale.append(key);manifest.pop(key,None)
   (OUT/(key+'.mp3')).unlink(missing_ok=True)
 save();print(f'Removed {len(stale)} outdated MP3 mappings; missing/unavailable voice clips will use browser speech.',flush=True);raise SystemExit(0)
def work(job):
 key,text,lang=job;digest=sha256(text.encode()).hexdigest();file=OUT/(key+'.mp3')
 if not file.exists() or manifest.get(key,{}).get('hash')!=digest:
  for attempt in range(5):
   try:gTTS(text,lang=lang,timeout=25).save(str(file)+'.tmp');Path(str(file)+'.tmp').replace(file);break
   except Exception:
    if attempt==4:raise
    time.sleep(attempt+1)
 seconds=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(file)]))
 assert .2<seconds<180,key
 return key,{'src':'assets/story-level-audio/'+file.name,'hash':digest,'language':lang,'seconds':round(seconds,2),'voice':'Synthetic educational reading'}
with ThreadPoolExecutor(max_workers=4) as pool:
 futures=[pool.submit(work,j) for j in jobs]
 for n,f in enumerate(as_completed(futures),1):
  key,value=f.result();manifest[key]=value
  if n%20==0 or n==len(jobs):save();print(f'{n}/{len(jobs)} MP3s verified',flush=True)
save();print('COMPLETE',len(jobs),'jobs; manifest',len(manifest),'files',flush=True)
