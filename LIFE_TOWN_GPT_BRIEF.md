# Life Town: brief for GPT (or any helper)

Copy everything from "PROMPT" to the end into GPT/Codex when you want it to work on Bông's Life Town.

## Why this exists

The scene pictures were repainted in a soft 3D storybook style, but tap areas, hints and wishes still pointed at the old drawings. Bông saw Ba asking for a kite that was not in the house, and Grandpa saying "no" to the fruit juice the story asked for. Those faults are fixed, and `verify_life_town_consistency.mjs` now catches them automatically. The machines listed below are still drawn in flat vector code on top of the paintings, so they do not match the paintings' style yet.

---

PROMPT

You are working on "Bông's Life Town" in this repository (folder `dist/`, files `life-town*.js`, `life-town.css`, pictures in `dist/assets/life-town-scenes/` and `dist/assets/life-town-stickers/home-room.webp`). It is a Toca-style English game for a young Vietnamese child. Read AGENTS.md first and follow it.

Hard rules (never break):
1. Whatever a person asks for, the child must be able to get in that same place: the wish rules in `placeNeeds()` and `placeSupplies()` (dist/life-town-play.js) decide this. Never add an item to a wish, job, story or chore that the place cannot give.
2. When a chapter, story or chore asks the child to give X to Y, Y must accept X, even if Y also has a random wish. Do not change `pendingGives()`, `storyWant()` or `dropOnChar()` in a way that breaks this.
3. Every tap area (hotspots, props = machines, zones, secrets, hide spots, job customer spots, start positions) must sit on the painted object it names. Coordinates are % of a 16:9 scene (x, y = top-left; w, h = size).
4. Hints and secret texts may only name things that are in the picture. Retired names (máy pha đồ uống, xe kem, tủ thuốc, bảng đo mắt, biển hiệu, máy tính tiền, thùng đồ chơi, Bin, Chef Tom) must not come back.
5. People: mom, dad, bong, bin (= Bé Sữa / Baby Sữa) always appear as their family photo stickers. Tom is Bông's school friend, Nam is the uncle at the bakery, Grandpa lives near the bakery.
6. Never clear localStorage or saved progress. Keep item refs, character ids, task ids and secret ids unchanged (saved games use them).
7. Before you finish: `node verify_life_town.mjs` and `node verify_life_town_consistency.mjs` must both pass. Bump the `?v=` query in dist/index.html, dist/app.js and the import lines of the life-town*.js files.

Your job now: paint the missing machines into the scene pictures, so that everything in a scene has one art style.

Style of the existing paintings (match it exactly): soft 3D cartoon, rounded toy-like shapes, warm sunny light, pastel colours, gentle shadows, eye-level camera, 1600 × 900 (16:9), no text, no letters, no people and no animals in the picture. Change only the area of each box below and keep everything else identical, so the other tap areas stay valid.

Machines still drawn in code (box = where the game expects them; keep the object inside its box, standing on the floor or counter):
- **Bông's House (home)**, `dist/assets/life-town-stickers/home-room.webp`
  - bathtub (bồn tắm), id `bath`: box x 72–89%, y 68–87%
- **Honey Bakery (bakery)**, `dist/assets/life-town-scenes/bakery.webp`
  - blender (máy xay sinh tố), id `blender`: box x 64–71%, y 40–56%. Paint an empty clear jug: the game shows the fruit inside.
  - fruit basket (giỏ trái cây), id `fruit`: box x 72–83%, y 47–56%
- **Sunny Market (market)**, `dist/assets/life-town-scenes/market.webp`
  - gumball machine (máy kẹo bất ngờ), id `gumball`: box x 54–60%, y 48–70%
- **Rainbow School (school)**, `dist/assets/life-town-scenes/school.webp`
  - piano (đàn piano), id `piano`: box x 37–51%, y 50–70%
- **Flower Park (park)**, `dist/assets/life-town-scenes/park.webp`
  - wishing fountain (đài phun nước ước nguyện), id `fountain`: box x 40–52%, y 54–74%
  - treasure chest (rương kho báu), id `chest`: box x 66–74%, y 74–84%. Paint it closed.
- **Teddy Clinic (clinic)**, `dist/assets/life-town-scenes/clinic.webp`
  - X-ray machine (máy chụp X-quang), id `xray`: box x 35–45%, y 40–64%. Leave the screen blank and light: the game shows the bones.
  - scale (cái cân), id `scale`: box x 47–59%, y 74–85%. Leave the display blank: the game shows the kg.
- **Star Salon (salon)**, `dist/assets/life-town-scenes/salon.webp`
  - hair wash sink (bồn gội đầu), id `sink`: box x 13–25%, y 60–76%
- **Happy Farm (farm)**, `dist/assets/life-town-scenes/farm.webp`
  - garden beds (luống rau), ids `patch1`, `patch2`, `patch3`: boxes x 30–40%, 41–51% and 52–62%, all at y 68–83%. Paint bare soil with no plants: the game grows them.
  - nest (cái tổ), id `nest`: box x 78–86%, y 62–70%. Paint an empty straw nest with no egg: the game adds the egg.

Steps for each picture you change:
1. Edit the picture and save it as .webp with the same file name and size.
2. Run `python life_town_scene_grid.py <place>` and open `life_town_grid/<place>.png`. Check that every box sits on its object. Move any box that does not, in dist/life-town-data.js (and hide spots and job spots in dist/life-town-play-data.js).
3. Set `painted: true` on each machine you painted. A painted machine only shows a tap area plus the live parts from `propInner()` in dist/life-town-play.js: TV screen, blender fruit, basket fruit, garden crops and X-ray bones. For a machine whose state shows elsewhere (scale kg, nest egg, chest open, fountain water at night, bath foam, wet or seeded soil), first add a small live overlay for that state in `propInner()`, then set painted.
4. Update the picture's `sha256` and `painted` list in tools/life-town-layout-lock.json. Do this only after steps 2–3.
5. Run `node verify_life_town_consistency.mjs --strict-art`. The art debt list must get shorter and every other check must pass. Also run `node verify_life_town.mjs`.

Done means: `node verify_life_town_consistency.mjs --strict-art` passes, and the PNGs from step 2 show every box on its painted object.
