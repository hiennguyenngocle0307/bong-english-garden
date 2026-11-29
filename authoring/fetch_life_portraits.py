"""Download attributed Wikimedia portraits for the authored biography lessons."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from html import unescape
from urllib.parse import urlsplit
import json, re, requests, time

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist/assets/lives'
OUT.mkdir(parents=True, exist_ok=True)
PEOPLE = dict(zip(
 ['curie','edison','musk','jobs','gates','einstein','newton','ada','johnson','turing','tesla','leonardo','goodall','maathai','mandela','keller','pasteur','fleming','ngoc-ky','ride'],
 ['Marie_Curie','Thomas_Edison','Elon_Musk','Steve_Jobs','Bill_Gates','Albert_Einstein','Isaac_Newton','Ada_Lovelace','Katherine_Johnson','Alan_Turing','Nikola_Tesla','Leonardo_da_Vinci','Jane_Goodall','Wangari_Maathai','Nelson_Mandela','Helen_Keller','Louis_Pasteur','Alexander_Fleming','Nguyễn_Ngọc_Ký','Sally_Ride']))
HEADERS = {'User-Agent':'BongEnglishGarden/1.0 (educational portrait attribution)'}
def get(url, **kw):
 for n in range(4):
  r=requests.get(url, headers=HEADERS, timeout=35, **kw)
  if r.status_code in [429,502,503]: time.sleep(2+n*2); continue
  r.raise_for_status(); return r
 raise RuntimeError(url)
def clean(s): return unescape(re.sub('<[^>]+>', '', s or '')).strip()
def fetch(item):
 id, page=item
 summary=get('https://en.wikipedia.org/api/rest_v1/page/summary/'+page).json()
 image=summary.get('originalimage') or summary.get('thumbnail')
 if not image: raise RuntimeError('No image: '+id)
 parts=urlsplit(image['source']).path.split('/')
 filename=unescape(requests.utils.unquote(parts[-2] if '/thumb/' in image['source'] else parts[-1]))
 data=get('https://commons.wikimedia.org/w/api.php',params={'action':'query','format':'json','titles':'File:'+filename,'prop':'imageinfo','iiprop':'url|extmetadata','iiurlwidth':420}).json()
 info=next(iter(data['query']['pages'].values())).get('imageinfo',[None])[0]
 if not info: raise RuntimeError('Missing Commons metadata: '+filename)
 meta=info.get('extmetadata',{}); val=lambda k:clean(meta.get(k,{}).get('value',''))
 license=val('LicenseShortName')
 if not any(v in license.lower() for v in ['public domain','cc by','cc0']): raise RuntimeError('Review license: '+id+' '+license)
 src=info.get('thumburl') or info['url']; r=get(src)
 ext='.png' if 'png' in r.headers.get('Content-Type','') else '.jpg'
 target=OUT/(id+ext);target.write_bytes(r.content)
 return id,dict(src='assets/lives/'+target.name,caption=summary['title'],file=info['descriptionurl'],artist=val('Artist'),credit=val('Credit'),license=license,licenseUrl=val('LicenseUrl') or 'https://commons.wikimedia.org/wiki/Commons:Licensing',modified='Resized by Wikimedia; displayed cropped in the game.')
if __name__=='__main__':
 credits=OUT/'CREDITS.json';results=json.loads(credits.read_text()) if credits.exists() else {};errors=[]
 with ThreadPoolExecutor(max_workers=1) as pool:
  futures={pool.submit(fetch,item):item[0] for item in PEOPLE.items() if item[0] not in results}
  for future,id in futures.items():
   try:
    key,value=future.result();results[key]=value;print(key,value['license'],flush=True)
   except Exception as exc: errors.append(id);print('ERROR',id,str(exc)[:180],flush=True)
 (ROOT/'dist/life-portraits.js').write_text('export const lifePortraits = '+json.dumps(results,ensure_ascii=False,indent=2)+';\n')
 (OUT/'CREDITS.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
 if errors: raise SystemExit('Missing: '+', '.join(errors))
