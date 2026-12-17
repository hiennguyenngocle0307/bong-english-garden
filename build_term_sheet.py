"""Export 34 interactive papers and 15 weekly sheets for offline family practice."""
import base64
from pathlib import Path
import sys
d=Path(__file__).parent/'dist'
def read(f):
    return (d/f).read_text(encoding='utf-8')
art=base64.b64encode((d/'assets/bong-bay/field.webp').read_bytes()).decode()
css=read('term.css').replace('assets/bong-bay/field.webp','data:image/webp;base64,'+art)
js=read('week-bank.js')+'\n'+read('term-bank.js')+'\n'+read('day-pass.js')+'\n'+'\n'.join(line for line in read('term.js').splitlines() if not line.startswith('import '))
js=js.replace('const offline=false;', 'const offline=true;')
out=read('term.html').replace('<link rel="stylesheet" href="term.css">','<style>'+css+'</style>').replace('<script type="module" src="term.js"></script>', '<script type="module">'+js+'</script>')
if '--weeks' in sys.argv:
    out=out.replace("const offline=true;", "const offline=true; if(!location.hash)location.replace('#weeks');")
Path(sys.argv[1]).write_text(out,encoding='utf-8')
