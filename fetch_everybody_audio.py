"""Host each short book pattern, vocabulary item and reflex cue as checked MP3."""
import concurrent.futures,json,pathlib,urllib.parse,urllib.request,subprocess,time,shutil
root=pathlib.Path(__file__).parent/'dist';data=json.loads((root/'everybody-lessons.json').read_text());groups={}
for l in data['lessons']:
 items=[(w['audio'],w['en']) for w in l['words']]+[(m['audio'],m['en']) for m in l['models']]
 for r in l['reflex']:items.extend([(r['cue_audio'],r['cue_en']),(r['answer_audio'],r['answer_en'])])
 for path,text in items:groups.setdefault(text,[]).append(path)
def fetch(item):
 text,paths=item;out=root/paths[0];out.parent.mkdir(exist_ok=True,parents=True)
 if not(out.exists() and out.stat().st_size>1000):
  for attempt in range(3):
   try:
    url='https://translate.google.com/translate_tts?'+urllib.parse.urlencode(dict(ie='UTF-8',tl='en-us',client='tw-ob',q=text))
    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25) as r:
     if not r.headers.get('Content-Type','').startswith('audio/'):raise ValueError('not audio')
     payload=r.read()
    if len(payload)<1000:raise ValueError('empty audio')
    out.write_bytes(payload);break
   except Exception:
    out.unlink(missing_ok=True)
    if attempt==2:raise
    time.sleep(1)
 subprocess.run(['ffmpeg','-v','error','-i',str(out),'-f','null','-'],check=True,capture_output=True)
 for path in paths[1:]:
  target=root/path
  if target!=out:shutil.copyfile(out,target)
 return len(paths)
count=0
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for n in pool.map(fetch,groups.items()):count+=n;print('Prepared',count,'clips',flush=True)
print('Verified',count,'Everybody Up MP3 paths from',len(groups),'unique utterances.')
