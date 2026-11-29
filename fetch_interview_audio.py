import json,concurrent.futures,pathlib,urllib.parse,urllib.request,subprocess,time
root=pathlib.Path(__file__).parent/'dist';data=json.loads((root/'speaking-interview.json').read_text());items=[]
for levels in data.values():
 for task in levels.values():
  for q in task['questions']:items.extend([(q['audio'],q['en']),(q['modelAudio'],q['model'])])
def fetch(item):
 src,text=item;p=root/src;p.parent.mkdir(parents=True,exist_ok=True)
 if not(p.exists() and p.stat().st_size>1000):
  for attempt in range(3):
   try:
    url='https://translate.google.com/translate_tts?'+urllib.parse.urlencode(dict(ie='UTF-8',tl='en-gb',client='tw-ob',q=text))
    with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=25) as r:
     assert r.headers.get('Content-Type','').startswith('audio/');p.write_bytes(r.read())
    break
   except Exception:
    p.unlink(missing_ok=True)
    if attempt==2:raise
    time.sleep(1)
 subprocess.run(['ffmpeg','-v','error','-i',str(p),'-f','null','-'],capture_output=True,check=True)
 return src
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
 for src in pool.map(fetch,items):print(src,flush=True)
print('Verified',len(items),'individual question/model MP3s.')
