from copy import deepcopy

def with_papers(exams,group):
    v1=deepcopy(exams)
    for c in exams.values():c.update(paperLabel='Volume 2',pageFolder='assets/exam',sourcePdf='assets/cambridge-sample-volume2.pdf')
    for c in v1.values():c.update(paperLabel='Volume 1',pageFolder='assets/exam-v1',sourcePdf='assets/cambridge-sample-volume1.pdf')
    v1['starters']['listening']=[
        group(1,['Lucy: girl behind tree','Jill: girl feeding ducks','Dan: boy with kite','Ann: girl reading','Nick: boy on bike'],True,'Nối tên với đúng người trên tranh. Mẹ đối chiếu đáp án gốc.'),
        group(2,['wall','sun',['15','fifteen'],'tiger',['7','seven']]),group(3,['B','A','A','B','C']),
        group(4,['balloon in boy’s hand: yellow','balloon between boxes: pink','balloon under table: green','balloon on chair: brown','balloon behind cat: orange'],True,'Tô màu đúng quả bóng theo lời nghe.')]
    v1['starters']['reading']=[
        group(1,[['no','x','✗','cross'],['yes','✓','tick'],['yes','✓','tick'],['no','x','✗','cross'],['yes','✓','tick']]),
        group(2,['yes','yes','no','yes','yes']),group(3,['duck','mouse','hippo','monkey','chicken']),group(4,['spiders','legs','tail','trees','sand']),
        group(5,['spiders','chair','shoe(s) / slipper(s)','(a/the) (blonde) girl / sister / daughter','garden / (back)yard / outside / door (frame) / (way)'],True,'Mẹ đối chiếu các từ thay thế và phần tùy chọn trong đáp án gốc.')]
    v1['movers']['listening']=[
        group(1,['Nick: boy carrying cake, not walking carefully','Ben: on mat, playing with toy truck','Paul: man carrying sandwiches','Mary: woman cleaning table','Jane: woman climbing tree, putting lamps on it'],True,'Nối tên với đúng người trên tranh.'),
        group(2,['hill',['89','eighty-nine','eighty nine'],['parrot','parrots'],['café','cafe'],['burger','burgers','hamburger','hamburgers']]),group(3,['G','F','D','B','A']),group(4,['B','C','A','B','C']),
        group(5,['rock on ground: blue','cloud with sun behind it: pink','leaf at top of tree: red','WINDY on kite','boy’s sweater: brown'],True,'Tô màu và viết chữ đúng vị trí trên tranh.')]
    v1['movers']['reading']=[group(1,['a nurse','tea','a city','a sandwich','a field']),group(2,['B','C','B','A','B','A']),group(3,['website','ideas','frightened','hopping','cleverest','A lesson about animals']),group(4,['than','quickly','out','who','swim']),
        group(5,['quiet','(all) (the) animals','(noisy) trucks','work (outside)','her parents / her mum and dad / her mother and father','tired (and/but happy) / happy (and/but tired)','best farmer'],True,'Mẹ kiểm tra các cách diễn đạt được chấp nhận trong đáp án gốc.'),
        group(6,['trousers / jeans','black and white / white and black','She is carrying some drinks. / She is taking some drinks (to the children).','The flowers are next to the door. / The flowers are under the tree.','Tự viết một câu đúng theo tranh','Tự viết một câu đúng theo tranh'],True,'Câu 1–4: mỗi câu tối đa 1 điểm. Câu 5–6: mỗi câu tối đa 3 điểm. Mẹ đánh giá ý nghĩa và ngữ pháp, không chấm máy.')]
    v1['flyers']['listening']=[
        group(1,['Richard: striped sweater, holding bottle','Sally: laughing on bike','David: red belt, toy helicopter','Sarah: with puppy, behind woman feeding swans','Harry: waving arms, looking angry'],True,'Nối tên với đúng người trên tranh.'),
        group(2,['stars','moon',['torch','flashlight'],['dvd','dvds'],'bailey']),group(3,['B','G','H','F','D']),group(4,['C','B','B','A','C']),
        group(5,['suitcase on ground by hotel entrance: blue','SUNNY on board on front of boat','pocket on backpack: orange','STAR on board above hotel','flag in park by path: yellow'],True,'Tô màu và viết chữ đúng vị trí trên tranh.')]
    v1['flyers']['reading']=[group(1,['jam','baseball','postcards','a journalist','stamps','a pilot','magazines','hockey','sugar','golf']),group(2,['G','H','A','C','F']),group(3,['storm','restaurant','ready','fridge','cut','The new cooks']),group(4,['each','begins','until','lose','when','in','short','again','same','of']),
        group(5,['bus','the sea','(some) juice / a drink (of juice) / (a) juice (to drink)','(different) parts','a race / (started to) run','hurt his leg / couldn’t walk ((very) well)','(big) (brown) (farmer’s) horse / farmer’s (big) (brown) horse'],True,'Mẹ đối chiếu các cách diễn đạt và từ tùy chọn trong bản gốc.'),
        group(6,['to',['class','classes','lesson','lessons','studies'],'than',['took','got'],['because','as','since','and']]),group(7,['Viết câu chuyện dựa trên 3 tranh, từ 20 từ trở lên.'],True,'Bài viết mở tối đa 5 điểm. Mẹ đọc bài mẫu trong đáp án và nhận xét cùng Bông.')]
    return dict(v2=exams,v1=v1)
