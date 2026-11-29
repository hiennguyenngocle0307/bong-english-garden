"""Bundle each lesson/task's short MP3s into one cacheable request; preserve MP3 bytes."""
import json,hashlib
from pathlib import Path
root=Path(__file__).parent/'dist'
def pack(task,task_id,files,folder):
 out=root/'assets'/folder;out.mkdir(parents=True,exist_ok=True);body=bytearray();clips={}
 for src in dict.fromkeys(f for f in files if f):
  blob=(root/src).read_bytes();assert len(blob)>1000
  clips[src]={'offset':len(body),'length':len(blob)};body.extend(blob)
 if not body:return 0
 name=f"{task_id}-{hashlib.sha256(body).hexdigest()[:16]}.bin";(out/name).write_bytes(body)
 task['audioPack']={'src':f'assets/{folder}/{name}','bytes':len(body),'clips':clips}
 for old in out.glob(task_id+'-*.bin'):
  if old.name!=name:old.unlink()
 return len(body)
def save(path,data):path.write_text(json.dumps(data,ensure_ascii=False,indent=2))
path=root/'everybody-lessons.json';data=json.loads(path.read_text());total=0
for task in data['lessons']:
 files=[x['audio'] for x in task['words']+task['models']]
 for r in task['reflex']:files.extend([r['cue_audio'],r['answer_audio']])
 total+=pack(task,task['id'],files,'everybody-packs')
save(path,data);print('Everybody Up:',len(data['lessons']),'packs;',total,'bytes')
path=root/'skills-guide.json';data=json.loads(path.read_text());total=0;count=0
for paper,levels in data.items():
 if not isinstance(levels,dict):continue
 for level,guides in levels.items():
  tasks=guides['speaking']+[guides['writing']]
  for task in tasks:
   total+=pack(task,f'{paper}-{level}-{task["id"]}',[task.get('questionAudio')]+[m.get('audio') for m in task.get('model',[])],'audio-packs');count+=1
save(path,data);print('Skills guides:',count,'packs;',total,'bytes')
path=root/'speaking-scene.json';data=json.loads(path.read_text());total=0
for paper,scene in data.items():total+=pack(scene,f'scene-{paper}',[c['audio'] for c in scene['commands']],'audio-packs')
save(path,data);print('Speaking scenes:',len(data),'packs;',total,'bytes')
path=root/'speaking-interview.json';data=json.loads(path.read_text());total=0;count=0
for levels in data.values():
 for task in levels.values():
  total+=pack(task,'interview-'+task['id'],[src for q in task['questions'] for src in [q['audio'],q['modelAudio']]],'audio-packs');count+=1
save(path,data);print('Personal interviews:',count,'packs;',total,'bytes')
