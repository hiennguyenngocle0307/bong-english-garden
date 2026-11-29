"""Create bundled English/Vietnamese MP3 readings of our own authored stories.

Install gTTS in the authoring environment; no visitor API key is involved.
Existing files are reused only when the narration text hash matches.
"""
from concurrent.futures import ThreadPoolExecutor, as_completed
from hashlib import sha256
from pathlib import Path
import json, time, subprocess
from gtts import gTTS
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'dist/assets/story-audio';OUT.mkdir(parents=True,exist_ok=True)
content=(ROOT/'dist/story-content.js').read_text().split('export const storyBooks = ',1)[1].strip().removesuffix(';')
books=json.loads(content)
manifest_path=OUT/'manifest.json'
manifest=json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
def narrate(item):
 m,lang,index=item
 text=m['story'][index]
 if m.get('virtue'):
  v=m['virtue'];text+=' '+v['name'][index]+'. '+v['meaning'][index]+' '+v['example'][index]
 key=m['id']+'-'+lang;digest=sha256(text.encode()).hexdigest();path=OUT/(key+'.mp3')
 if manifest.get(key,{}).get('textHash')!=digest or not path.exists():
  for attempt in range(5):
   try:
    gTTS(text,lang=lang,timeout=30).save(str(path)+'.tmp');Path(str(path)+'.tmp').replace(path);break
   except Exception:
    if attempt==4: raise
    time.sleep(2+attempt*3)
 duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(path)]))
 if not (0.1 if m['id'].startswith('spelling-') else 3)<duration<400: raise ValueError(key+' duration')
 return key,{'src':'assets/story-audio/'+path.name,'language':lang,'textHash':digest,'seconds':round(duration,2),'voice':'Synthetic reading / Giọng đọc tổng hợp'}
if __name__=='__main__':
 jobs=[(m,lang,i) for b in books for m in b['missions'] for i,lang in enumerate(['en','vi'])]
 words_path=ROOT/'authoring/spelling_words.json'
 if words_path.exists():
  jobs += [(dict(id='spelling-'+w['id'],story=[w['word'],'']), 'en',0) for w in json.loads(words_path.read_text())]
 with ThreadPoolExecutor(max_workers=4) as pool:
  for future in as_completed([pool.submit(narrate,j) for j in jobs]):
   key,value=future.result();manifest[key]=value
   manifest_path.write_text(json.dumps(manifest,ensure_ascii=False,indent=1)+'\n')
   print(key,value['seconds'],flush=True)
 (ROOT/'dist/story-audio.js').write_text('export const storyAudio = '+json.dumps(manifest,ensure_ascii=False,indent=1)+';\n')
 (OUT/'README.txt').write_text('Original educational stories authored for Bông. English and Vietnamese synthetic readings created with gTTS. These are reading aids, not recordings of the historical people or fictional character actors. No visitor API key is used.\n')
 print('Verified',len(jobs),'MP3 story readings.')
