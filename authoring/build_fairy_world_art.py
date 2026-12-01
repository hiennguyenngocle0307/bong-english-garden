"""Create original, bright vector story panels for the princess storybooks."""
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "dist/assets/fairy-stories"
OUT.mkdir(parents=True, exist_ok=True)


def person(x, y, scale=1, dress="#77bce8", hair="#49324f", crown=False, fairy=False, beast=False):
    crown_svg = '<path d="m-23-70 13-20 13 18 17-21 5 29z" fill="#f3c75f" stroke="#7a526a" stroke-width="3"/>' if crown else ""
    wings = '<ellipse cx="-42" cy="8" rx="25" ry="38" fill="#d8efff" stroke="#fff" stroke-width="5"/><ellipse cx="42" cy="8" rx="25" ry="38" fill="#d8efff" stroke="#fff" stroke-width="5"/>' if fairy else ""
    animal = '<path d="M-28-42q-32-40-45-11l18 25m78-14q32-40 45-11L48-28" fill="#9c6d59" stroke="#634459" stroke-width="6"/><path d="M-16-68 0-96 15-65" fill="#f0d39a" stroke="#634459" stroke-width="5"/>' if beast else ""
    hair_shape = '<path d="M-36-40q-9-62 37-58 46-1 37 59l-14 6-7-34q-24 20-47 4l-3 29z" fill="#8a4c42"/>' if beast else f'<path d="M-34-42q-13-50 33-52 46 0 36 54l-10 19-5-42q-23 16-47 4l-3 32z" fill="{hair}"/>'
    if beast:
        body = '<path d="M-36-2 0-18 37-2 47 55-46 55z" fill="#9c6d59" stroke="#634459" stroke-width="5"/>'
    else:
        body = f'<path d="M-23-5h46l35 72q-58 27-116 0z" fill="{dress}" stroke="#634459" stroke-width="5"/><path d="M-20 10 20 10" stroke="#f8e8ab" stroke-width="6"/>'
    return f'''<g transform="translate({x} {y}) scale({scale})" stroke-linejoin="round">
      {wings}{animal}<path d="M-18 59-23 93m41-34 5 34" stroke="#634459" stroke-width="11" stroke-linecap="round"/>
      {body}<path d="M-18 9-48 43m66-34 30 34" stroke="#f4cbaa" stroke-width="11" stroke-linecap="round"/>
      <circle cy="-48" r="34" fill="#ffd9b8" stroke="#634459" stroke-width="5"/>{hair_shape}{crown_svg}
      <circle cx="-11" cy="-46" r="3.5" fill="#382c45"/><circle cx="11" cy="-46" r="3.5" fill="#382c45"/><path d="M-9-29q9 8 18 0" fill="none" stroke="#bb6879" stroke-width="4"/>
    </g>'''


def scene(story_id, title, sky, ground, props, cast, page):
    flowers = ''.join(f'<g transform="translate({x} {y})"><path d="M0 7v38" stroke="#408958" stroke-width="5"/><circle r="12" fill="{c}"/><circle r="4" fill="#ffe27a"/></g>' for x,y,c in [(76,690,"#f78bb3"),(174,735,"#ffcf67"),(790,707,"#b89be9"),(875,752,"#f28da4"),(662,752,"#fff0b0")])
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 820" role="img">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="{sky}"/><stop offset="1" stop-color="#fff0d2"/></linearGradient><filter id="shadow" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="7" stdDeviation="8" flood-color="#3c3654" flood-opacity=".2"/></filter></defs>
<rect width="960" height="820" fill="url(#sky)"/><circle cx="812" cy="132" r="52" fill="#fff3ad"/><path d="M0 492q212-120 452-13t508-7v348H0z" fill="{ground}"/>
<g fill="#fff" opacity=".75"><ellipse cx="142" cy="156" rx="58" ry="17"/><ellipse cx="178" cy="151" rx="42" ry="24"/><ellipse cx="665" cy="219" rx="55" ry="18"/></g>
{props}<g filter="url(#shadow)">{cast}</g>{flowers}<g fill="#fff8dc"><path d="m204 193 8 20 21 8-21 8-8 21-8-21-21-8 21-8z"/><path d="m728 322 6 16 16 6-16 6-6 16-6-16-16-6 16-6z"/></g>
<rect x="18" y="18" width="924" height="784" rx="38" fill="none" stroke="#fff9ed" stroke-width="5"/><g filter="url(#shadow)"><rect x="188" y="34" width="584" height="64" rx="32" fill="#fffaf0"/><text x="480" y="76" text-anchor="middle" fill="#64466f" font-family="system-ui,sans-serif" font-size="25" font-weight="800">{title}</text></g>
<text x="900" y="770" text-anchor="end" fill="#684d70" font-family="system-ui,sans-serif" font-size="20" font-weight="700">{page}/6</text></svg>'''
    (OUT / f"{story_id}-page-{page}.svg").write_text(svg + "\n", encoding="utf-8")


def palace(color="#ebc2d4"):
    return f'''<g stroke="#87657d" stroke-width="8" stroke-linejoin="round"><path d="M150 582V343h120v-83h90v83h91V218h92v125h87v-82h89v82h92v239z" fill="#fff0d8"/><path d="m132 350 77-66 78 66m45 0 79-69 77 69m-30-4 79-82 80 82m38 0 76-68 77 68m-30 0 75-64 74 64" fill="{color}"/></g><g fill="#9fd3e6" stroke="#87657d" stroke-width="5"><rect x="193" y="401" width="42" height="63" rx="20"/><rect x="346" y="403" width="42" height="63" rx="20"/><rect x="461" y="398" width="45" height="66" rx="22"/><rect x="614" y="403" width="42" height="63" rx="20"/><rect x="752" y="401" width="42" height="63" rx="20"/></g><path d="M427 582v-113q0-62 55-62t55 62v113" fill="#7f6089" stroke="#87657d" stroke-width="7"/>'''


def rose():
    return '<path d="M480 624V360m0 170q-112-112-143-18 73 84 143 58m0-82q93-115 143-19-69 85-143 60" fill="none" stroke="#398956" stroke-width="17" stroke-linecap="round"/><g fill="#eb668d" stroke="#a44876" stroke-width="7"><path d="M480 405q-66-45-50-92 15-42 52-14 36-40 62-4 25 48-64 110z"/><circle cx="481" cy="380" r="16" fill="#ffc85b"/></g><ellipse cx="480" cy="641" rx="155" ry="28" fill="#faf4ff" stroke="#bd9fd0" stroke-width="9"/><path d="M332 640V430q148-103 296 0v210" fill="#e3f6ff" fill-opacity=".35" stroke="#bd9fd0" stroke-width="10"/>'


def carriage():
    return '<path d="M211 510q20-166 174-166h162q119 0 150 166z" fill="#73b9e8" stroke="#765673" stroke-width="10"/><path d="M273 410q75-190 180-13m38 0q82-180 164 13" fill="#88c7ec" stroke="#765673" stroke-width="9"/><path d="M219 514h484v73H219z" fill="#f1ca65" stroke="#765673" stroke-width="10"/><circle cx="306" cy="614" r="44" fill="#fff1ce" stroke="#765673" stroke-width="12"/><circle cx="617" cy="614" r="44" fill="#fff1ce" stroke="#765673" stroke-width="12"/><path d="M449 342v-70m-22 12 22-42 23 42" stroke="#efbd4f" stroke-width="12" stroke-linecap="round"/>'


def slipper():
    return '<path d="M275 561q53-9 92-76 26-44 44-18l19 62q87 12 231 65 48 18 30 64H311q-73-6-36-97z" fill="#8ed9ef" stroke="#6371a0" stroke-width="11"/><path d="M418 493q45 14 66 45" fill="none" stroke="#fef8ff" stroke-width="11"/><path d="m501 475 11 26 28 2-22 17 8 26-25-15-24 15 8-26-22-17 29-2z" fill="#ffd261"/>'


def rose_castle():
    return '<path d="M105 629V369h100v-77h81v77h99V250h92v119h93v-79h82v79h105v260z" fill="#fff0d9" stroke="#916b80" stroke-width="9"/><path d="m90 374 66-58 67 58m34 0 70-59 72 59m-35 0 73-67 73 67m24 0 71-59 70 59m36 0 70-58 69 58" fill="#d886a1" stroke="#916b80" stroke-width="7"/><g fill="#9bd4ea" stroke="#84617d" stroke-width="5"><rect x="143" y="425" width="40" height="61" rx="18"/><rect x="312" y="425" width="40" height="61" rx="18"/><rect x="476" y="420" width="43" height="65" rx="19"/><rect x="660" y="425" width="40" height="61" rx="18"/></g>'


def bedroom():
    return '<rect x="164" y="370" width="637" height="249" rx="35" fill="#f5dbbc" stroke="#906e83" stroke-width="10"/><path d="M198 467h569v147H198z" fill="#8bb8dc" stroke="#906e83" stroke-width="8"/><path d="M220 473h524q-15-96-140-93H355q-112 2-135 93z" fill="#fff5e5" stroke="#906e83" stroke-width="8"/><path d="M258 540q220 58 455 0" fill="none" stroke="#fcf0d9" stroke-width="18"/><path d="M113 342q74-85 148 0v144H113zm488-31q79-95 158 0v170H601z" fill="#b3dff0" stroke="#906e83" stroke-width="8"/>'


def spindle():
    return '<path d="M485 375v260m-44-242h89m-84 200h80m-58-182 30-31m-30 214 34 41" stroke="#966d59" stroke-width="15" stroke-linecap="round"/><path d="M442 362h88l-22 34h-44zM442 637h88l-22 32h-44z" fill="#d8a462" stroke="#765775" stroke-width="7"/><circle cx="480" cy="432" r="15" fill="#f1d46e"/><g fill="#fff3bc"><circle cx="384" cy="362" r="10"/><circle cx="571" cy="420" r="9"/><circle cx="600" cy="555" r="12"/><circle cx="368" cy="568" r="8"/></g>'


panels = {
"cinderella": [
 ("A Wish for the Ball", "Ước mơ đến dạ hội", "Cinderella sweeps a cozy kitchen while a royal invitation shines on the table.", "Lọ Lem quét căn bếp ấm cúng, tấm thiệp mời hoàng gia lấp lánh trên bàn.", "#b4daf2", "#8fcd91", '<rect x="205" y="418" width="550" height="192" rx="24" fill="#f8d7a6" stroke="#9b7180" stroke-width="10"/><path d="M252 435v177m452-177v177M250 446h456" stroke="#fff3de" stroke-width="13"/><path d="m680 360 18-30 20 27 31 4-24 20 7 30-28-15-26 15 7-30-24-20z" fill="#e45f84"/>', person(470,584,.98,"#a68c73","#68483e"), 1),
 ("A Fairy Godmother Arrives", "Bà tiên đỡ đầu xuất hiện", "A kind fairy godmother arrives with a glowing wand and a warm smile.", "Bà tiên đỡ đầu tốt bụng xuất hiện cùng cây đũa phép phát sáng và nụ cười ấm áp.", "#b2dafa", "#93d394", '<path d="M480 643V414m-78 114q79-75 156 0m-145-85q65-75 130 0" fill="none" stroke="#b56ee5" stroke-width="23" stroke-linecap="round"/><g fill="#fff2a6"><circle cx="372" cy="367" r="12"/><circle cx="588" cy="345" r="9"/><circle cx="628" cy="501" r="14"/><circle cx="346" cy="545" r="8"/></g>', person(385,589,.9,"#8eb9ea","#68483e")+person(593,562,.95,"#a98be5","#796bb3",False,True), 2),
 ("The Midnight Carriage", "Cỗ xe lúc nửa đêm", "A pumpkin becomes a bright carriage. Cinderella remembers the fairy’s midnight warning.", "Quả bí ngô hóa thành cỗ xe rực sáng. Lọ Lem nhớ lời dặn của bà tiên về lúc nửa đêm.", "#6c8ac6", "#87c58d", carriage()+'<circle cx="796" cy="244" r="62" fill="#fff0af"/><path d="M795 201v43l29 16" stroke="#5d527b" stroke-width="9" fill="none"/>', person(493,578,.87,"#86c6ed","#68483e",True), 3),
 ("A Dance at the Palace", "Điệu nhảy trong cung điện", "Cinderella and the prince dance beneath sparkling lights at the royal ball.", "Lọ Lem và hoàng tử khiêu vũ dưới ánh đèn lấp lánh trong dạ hội hoàng gia.", "#91b9ed", "#89cd9b", '<path d="M150 356h660v250H150z" fill="#fff0d8" stroke="#906b83" stroke-width="9"/><path d="M150 356 480 216l330 140" fill="#e5a2bd" stroke="#906b83" stroke-width="9"/><g fill="#ffd667"><circle cx="260" cy="400" r="17"/><circle cx="700" cy="410" r="17"/><circle cx="355" cy="335" r="15"/><circle cx="600" cy="332" r="15"/></g>', person(405,578,.84,"#86c6ed","#68483e",True)+person(573,578,.84,"#c67b80","#4a3550",True), 4),
 ("The Glass Slipper", "Chiếc giày thủy tinh", "The prince finds one sparkling glass slipper. It fits Cinderella just right.", "Hoàng tử tìm thấy chiếc giày thủy tinh lấp lánh. Nó vừa khít chân Lọ Lem.", "#b4e6f2", "#a0d591", slipper()+'<g fill="#fff5bd"><path d="m705 366 10 25 26 2-20 16 7 24-23-14-22 14 7-24-20-16 26-2z"/><circle cx="300" cy="495" r="11"/></g>', person(677,597,.74,"#86c6ed","#68483e",True), 5),
 ("A New Beginning", "Một khởi đầu mới", "Cinderella shares her story and chooses a kind, welcoming home at the palace.", "Lọ Lem kể câu chuyện của mình và chọn mái nhà hoàng cung tử tế, luôn chào đón mọi người.", "#9edbf4", "#88cc8e", palace("#8bcde2")+'<path d="M182 649q102-85 194 0m205 0q102-85 194 0" fill="none" stroke="#f0a1c0" stroke-width="18"/>', person(398,590,.78,"#87c8ec","#68483e",True)+person(563,590,.78,"#ce8082","#4a3550",True), 6),
],
"rose-castle": [
 ("A Castle Under a Spell", "Lâu đài bị phù phép", "Belle visits an enchanted castle to help her father and meets a lonely Beast.", "Belle đến lâu đài bị phù phép để giúp cha và gặp Beast cô đơn.", "#a7d7f3", "#94cf97", rose_castle(), person(390,586,.83,"#f0c45d","#66453f",True)+person(581,589,.91,"#9e6e58","#493448",False,False,True),1),
 ("The Enchanted Rose", "Bông hồng phép thuật", "A rose loses one petal at a time beneath its clear glass cover.", "Bông hồng rụng từng cánh bên dưới chiếc chuông kính trong suốt.", "#98d5f3", "#90cf93", rose(), person(677,595,.75,"#f0c45d","#66453f",True),2),
 ("Learning to Listen", "Học cách lắng nghe", "Belle asks Beast to speak kindly. Beast pauses, listens, and tries again.", "Belle đề nghị Beast nói năng tử tế. Beast dừng lại, lắng nghe và thử lại.", "#b9def0", "#8fd295", '<path d="M260 400q220-110 440 0v205H260z" fill="#f2dcae" stroke="#946c83" stroke-width="10"/><path d="M322 463q-42-66 20-73h82q59 4 20 73zM530 463q-42-66 20-73h82q59 4 20 73z" fill="#fff9ea" stroke="#87657d" stroke-width="7"/><g fill="#f7c962"><circle cx="365" cy="430" r="13"/><circle cx="575" cy="430" r="13"/></g>', person(390,591,.82,"#f0c45d","#66453f",True)+person(584,592,.86,"#9e6e58","#493448",False,False,True)+'<path d="M422 350q55-65 105 0" fill="#fff8dd" stroke="#846282" stroke-width="6"/>',3),
 ("Books and Shared Meals", "Đọc sách và cùng dùng bữa", "Belle and Beast read a book together. Beast lets Belle visit her father.", "Belle và Beast cùng đọc sách. Beast để Belle đến thăm cha.", "#a9d8ee", "#95cf94", '<rect x="345" y="468" width="270" height="118" rx="17" fill="#e7b95e" stroke="#815e76" stroke-width="9"/><path d="M480 471v107m-118-77h93m27 0h101" stroke="#fff5d9" stroke-width="8"/><rect x="191" y="357" width="111" height="228" rx="19" fill="#8d6b81"/><circle cx="252" cy="472" r="11" fill="#ffde77"/>', person(397,584,.79,"#efbf56","#66453f",True)+person(575,584,.81,"#a1725d","#493448",False,False,True),4),
 ("Belle Comes Back", "Belle quay trở lại", "Belle returns to the castle. The final rose petal falls as she tells Beast she cares.", "Belle quay lại lâu đài. Cánh hoa cuối cùng rơi khi cô nói mình quan tâm Beast.", "#a5d8f2", "#97d291", rose()+'<path d="M698 481q52-46 99 0v84q-50-37-99 0z" fill="#fff0da" stroke="#896582" stroke-width="7"/>', person(385,592,.83,"#efbf56","#66453f",True)+person(579,590,.83,"#a1725d","#493448",False,False,True),5),
 ("The Kindness Blooms", "Lòng tốt nở hoa", "The spell lifts. Belle and Beast celebrate friendship, kindness, and a fresh start.", "Lời nguyền tan biến. Belle và Beast mừng tình bạn, lòng tốt và khởi đầu mới.", "#9ddcf4", "#8fd08f", palace("#d78dad")+'<g fill="#f7df91"><circle cx="181" cy="622" r="19"/><circle cx="779" cy="623" r="19"/><circle cx="262" cy="669" r="14"/><circle cx="694" cy="676" r="14"/></g>', person(405,589,.82,"#efbf56","#66453f",True)+person(568,589,.82,"#c37b83","#493448",True),6),
],
"sleeping-beauty": [
 ("A Gift for Aurora", "Món quà cho Aurora", "Fairies bring bright gifts to baby Aurora in the royal nursery.", "Các bà tiên mang những món quà rực rỡ đến phòng em bé Aurora trong cung điện.", "#abd9f4", "#8dce92", '<path d="M215 555q265-148 530 0v86H215z" fill="#f9e4bd" stroke="#936d83" stroke-width="10"/><path d="M258 558v-116h444v116" fill="#a9d8ed" stroke="#936d83" stroke-width="9"/><path d="M265 441h430" stroke="#fff5e2" stroke-width="14"/><g fill="#ffd26b"><path d="m324 360 17-31 17 31 35 4-26 22 8 33-34-18-30 18 9-33-26-22z"/><circle cx="610" cy="382" r="18"/></g>', person(463,544,.66,"#f4a5c1","#6a4c61",False)+person(315,584,.74,"#9b83db","#766baa",False,True)+person(639,584,.74,"#87c4e9","#766baa",False,True),1),
 ("A Spindle and a Promise", "Con thoi và lời hứa", "A prick from a spindle brings a sleeping spell. A kind fairy promises to help.", "Một chiếc gai của con thoi tạo ra lời nguyền ngủ. Bà tiên tốt bụng hứa sẽ giúp.", "#add9ef", "#8ccc90", spindle()+'<path d="M243 430q69-79 136 0v105H243z" fill="#d9c8f0" stroke="#896c9b" stroke-width="8"/>', person(333,591,.77,"#86bfe8","#756aa4",False,True),2),
 ("The Quiet Forest", "Khu rừng yên tĩnh", "Aurora rests safely in a quiet castle while friendly fairies watch nearby.", "Aurora nghỉ ngơi an toàn trong lâu đài yên tĩnh, các bà tiên tốt bụng ở gần trông nom.", "#99c8eb", "#89c991", '<g><path d="M145 610 190 348l45 262m-46-149-64-72m64 108 64-90M719 610l45-262 45 262m-45-149-64-72m64 108 64-90" fill="#64a878" stroke="#477f69" stroke-width="14" stroke-linejoin="round"/></g><path d="M332 547q148-105 296 0v89H332z" fill="#f4d7ad" stroke="#906e82" stroke-width="9"/><path d="M351 550q130-82 259 0" fill="none" stroke="#a8d9eb" stroke-width="19"/>', person(483,576,.74,"#e990b7","#8a5a77",True)+person(299,587,.63,"#9b83db","#766baa",False,True),3),
 ("A Brave Friend Arrives", "Người bạn dũng cảm đến", "A brave prince follows a safe path through the forest to find Aurora.", "Một hoàng tử dũng cảm đi theo lối an toàn trong rừng để tìm Aurora.", "#9cd4f1", "#85c78b", '<path d="M80 630q180-172 350-18t447-41" fill="none" stroke="#f2d6a1" stroke-width="84" stroke-linecap="round"/><g fill="#5da772"><path d="M185 530 228 310l42 220zm570 36 44-241 43 241z"/><path d="M280 540 315 370l35 170zm390 9 39-186 38 186z"/></g><path d="M395 650q55-70 110 0" fill="none" stroke="#f6d56c" stroke-width="13"/>', person(492,581,.87,"#80b8e8","#463b4d",True),4),
 ("Aurora Wakes", "Aurora tỉnh giấc", "The kind spell ends. Aurora wakes, and her friends welcome her with gentle smiles.", "Phép thuật tốt đẹp kết thúc. Aurora tỉnh giấc, các bạn mỉm cười chào đón cô.", "#b5e6f4", "#8fd08e", '<rect x="190" y="405" width="580" height="229" rx="34" fill="#f5dcba" stroke="#8e6d85" stroke-width="10"/><path d="M250 491h463v142H250z" fill="#9dcde4" stroke="#8e6d85" stroke-width="8"/><path d="M272 494q55-91 110 0m196 0q55-91 110 0" fill="none" stroke="#fff1d7" stroke-width="20"/><g fill="#ffe26b"><circle cx="230" cy="327" r="14"/><circle cx="732" cy="330" r="15"/><circle cx="480" cy="292" r="19"/></g>', person(480,576,.78,"#e990b7","#8a5a77",True)+person(323,594,.61,"#9b83db","#766baa",False,True)+person(640,594,.61,"#87c4e9","#766baa",False,True),5),
 ("A Kingdom in Bloom", "Vương quốc nở hoa", "Aurora and her friends explore the sunny garden and choose a peaceful new day.", "Aurora và các bạn khám phá khu vườn ngập nắng, cùng chọn một ngày mới bình yên.", "#a6def2", "#8ecf8b", palace("#df9ab1")+'<path d="M90 719q190-130 390-4t390-8" fill="none" stroke="#f4dca7" stroke-width="38"/>', person(397,583,.8,"#e990b7","#8a5a77",True)+person(562,583,.76,"#8aafd8","#463b4d",True)+person(702,588,.62,"#9b83db","#766baa",False,True),6),
]}

for story_id, pages in panels.items():
    for title, vi, alt, alt_vi, sky, ground, props, cast, page_no in pages:
        scene(story_id, title, sky, ground, props, cast, page_no)

print(f"Created 18 original fairy-tale panels in {OUT}")
