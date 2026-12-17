// Original mini-dialogues. The first three indices in each scene match the existing sticker book.
export const scenes=[
 ['Thu âm cho Sữa','Can I sing with you?','Sữa xin hát cùng con. Con đồng ý thì nói gì?','Of course! Let’s sing together.','Please turn it off.','Of course! là lời đồng ý. Let’s sing together nghĩa là mình cùng hát nhé!'],
 ['Một buổi đọc sách','May I borrow this book?','Con là thủ thư. Bạn muốn mượn sách.','Yes. Please bring it back on Friday.','I can’t find my shoes.','Bring it back nghĩa là mang trả lại.'],
 ['Vẽ bưu thiếp','What would you like to draw?','Con muốn vẽ hoa tặng Mẹ.','I’d like to draw some flowers.','I’d like a glass of milk.','I’d like to draw… là cách nói con muốn vẽ gì.'],
 ['Đêm diễn đầu tiên','I feel nervous.','Bạn đang run trước giờ diễn. Con động viên bạn nhé.','You can do it! I’m here with you.','Please close the window.','You can do it! nghĩa là bạn làm được mà!'],
 ['Mua bánh sinh nhật','What would you like?','Con mua một lát bánh dâu. Nói sao cho lịch sự?','A slice of strawberry cake, please.','I have a red bag.','A slice of… là một lát. Thêm please để nhờ thật lịch sự.'],
 ['Chuyến phà đầu tiên','How many tickets do you need?','Con mua vé cho con và Mẹ, mỗi người một vé.','Two tickets, please.','At two o’clock.','How many hỏi số lượng. At two o’clock dùng để nói giờ.'],
 ['Hẹn nhau ở hội chợ','Where shall we meet?','Con hẹn bạn dưới vòng đu quay lớn.','Let’s meet by the Ferris wheel.','Let’s have a sandwich.','Let’s meet by… nghĩa là mình gặp nhau cạnh…'],
 ['Đi chợ cùng Ba','Can I help you?','Con cần mua ba quả chuối.','Yes, three bananas, please.','It’s sunny today.','Nói số lượng trước tên món hàng, rồi thêm please.']
];
// x, y, English noun, Vietnamese clue, phrase, translation, spoken chunks, translation.
const lines=[
[
[12,32,'radio','chiếc đài','turn on the radio','bật đài','Can you|turn on|the radio?','Bạn bật đài giúp mình nhé?'],
[44,84,'mixing desk','bàn trộn âm thanh','at the mixing desk','ở bàn trộn âm thanh','Dad is|at the|mixing desk.','Ba đang ở bàn trộn âm thanh.'],
[69,46,'microphone','chiếc micro','into the microphone','vào micro','Please sing|into the|microphone.','Bạn hát vào micro nhé.'],
[23,77,'mug','cốc có quai','a mug of milk','một cốc sữa','I have|a mug|of milk.','Mình có một cốc sữa.'],
[86,73,'laptop','máy tính xách tay','on my laptop','trên máy tính của mình','Let’s record|a song|on my laptop.','Mình thu một bài hát trên máy tính nhé.'],
[38,48,'headphones','tai nghe màu tím','put on your headphones','đeo tai nghe vào','Put on|your headphones|and listen.','Đeo tai nghe vào rồi lắng nghe nhé.'],
[9,57,'speaker','loa bên trái','the big speaker','chiếc loa lớn','Music comes|from the|big speaker.','Nhạc phát ra từ chiếc loa lớn.']],
[
[27,70,'cat','chú mèo đang ngủ','a sleepy cat','chú mèo buồn ngủ','The sleepy cat|is on|the chair.','Chú mèo buồn ngủ đang nằm trên ghế.'],
[80,67,'cup','chiếc cốc','a cup of tea','một tách trà','Would you like|a cup|of tea?','Bạn có muốn một tách trà không?'],
[48,63,'book','cuốn sách màu xanh','borrow a book','mượn một cuốn sách','May I|borrow|this book?','Mình mượn cuốn sách này được không?'],
[11,30,'bookshelf','kệ sách bên trái','on the bookshelf','trên kệ sách','Put it|back on|the bookshelf.','Đặt nó trở lại kệ sách nhé.'],
[87,49,'flowers','hoa trên bàn','a bunch of flowers','một bó hoa','Here is|a bunch of flowers|for you.','Tặng bạn một bó hoa này.'],
[62,18,'window','cửa sổ','by the window','bên cửa sổ','Can we|sit by|the window?','Mình ngồi bên cửa sổ được không?'],
[20,86,'blanket','chăn kẻ ô','a warm blanket','chiếc chăn ấm','The cat needs|a warm|blanket.','Chú mèo cần một chiếc chăn ấm.']],
[
[10,72,'flowers','những bông hoa','draw pink flowers','vẽ hoa màu hồng','Let’s draw|pink flowers|for Mum.','Mình vẽ hoa hồng tặng Mẹ nhé.'],
[72,56,'lamp','đèn bàn','switch on the lamp','bật đèn','It’s dark.|Please switch on|the lamp.','Tối rồi. Bạn bật đèn nhé.'],
[90,76,'camera','máy ảnh','take a photo','chụp ảnh','Can I|take a photo|of your picture?','Mình chụp tranh của bạn được không?'],
[16,49,'easel','giá vẽ','on the easel','trên giá vẽ','The painting|is on|the easel.','Bức tranh ở trên giá vẽ.'],
[51,89,'notebook','sổ đang mở','in my notebook','trong vở của mình','I draw|a little cat|in my notebook.','Mình vẽ chú mèo nhỏ vào vở.'],
[75,81,'pencils','bút chì trong cốc','some coloured pencils','vài bút chì màu','May I|use your|coloured pencils?','Mình dùng bút chì màu của bạn nhé?'],
[28,23,'ladder','thang gỗ','up the ladder','lên thang','Ask an adult|before you climb|the ladder.','Hãy hỏi người lớn trước khi leo thang.']],
[
[6,35,'curtain','rèm sân khấu','open the curtain','mở rèm','Please open|the curtain|slowly.','Hãy mở rèm thật chậm.'],
[57,8,'spotlight','đèn sân khấu','in the spotlight','dưới ánh đèn sân khấu','She is|singing in|the spotlight.','Bạn ấy đang hát dưới ánh đèn sân khấu.'],
[86,58,'guitar','đàn ghi-ta','play the guitar','chơi ghi-ta','Can you|play the guitar|with me?','Bạn chơi ghi-ta cùng mình nhé?'],
[16,56,'plant','cây xanh bên trái','water the plant','tưới cây','Let’s water|the plant|after the show.','Diễn xong mình tưới cây nhé.'],
[47,46,'microphone','micro trên tay','hold the microphone','cầm micro','Hold the microphone|close to|your mouth.','Cầm micro gần miệng nhé.'],
[75,91,'seat','ghế màu xanh','an empty seat','một ghế trống','Is there|an empty seat|near you?','Có ghế trống nào gần bạn không?'],
[55,22,'star','kẹp tóc ngôi sao','a golden star','một ngôi sao vàng','There is|a golden star|in her hair.','Có một ngôi sao vàng trên tóc bạn ấy.']],
[
[16,81,'vase','lọ hoa','in the vase','trong lọ hoa','Put the flowers|in the vase,|please.','Bạn cắm hoa vào lọ nhé.'],
[79,49,'cake','bánh dâu trong tủ','a slice of cake','một lát bánh','Could I have|a slice of cake,|please?','Cho mình một lát bánh được không?'],
[39,74,'bell','chuông trên quầy','ring the bell','rung chuông','Please ring|the bell|just once.','Chỉ rung chuông một lần nhé.'],
[12,26,'window','cửa sổ bên trái','next to the window','bên cạnh cửa sổ','Let’s sit|next to|the window.','Mình ngồi cạnh cửa sổ nhé.'],
[90,30,'cookies','bánh quy trên cao','two cookies','hai chiếc bánh quy','May I have|two cookies,|please?','Cho mình hai chiếc bánh quy nhé?'],
[51,44,'scarf','khăn trùm đầu','a pink scarf','chiếc khăn hồng','She wears|a pink scarf|on her head.','Cô ấy đội khăn màu hồng.'],
[56,89,'tablecloth','khăn kẻ trên quầy','a checked tablecloth','khăn trải bàn kẻ ô','Can you|fold the|checked tablecloth?','Bạn gấp khăn trải bàn kẻ ô nhé?']],
[
[68,59,'life ring','phao cứu sinh','a life ring','một phao cứu sinh','Show me|the life ring,|please.','Chỉ cho mình phao cứu sinh nhé.'],
[92,14,'lighthouse','ngọn hải đăng','a tall lighthouse','ngọn hải đăng cao','I can see|a tall lighthouse|on the hill.','Mình thấy ngọn hải đăng cao trên đồi.'],
[69,44,'ferry','chiếc phà','catch the ferry','đón phà','Let’s catch|the ferry|at nine.','Mình đón phà lúc chín giờ nhé.'],
[18,17,'lamp','đèn đường','under the lamp','dưới đèn đường','Wait for me|under the lamp,|please.','Chờ mình dưới đèn nhé.'],
[11,90,'bench','ghế băng','sit on the bench','ngồi trên ghế băng','We can|sit on|the bench.','Mình có thể ngồi trên ghế băng.'],
[36,27,'hat','mũ của thủy thủ','a white hat','chiếc mũ trắng','The sailor|has a|white hat.','Thủy thủ có chiếc mũ trắng.'],
[83,86,'rope','dây thừng','a thick rope','dây thừng dày','Please stay|away from|the rope.','Hãy đứng xa dây thừng nhé.']],
[
[42,27,'balloon','bóng bay dâu tây','a red balloon','quả bóng bay đỏ','Can you see|the red balloon|above me?','Bạn thấy bóng bay đỏ trên đầu mình không?'],
[78,27,'Ferris wheel','vòng đu quay lớn','ride the Ferris wheel','đi vòng đu quay','Let’s ride|the Ferris wheel|together.','Mình cùng đi vòng đu quay nhé.'],
[15,63,'carousel','vòng ngựa gỗ','on the carousel','trên vòng ngựa gỗ','I like|the horses|on the carousel.','Mình thích mấy chú ngựa trên vòng quay.'],
[89,73,'bear','gấu ở quầy trò chơi','win a bear','thắng được gấu bông','I want|to win|a bear.','Mình muốn thắng được một chú gấu.'],
[8,87,'flowers','hoa vàng','yellow flowers','hoa màu vàng','Look at|the yellow flowers|over there.','Nhìn hoa vàng đằng kia kìa.'],
[56,84,'bag','túi đeo bên hông','a little bag','chiếc túi nhỏ','My ticket|is in|my bag.','Vé nằm trong túi của mình.'],
[36,51,'sun','mặt trời lặn','the setting sun','mặt trời đang lặn','The sun|is going|down.','Mặt trời đang lặn.']],
[
[6,27,'bananas','nải chuối','three bananas','ba quả chuối','Can I have|three bananas,|please?','Cho mình ba quả chuối nhé?'],
[90,70,'cash register','máy tính tiền','at the cash register','ở quầy tính tiền','Let’s pay|at the|cash register.','Mình trả tiền ở quầy nhé.'],
[26,73,'dragon fruit','quả thanh long','a pink dragon fruit','quả thanh long hồng','I’d like|one dragon fruit,|please.','Cho mình một quả thanh long nhé.'],
[11,58,'pineapple','quả dứa','a ripe pineapple','một quả dứa chín','Is this|pineapple|ripe?','Quả dứa này chín chưa?'],
[12,87,'mangoes','xoài vàng','sweet mangoes','những quả xoài ngọt','How much|are these|mangoes?','Những quả xoài này giá bao nhiêu?'],
[54,44,'glasses','kính của chú bán hàng','wear glasses','đeo kính','The shopkeeper|wears round|glasses.','Chú bán hàng đeo kính tròn.'],
[97,31,'bottle','chai trên kệ phải','a bottle of juice','một chai nước ép','We need|a bottle|of juice.','Mình cần một chai nước ép.']]
];
export const vocabulary=lines;
export function speak(text,lang='en-US'){
 if(!window.speechSynthesis)return;
 speechSynthesis.cancel();
 const s=new SpeechSynthesisUtterance(text.replaceAll('|',' '));s.lang=lang;s.rate=lang==='vi-VN'?.91:.81;
 speechSynthesis.speak(s);
}
