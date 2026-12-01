// Original, child-friendly astronomy cards and questions; nine stops × four questions.
const q=(en,vi,answer,wrongA,wrongB)=>({question:[en,vi],options:[answer,wrongA,wrongB],correct:0});
const stopNameVi={'solar-system':'Hệ Mặt Trời','mercury-venus':'Sao Thủy & Sao Kim','earth-moon':'Trái Đất & Mặt Trăng','mars':'Sao Hỏa','jupiter':'Sao Mộc','saturn':'Sao Thổ','ice-giants':'Sao Thiên Vương & Sao Hải Vương','stars':'Các ngôi sao & chòm sao','milky-way':'Thiên hà Dải Ngân Hà'};
const stop=(id,name,icon,colour,story,fact,badge,questions)=>({id,name:[name,stopNameVi[id]],icon,colour,story,fact,badge,questions});

const stops=[
  stop('solar-system','Solar System','☀️','#ffd769',
    ['Bông and the team rocket into our Solar System. First, they meet the Sun, the star that gives our home light and warmth.', 'Bông và cả đội bay vào Hệ Mặt Trời. Đầu tiên, các bạn gặp Mặt Trời, ngôi sao mang ánh sáng và hơi ấm đến ngôi nhà của chúng ta.'],
    ['The Sun is a star at the centre of our Solar System. Earth travels around it.', 'Mặt Trời là một ngôi sao ở trung tâm Hệ Mặt Trời. Trái Đất chuyển động quanh nó.'], ['Sun Scout Badge','Huy hiệu Nhà thám hiểm Mặt Trời'], [
      q('What kind of object is the Sun?','Mặt Trời là thiên thể gì?',['A star.','Một ngôi sao.'],['A planet.','Một hành tinh.'],['A moon.','Một mặt trăng.']),
      q('Which object gives Earth much of its daylight?','Thiên thể nào mang đến phần lớn ánh sáng ban ngày cho Trái Đất?',['The Sun.','Mặt Trời.'],['A street lamp.','Đèn đường.'],['A comet.','Sao chổi.']),
      q('Where is the Sun in our Solar System?','Mặt Trời nằm ở đâu trong Hệ Mặt Trời?',['At the centre.','Ở trung tâm.'],['Inside the Moon.','Bên trong Mặt Trăng.'],['Under Earth.','Bên dưới Trái Đất.']),
      q('What goes around the Sun?','Vật gì chuyển động quanh Mặt Trời?',['Planets.','Các hành tinh.'],['Clouds in a cup.','Mây trong chiếc cốc.'],['The classroom bell.','Chuông lớp học.']),
    ]),
  stop('mercury-venus','Mercury & Venus','🪐','#d7a3c7',
    ['Mercury is a small, rocky planet close to the Sun. Nearby, Venus shines through thick clouds and has a very hot surface.', 'Sao Thủy là hành tinh đá nhỏ ở gần Mặt Trời. Gần đó, Sao Kim tỏa sáng qua những đám mây dày và có bề mặt rất nóng.'],
    ['Venus is the hottest planet because its thick atmosphere holds in heat.', 'Sao Kim là hành tinh nóng nhất vì bầu khí quyển dày giữ nhiệt lại.'], ['Cloud Planet Patch','Miếng vá Hành tinh Mây'], [
      q('Which planet is closest to the Sun?','Hành tinh nào gần Mặt Trời nhất?',['Mercury.','Sao Thủy.'],['Saturn.','Sao Thổ.'],['Earth.','Trái Đất.']),
      q('Which planet is the hottest in our Solar System?','Hành tinh nào nóng nhất trong Hệ Mặt Trời?',['Venus.','Sao Kim.'],['Mars.','Sao Hỏa.'],['Neptune.','Sao Hải Vương.']),
      q('What is Mercury’s surface mostly like?','Bề mặt Sao Thủy chủ yếu như thế nào?',['Rocky.','Đầy đá.'],['Made of jelly.','Làm bằng thạch.'],['Covered in trees.','Phủ đầy cây.']),
      q('What helps Venus stay very hot?','Điều gì khiến Sao Kim giữ nhiệt rất nóng?',['Its thick atmosphere.','Bầu khí quyển dày.'],['Its icy rings.','Những vành đai băng.'],['Its blue oceans.','Đại dương xanh.']),
    ]),
  stop('earth-moon','Earth & Moon','🌍','#83c8d6',
    ['The rocket reaches Earth, Bông’s blue home. The Moon travels around Earth and looks bright when sunlight shines on it.', 'Tên lửa đến Trái Đất xanh, ngôi nhà của Bông. Mặt Trăng quay quanh Trái Đất và trông sáng khi ánh nắng chiếu vào.'],
    ['The Moon does not make its own light. It reflects light from the Sun.', 'Mặt Trăng không tự phát sáng. Nó phản chiếu ánh sáng từ Mặt Trời.'], ['Blue Home Badge','Huy hiệu Ngôi nhà Xanh'], [
      q('Which planet is our home?','Hành tinh nào là ngôi nhà của chúng ta?',['Earth.','Trái Đất.'],['Jupiter.','Sao Mộc.'],['Mercury.','Sao Thủy.']),
      q('What travels around Earth?','Thiên thể nào quay quanh Trái Đất?',['The Moon.','Mặt Trăng.'],['The Sun every hour.','Mặt Trời mỗi giờ.'],['Saturn’s rings.','Vành đai Sao Thổ.']),
      q('Why can we see the Moon shining?','Vì sao chúng ta nhìn thấy Mặt Trăng tỏa sáng?',['It reflects sunlight.','Nó phản chiếu ánh nắng.'],['It is a giant lamp.','Nó là chiếc đèn khổng lồ.'],['It is made of fire.','Nó được làm bằng lửa.']),
      q('What covers a large part of Earth?','Thứ gì bao phủ một phần lớn Trái Đất?',['Water.','Nước.'],['Yellow sand only.','Chỉ có cát vàng.'],['Clouds all the time.','Lúc nào cũng có mây.']),
    ]),
  stop('mars','Mars','🔴','#e89976',
    ['On Mars, the crew watches a little rover explore dusty red ground. They imagine what a future space explorer might discover.', 'Trên Sao Hỏa, cả đội ngắm một xe thám hiểm nhỏ đi trên nền đất đỏ bụi. Các bạn tưởng tượng nhà thám hiểm vũ trụ tương lai có thể khám phá điều gì.'],
    ['Mars looks red because rusty iron in its soil gives it a reddish colour.', 'Sao Hỏa trông đỏ vì sắt gỉ trong đất tạo nên màu đỏ cam.'], ['Red Planet Patch','Miếng vá Hành tinh Đỏ'], [
      q('Which planet is often called the Red Planet?','Hành tinh nào thường được gọi là Hành tinh Đỏ?',['Mars.','Sao Hỏa.'],['Venus.','Sao Kim.'],['Uranus.','Sao Thiên Vương.']),
      q('What does a rover do on Mars?','Xe thám hiểm làm gì trên Sao Hỏa?',['It explores the surface.','Nó khám phá bề mặt.'],['It waters a garden.','Nó tưới vườn.'],['It sails on an ocean.','Nó đi thuyền trên biển.']),
      q('What colour can Mars look from far away?','Nhìn từ xa, Sao Hỏa có thể trông màu gì?',['Reddish.','Đỏ cam.'],['Bright pink with stripes.','Hồng sáng có sọc.'],['Clear like glass.','Trong suốt như thủy tinh.']),
      q('What should a rover send back to scientists?','Xe thám hiểm nên gửi gì về cho các nhà khoa học?',['Pictures and information.','Hình ảnh và thông tin.'],['A birthday cake.','Bánh sinh nhật.'],['A paper kite.','Diều giấy.']),
    ]),
  stop('jupiter','Jupiter','🟠','#e8b56f',
    ['Jupiter is a giant planet with colourful cloud bands. The team spots a huge storm called the Great Red Spot.', 'Sao Mộc là hành tinh khổng lồ với những dải mây nhiều màu. Cả đội nhìn thấy một cơn bão lớn gọi là Vết Đỏ Lớn.'],
    ['Jupiter is the largest planet in our Solar System.', 'Sao Mộc là hành tinh lớn nhất trong Hệ Mặt Trời.'], ['Jupiter Giant Badge','Huy hiệu Khổng lồ Sao Mộc'], [
      q('Which planet is the largest in our Solar System?','Hành tinh nào lớn nhất trong Hệ Mặt Trời?',['Jupiter.','Sao Mộc.'],['Mercury.','Sao Thủy.'],['Mars.','Sao Hỏa.']),
      q('What is the Great Red Spot?','Vết Đỏ Lớn là gì?',['A giant storm.','Một cơn bão khổng lồ.'],['A red house.','Một ngôi nhà màu đỏ.'],['A small moon crater.','Một hố nhỏ trên Mặt Trăng.']),
      q('What can we see in Jupiter’s clouds?','Chúng ta có thể thấy gì trong những đám mây của Sao Mộc?',['Bands of colour.','Những dải màu.'],['A forest path.','Một con đường trong rừng.'],['A school desk.','Một chiếc bàn học.']),
      q('Jupiter has many moons. What can the team count?','Sao Mộc có nhiều mặt trăng. Cả đội có thể đếm gì?',['Its moons.','Các mặt trăng của nó.'],['Its school buses.','Xe buýt trường học của nó.'],['Its flower pots.','Chậu hoa của nó.']),
    ]),
  stop('saturn','Saturn','🪐','#e7cb88',
    ['The crew sees Saturn’s beautiful rings. Through the telescope, the rings look like a shining path around the planet.', 'Cả đội ngắm những vành đai tuyệt đẹp của Sao Thổ. Qua kính viễn vọng, chúng trông như con đường sáng bao quanh hành tinh.'],
    ['Saturn’s rings are made mostly of pieces of ice and rock.', 'Vành đai Sao Thổ chủ yếu gồm những mảnh băng và đá.'], ['Ring Explorer Badge','Huy hiệu Nhà khám phá Vành đai'], [
      q('Which planet is famous for its bright rings?','Hành tinh nào nổi tiếng với những vành đai sáng?',['Saturn.','Sao Thổ.'],['Earth.','Trái Đất.'],['Mars.','Sao Hỏa.']),
      q('What are many pieces in Saturn’s rings made of?','Nhiều mảnh trong vành đai Sao Thổ được làm từ gì?',['Ice and rock.','Băng và đá.'],['Cotton candy.','Kẹo bông.'],['Leaves and flowers.','Lá và hoa.']),
      q('Where are Saturn’s rings?','Vành đai Sao Thổ nằm ở đâu?',['Around the planet.','Bao quanh hành tinh.'],['Inside the Sun.','Bên trong Mặt Trời.'],['Under the Moon.','Bên dưới Mặt Trăng.']),
      q('What can help Bông look closely at the rings?','Vật gì giúp Bông quan sát kỹ vành đai?',['A telescope.','Kính viễn vọng.'],['A lunch box.','Hộp cơm.'],['A pair of socks.','Đôi tất.']),
    ]),
  stop('ice-giants','Uranus & Neptune','💙','#8dbbda',
    ['Far from the Sun, Uranus and Neptune are cool blue worlds. The crew learns that sunlight grows fainter farther from the Sun.', 'Xa Mặt Trời, Sao Thiên Vương và Sao Hải Vương là những thế giới xanh lạnh. Cả đội học rằng ánh nắng yếu dần khi ở xa Mặt Trời hơn.'],
    ['Uranus spins tilted on its side. Neptune has very fast winds.', 'Sao Thiên Vương quay nghiêng như nằm một bên. Sao Hải Vương có những cơn gió rất nhanh.'], ['Blue Worlds Badge','Huy hiệu Hai Thế giới Xanh'], [
      q('Which two planets are far from the Sun and look blue?','Hai hành tinh nào ở xa Mặt Trời và trông xanh?',['Uranus and Neptune.','Sao Thiên Vương và Sao Hải Vương.'],['Mercury and Venus.','Sao Thủy và Sao Kim.'],['Earth and Mars.','Trái Đất và Sao Hỏa.']),
      q('What happens to sunlight farther from the Sun?','Ánh nắng thế nào khi càng xa Mặt Trời?',['It looks fainter.','Ánh sáng trông yếu hơn.'],['It turns into music.','Nó biến thành âm nhạc.'],['It becomes a mountain.','Nó biến thành ngọn núi.']),
      q('How does Uranus spin?','Sao Thiên Vương quay như thế nào?',['Tilted on its side.','Nghiêng như nằm một bên.'],['Like a square table.','Như chiếc bàn vuông.'],['It does not move at all.','Nó hoàn toàn không chuyển động.']),
      q('What is Neptune known for?','Sao Hải Vương nổi tiếng với điều gì?',['Very fast winds.','Những cơn gió rất nhanh.'],['A giant flower garden.','Khu vườn hoa khổng lồ.'],['Warm sandy beaches.','Bãi biển cát ấm.']),
    ]),
  stop('stars','Stars & Constellations','✨','#c9a9dc',
    ['Bông follows a star map and connects bright dots into a constellation picture. From far away, stars can look like tiny points of light.', 'Bông theo bản đồ sao và nối những chấm sáng thành hình chòm sao. Khi ở rất xa, các ngôi sao trông như những đốm sáng nhỏ.'],
    ['A constellation is a pattern people imagine by joining stars in the sky.', 'Chòm sao là hình mẫu con người tưởng tượng khi nối các ngôi sao trên trời.'], ['Star Pattern Badge','Huy hiệu Hình Sao'], [
      q('What is a star?','Ngôi sao là gì?',['A hot ball of glowing gas.','Một khối khí nóng phát sáng.'],['A tiny paper sticker.','Miếng sticker giấy tí hon.'],['A planet made of ice cream.','Hành tinh làm bằng kem.']),
      q('What can a constellation help us see?','Chòm sao giúp chúng ta nhìn thấy gì?',['A pattern made from stars.','Hình mẫu tạo bởi các ngôi sao.'],['A road under the sea.','Con đường dưới biển.'],['A map of our classroom.','Bản đồ lớp học.']),
      q('Why do faraway stars look like tiny dots?','Vì sao các ngôi sao ở xa trông như chấm nhỏ?',['They are very far away.','Chúng ở rất xa.'],['They are smaller than a grain of sand.','Chúng nhỏ hơn hạt cát.'],['They hide inside a book.','Chúng trốn trong quyển sách.']),
      q('Which star is closest to Earth?','Ngôi sao nào gần Trái Đất nhất?',['The Sun.','Mặt Trời.'],['The North Star.','Sao Bắc Cực.'],['A star in another galaxy.','Ngôi sao trong thiên hà khác.']),
    ]),
  stop('milky-way','Milky Way Galaxy','🌌','#a7a5dc',
    ['At the end of the trip, the crew looks at a picture of the Milky Way. Our Solar System is one tiny part of this enormous galaxy.', 'Cuối chuyến đi, cả đội ngắm hình ảnh Dải Ngân Hà. Hệ Mặt Trời của chúng ta chỉ là một phần nhỏ trong thiên hà khổng lồ này.'],
    ['The Milky Way is a galaxy with billions of stars, including our Sun.', 'Dải Ngân Hà là một thiên hà có hàng tỷ ngôi sao, trong đó có Mặt Trời của chúng ta.'], ['Milky Way Explorer Badge','Huy hiệu Nhà khám phá Dải Ngân Hà'], [
      q('What is the Milky Way?','Dải Ngân Hà là gì?',['A galaxy.','Một thiên hà.'],['A single planet.','Một hành tinh đơn lẻ.'],['A ring around Saturn.','Một vành đai quanh Sao Thổ.']),
      q('What is our Solar System part of?','Hệ Mặt Trời của chúng ta là một phần của gì?',['The Milky Way galaxy.','Thiên hà Dải Ngân Hà.'],['The Moon’s surface.','Bề mặt Mặt Trăng.'],['A cloud in Earth’s sky.','Đám mây trên trời Trái Đất.']),
      q('About how many stars are in the Milky Way?','Dải Ngân Hà có khoảng bao nhiêu ngôi sao?',['Billions.','Hàng tỷ.'],['Three.','Ba.'],['None.','Không có ngôi sao nào.']),
      q('What can Bông use to learn about faraway space?','Bông có thể dùng gì để tìm hiểu vũ trụ xa xôi?',['A star map and telescope.','Bản đồ sao và kính viễn vọng.'],['A garden rake.','Cào làm vườn.'],['A beach bucket.','Xô đi biển.']),
    ]),
];

export const spaceStops=stops.map((place,index)=>({...place,firstLesson:index*4+1,lastLesson:(index+1)*4}));
export const spaceQuestions=spaceStops.flatMap((place,stopIndex)=>place.questions.map((lesson,lessonIndex)=>{
  const target=(stopIndex*4+lessonIndex)%3,offset=(lesson.correct-target+3)%3;
  return {id:`space-${String(stopIndex*4+lessonIndex+1).padStart(2,'0')}`,lesson:stopIndex*4+lessonIndex+1,stop:stopIndex,question:lesson.question,options:lesson.options.map((_,i)=>lesson.options[(i+offset)%3]),correct:[target],say:lesson.options[lesson.correct],hint:['Try again. Look at the planet or star clue.', 'Con thử lại nhé. Hãy nghĩ về gợi ý hành tinh hoặc ngôi sao.']};
}));
