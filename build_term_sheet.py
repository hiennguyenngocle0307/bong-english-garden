"""Export 34 interactive papers and 15 weekly sheets for offline family practice."""
import base64
import re
from pathlib import Path
import sys
d=Path(__file__).parent/'dist'
def read(f):
    return (d/f).read_text(encoding='utf-8')
def inline_art(match):
    asset = (d / match[1]).read_bytes()
    return 'url(data:image/webp;base64,' + base64.b64encode(asset).decode() + ')'

css = re.sub(r'url\((assets/[^)]+\.webp)\)', inline_art, read('term.css')+'\n'+read('study-world.css'))
js=read('week-bank.js')+'\n'+read('term-bank.js')+'\n'+read('day-pass.js')+'\n'+'\n'.join(line for line in read('term.js').splitlines() if not line.startswith('import '))
js=js.replace('const offline=false;', 'const offline=true;')
out = re.sub(r'<link rel="stylesheet" href="term\.css(?:\?[^"]*)?">', lambda _: '<style>'+css+'</style>', read('term.html'))
out = re.sub(r'<link rel="stylesheet" href="study-world\.css(?:\?[^"]*)?">', '', out)
out = re.sub(r'<script type="module" src="term\.js(?:\?[^"]*)?"></script>', lambda _: '<script type="module">'+js+'</script>', out)
if '--weeks' in sys.argv:
    out=out.replace("const offline=true;", "const offline=true; if(!location.hash)location.replace('#weeks');")
Path(sys.argv[1]).write_text(out,encoding='utf-8')
