"""Authored personal-question practice, matched to the Cambridge level; not a copied test bank."""
import json
from pathlib import Path
ROOT=Path(__file__).parent/'dist'
rows={
'v1':{
'starters':[("What's your favourite colour?","Màu con thích nhất là gì?","My favourite colour is …","My favourite colour is blue.","Ví dụ: màu con thích nhất là xanh dương."),("What do you like doing?","Con thích làm gì?","I like …","I like drawing.","Ví dụ: con thích vẽ."),("What's in your classroom?","Trong lớp con có gì?","There is a …","There is a board in my classroom.","Ví dụ: trong lớp con có một cái bảng.")],
'movers':[("What do you do after school?","Sau giờ học con thường làm gì?","After school, I …","After school, I draw pictures.","Ví dụ: sau giờ học con vẽ tranh."),("Who do you play with?","Con thường chơi cùng ai?","I play with …","I play with my friends.","Ví dụ: con chơi với các bạn."),("What food do you like?","Con thích món ăn gì?","I like … because …","I like noodles because they are delicious.","Ví dụ: con thích mì vì mì ngon.")],
'flyers':[("What do you like doing at the weekend?","Cuối tuần con thích làm gì?","At the weekend, I enjoy …","At the weekend, I enjoy drawing pictures for my family.","Ví dụ: cuối tuần con thích vẽ tranh tặng gia đình."),("Why do you like it?","Vì sao con thích hoạt động vừa kể?","I like it because …","I like drawing because I can use lots of colours.","Ví dụ: con thích vẽ vì được dùng nhiều màu."),("Tell me about your favourite lesson.","Con kể về tiết học con thích nhất nhé.","My favourite lesson is … . We …","My favourite lesson is art. We draw and paint. It is fun.","Ví dụ: tiết con thích nhất là mỹ thuật. Cả lớp vẽ và tô màu. Rất vui.")]},
'v2':{
'starters':[("Now, how old are you?","Bây giờ con bao nhiêu tuổi?","I'm … years old.","I'm seven years old.","Ví dụ: con bảy tuổi. Hãy nói đúng tuổi của con nhé."),("What sport do you play?","Con chơi môn thể thao nào?","I play …","I play football.","Ví dụ: con chơi bóng đá."),("Who do you play sport with?","Con chơi thể thao cùng ai?","With my …","With my friends.","Ví dụ: cùng các bạn của con.")],
'movers':[("What do you like doing after school?","Sau giờ học con thích làm gì?","After school, I like …","After school, I like riding my bike.","Ví dụ: sau giờ học con thích đạp xe."),("Where do you do that?","Con thường làm việc đó ở đâu?","I … in / at …","I ride my bike in the park.","Ví dụ: con đạp xe trong công viên."),("Tell me about a friend you play with.","Con kể một chút về người bạn chơi cùng nhé.","My friend is … . We …","My friend is kind. We ride our bikes together.","Ví dụ: bạn con tốt bụng. Chúng con đạp xe cùng nhau.")],
'flyers':[("What did you do last weekend?","Cuối tuần trước con đã làm gì?","Last weekend, I …","Last weekend, I went to the park.","Ví dụ: cuối tuần trước con đến công viên."),("Who did you do that with?","Con làm việc đó cùng ai?","I … with …","I went there with my family.","Ví dụ: con đến đó cùng gia đình."),("Tell me about something you enjoyed and why.","Con kể một điều con đã thích và giải thích vì sao nhé.","I enjoyed … because …","I enjoyed riding my bike because the weather was sunny.","Ví dụ: con thích đạp xe vì trời nắng đẹp.")]}}
result={}
for paper,levels in rows.items():
 result[paper]={}
 for level,questions in levels.items():
  result[paper][level]={'id':f'{paper}-{level}-personal','part':4,'notice_vi':'Các câu hỏi tự luyện được biên soạn theo dạng hỏi về bản thân của cấp độ; mẫu là ví dụ, không phải thông tin thật của Bông hoặc đáp án bắt buộc.','guidance_vi':{'starters':'Con có thể đáp một từ, một cụm từ hoặc câu ngắn. Dùng tuổi và sở thích thật của mình.','movers':'Con trả lời một câu rõ ý; thêm một chi tiết về người, nơi hoặc thời gian nếu có thể.','flyers':'Con trả lời trực tiếp rồi thêm chi tiết hoặc lý do; chú ý động từ khi kể việc đã qua.'}[level],'practiceSeconds':180,'questions':[]}
  for i,(en,vi,frame,model,meaning) in enumerate(questions,1):
   stem=f'assets/personal-speaking/{paper}-{level}-q{i}'
   result[paper][level]['questions'].append({'id':f'q{i}','en':en,'vi':vi,'frame':frame,'model':model,'model_vi':meaning,'audio':stem+'.mp3','modelAudio':stem+'-model.mp3'})
(ROOT/'speaking-interview.json').write_text(json.dumps(result,ensure_ascii=False,indent=2))
