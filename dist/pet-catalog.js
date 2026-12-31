export const pets = [
  { id: 'cat', name: 'Mèo Cam', en: 'Orange Cat', cost: 0 },
  { id: 'bunny', name: 'Thỏ Bông Gòn', en: 'Cotton Bunny', cost: 30 },
  { id: 'dog', name: 'Cún Đốm', en: 'Patch the Puppy', cost: 40 },
  { id: 'panda', name: 'Gấu Trúc Tròn', en: 'Round Panda', cost: 60 },
  { id: 'penguin', name: 'Cánh Cụt Khăn Đỏ', en: 'Scarf Penguin', cost: 80 },
  { id: 'fox', name: 'Cáo Nhỏ', en: 'Little Fox', cost: 100 },
  { id: 'dragon', name: 'Rồng Bạc Hà', en: 'Mint Dragon', cost: 140 },
  { id: 'unicorn', name: 'Kỳ Lân Cầu Vồng', en: 'Rainbow Unicorn', cost: 180 },
  { id: 'capybara', name: 'Capybara Lá Non', en: 'Sprout the Capybara', cost: 0 },
  { id: 'turtle', name: 'Rùa Tilly', en: 'Tilly the Turtle', cost: 24 },
  { id: 'owl', name: 'Cú Luna', en: 'Luna the Owl', cost: 42 },
  { id: 'axolotl', name: 'Kỳ Giông Bọt Hồng', en: 'Bubbles the Axolotl', cost: 60 },
];
export function skyCompanion() {
  try {
    const sky = JSON.parse(localStorage.getItem('bong-garden-v1'))?.sky;
    if (Array.isArray(sky?.pets) && sky.pets.includes(sky.buddy)) {
      return pets.find(pet => pet.id === sky.buddy);
    }
  } catch {}
  return undefined;
}
