import concurrent.futures, json, pathlib, urllib.parse, urllib.request, subprocess, time
root=pathlib.Path(__file__).parent/'dist'
import sys
data=json.loads((root/(sys.argv[1] if len(sys.argv)>1 else 'content.json')).read_text())
items={w['audio']:w['en'] for u in data['units'] for w in u['words']}
items.update({u['exampleAudio']:u['example'] for u in data['units']})
items.update({line['audio']:line['en'] for u in data['units'] for line in u.get('shadowLines',[])})
def fetch(item):
 path,text=item;out=root/path;out.parent.mkdir(exist_ok=True,parents=True)
 if out.exists() and out.stat().st_size>1000:return path
 url='https://translate.google.com/translate_tts?'+urllib.parse.urlencode(dict(ie='UTF-8',tl='en-gb',client='tw-ob',q=text))
 for attempt in range(3):
  try:
   req=urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})
   with urllib.request.urlopen(req,timeout=25) as response:
    if not response.headers.get('Content-Type','').startswith('audio/'):raise ValueError('not audio')
    content=response.read()
   if len(content)<1000:raise ValueError('empty audio')
   out.write_bytes(content)
   subprocess.run(['ffmpeg','-v','error','-i',str(out),'-f','null','-'],check=True,capture_output=True)
   return path
  except Exception:
   if attempt==2:raise
   time.sleep(1)
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for path in pool.map(fetch,items.items()):print(path,flush=True)
print('Verified',len(items),'speech audio files.')
