// Still portraits. First-person exchanges are fictional learning prompts.
export const people=[
 ['Galilei.jpg','Galileo Galilei','1564–1642','🔭 Năm 1610, Galileo quan sát được bốn vệ tinh lớn của Sao Mộc.','What did you look through?','I used a telescope to study the sky.','Tôi dùng kính thiên văn quan sát bầu trời.','Sao Mộc','Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff'],
 ['Newton.jpg','Isaac Newton','1643–1727','🍎 Năm 1687, Newton công bố cuốn Principia về chuyển động và lực hấp dẫn.','Why does an apple fall?','Gravity pulls the apple toward Earth.','Trọng lực kéo quả táo về phía Trái Đất.','Lực hấp dẫn','Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg'],
 ['Lovelace.png','Ada Lovelace','1815–1852','🧮 Năm 1843, Ada công bố ghi chú về Máy phân tích của Charles Babbage, trong đó có thuật toán tính các số Bernoulli.','What is an algorithm?','It is a set of steps to solve a problem.','Đó là các bước để giải một bài toán.','Thuật toán','Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png'],
 ['Edison.jpg','Thomas Edison','1847–1931','🎵 Năm 1877, Edison tạo ra máy hát có thể thu và phát lại âm thanh.','Can a machine remember my voice?','Yes! A phonograph records and plays sound.','Có chứ! Máy hát có thể ghi âm và phát lại.','Máy hát','Thomas_Edison2.jpg'],
 ['Orville.jpg','Orville Wright','1871–1948','🛩️ Năm 1903, Orville cùng anh Wilbur thử thành công máy bay có động cơ và điều khiển được. Orville lái chuyến đầu dài 12 giây.','How long was your first flight?','It lasted twelve seconds.','Chuyến bay kéo dài mười hai giây.','Máy bay','Orville_Wright_1905-crop.jpg'],
 ['Curie.jpg','Marie Curie','1867–1934','🏅 Marie Curie nhận Nobel Vật lý năm 1903 và Nobel Hóa học năm 1911. Bà là người đầu tiên nhận hai giải Nobel.','What did you study?','I studied radioactivity.','Tôi nghiên cứu hiện tượng phóng xạ.','Hai giải Nobel','Marie_Curie_c._1920s.jpg']
];
export const eras=[
 ['Khoảng 2600 TCN','Ai Cập cổ đại','Cư dân Ai Cập xây những kim tự tháp lớn gần sông Nile. Nile là một con gì?','Sông','Núi','RIVER','🌊river 🐪camel ☀️sun 🐟fish ⛵boat'],
 ['Hơn 2.000 năm trước','Văn hóa Đông Sơn','Trống đồng Đông Sơn thường có hình ngôi sao nhiều cánh ở giữa mặt trống. Người xưa đúc trống bằng gì?','Hợp kim đồng','Giấy','DRUM','🥁drum ⭐star 🐦bird ⛵boat 🌾rice'],
 ['Năm 938','Sông Bạch Đằng','Ngô Quyền lãnh đạo chiến thắng Bạch Đằng năm 938. Ai gắn với mốc này?','Ngô Quyền','Lý Công Uẩn','BOAT','⛵boat 🌙moon 🌊wave 🐟fish 🪵wood'],
 ['Năm 1010','Thăng Long','Vua Lý Công Uẩn dời đô từ Hoa Lư tới Đại La, đổi tên nơi này thành Thăng Long. Tên mới có nghĩa gì?','Rồng bay lên','Hoa sen nở','DRAGON','🐉dragon 🏯castle 🌳tree 🪷lotus 🏠house'],
 ['Khoảng năm 1450','Xưởng in châu Âu','Ở châu Âu, Gutenberg phát triển kỹ thuật in bằng chữ kim loại rời. Trước đó Đông Á đã có chữ in rời. Kỹ thuật này giúp làm gì?','In nhiều bản sách','Đo nhiệt độ','BOOK','📖book 📜paper 🔤letters 🖋️pen 📚books'],
 ['Năm 1610','Bầu trời nước Ý','Galileo quan sát các vệ tinh của Sao Mộc nhờ dụng cụ nào?','Kính thiên văn','Kính hiển vi','MOON','🌙moon ⭐star 🪐planet 🔭telescope 🌍earth'],
 ['Năm 1877','Phòng âm thanh','Máy hát của Edison có thể lưu lại điều gì?','Giọng nói','Mùi hương','SOUND','🔔bell 🎤voice 🎵music 👂ear 🥁drum'],
 ['Năm 1903','Bãi cát Kitty Hawk','Chuyến bay đầu của chiếc Flyer kéo dài 12 giây ở Kill Devil Hills, gần Kitty Hawk. Ai là người lái?','Orville Wright','Isaac Newton','PLANE','✈️plane 💨wind ⏱️time ☁️cloud 🐦bird']
];
// Scenic landmarks for the time courses, built from shared race geometry.
export function pastScenery(block,sign,i,finish){
 const [date]=eras[i];
 for(let z=10,n=0;z<finish;z+=24,n++){
   const side=n%2?1:-1,x=side*18;
   const put=(dx,y,dz,a,b,c,color,k=0)=>block(x+dx,y,z+dz,a,b,c,color,k);
   const gold=0xffbd55,red=0xc34152,ink=0x35355f,mint=0x28c4a0;
   put(0,-1,0,11,2,12,[0xf0ac59,0x4aaf79,0x228fbb,0x82c569,0x97634d,ink,0x9d705e,0xffce76][i]);
   if(n===0)sign(date,0,6,z);
   if(i===0){
     for(let h=0;h<8;h++)put(0,h+.5,0,10-h*1.2,1,10-h*1.2,h%2?gold:0xffda87);
   }else if(i===1){
     put(0,3,0,3,5,3,0xbb733b,2);
     for(const y of [1,4,5.6])put(0,y,0,3.3,.4,3.3,gold,2);
     sign('★',x,3,-3.2);
   }else if(i===2){
     put(0,1,0,4,1.4,9,0xad5030);put(0,4,0,.25,8,.25,ink);put(0,5,0,4,4,.2,0xfff8d8);
     for(const d of [-1,1])put(d*1.9,1.7,0,.35,1,9,0x8f432e);
     put(0,1,-4.6,3,1.6,2,0xad5030).rotation.x=.3;
     put(1,8,0,2,1,.25,red);
   }else if(i===3){
     for(let h=0;h<3;h++){
       put(0,h*3+1,0,7-h*1.5,2.6,6-h,red);
       put(0,h*3+2.5,0,9-h*1.5,.7,8-h,gold);
       put(0,h*3+1,-3+h*.5,2,2,.2,ink);
     }
   }else if(i===4){
     for(let k=0;k<6;k++)put(0,.6+k,0,7,.95,5,[mint,red,gold][k%3]).rotation.y=k*.28;
     sign('ABC',x,7,0);
   }else if(i===5){
     put(0,5,0,3.6,3.6,3.6,n%2?gold:mint,1);
     put(0,5,0,5,.23,5,0xffeaa2,2).rotation.z=.37;
   }else if(i===6){
     put(0,3,0,6,6,4,ink);
     for(const y of [1.7,4.3])put(0,y,-2,1.16,.38,1.16,gold,2).rotation.x=1.57;
     sign('♫',x,7,0);
   }else{
     put(0,4,0,2,2,10,gold);put(0,4,-5,1,1,1,red,1);
     for(const y of [3,5])put(0,y,0,12,.25,3,0xfff3d4);
     put(0,5,4,.25,3,2,red);
   }
 }
}
