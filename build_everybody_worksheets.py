"""Two authored interactive pages per Lesson, grounded in the checked Second Edition lessons."""
import json,re,hashlib
from pathlib import Path
ROOT=Path(__file__).parent/'dist';data=json.loads((ROOT/'everybody-lessons.json').read_text())
ALIASES={"let's":["let us"],"it's":["it is"],"i'm":["i am"],"he's":["he is"],"she's":["she is"],"we're":["we are"],"they're":["they are"],"isn't":["is not"],"aren't":["are not"],"can't":["cannot","can not"],"don't":["do not"],"doesn't":["does not"],"didn't":["did not"],"won't":["will not"],"i've":["i have"],"he'll":["he will"],"she'll":["she will"],"they'll":["they will"],"hasn't":["has not"],"haven't":["have not"],"wasn't":["was not"],"weren't":["were not"],"shouldn't":["should not"],"gray":["grey"]}
def answers(word):return [word]+ALIASES.get(word.replace('’',"'").lower(),[])
def rotate(items,n):return items[n:]+items[:n]
def gap(sentence):
 tokens=list(re.finditer(r"[A-Za-z]+(?:[’'][A-Za-z]+)?|\d+",sentence))
 priorities=['been','already','yet','before','after','because','would','should','could','must','will','has','have','had','was','were','is','are','can','do','does','did','am','than','as','the','a','an']
 chosen=next((t for key in priorities for t in tokens if t.group().lower()==key),tokens[0]);return sentence[:chosen.start()],chosen.group(),sentence[chosen.end():]
units=[];legacy_units=[]
for level in dict.fromkeys(l['level'] for l in data['lessons']):
 for number in range(1,9):
  lessons=sorted([l for l in data['lessons'] if l['level']==level and l['unit']==number],key=lambda l:l['lesson']);assert len(lessons)==2
  old_id=f'eu-ws-{level}-u{number}'
  group={'id':old_id,'level':level,'unit':number,'title_en':lessons[0]['title_en'].split(' · ')[0],'worksheetIds':[],'pdf':f'assets/everybody-worksheets/{old_id}.pdf'}
  for l in lessons:
   identity=f'{old_id}-l{l["lesson"]}';group['worksheetIds'].append(identity)
   unit={'id':identity,'level':level,'unit':number,'lesson':l['lesson'],'lessonId':l['id'],'title_en':l['title_en'],'sourceUrl':l['sourceUrl'],'sourceLabel':l['sourceLabel'],'lessonIds':[l['id']],'legacy':{'id':old_id,'page':l['lesson']},'pages':[],'pdf':f'assets/everybody-worksheets/{identity}.pdf'}
   first=l['reflex'][0];sentences=[(first['answer_en'],first['answer_vi'],first['answer_audio'])]
   candidates=[(r['answer_en'],r['answer_vi'],r['answer_audio']) for r in l['reflex'][1:]]+[(m['en'],m['vi'],m['audio']) for m in l['models'] if '?' not in m['en']]+[(first['cue_en'],first['cue_vi'],first['cue_audio'])]
   second=next(c for c in candidates if c[0]!=sentences[0][0]);sentences.append(second)
   words=l['words'];assert len({w['en'] for w in words})==4 and len({w['vi'] for w in words})==4
   for page,(sentence,meaning,audio) in enumerate(sentences,1):
    before,missing,after=gap(sentence);tokens=sentence.split();order=sorted(range(len(tokens)),key=lambda i:hashlib.sha256(f'{l["id"]}:{page}:{i}'.encode()).digest())
    if order==list(range(len(tokens))) and len(tokens)>1:order=order[1:]+order[:1]
    prefix=f'p{page}';items=[];reverse=page==2
    for i,w in enumerate(words):items.append({'id':f'{prefix}-match-{i}','kind':'match','group':f'{prefix}-match','prompt_vi':w['en'] if reverse else w['vi'],'emoji':w.get('emoji','🌷'),'answers':[w['vi']] if reverse else answers(w['en']),'wordIndex':i})
    choices=rotate([w['en'] for w in words],(number+page)%4);heard=0 if page==1 else 2;written=3 if page==1 else 1
    items.append({'id':prefix+'-listen','kind':'choice','audio':words[heard]['audio'],'choices':choices,'answers':answers(words[heard]['en'])})
    items.append({'id':prefix+'-spell','kind':'text','audio':words[written]['audio'],'prompt_vi':words[written]['vi'],'emoji':words[written].get('emoji','🌷'),'answers':answers(words[written]['en'])})
    items.append({'id':prefix+'-sentence','kind':'builder','audio':audio,'prompt_vi':meaning,'tokens':tokens,'tokenOrder':order,'answers':[sentence]})
    items.append({'id':prefix+'-gap','kind':'gap','audio':audio,'before':before,'after':after,'prompt_vi':meaning,'answers':answers(missing)})
    unit['pages'].append({'number':page,'lessonId':l['id'],'lessonNumber':l['lesson'],'title_en':l['title_en'],'pattern':l['pattern'],'matchingDirection':'en-to-vi' if reverse else 'vi-to-en','matchInstruction_vi':'Đọc từ tiếng Anh, đặt đúng nghĩa vào ô.' if reverse else 'Đọc nghĩa, đặt đúng từ tiếng Anh vào ô.','wordBank':rotate([w['vi'] if reverse else w['en'] for w in words],2),'items':items})
   assert len({i['id'] for p in unit['pages'] for i in p['items']})==16;units.append(unit)
  legacy_units.append(group)
result={'version':2,'scope':'two-pages-per-lesson','edition':'Oxford Everybody Up Second Edition','notice_vi':'Mỗi bài học (Lesson) có worksheet tự luyện 2 trang riêng do khu vườn biên soạn cho Bông, đối chiếu từ vựng và mẫu câu Oxford Second Edition. Một Unit có 2 Lesson hiện được triển khai sẽ có tổng cộng 4 trang bài tập. Đáp án cố định đi kèm đúng mẫu/audio của từng Lesson.','onlineReference':{'title':'Oxford Everybody Up 2nd Edition · official course/workbook overview','url':'https://www.oupjapan.co.jp/sites/default/files/contents/dl-materials/media/oup_cat_elt2024_2-14.pdf'},'units':units,'legacyUnits':legacy_units}
result['answerBook']='assets/everybody-worksheets/bong-everybody-answer-book.pdf'
for index,unit in enumerate(units):unit['answerPdf']=result['answerBook']+f'#page={index+1}'
(ROOT/'everybody-worksheets.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));print('Generated',len(units),'Lesson worksheets,2 pages each;',sum(len(p['items']) for u in units for p in u['pages']),'fixed-answer items.')
