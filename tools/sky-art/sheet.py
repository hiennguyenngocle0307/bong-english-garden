"""Contact sheet of dist/assets/sky for a quick look: python sheet.py out.png prefix..."""
import sys
from pathlib import Path
from PIL import Image
d=Path(__file__).resolve().parents[2]/"dist/assets/sky"
f=[p for a in sys.argv[2:] for p in sorted(d.glob(a+"*.webp"))]
n=min(5,len(f));c=420 if len(f)>4 else 700
s=Image.new("RGB",(n*c,-(-len(f)//n)*c),"#8fd0f5")
for i,p in enumerate(f):
    m=Image.open(p).convert("RGBA");m.thumbnail((c-10,c-10));s.paste(m,(i%n*c+5,i//n*c+5),m)
s.save(sys.argv[1])
