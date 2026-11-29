// Validate generated native PPTX packages and editable/source-exact content; no browser-rendering claim.
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {buildLessonPptx} from './dist/lesson-pptx.js';
const data=JSON.parse(await fs.readFile(new URL('./dist/everybody-lessons.json',import.meta.url)));
const dir=await fs.mkdtemp(path.join(os.tmpdir(),'bong-pptx-'));
const png=Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==','base64'));
const expected=[];
for(const lesson of data.lessons){
 let requested;
 const blob=await buildLessonPptx(lesson,{origin:'https://example.test',fetchAsset:async(p,meta)=>{requested={p,meta};return {bytes:png,extension:'png'}}});
 assert.equal(blob.type,'application/vnd.openxmlformats-officedocument.presentationml.presentation');
 assert.equal(requested.p,`assets/everybody-${lesson.artAtlas==='upper'?'upper-':''}atlas.webp`);
 assert.equal(requested.meta.art,lesson.art||0);
 const file=path.join(dir,lesson.id+'.pptx');await fs.writeFile(file,new Uint8Array(await blob.arrayBuffer()));
 expected.push({...lesson,file});
}
const noArt=await buildLessonPptx(data.lessons[0],{fetchAsset:async()=>{throw Error('offline')}});await fs.writeFile(path.join(dir,'offline.pptx'),new Uint8Array(await noArt.arrayBuffer()));
const corrupt=await buildLessonPptx(data.lessons[0],{fetchAsset:async()=>new Uint8Array([1,2,3])});await fs.writeFile(path.join(dir,'corrupt-art.pptx'),new Uint8Array(await corrupt.arrayBuffer()));
await assert.rejects(()=>buildLessonPptx({words:[]}),/chưa đủ/);
await fs.writeFile(path.join(dir,'expected.json'),JSON.stringify(expected));
const result=spawnSync('python',['-c',String.raw`
import json,sys,zipfile,posixpath
from pathlib import Path
from xml.etree import ElementTree as ET
from pptx import Presentation
base=Path(sys.argv[1]); lessons=json.loads((base/'expected.json').read_text())
ns={'a':'http://schemas.openxmlformats.org/drawingml/2006/main','p':'http://schemas.openxmlformats.org/presentationml/2006/main','r':'http://schemas.openxmlformats.org/package/2006/relationships'}
for lesson in lessons:
 with zipfile.ZipFile(lesson['file']) as z:
  assert z.testzip() is None
  names=set(z.namelist()); slides=sorted((n for n in names if n.startswith('ppt/slides/slide') and n.endswith('.xml')),key=lambda n:int(n.split('slide')[-1].split('.')[0]))
  assert len(slides)>=12
  docs={n:ET.fromstring(z.read(n)) for n in names if n.endswith('.xml') or n.endswith('.rels')}
  text=['\n'.join(t.text or '' for t in docs[n].findall('.//a:t',ns)) for n in slides]
  combined='\n'.join(text)
  assert 'Ví dụ đã làm' in combined and 'Bông thử nhé' in combined
  assert next(i for i,t in enumerate(text) if 'Ví dụ đã làm' in t)<next(i for i,t in enumerate(text) if 'Bông thử nhé' in t)
  for word in lesson['words']: assert word['en'] in combined and word['vi'] in combined
  for line in lesson['pattern']['en'].replace('\\n','\n').split('\n'): assert line in combined
  for model in lesson['models']: assert model['en'] in combined and model['vi'] in combined
  assert 'ppt/media/lesson-art.png' in names
  internal=[];external=[]
  for n,doc in docs.items():
   if not n.endswith('.rels'): continue
   root=posixpath.dirname(posixpath.dirname(n)) if n!='_rels/.rels' else ''
   ids=[]
   for rel in doc:
    ids.append(rel.attrib['Id']); target=rel.attrib['Target']
    if rel.attrib.get('TargetMode')=='External':
     assert target.startswith(('https://','http://'));external.append(target)
    else:
     resolved=posixpath.normpath(posixpath.join(root,target))
     assert resolved in names,(lesson['id'],n,resolved)
     if n.startswith('ppt/slides/') and rel.attrib['Type'].endswith('/slide'): internal.append(resolved)
   assert len(ids)==len(set(ids))
  for word in lesson['words']: assert 'https://example.test/'+word['audio'] in external
  for model in lesson['models']: assert 'https://example.test/'+model['audio'] in external
  assert len(internal)>=len(lesson['words'])+3
  assert 'chỉnh sửa' in combined and 'cần kết nối mạng' in combined
  p=Presentation(lesson['file']);assert len(p.slides)==len(slides)
  assert p.slide_width*9==p.slide_height*16
  assert sum(1 for s in p.slides for sh in s.shapes if sh.has_text_frame)>60
  for s in p.slides:
   for sh in s.shapes:
    assert sh.left>=0 and sh.top>=0
    assert sh.left+sh.width<=p.slide_width and sh.top+sh.height<=p.slide_height,(lesson['id'],sh.name)
for name in ['offline.pptx','corrupt-art.pptx']:
 with zipfile.ZipFile(base/name) as z: assert not any(n.startswith('ppt/media/') for n in z.namelist())
 assert len(Presentation(base/name).slides)>=12
print(f'PASS: {len(lessons)} editable Everybody Up PPTX packages; source patterns/vocabulary/models, 16:9 bounds, worked examples before interactive quiz, audio and correct/retry hyperlinks, valid XML/OPC relationships, offline/corrupt art fallback. Package/text checks; no browser/PowerPoint rendering claim.')
`,dir],{encoding:'utf8'});
if(result.status!==0)throw Error(result.stderr||result.stdout);
console.log(result.stdout.trim());
await fs.rm(dir,{recursive:true,force:true});
