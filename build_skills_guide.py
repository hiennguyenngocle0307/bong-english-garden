"""Bilingual, authored teaching models grounded in the supplied 2018 sample papers.
Models are examples, not Cambridge examiner answers or a memorisation requirement.
"""
import json
from pathlib import Path
ROOT=Path(__file__).parent
LABEL='Mẫu tham khảo do khu vườn biên soạn; con có thể trả lời khác nếu đúng tranh.'
def pairs(rows):
    return [dict(en=en,vi=vi) for en,vi in rows]
def task(paper,level,id,title,part,pages,prompt,question,steps,frames,model,checks,**extra):
    models=pairs(model)
    for i,m in enumerate(models):m['audio']=f'assets/skill-models/{paper}-{level}-{id}-{i}.mp3'
    return dict(id=id,title=title,part=part,questionAudio=f'assets/skill-models/{paper}-{level}-{id}-question.mp3',sourcePages=pages,sourceLabel=f'Cambridge Sample Papers Volume {paper[1]} (2018)'+(' · PDF '+', '.join(map(str,pages)) if pages else ' · dạng hỏi về bản thân'),sourcePdf=f'assets/cambridge-sample-volume{paper[1]}.pdf',prompt_vi=prompt,question=question,steps_vi=steps,frames=pairs(frames),model=models,modelLabel=LABEL,check_vi=checks,**extra)

output={}
for paper in ['v1','v2']:
    v1=paper=='v1';output[paper]={}
    # Starters: object placement, scene questions, object cards, personal questions.
    scene,card=(26,27) if v1 else (27,26)
    s=[]
    s.append(task(paper,'starters','scene','Chỉ tranh và đặt thẻ',1,[scene,card],
        'Con nghe câu hỏi, chỉ đúng đồ vật. Khi mẹ yêu cầu đặt thẻ, con chọn một thẻ rồi chỉ vị trí con muốn đặt.',
        "Where is the door? Put the robot on the red chair." if v1 else "Where is the sun? Put the apple in front of the birds.",
        ['Nhìn toàn bộ bức tranh trước.','Nghe từ chỉ đồ vật và vị trí: on, under, next to, in front of.','Chỉ hoặc đặt thẻ theo yêu cầu. Phần này không bắt buộc nói cả câu.'],
        [('Here.','Ở đây ạ.'),('On the chair.','Trên ghế.')],
        [('Here is the door.','Cửa ở đây.'),('The robot is on the red chair.','Rô-bốt ở trên chiếc ghế đỏ.') ] if v1 else [('Here is the sun.','Mặt trời ở đây.'),('The apple is in front of the birds.','Quả táo ở phía trước những con chim.')],
        ['Con có thể chỉ chính xác mà không cần nói câu dài.','Phân biệt on (trên) và under (dưới).','Thẻ được đặt là hoạt động của con; vị trí mẫu không phải vật có sẵn trong tranh.'],placement=True))
    s.append(task(paper,'starters','questions','Nói về bức tranh',2,[scene],
        'Mẹ hỏi về người hoặc đồ vật trong tranh. Con trả lời bằng một từ, cụm từ hoặc câu ngắn đúng ý.',
        "What's this? What colour is it? Tell me about this man.",
        ['Chỉ đúng đồ vật mẹ đang hỏi.','Nghe từ hỏi: what, what colour, how many, where.','Trả lời ngắn trước; nếu muốn, con thêm một câu đơn giản.'],
        [("It's a …",'Đó là một …'),("It's …",'Nó có màu … / Nó …'),('He is …','Chú ấy đang …')],
        [("It's a banana.",'Đó là một quả chuối.'),("It's yellow.",'Nó màu vàng.'),('The man is reading a newspaper.','Người đàn ông đang đọc báo.')] if v1 else [("It's a fish.",'Đó là một con cá.'),("It's pink.",'Nó màu hồng.'),('The man is driving the boat.','Người đàn ông đang lái thuyền.')],
        ['Từ và màu phải đúng đồ vật đang chỉ.','Một từ đúng cũng là một câu trả lời tốt ở Starters.','Nếu chưa nghe rõ, nhờ mẹ hỏi lại.']))
    s.append(task(paper,'starters','objects','Hỏi đáp với thẻ đồ vật',3,[card],
        'Con gọi tên đồ vật trên thẻ, rồi trả lời một câu hỏi quen thuộc về đồ vật đó.',
        "What's this? What do you drink for lunch?" if v1 else "What's this? What's your favourite animal?",
        ['Nhìn thẻ mẹ chọn.','Nói tên đồ vật.','Câu hỏi về sở thích thì con trả lời theo chính mình.'],
        [("It's a …",'Đó là một …'),('I like …','Con thích …'),('I drink …','Con uống …')],
        [("It's a robot.",'Đó là một rô-bốt.'),("It's a carrot.",'Đó là một củ cà rốt.'),("It's orange juice.",'Đó là nước cam.')] if v1 else [("It's an apple.",'Đó là một quả táo.'),("It's a spider.",'Đó là một con nhện.'),("It's a pencil.",'Đó là một chiếc bút chì.')],
        ['Nói tên đúng thẻ đang mở.','Dùng a trước robot, pencil; dùng an trước apple.','Con có thể thích đồ vật khác với ví dụ.']))
    s.append(task(paper,'starters','personal','Một chút về con',4,[],
        'Mẹ hỏi về con, gia đình hoặc lớp học. Con trả lời điều đúng với mình; các câu dưới chỉ là ví dụ tưởng tượng.',
        "What's your favourite colour? What do you like doing? What's in your classroom?",
        ['Nghe câu hỏi chậm rãi.','Chọn một ý thật về con.','Nói một cụm từ hoặc một câu ngắn.'],
        [('My favourite colour is …','Màu con thích nhất là …'),('I like …','Con thích …'),('There is a …','Có một …')],
        [('My favourite colour is blue.','Ví dụ: màu yêu thích của con là xanh dương.'),('I like drawing.','Ví dụ: con thích vẽ.'),('There is a board in my classroom.','Ví dụ: trong lớp con có một cái bảng.')],
        ['Đổi màu và sở thích cho đúng với con.','Không cần học thuộc tuổi hoặc thông tin của bạn khác.','Con nói chậm và tự nhiên nhé.'],personal=True))
    sw=task(paper,'starters','writing','Ghép chữ và viết từ',3,[20],
        'Nhìn tranh và những chữ cái cho sẵn ở Reading & Writing Part 3. Con viết một từ cho mỗi tranh.',
        'Look at the pictures and the letters. Write the five words.',
        ['Nhìn tranh để đoán từ.','Dùng đủ các chữ cái đã cho, mỗi chữ đúng số lần xuất hiện.','Đếm chữ và kiểm tra chính tả.'],
        [('one picture → one word','một tranh → một từ')],
        [('duck','con vịt'),('mouse','con chuột'),('hippo','con hà mã'),('monkey','con khỉ'),('chicken','con gà')] if v1 else [('paper','giấy'),('ruler','thước kẻ'),('eraser','cục tẩy'),('pencil','bút chì'),('teacher','giáo viên')],
        ['Viết từ; phần này không yêu cầu viết câu dài.','Không chép nhầm từ ví dụ của sách.','Đọc lại từng chữ một.'],answerType='words',minWords=0)
    output[paper]['starters']=dict(levelLabel='Pre A1 Starters · bước đầu thật nhẹ nhàng',speaking=s,writing=sw,
        listeningTips=['Xem tranh trước khi nghe.','Nghe tên, màu và vị trí.','Nghe lượt thứ hai để kiểm tra lại.'],readingTips=['Nhìn tranh rồi đọc hết câu.','Đếm chữ cái khi viết một từ.','Đọc lại yes/no trước khi nộp.'])
    # Movers: differences, four-picture story, odd-one-out, personal questions.
    m=[]
    m.append(task(paper,'movers','differences','Tìm bốn điểm khác nhau',1,[59],
        'Con so sánh hai tranh và nói bốn điểm khác nhau. Mỗi điểm có thể nói bằng một câu đơn giản.',
        'Look at the two pictures. Tell me four differences.',
        ['Nhìn cùng một vị trí ở hai tranh.','Tìm màu sắc, số lượng, đồ vật hoặc vị trí khác nhau.','Dùng but để nối hai vế nếu con thấy dễ.'],
        [('In this picture, …, but in that picture, …','Ở tranh này …, nhưng ở tranh kia …'),('There is one … / There are two …','Có một … / Có hai …')],
        [('In this picture it is cloudy, but in that picture it is sunny.','Tranh này trời nhiều mây, còn tranh kia trời nắng.'),('There is a ball here, but there is a toy boat there.','Ở đây có quả bóng, còn ở kia có thuyền đồ chơi.'),('The bottles are in front of the rock here, but behind it there.','Các chai ở trước tảng đá trong tranh này, nhưng ở sau nó trong tranh kia.'),('There are five fish here, but there are four fish there.','Ở đây có năm con cá, còn ở kia có bốn con cá.')] if v1 else [('There is one fish here, but there are two fish there.','Ở đây có một con cá, còn ở kia có hai con cá.'),('The towel is pink here, but it is blue there.','Khăn ở đây màu hồng, còn ở kia màu xanh.'),('The laptop is on the bed here, but it is under the bed there.','Máy tính ở trên giường trong tranh này, nhưng ở dưới giường trong tranh kia.'),('The girl is wearing socks here, but she is not wearing socks there.','Bạn gái ở đây đi tất, còn ở kia không đi tất.')],
        ['So sánh cùng một chi tiết ở cả hai tranh.','Dùng is cho một vật, are cho nhiều vật.','Bông thử tự tìm thêm chi tiết khác với các câu mẫu.']))
    m.append(task(paper,'movers','story','Kể chuyện qua bốn tranh',2,[60],
        'Mẹ giới thiệu tranh đầu tiên. Bông nhìn cả bốn tranh rồi kể tiếp ba tranh còn lại, mỗi tranh một hoặc hai câu đơn giản.',
        'Look at the four pictures. Now tell me the rest of the story.',
        ['Nhìn thứ tự 1, 2, 3, 4 trước khi nói.','Nói ai đang làm gì ở mỗi tranh.','Nối ý bằng then hoặc in the end nếu con muốn.'],
        [('First, … Then, …','Đầu tiên … Sau đó …'),('He is … / They are …','Bạn ấy đang … / Các bạn đang …')],
        [('Fred is having dinner with his family.','Fred đang ăn tối với gia đình.'),('He finishes his food quickly, but he is still hungry.','Bạn ấy ăn hết rất nhanh nhưng vẫn còn đói.'),("Then he takes some food from the other boy's plate.",'Sau đó bạn ấy lấy một ít thức ăn từ đĩa của bạn trai bên cạnh.'),('The other boy looks at his empty plate. He is surprised.','Bạn trai kia nhìn chiếc đĩa trống và ngạc nhiên.')] if v1 else [('Mum gives Charlie and Jack their cinema tickets.','Mẹ đưa vé xem phim cho Charlie và Jack.'),("The wind blows Charlie's ticket away.",'Gió thổi bay vé của Charlie.'),('Charlie cannot find his ticket. He asks Mum for help.','Charlie không tìm thấy vé và nhờ mẹ giúp.'),('Jack has caught the ticket in his hat. Now they are happy.','Jack đã hứng được chiếc vé trong mũ. Bây giờ các bạn vui rồi.')],
        ['Kể đúng thứ tự tranh.','Nói đủ hành động chính; không cần kể thật dài.','Tên nhân vật có sẵn trên tranh.']))
    m.append(task(paper,'movers','odd','Tranh nào khác nhóm?',3,[61],
        'Mỗi hàng có bốn tranh. Con chọn một tranh khác nhóm và giải thích lý do. Có thể có hơn một cách giải thích đúng.',
        'Which picture is different? Why?',
        ['Gọi tên hoặc nhìn kỹ cả bốn tranh.','Tìm ba tranh có một đặc điểm chung.','Chọn tranh còn lại và nói lý do ngắn.'],
        [('This one is different because …','Tranh này khác vì …'),('These three …, but this one …','Ba tranh này …, còn tranh này …')],
        [('The book is different because the other three are fruit.','Quyển sách khác vì ba tranh còn lại là trái cây.'),('The woman buying food is different. The other three people are painting.','Người phụ nữ mua thức ăn khác. Ba người còn lại đang sơn hoặc vẽ.'),('The boy in the pool is different because he is swimming. The other three are washing something.','Bạn trong bể bơi khác vì bạn ấy đang bơi. Ba người còn lại đang rửa thứ gì đó.')] if v1 else [('The book is different because the other three are fruit.','Quyển sách khác vì ba tranh còn lại là trái cây.'),('The pasta is different because it is hot. The other food is cold.','Mì Ý khác vì nó nóng. Những món còn lại nguội hoặc lạnh.'),('The woman with curly hair is different. The other three have straight hair.','Người phụ nữ tóc xoăn khác. Ba người còn lại có tóc thẳng.'),('The girl is different because she is going up the stairs. The other children are going down.','Bạn gái khác vì bạn ấy đang đi lên cầu thang. Các bạn còn lại đang đi xuống.')],
        ['Chọn một lý do nhìn thấy hoặc suy ra rõ từ tranh.','Có thể dùng because để giải thích.','Mẹ chấp nhận cách phân nhóm khác nếu con giải thích hợp lý.']))
    m.append(task(paper,'movers','personal','Trả lời về cuộc sống của con',4,[],
        'Con nghe câu hỏi và trả lời bằng một câu, rồi thêm một ý nếu có thể. Các ví dụ là thông tin tưởng tượng để con học cách nói.',
        'What do you do after school? Who do you play with? What food do you like?',
        ['Nghe xem mẹ hỏi về việc gì.','Nói một câu trả lời đúng với bản thân.','Thêm người, nơi chốn hoặc thời gian nếu con muốn.'],
        [('After school, I …','Sau giờ học, con …'),('I … with my …','Con … cùng …'),('I like … because …','Con thích … vì …')],
        [('After school, I draw pictures.','Ví dụ: sau giờ học, con vẽ tranh.'),('I play with my friends at the weekend.','Ví dụ: con chơi với bạn vào cuối tuần.'),('I like noodles because they are delicious.','Ví dụ: con thích mì vì mì ngon.')],
        ['Dùng sở thích và sinh hoạt thật của mình.','Con có thể nhờ mẹ nhắc lại câu hỏi.','Một câu rõ ý tốt hơn nhiều câu học thuộc.'],personal=True))
    mw=task(paper,'movers','writing','Viết hai câu theo tranh',6,[55,56],
        'Ở cuối Reading & Writing Part 6, con tự viết hai câu khác nhau về bức tranh. Mỗi câu cần nói đúng một điều con nhìn thấy.',
        'Look at the picture. Write two different sentences about it.',
        ['Chọn hai chi tiết khác nhau trong tranh.','Mỗi câu có người hoặc vật, rồi thêm việc đang làm hoặc vị trí.','Viết hoa đầu câu, kiểm tra is/are và dấu chấm.'],
        [('The … is …','… đang …'),('There is a … next to …','Có một … bên cạnh …')],
        [('The boy is riding a bike.','Bạn trai đang đi xe đạp.'),('The woman is holding a hose.','Người phụ nữ đang cầm vòi nước.')] if v1 else [('The man is feeding the birds.','Người đàn ông đang cho chim ăn.'),('The girl is eating an ice cream.','Bạn gái đang ăn kem.')],
        ['Hai câu khác ý và đều đúng với tranh.','Có chủ ngữ và động từ.','Không có số từ tối thiểu riêng cho hai câu này trong đề mẫu.'],answerType='sentences',minWords=0)
    output[paper]['movers']=dict(levelLabel='A1 Movers · nói rõ ý, viết trọn câu',speaking=m,writing=mw,
        listeningTips=['Nhìn câu hỏi và tranh trước.','Người nói có thể nhắc nhiều đáp án; nghe ý cuối cùng.','Kiểm tra tên, số và chính tả ở lượt nghe lại.'],readingTips=['Đọc cả câu, không chọn chỉ vì thấy một từ quen.','Dùng ngữ cảnh để điền từ.','Viết đủ câu ở phần viết theo tranh.'])
    # Flyers: differences with examiner statements, information exchange, five-picture story.
    f=[]
    f.append(task(paper,'flyers','differences','Nghe mẹ và nêu điểm khác',1,[93,94],
        'Tranh PDF 93 là tranh của con, PDF 94 là tranh để mẹ hỏi. Mẹ nói một chi tiết ở tranh của mẹ; con nói chi tiết tương ứng trong tranh của con.',
        'In my picture, the man is pointing at a cloud. What about your picture?' if v1 else 'In my picture, the helicopter is on the left. What about your picture?',
        ['Xem hai tranh cùng mẹ trước.','Sau đó nhìn tranh của con và nghe từng câu mẹ nói.','Trả lời bằng In my picture… và nêu điểm khác.'],
        [('In my picture, …','Trong tranh của con, …'),('The … is … / There are …','… thì … / Có …')],
        [('In my picture, the man is pointing at the sun.','Trong tranh của con, người đàn ông chỉ vào mặt trời.'),('His shirt has red and white stripes.','Áo của chú ấy có sọc đỏ và trắng.'),('There is a cake on the table.','Có một chiếc bánh trên bàn.'),('The clock is square.','Đồng hồ hình vuông.'),('The woman by the door is holding scissors.','Người phụ nữ cạnh cửa đang cầm kéo.'),('The man is carrying a bowl of fruit.','Người đàn ông đang bê một bát trái cây.')] if v1 else [('In my picture, the helicopter is on the right.','Trong tranh của con, trực thăng ở bên phải.'),('The man has straight hair.','Người đàn ông có tóc thẳng.'),('The woman by the flag is wearing a striped shirt.','Người phụ nữ cạnh lá cờ đang mặc áo sọc.'),('The boy has a drum.','Bạn trai có một chiếc trống.'),('The woman is holding a book.','Người phụ nữ đang cầm một quyển sách.'),('The bottom of the boat is green.','Phần dưới của chiếc thuyền màu xanh lá.')],
        ['Chỉ trả lời về tranh của con ở PDF 93.','Nghe hết câu mẹ nói rồi so sánh cùng chi tiết.','Không cần chép nguyên câu của mẹ.'],candidatePage=93,examinerPage=94))
    exchange_models=[('What is the name of Robert’s favourite restaurant?','Tên nhà hàng Robert thích là gì?'),('It is The Black Cat.','Đó là The Black Cat.'),('What does he like eating there?','Bạn ấy thích ăn gì ở đó?'),('He likes eating pasta.','Bạn ấy thích ăn mì Ý.'),('What is the name of Sarah’s favourite restaurant?','Tên nhà hàng Sarah thích là gì?'),('It is Rainbows.','Đó là Rainbows.')] if v1 else [('Where is George’s castle?','Lâu đài của George ở đâu?'),('It is on a mountain.','Nó ở trên núi.'),('What is its name?','Tên của nó là gì?'),('It is Black Castle.','Đó là Black Castle.'),('What is the name of Grace’s castle?','Tên lâu đài của Grace là gì?'),('It is Silver Castle.','Đó là Silver Castle.')]
    ft=task(paper,'flyers','exchange','Hỏi và đáp để tìm thông tin',2,[95],
        'Con dùng bảng PDF 95. Trả lời thông tin con có, rồi đặt câu hỏi để tìm những ô có dấu hỏi. Mẹ dùng bảng PDF 96 và đóng vai người còn lại.',
        'Answer my questions. Then ask me about Sarah’s restaurant.' if v1 else 'Answer my questions. Then ask me about Grace’s castle.',
        ['Đọc các mục có thông tin trên bảng của con.','Trả lời câu mẹ hỏi; không đoán ô có dấu hỏi.','Đổi vai: con dùng What, Where, Who, How old để hỏi thông tin còn thiếu.'],
        [('What is the name of …?','Tên của … là gì?'),('Where is …?','… ở đâu?'),('What time does it open?','Nó mở lúc mấy giờ?')] if v1 else [('What is the name of …?','Tên của … là gì?'),('Where is …?','… ở đâu?'),('How old is …?','… bao nhiêu tuổi?')],
        exchange_models,
        ['Đọc đúng cột thông tin con có.','Đặt câu hỏi thay vì đoán câu trả lời bị thiếu.','Hỏi và đáp luân phiên; mẫu có cả lời mẹ và lời con.'],supportPages=[96],candidatePage=95,examinerPage=96)
    # First two questions are asked by the parent; the final question is the child's turn.
    for item,role in zip(ft['model'],['examiner','child','examiner','child','child','examiner']):item['role']=role
    f.append(ft)
    f.append(task(paper,'flyers','story','Kể chuyện qua năm tranh',3,[97],
        'Đề Flyers có năm tranh. Mẹ kể tranh đầu; con kể tiếp bốn tranh còn lại. Mẫu dưới minh họa cả câu chuyện để con nghe và học cách nối ý.',
        'Look at the five pictures. Now tell me the rest of the story.',
        ['Xem cả năm tranh và tên nhân vật.','Nói hành động chính và điều thay đổi ở mỗi tranh.','Dùng first, then, after that, finally để nối ý cho dễ hiểu.'],
        [('At first, … Then, …','Lúc đầu … Sau đó …'),('Because …, …','Vì … nên …'),('In the end, …','Cuối cùng …')],
        [('Nick and Anna are looking out of the window. Their teacher wants them to work.','Nick và Anna nhìn ra ngoài cửa sổ. Cô giáo muốn các bạn làm bài.'),('The teacher looks outside and sees a cat in a tree.','Cô giáo nhìn ra ngoài và thấy một con mèo trên cây.'),('She goes outside while the children watch.','Cô đi ra ngoài trong khi các bạn nhìn theo.'),('Then she climbs the tree and reaches for the cat.','Sau đó cô trèo lên cây và với tay tới con mèo.'),('Finally, she brings the cat back. The children are happy.','Cuối cùng cô mang mèo về. Các bạn rất vui.')] if v1 else [('Paul’s parents are going out. He is staying with Grandma.','Bố mẹ Paul đi ra ngoài. Bạn ấy ở với bà.'),('First, Paul and Grandma play tennis together.','Đầu tiên Paul và bà chơi quần vợt cùng nhau.'),('Then Grandma rides a skateboard while Paul walks behind her.','Sau đó bà đi ván trượt còn Paul đi bộ phía sau.'),('Next, they ride horses on the beach.','Tiếp theo hai bà cháu cưỡi ngựa trên bãi biển.'),('In the evening, Paul is asleep on the sofa. Grandma is playing a video game when his parents come home.','Buổi tối Paul ngủ trên ghế dài. Bà đang chơi trò chơi điện tử khi bố mẹ bạn ấy trở về.')],
        ['Kể theo đúng thứ tự năm tranh.','Giữ cách dùng thì nhất quán; mẫu này dùng hiện tại để tả tranh.','Chấp nhận câu chuyện khác nếu hợp các tranh.']))
    f.append(task(paper,'flyers','personal','Trò chuyện và nói thêm một ý',4,[],
        'Con trả lời câu hỏi về bản thân rồi thêm một chi tiết hoặc lý do. Thông tin mẫu là tưởng tượng; hãy đổi thành điều đúng với con.',
        'What do you like doing at the weekend? Why do you like it? Tell me about your favourite lesson.',
        ['Nghe rõ chủ đề của câu hỏi.','Trả lời trực tiếp một câu.','Thêm because, thời gian, người cùng làm hoặc một ví dụ.'],
        [('I enjoy … because …','Con thích … vì …'),('Last weekend, I …','Cuối tuần trước, con đã …'),('My favourite … is …','… con thích nhất là …')],
        [('I enjoy drawing at the weekend because I can make pictures for my family.','Ví dụ: con thích vẽ cuối tuần vì có thể vẽ tranh tặng gia đình.'),('My favourite lesson is art. I like using lots of colours.','Ví dụ: tiết con thích nhất là mỹ thuật. Con thích dùng nhiều màu.'),('Last weekend, I drew a picture of a garden.','Ví dụ: cuối tuần trước con vẽ một khu vườn.')],
        ['Trả lời đúng chuyện của con.','Nếu kể việc đã qua, chú ý động từ quá khứ.','Không cần nói nhanh; con nói rõ ý nhé.'],personal=True))
    fw=task(paper,'flyers','writing','Viết câu chuyện ít nhất 20 từ',7,[88],
        'Đọc & Viết Part 7 yêu cầu viết câu chuyện theo ba tranh, từ 20 từ trở lên. Con viết đủ ý và nối các sự việc theo thứ tự.',
        'Look at the three pictures. Write a story of 20 or more words.',
        ['Nói thầm ai ở đâu và chuyện gì xảy ra trong từng tranh.','Viết một câu mở đầu, sự việc tiếp theo và kết thúc.','Đếm từ, kiểm tra viết hoa, dấu chấm và cách dùng thì.'],
        [('One day, …','Một ngày nọ …'),('Then, …','Sau đó …'),('In the end, …','Cuối cùng …')],
        [('An astronaut met a friendly alien on the moon.','Một phi hành gia gặp một bạn ngoài hành tinh thân thiện trên mặt trăng.'),('The astronaut was hungry, so the alien invited the astronaut home.','Phi hành gia đói nên bạn ngoài hành tinh mời về nhà.'),('They sat at a table and enjoyed some food together.','Họ ngồi ở bàn và cùng thưởng thức đồ ăn.')] if v1 else [('Two children went to the circus.','Hai bạn nhỏ đến rạp xiếc.'),('They watched a clown riding a bicycle.','Các bạn xem một chú hề đi xe đạp.'),('Then the girl rode another bicycle in the ring.','Sau đó bạn gái đi một chiếc xe đạp khác trong vòng sân khấu.'),('They had a lovely time.','Các bạn đã có khoảng thời gian rất vui.')],
        ['Ít nhất 20 từ theo yêu cầu in trong đề.','Có ý cho cả ba tranh và thứ tự hợp lý.','Mẫu này dùng quá khứ; con có thể chọn cách khác nếu dùng đúng và nhất quán.'],answerType='story',minWords=20)
    output[paper]['flyers']=dict(levelLabel='A2 Flyers · nối ý và giải thích rõ hơn',speaking=f,writing=fw,
        listeningTips=['Đọc kỹ câu hỏi, nhất là tên và chi tiết cần tìm.','Nghe ý nghĩa cả cuộc hội thoại.','Kiểm tra chính tả từ nghe được trước khi chuyển phần.'],readingTips=['Đọc đoạn văn để hiểu ý chính trước.','Đối chiếu từ cần điền với ngữ pháp hai bên chỗ trống.','Ở phần truyện, kiểm tra đủ 20 từ và đủ ba tranh.'])

for paper,levels in output.items():
    for level,c in levels.items():
        assert len(c['speaking'])==4
        assert [t['part'] for t in c['speaking']]==[1,2,3,4]
        for t in [*c['speaking'],c['writing']]:
            assert len(t['steps_vi'])==3 and len(t['check_vi'])==3 and t['model']
            assert all(m['en'] and m['vi'] and m['audio'] for m in t['model'])
        if level=='flyers':assert len(' '.join(m['en'] for m in c['writing']['model']).split())>=20
(ROOT/'dist/skills-guide.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
print('Built 24 speaking tasks and 6 writing tasks with audited, paper-specific source pages.')
