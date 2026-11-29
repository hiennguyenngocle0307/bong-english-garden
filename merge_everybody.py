"""Merge independently verified course fragments without changing existing lesson IDs."""
import json
from pathlib import Path
root=Path(__file__).parent/'dist';p=root/'everybody-lessons.json';base=json.loads(p.read_text());base['lessons']=[l for l in base['lessons'] if l['level'] in ['starter','1']];base['sources']=[s for s in base['sources'] if 'Starter' in s['title'] or 'Level 1' in s['title']]
for filename in ['everybody-34.json','everybody-56.json']:
 fragment=json.loads((root/filename).read_text());base['lessons']+=fragment['lessons'];base['sources']+=fragment['sources']
assert len(base['lessons'])==96 and len({l['id'] for l in base['lessons']})==96
assert set(l['level'] for l in base['lessons'])=={'starter','1','3','4','5','6'}
base['scope']='Starter, Level 1 và Level 3–6 · 8 Units mỗi cấp · Lesson 1 và Lesson 2 · 4 mục từ chọn lọc mỗi bài'
base['notice_vi']='Bài luyện từ vựng và mẫu câu chọn lọc, đối chiếu syllabus chính thức Oxford Everybody Up 2nd Edition. Giữ mẫu câu theo sách; các hoạt động và minh họa được biên soạn cho Bông. Không thay thế toàn bộ sách. Level 2 chưa triển khai.'
p.write_text(json.dumps(base,ensure_ascii=False,indent=2));print('Merged 96 lessons across six requested course levels.')
