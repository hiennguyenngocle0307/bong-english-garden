"""Index the private family ZIP. Publish only byte ranges and integrity hashes."""
from pathlib import Path
import hashlib, sys, zipfile, struct, json, re
from base64 import b64encode

pack = Path(sys.argv[1])
assert hashlib.file_digest(pack.open('rb'), 'sha256').hexdigest() == '2c4c58bdbe2e3d36b5c521546a474289cd871a8de5c26a71cb7fd408797bc8e6'
records = {}
with zipfile.ZipFile(pack) as z, pack.open('rb') as stream:
    for f in z.infolist():
        if f.filename.startswith('Ke-hoach/'):
            key = 'p'+str(int(f.filename.split('-')[-2]))
        else:
            week, subject, name = f.filename.split('/')
            tag = {'Tieng-Anh-Tiet-1':'a','Tieng-Anh-Tiet-2':'b','Toan':'m','Khoa-hoc':'s'}[subject]
            part = '1' if re.search('agenda|bao-bai',name,re.I) else '2'
            key = str(int(week[-2:]))+tag+part
        assert key not in records and f.compress_type == zipfile.ZIP_DEFLATED
        stream.seek(f.header_offset+26)
        offset = f.header_offset+30+sum(struct.unpack('<HH',stream.read(4)))
        stream.seek(offset)
        digest = b64encode(hashlib.sha256(stream.read(f.compress_size)).digest()).decode()
        records[key] = [offset,f.compress_size,digest]
        assert f.filename.endswith('.pptx' if key in ('2m1','2m2') else '.pdf')
assert len(records)==122
output = Path(__file__).resolve().parents[1]/'dist'/'reader'/'catalog.json'
output.write_text(json.dumps(dict(size=pack.stat().st_size,entries=records),indent=None,separators=(',',':'))+'\n')
