"""Source-exact game questions; themed learning breaks, not salon/pet-care advice."""
from pathlib import Path
import json
ROOT=Path(__file__).parent
content=json.loads((ROOT/'dist/content.json').read_text())
units={u['id']:u for u in content['units']}
MAP={
 'starters':{
  'makeup':([('colours',0),('colours',1),('colours',2),('colours',3),('body',3),('body',0)],['colours','clothes']),
  'nails':([('colours',2),('colours',3),('numbers',0),('numbers',1),('numbers',2),('numbers',3)],['numbers','body']),
  'hair':([('body',0),('body',3),('family',0),('family',1),('family',2),('family',3)],['family','hello']),
  'pets':([('animals',0),('animals',1),('animals',2),('animals',3),('meals',3),('feelings',0)],['animals','positions']),
 },
 'movers':{
  'makeup':([('describe',0),('describe',1),('describe',2),('describe',3),('birthday',1),('birthday',0)],['describe','birthday']),
  'nails':([('shopping',0),('shopping',1),('shopping',2),('shopping',3),('weather',3),('weather',0)],['shopping','day']),
  'hair':([('describe',2),('describe',3),('relatives',0),('relatives',1),('relatives',2),('relatives',3)],['relatives','rooms']),
  'pets':([('wildlife',0),('wildlife',1),('wildlife',2),('wildlife',3),('stories',2),('stories',3)],['wildlife','stories']),
 },
 'flyers':{
  'makeup':([('jobs',3),('inventions',1),('festivals',1),('festivals',2),('emotions',3),('emotions',1)],['jobs','emotions']),
  'nails':([('materials',2),('materials',1),('inventions',1),('inventions',3),('team',2),('team',3)],['materials','team']),
  'hair':([('directions',0),('directions',1),('materials',2),('materials',1),('festivals',1),('festivals',3)],['directions','festivals']),
  'pets':([('care',3),('rules',0),('rules',2),('nature',1),('nature',0),('stories',3)],['care','nature']),
 }
}
output={'version':1,'notice_vi':'Câu hỏi ôn lấy từ từ vựng, audio và câu mẫu hiện có trong khu vườn. Mỗi tiệm có góc từ vựng và mẫu câu theo cấp học; nhóm động vật hoang dã được ghi tên riêng.','levels':{}}
for level,shops in MAP.items():
 output['levels'][level]={}
 for shop,(words,grammar) in shops.items():
  questions=[]
  for n,(topic,index) in enumerate(words):
   unit=units[f'{level}-{topic}'];word=unit['words'][index]
   kind=['meaning','translate','listen'][n%3]
   options=[w['en' if kind=='meaning' else 'vi'] for w in unit['words']]
   if kind=='meaning':
    en='Choose the English word.';vi=f'Từ hoặc cụm tiếng Anh nào có nghĩa là “{word["vi"]}”?'
   elif kind=='translate':
    en=f'What does “{word["en"]}” mean?';vi=f'Bông chọn đúng nghĩa tiếng Việt của “{word["en"]}”.'
   else:
    en='Listen and choose the meaning.';vi='Bông nghe rồi chọn đúng nghĩa của từ hoặc cụm từ.'
   if topic=='wildlife': vi='Góc ôn động vật hoang dã: '+vi
   q={'id':f'{level}-{shop}-v{n+1}','kind':kind,'prompt_en':en,'prompt_vi':vi,'options':options,'answer':index,'explanation_vi':f'“{word["en"]}” nghĩa là “{word["vi"]}”.','source':{'unit':unit['id'],'type':'word','index':index}}
   if kind=='listen':q['audio']=word['audio']
   questions.append(q)
  for n,topic in enumerate(grammar):
   unit=units[f'{level}-{topic}']
   questions.append({'id':f'{level}-{shop}-g{n+1}','kind':'grammar','prompt_en':'Choose the correct answer.','prompt_vi':unit['question'],'options':unit['options'],'answer':unit['answer'],'explanation_vi':unit['explain'],'source':{'unit':unit['id'],'type':'grammar'}})
  output['levels'][level][shop]=questions
path=ROOT/'dist/salon-questions.json'
path.write_text(json.dumps(output,ensure_ascii=False,separators=(',',':'))+'\n')
assert path.stat().st_size<55*1024,path.stat().st_size
print(f'Built96 source-exact questions; {path.stat().st_size} bytes.')
