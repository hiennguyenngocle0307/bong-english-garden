"""Ten transparent practice maps assembled from verified complete Cambridge Parts."""
import json
from pathlib import Path
patterns=['000000000','111111111','010101010','101010101','001100110','110011001','000111000','111000111','011010011','100101100']
maps=[]
for i,bits in enumerate(patterns,1):
 maps.append({'id':f'starters-map-{i:02d}','title':f'Starters · Bộ luyện {i}','level':'starters','parts':{'listening':{str(p):'v2' if bits[p-1]=='1' else 'v1' for p in range(1,5)},'reading':{str(p):'v2' if bits[4+p-1]=='1' else 'v1' for p in range(1,6)}},'listeningQuestions':20,'readingQuestions':25,'totalQuestions':45,'sourceKind':'verified-part-combination'})
assert len({tuple(m['parts'][k][p] for k in ['listening','reading'] for p in m['parts'][k]) for m in maps})==10
(Path(__file__).parent/'dist/exam-maps.json').write_text(json.dumps({'maps':maps,'notice_vi':'10 bộ luyện sắp từ các Part của Cambridge Sample Papers Volume 1–2. Mỗi Part giữ cùng đề, audio và đáp án nguồn. Có câu hỏi lặp lại giữa các bộ; đây không phải 10 đề mới của Cambridge hoặc FLYER.'},ensure_ascii=False,indent=2))
