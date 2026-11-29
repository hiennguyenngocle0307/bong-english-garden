"""Cache authored example/question audio with an actual MP3 decode check."""
import concurrent.futures,json,pathlib,urllib.parse,urllib.request,subprocess,time
root=pathlib.Path(__file__).parent/'dist'
data=json.loads((root/'skills-guide.json').read_text());items={}
for levels in data.values():
 for guide in levels.values():
  for task in guide['speaking']+[guide['writing']]:
   items[task['questionAudio']]=task['question']
   for m in task['model']:items[m['audio']]=m['en']
def fetch(item):
 path,text=item;out=root/path;out.parent.mkdir(exist_ok=True,parents=True)
 if out.exists() and out.stat().st_size>1000:return path
 for attempt in range(3):
  try:
   url='https://translate.google.com/translate_tts?'+urllib.parse.urlencode(dict(ie='UTF-8',tl='en-gb',client='tw-ob',q=text))
   with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25) as r:
    if not r.headers.get('Content-Type','').startswith('audio/'):raise ValueError('not audio')
    payload=r.read()
   if len(payload)<1000:raise ValueError('empty audio')
   out.write_bytes(payload)
   subprocess.run(['ffmpeg','-v','error','-i',str(out),'-f','null','-'],check=True,capture_output=True)
   return path
  except Exception:
   out.unlink(missing_ok=True)
   if attempt==2:raise
   time.sleep(1)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for path in pool.map(fetch,items.items()):print(path,flush=True)
print('Verified',len(items),'question/model MP3 files.')
