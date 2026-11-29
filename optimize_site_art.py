"""Keep original artwork in authoring; publish compact WebP illustrations at the same dimensions."""
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).parent;assets=ROOT/'dist/assets';source=ROOT/'authoring/art';source.mkdir(exist_ok=True)
for stem in ['goldilocks-garden','everybody-atlas','everybody-upper-atlas']:
 original=assets/(stem+'.png');retained=source/original.name
 if original.exists():original.rename(retained)
 assert retained.exists();image=Image.open(retained);image.save(assets/(stem+'.webp'),quality=90,method=6)
for path in (ROOT/'dist').iterdir():
 if path.suffix in ['.js','.css','.html','.json']:
  text=path.read_text()
  for stem in ['goldilocks-garden','everybody-atlas','everybody-upper-atlas']:text=text.replace(stem+'.png',stem+'.webp')
  path.write_text(text)
print('Published three same-size WebP decorations; originals retained in authoring/art.')
