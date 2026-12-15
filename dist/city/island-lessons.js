// Each row gives a situation, an English line and two different outcomes.
export const scenes=[
 ['sua','Sữa giành chiếc xe đang chơi.','Can we take turns?','Hẹn em đổi lượt sau hai phút','Giật lại ngay','Sữa biết khi nào đến lượt mình.','Cả hai cùng kéo, xe sắp gãy. Con thử nói rõ giới hạn nhé.'],
 ['mai','Các bạn đang chơi và chưa muốn thêm người.','Can I join the next round?','Xin chơi lượt sau rồi đi tìm trò khác','Cứ chen vào giữa','Mai hẹn con khi hết vòng. Ai cũng được quyền lựa chọn.','Trò chơi bị gián đoạn. Hãy tôn trọng lời từ chối.'],
 ['nana','Nana ngã và khóc vì đau.','Please come and help!','Gọi người lớn, ở cạnh dỗ em','Kéo em đứng dậy thật nhanh','Mẹ đến kiểm tra. Con đã giúp em thấy yên tâm.','Nếu em bị thương, kéo em lên có thể làm đau hơn.'],
 ['nhu','Con không thấy cô Như trong siêu thị.','I am lost. Can you help me?','Ở chỗ an toàn, nhờ nhân viên tại quầy gọi cô','Chạy ra bãi xe một mình','Nhân viên gọi loa. Cô Như quay lại đón con.','Ra ngoài một mình dễ đi lạc xa hơn.'],
 ['dad','Một người lạ rủ con ra xe nhận quà.','No, thank you. I need my dad.','Từ chối, tránh xa và báo người lớn tin cậy','Đi theo vì người đó biết tên con','Ba lắng nghe và cảm ơn con đã kể.','Biết tên con không có nghĩa là người ấy an toàn.'],
 ['mom','Chiếc cốc rơi vỡ trên sàn.','I broke the cup. I am sorry.','Lùi lại, báo mẹ và ngăn em đến gần','Nhặt mảnh vỡ bằng tay','Mẹ dọn mảnh vỡ an toàn. Cảm ơn con đã nói thật!','Mảnh nhỏ có thể làm đứt tay. Gọi người lớn nhé.'],
 ['kai','Con thua Kai và thấy bực.','I need a little break.','Hít thở chậm, nghỉ và chúc mừng bạn','Mắng bạn rồi ném đồ','Kai mời con tập cùng sau giờ nghỉ.','Con được phép buồn. Ném đồ có thể làm người khác đau.'],
 ['grandma','Bà ngoại đang mang nhiều túi.','May I help you?','Hỏi bà cần gì và xách túi nhẹ','Ôm hết cả túi nặng','Hai bà cháu vừa đi vừa trò chuyện.','Túi quá nặng có thể làm con vấp ngã.'],
 ['lin','Linh bị trêu chọc nhiều lần.','Let’s tell our teacher together.','Đưa bạn đến nơi an toàn và báo cô giáo','Quay video gửi cho cả lớp','Cô đến giúp và Linh biết mình có bạn bên cạnh.','Chia sẻ hình ảnh có thể làm bạn buồn thêm.']
];
export const chapters=[
 ['dad','Bí mật của ba','Mình làm sinh nhật bất ngờ cho mẹ nhé. Con muốn trang trí thế nào?','Let’s plan a surprise!','Vườn hoa','Bầu trời sao'],
 ['sua','Siêu thị cùng Sữa','Em cần trứng, sữa và bột mì. Chị tìm đúng giỏ nhé!','Eggs, milk and flour, please.','🥚 🥛 🌾','🥚 🧃 🍚'],
 ['nhu','Quầy tính tiền','Bột giá 7 xu, trứng và sữa giá 8 xu. Con đưa 20 xu.','How much change should I get?','5 coins','6 coins'],
 ['nam','Bếp bánh cậu Nam','Trộn bột, nhờ cậu nướng bánh rồi để nguội. Khi nào cho kem lên?','Wait until the cake is cool.','Khi bánh nguội','Lúc vừa ra lò'],
 ['nana','Món quà biến mất','Nana để lại mã mở rương! Nhớ ba hình từ trái qua phải.','Where is the present?'],
 ['dad','Ngôi sao trên trời','Qua cổng trí nhớ, leo tường và mang sao trang trí về nhà.','Let’s race for a star!'],
 ['mom','Điều ước của mẹ','Bông ơi, mẹ hạnh phúc lắm! Cả nhà đã cùng con chuẩn bị bữa tiệc này sao?','Thank you for making my day!','Ôm mẹ','Mời mẹ nhảy']
];
// Independent bilingual cues and symbols, in the order on the five illustrated spreads.
const rows=[
'🥚|egg|trứng;☂️|umbrella|dù;🦆|duck|vịt;❤️|heart|tim;🪑|chair|ghế;🍎|apple|táo;🐚|shell|vỏ ốc;🪓|axe|rìu;⛄|snowman|người tuyết;🦒|giraffe|hươu cao cổ',
'🐷|pig|heo;🪜|ladder|thang;🦈|shark|cá mập;🦋|butterfly|bướm;⛵|boat|thuyền;💰|money|tiền;🐌|snail|ốc sên;🎵|note|nốt nhạc;🚦|traffic lights|đèn giao thông;🐶|dog|chó',
'💣|bomb|quả bom;🕯️|candle|nến;🦢|swan|thiên nga;🦚|peacock|công;🐿️|squirrel|sóc;🏗️|crane|cần cẩu;🐓|rooster|gà trống;🐭|mouse|chuột;🐇🥕|rabbit and carrot|thỏ và cà rốt;🖱️|computer mouse|chuột máy tính',
'🌄|sunrise|núi và mặt trời;💡|light bulb|bóng đèn;🚿|shower|vòi sen;🦴|bone|xương;🍉|watermelon|dưa hấu;🟠🌱|papaya|đu đủ;🌹|rose|hoa hồng;📣|megaphone|loa cầm tay;💍|diamond ring|nhẫn;🦏|rhino|tê giác',
'✏️|pencil|bút chì;🧯|fire extinguisher|bình chữa cháy;🪁|kite|diều;🏄|surfer|người lướt sóng;🌲🌲|pine forest|rừng thông;🧲|magnet|nam châm;🏹🎯|archery|cung và bia;🪜👣|stairs|cầu thang;🤖🐱|robot cat|mèo máy;☕|cup|tách',
'🚲|bicycle|xe đạp;🦁|lion|sư tử;🚗|car|ô tô;🦷|tooth|răng;🤵🍽️|waiter|phục vụ;🥊|boxing glove|găng tay;🛟|lifebuoy|phao;🏯|city gate|cổng thành;🤡|clown|hề;🐱|cat|mèo',
'🦀|crab|cua;🍭|lollipop|kẹo mút;☎️|phone|điện thoại;🛵|motorbike|xe máy;🪖|soldier|người lính;🦉|owl|cú mèo;🎧|headphones|tai nghe;🐟|fish|cá;🍐🍐|gourd|bầu hồ lô;☯️|bagua|bát quái',
'🌵🟡|durian|sầu riêng;🚩|flag|cờ;👻|ghost|ma;🐃|buffalo|trâu;🛣️|road|đường;🪖🛞|tank|xe tăng;🥤🎋|cane juice|nước mía;🔫|water pistol|súng nước;🍅|tomato|cà chua;🥥|coconut|dừa',
'👣|footprints|dấu chân;🔊|speaker|loa;🐊|crocodile|cá sấu;🐙|octopus|bạch tuộc;✂️|scissors|kéo;🫘|beans|đậu;🍇|grapes|nho;👓📚|glasses and books|kính và sách;⛓️|handcuffs|còng tay;🧨|dynamite|thuốc nổ',
'🔪🥕|knife and board|dao và thớt;🏀|basketball|bóng rổ;🎈|balloon|bóng bay;🏆|trophy|cúp;🪵|stump|gốc cây;🧑‍⚕️|doctor|bác sĩ;🥁|drum|trống;🐐|goat|dê;🐝🌸|bee and flower|ong và hoa;🏸|badminton|cầu lông'
];
export const book=rows.flatMap(row=>row.split(';').map(v=>v.split('|')));
