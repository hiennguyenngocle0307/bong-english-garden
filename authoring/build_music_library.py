"""Bundle 30 instrumental MP3s from the composer's CC BY 4.0 catalogue."""
from concurrent.futures import ThreadPoolExecutor,as_completed
from pathlib import Path
from urllib.parse import quote
import json,re,requests,subprocess,time
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'dist/assets/music';OUT.mkdir(parents=True,exist_ok=True)
titles=['Monkeys Spinning Monkeys','Carefree','Fluffing a Duck','Life of Riley','Pixelland','Sneaky Snitch','Local Forecast - Elevator','Local Forecast','Feelin Good','Happy Alley','Happy Boy End Theme','Happy Boy Theme','Happy Happy Game Show','Investigations','Jazz Brunch','Lobby Time','Marty Gots a Plan','Merry Go','Mischief Maker','Mister Exposition','Montauk Point','Night in Venice','Pamgaea','Quirky Dog','Rainbows','Wallpaper','Windswept','Batty McFaddin','Daily Beetle','Easy Lemon']
catalog=requests.get('https://incompetech.com/music/royalty-free/pieces.json',timeout=35).json()
old=json.loads((ROOT/'dist/music-library.js').read_text().split('=',1)[1].strip().removesuffix(';'))
known={t['name']:t['id'] for t in old}
def prepare(title):
 p=next(p for p in catalog if p['title']==title)
 assert not any(x in p['instruments'].lower() for x in ['voice','choir','vocals']),title
 id=known.get(title) or re.sub('[^a-z]','',title.lower());path=OUT/(id+'.mp3')
 url='https://incompetech.com/music/royalty-free/mp3-royaltyfree/'+quote(p['filename'])
 if not path.exists():
  for n in range(4):
   try:
    r=requests.get(url,timeout=50);r.raise_for_status();path.write_bytes(r.content);break
   except Exception:
    if n==3:raise
    time.sleep(2+n)
 duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',str(path)]))
 assert 15<duration<600 and 100000<path.stat().st_size<16*1024*1024,title
 return dict(id=id,name=title,artist='Kevin MacLeod',src='assets/music/'+path.name,source='https://incompetech.com/music/royalty-free/index.html?isrc='+p['isrc'],download=url,license='CC BY 4.0',licenseUrl='https://creativecommons.org/licenses/by/4.0/',note='Nhạc không lời; file MP3 gốc của nghệ sĩ, không chỉnh sửa.',seconds=round(duration,2),instruments=p['instruments'])
if __name__=='__main__':
 found={}
 with ThreadPoolExecutor(max_workers=4) as pool:
  for f in as_completed([pool.submit(prepare,t) for t in titles]):
   t=f.result();found[t['name']]=t;print(t['name'],t['seconds'],flush=True)
 tracks=[found[t] for t in titles];assert len(tracks)==30
 (ROOT/'dist/music-library.js').write_text('export const localMusicTracks = '+json.dumps(tracks,ensure_ascii=False,indent=1)+';\n')
 (OUT/'CREDITS.txt').write_text('30 instrumental tracks by Kevin MacLeod (incompetech.com). Original MP3 recordings, unchanged.\nLicensed under Creative Commons: By Attribution 4.0\nhttps://creativecommons.org/licenses/by/4.0/\nComposer catalogue: https://incompetech.com/music/royalty-free/\n\n'+'\n\n'.join(t['name']+' — Kevin MacLeod\n'+t['source']+'\n'+t['licenseUrl'] for t in tracks)+'\n')
 print('Bundled and decoded 30 licensed MP3s.')
