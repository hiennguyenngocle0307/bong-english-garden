"""Validate and publish the human-reviewed kids story adaptations; no runtime text generation."""
import json,subprocess,argparse
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
args=argparse.ArgumentParser();args.add_argument('--partial',action='store_true');opts=args.parse_args()
base=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import{storyEditions}from'./dist/story-reader-content.js';import{openStoryEditions}from'./dist/story-open-books.js';import{storyBooks}from'./dist/story-content.js';process.stdout.write(JSON.stringify({readers:{...storyEditions,...openStoryEditions},missions:Object.fromEntries(storyBooks.flatMap(b=>b.missions).map(m=>[m.id,m]))}))"],cwd=ROOT))
readers={};quests={};glossary={}
for name,target,source,kind in [('story-reader-levels.json',readers,base['readers'],'reader'),('story-quest-levels.json',quests,base['missions'],'quest')]:
 p=ROOT/'authoring'/name
 if not p.exists():
  assert opts.partial,name+' missing'
  continue
 data=json.loads(p.read_text());glossary.update(data.get('glossary',{}))
 for level in ['a1','b1']:
  out=target.setdefault(level,{})
  for id,d in data.get(level,{}).items():
   if id not in source:
    if opts.partial:continue
    assert id in source,id
   if kind=='reader' and not d.get('pages') and opts.partial:continue
   if kind=='reader':
    assert len(d['pages'])==len(source[id]['pages']),id+' pages'
    for pg in d['pages']:assert pg['en'] and pg['vi'] and pg['key'][0].lower() in pg['en'].lower(),id
    assert len(d['questions'])==len(source[id]['questions']),id
    for q,old in zip(d['questions'],source[id]['questions']):assert q['correct']==old['correct'] and len(q['options'])==3 and all(q['q']),id+' question mapping'
   else:
    assert all(d['story']) and all(d['fact']) and len(d['turns'])==3,id
    assert d['quiz']['correct']==source[id]['quiz']['correct'] and len(d['quiz']['options'])==3,id
    for t in d['turns']:assert all(t['prompt']) and all(t['model']),id
    if source[id].get('reading'):
     assert len(d['reading'])==3,id
     for q,old in zip(d['reading'],source[id]['reading']):assert q['correct']==old['correct'] and len(q['options'])==3,id
   out[id]=d
  if not opts.partial:assert set(out)==set(source),name+' incomplete '+level
out=ROOT/'dist/story-level-content.js';tmp=out.with_suffix('.js.tmp')
tmp.write_text('// Reviewed A1 and B1 adaptations for kids. A2 retains the existing edition.\nexport const readerLevelContent = '+json.dumps(readers,ensure_ascii=False,indent=1)+';\nexport const questLevelContent = '+json.dumps(quests,ensure_ascii=False,indent=1)+';\nexport const levelGlossary = '+json.dumps(glossary,ensure_ascii=False,indent=1)+';\n');tmp.replace(out)
print(json.dumps({'readers':{l:len(v) for l,v in readers.items()},'quests':{l:len(v) for l,v in quests.items()},'glossary':len(glossary)}))
