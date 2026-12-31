export const lanternTitle = 'Chiếc đèn bên suối';
export const lanternScenes = [
  {
    title: 'Một ánh đèn nhỏ', en: 'Coco the capybara picked up a lantern. The path beside the pond was dark.',
    vi: 'Coco nhặt chiếc đèn lồng. Lối đi bên ao tối quá.',
    question: 'What did Coco pick up?', hint: 'Coco picked up a lantern. Tìm vật đang tỏa sáng trong tranh.',
    choices: [['🎒', 'A bag', 'Chiếc túi'], ['🏮', 'A lantern', 'Chiếc đèn lồng'], ['🪁', 'A kite', 'Chiếc diều']], right: 1,
  },
  {
    title: 'Theo bạn Rùa', en: 'Tilly the turtle said, “Follow me. Let’s use the stepping stones.”',
    vi: 'Rùa Tilly nói “Theo mình nhé. Mình đi qua những hòn đá bước chân.”',
    question: 'What do they step on?', hint: 'Stepping stones là những hòn đá tròn giúp Coco qua suối.',
    choices: [['🪨', 'Stepping stones', 'Những hòn đá'], ['🍃', 'Leaves', 'Những chiếc lá'], ['🌉', 'A bridge', 'Cây cầu']], right: 0,
  },
  {
    title: 'Lời gọi bên cầu', en: '“Is anyone there?” asked Luna the owl. A pink axolotl waved from a rock.',
    vi: 'Cú Luna gọi “Có ai ở đó không?” Một bạn kỳ giông hồng vẫy tay từ trên tảng đá.',
    question: 'Who waved from the rock?', hint: 'Nhìn bạn màu hồng trên tảng đá. A pink axolotl waved.',
    choices: [['🦉', 'The owl', 'Bạn cú'], ['🐢', 'The turtle', 'Bạn rùa'], ['🩷', 'The axolotl', 'Bạn kỳ giông']], right: 2,
  },
  {
    title: 'Bữa tiệc đèn lồng', en: 'The friends reached the shore. They shared tea under the lanterns.',
    vi: 'Các bạn lên bờ rồi cùng uống trà dưới dãy đèn lồng.',
    question: 'What did the friends share?', hint: 'Nhìn hơi nước bay lên từ những chiếc tách. They shared tea.',
    choices: [['🍰', 'Cake', 'Bánh'], ['🍵', 'Tea', 'Trà'], ['🍇', 'Grapes', 'Nho']], right: 1,
  },
];

export const lanternKey = index => 'lantern-story/' + (index + 1);
