const random=n=>Math.floor(Math.random()*n);
export function sum(grade,step){
 let a=1+random(9),b=1+random(9),sign='+',answer,story;
 if(grade<4){a=Math.max(2,a);b=Math.max(2,b)}
 if(grade===2){a+=random(7)*10;b+=random(2)*10}
 if(grade<3){
   if(step%2){sign='−';[a,b]=[Math.max(a,b),Math.min(a,b)]}
   answer=sign==='+'?a+b:a-b;
   story=sign==='+'?['You have '+a+' apples and get '+b+' more. How many now?','Con có '+a+' quả táo, được thêm '+b+' quả. Tất cả bao nhiêu?']:
   ['There are '+a+' balloons. '+b+' fly away. How many are left?','Có '+a+' quả bóng bay. '+b+' quả bay đi. Còn lại bao nhiêu?'];
 }else if(grade===3){
   if(step%2){sign='÷';a*=b;answer=a/b;story=['Share '+a+' shells equally among '+b+' children. How many shells does each child get?','Chia đều '+a+' vỏ sò cho '+b+' bạn. Mỗi bạn được mấy vỏ sò?']}
   else{sign='×';answer=a*b;story=['There are '+a+' bags with '+b+' marbles in each. How many marbles in all?','Có '+a+' túi, mỗi túi '+b+' viên bi. Tổng cộng bao nhiêu viên?']}
 }else if(grade===4){
   a+=5;b+=2;answer=step%2?2*(a+b):a*b;sign=step%2?'perimeter':'area';
   story=['A rectangle is '+a+' cm long and '+b+' cm wide. Find its '+sign+'.','Hình chữ nhật hai cạnh '+a+' cm và '+b+' cm. Tìm '+(step%2?'chu vi (cm).':'diện tích (cm²).')];
 }else{
   a=(a+1)*20;b=[10,20,25,50,75][step%5];answer=a*b/100;sign='%';
   story=['What is '+b+' percent of '+a+'?','Tính '+b+'% của '+a+'.'];
 }
 const hint=grade===4?(step%2?'2 × ('+a+' + '+b+')':a+' × '+b):grade===5?a+' × '+b+' ÷ 100':a+' '+sign+' '+b;
 const options=[-2,-1,1,2,3].map(d=>answer+d).filter(n=>n>=0);
 const pick=()=>String(options.splice(random(options.length),1)[0]);
 return ['🧮',...story,String(answer),pick(),pick(),hint+' = '+answer];
}
export const labs={
 bio:[
 ['🌱','Which part takes in water from the soil?','Bộ phận nào hút nước từ đất?','Roots','Flowers','Fruit','Rễ hút nước và chất khoáng từ đất.'],
 ['🦋','What does a caterpillar become after the chrysalis stage?','Sâu bướm hóa nhộng rồi thành gì?','Butterfly','Bee','Bird','Vòng đời của bướm gồm trứng, sâu bướm, nhộng và bướm trưởng thành.'],
 ['🐟','How do most fish breathe underwater?','Hầu hết cá thở dưới nước nhờ đâu?','Gills','Wings','Fins','Mang giúp cá lấy ôxy hòa tan trong nước. Vây giúp cá bơi.'],
 ['🐬','Which animal needs to surface to breathe air?','Con nào cần ngoi lên mặt nước để thở?','Dolphin','Tuna','Seahorse','Cá heo là động vật có vú, thở bằng phổi.'],
 ['🪸','What are corals?','San hô thuộc nhóm nào?','Animals','Plants','Rocks','Những con san hô nhỏ thường sống thành tập đoàn. Con ngắm và không chạm vào san hô nhé.'],
 ['❤️','What pumps blood around your body?','Bộ phận nào bơm máu đi khắp cơ thể?','Heart','Stomach','Lungs','Tim bơm máu. Phổi giúp trao đổi khí.'],
 ['🐣','Which animal lays eggs?','Con vật nào đẻ trứng?','Hen','Cat','Cow','Gà mái đẻ trứng. Mèo và bò sinh con.'],
 ['🌿','What do green plants use to make food in sunlight?','Cây xanh dùng gì để tạo thức ăn khi có ánh sáng?','Water and carbon dioxide','Milk and sugar','Sand and salt','Quang hợp dùng năng lượng ánh sáng, nước và khí các-bô-níc để tạo đường.']
 ],
 science:[
 ['🧊','What happens when ice warms up enough?','Đá được làm ấm đủ sẽ thế nào?','It melts','It freezes','It gets heavier','Nước đá chuyển từ thể rắn sang thể lỏng.'],
 ['🧲','Which object will a magnet attract?','Nam châm hút vật nào?','Iron nail','Paper cup','Wooden spoon','Nam châm hút sắt, nhưng không hút mọi kim loại.'],
 ['🌑','Why do we see a shadow?','Vì sao có bóng tối phía sau một vật?','It blocks light','It makes wind','It makes sound','Một vật cản ánh sáng khiến vùng phía sau nhận ít ánh sáng hơn.'],
 ['🌍','What causes day and night?','Điều gì tạo nên ngày và đêm?','Earth spins','The Sun turns off','Clouds hide the Sun','Phần Trái Đất hướng về Mặt Trời có ngày. Phía khuất có đêm.'],
 ['🎸','What makes a guitar string produce sound?','Điều gì khiến dây đàn phát ra âm thanh?','Vibration','Light','Colour','Dây rung làm không khí xung quanh rung, tạo sóng âm.'],
 ['🌧️','What forms when water vapour cools and condenses?','Hơi nước nguội đi và ngưng tụ thành gì?','Water drops','Sunlight','Dust','Các giọt nước nhỏ có thể tập hợp thành mây.'],
 ['🌙','Why does the Moon look bright?','Vì sao Mặt Trăng trông sáng?','It reflects sunlight','It burns wood','It has lamps','Mặt Trăng phản xạ ánh sáng Mặt Trời.'],
 ['🧭','What helps us find north?','Dụng cụ nào giúp tìm hướng Bắc?','Compass','Clock','Ruler','Kim la bàn xoay theo từ trường Trái Đất.']
 ],
 invent:[
 ['💡','What does a light bulb turn electricity into?','Bóng đèn dùng điện để tạo ra gì cho chúng ta nhìn?','Light','Rain','Music','Bóng đèn biến điện năng thành ánh sáng và cả nhiệt.'],
 ['📞','Which invention carries a voice over a distance?','Phát minh nào truyền giọng nói đi xa?','Telephone','Bicycle','Microscope','Điện thoại chuyển âm thanh thành tín hiệu rồi tạo lại âm thanh ở đầu kia.'],
 ['🔭','Which tool helps us see distant stars?','Thiết bị nào giúp quan sát các sao xa?','Telescope','Thermometer','Microscope','Kính thiên văn thu ánh sáng từ những vật ở xa.'],
 ['🚲','What makes a bicycle easier to stop?','Bộ phận nào giúp xe đạp dừng lại?','Brakes','Bell','Basket','Phanh sử dụng ma sát để giúp xe chạy chậm lại.'],
 ['📚','Which invention makes many copies of a page?','Phát minh nào tạo nhiều bản sao của một trang?','Printing press','Steam engine','Compass','Máy in giúp sách đến với nhiều người hơn.'],
 ['📷','What does a camera capture to make a picture?','Máy ảnh thu nhận gì để tạo ảnh?','Light','Wind','Smell','Ánh sáng qua ống kính tới cảm biến hoặc phim.']
 ]
};
export const challenges=[
 ['🌉','Cầu giấy cho xe đồ chơi','Mặt cầu','Giấy phẳng','Giấy gấp nếp','Trụ cầu','Gần nhau','Xa nhau','Nếp gấp tăng độ cứng. Nhịp ngắn giúp cầu bớt võng.'],
 ['⛵','Thuyền chở hạt đậu','Đáy thuyền','Hẹp','Rộng','Hàng hóa','Chia đều hai bên','Dồn một bên','Đáy rộng và hàng chia đều giúp thuyền giữ thăng bằng.'],
 ['🌱','Chậu cây bên cửa sổ','Đáy chậu','Kín hoàn toàn','Có lỗ thoát nước','Vị trí','Nơi có ánh sáng phù hợp','Trong tủ tối','Rễ cần cả không khí, cây cần ánh sáng để quang hợp.']
];
