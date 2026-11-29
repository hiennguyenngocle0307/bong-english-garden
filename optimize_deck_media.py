"""Reduce the repeated decorative PPT cover image; leave lesson images, text and audio intact."""
import hashlib,io,zipfile
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).parent
hero=(ROOT/'authoring/art/goldilocks-garden.png').read_bytes();digest=hashlib.sha256(hero).digest();image=Image.open(io.BytesIO(hero)).convert('RGB');encoded=io.BytesIO();image.save(encoded,format='JPEG',quality=92,optimize=True);cover=encoded.getvalue();(ROOT/'authoring/art/goldilocks-deck-cover.jpeg').write_bytes(cover)
saved=0;count=0
for path in sorted((ROOT/'dist/assets/movers-ppt').rglob('*.pptx')):
 with zipfile.ZipFile(path) as z:entries={n:z.read(n) for n in z.namelist()}
 matches=[n for n,b in entries.items() if n.startswith('ppt/media/') and hashlib.sha256(b).digest()==digest]
 if not matches:continue
 assert len(matches)==1
 old=matches[0];new='ppt/media/garden-cover.jpeg';result={}
 for name,data in entries.items():
  if name==old:result[new]=cover
  elif name.endswith('.rels'):
   result[name]=data.replace(('/'+old).encode(),('/'+new).encode()).replace(('../media/'+Path(old).name).encode(),b'../media/garden-cover.jpeg')
  else:result[name]=data
 assert b'Extension="jpeg"' in result['[Content_Types].xml']
 stream=io.BytesIO()
 with zipfile.ZipFile(stream,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
  for name,data in result.items():z.writestr(name,data)
 # Every entry other than the cover and its relationship is byte-identical.
 with zipfile.ZipFile(io.BytesIO(stream.getvalue())) as z:
  assert z.testzip() is None
  for name,data in entries.items():
   if name!=old and not name.endswith('.rels'):assert z.read(name)==data,name
 saved+=path.stat().st_size-len(stream.getvalue());path.write_bytes(stream.getvalue());count+=1
print('Optimized',count,'decorative PPT covers; saved',round(saved/1048576,2),'MiB. All lesson text, source images and audio bytes unchanged.')
