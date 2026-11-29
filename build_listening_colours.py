"""Source-page object masks for the six Cambridge sample Listening colour/write parts.

Coordinates below were traced on the original PDF pages, then normalized to the
complete page. They are NOT coordinates on a cropped/reflowed illustration.
Question images and official answer keys remain unchanged. `shapes` optionally
splits a single answer into visible regions; all regions share the answer key.
"""
from pathlib import Path
import json
import fitz
from PIL import Image, ImageDraw

ROOT = Path(__file__).parent / 'dist'
OUT = ROOT / 'listening-colours.json'
PAGE_W, PAGE_H = 595.2760009765625, 841.8900146484375


def polygon(points):
    return {'kind': 'polygon', 'points': [[round(x/PAGE_W, 7), round(y/PAGE_H, 7)] for x, y in points]}


def ellipse(x, y, w, h):
    return {'kind': 'ellipse', 'x': round(x/PAGE_W, 7), 'y': round(y/PAGE_H, 7),
            'w': round(w/PAGE_W, 7), 'h': round(h/PAGE_H, 7)}


def rect(x, y, w, h):
    return {'x': round(x/PAGE_W, 7), 'y': round(y/PAGE_H, 7),
            'w': round(w/PAGE_W, 7), 'h': round(h/PAGE_H, 7)}


def colour(id, label_vi, expected, value_prefix, shape, *other_shapes):
    target = {'id': id, 'kind': 'colour', 'label_vi': label_vi,
              'expected': expected, 'valuePrefix': value_prefix, 'shape': shape}
    if other_shapes:
        target['shapes'] = [shape, *other_shapes]
    return target


def text(id, label_vi, expected, box):
    return {'id': id, 'kind': 'text', 'label_vi': label_vi,
            'expected': expected, 'rect': box}


# Exact answer order is the official 1–5 question order, not visual reading order.
DATA = {
    'v1': {
        'starters': [
            colour('hand-balloon', 'Bóng bay trong tay bạn trai', 'yellow', 'balloon in boy’s hand',
                   ellipse(266.5, 219.5, 49.5, 50.0)),
            colour('boxes-balloon', 'Bóng bay ở giữa các hộp quà', 'pink', 'balloon between boxes',
                   polygon([(380,648),(389,649),(398,653),(401,659),(404,660),(400,674),(399,689),(395,697),(384,701),(374,699),(363,693),(357,683),(355,671),(358,660),(367,652)])),
            colour('table-balloon', 'Bóng bay ở dưới bàn', 'green', 'balloon under table',
                   polygon([(217,502),(226,503),(236,508),(244,510),(253,507),(260,502),(263,509),(266,519),(272,527),(270,531),(259,532),(248,534),(238,533),(229,530),(221,524),(216,515)])),
            colour('chair-balloon', 'Bóng bay trên ghế', 'brown', 'balloon on chair',
                   polygon([(342,549),(345,542),(352,539),(360,539),(368,542),(372,548),(372,554),(380,555),(385,560),(386,570),(391,574),(390,583),(392,589),(388,596),(379,600),(371,599),(367,595),(367,588),(361,586),(355,585),(353,578),(346,578),(343,574),(344,565),(345,560),(340,556)])),
            colour('cat-balloon', 'Bóng bay ở phía sau mèo', 'orange', 'balloon behind cat',
                   polygon([(202,621),(205,611),(206,601),(212,588),(220,582),(229,580),(238,582),(246,587),(252,594),(254,605),(251,615),(247,622),(239,626),(229,627),(218,626),(208,623),(202,625),(198,623)])),
        ],
        'movers': [
            colour('ground-rock', 'Tảng đá trên mặt đất, có thằn lằn ở trên', 'blue', 'rock on ground',
                   polygon([(363,681),(378,675),(392,669),(398,667),(401,668),(404,662),(408,662),(410,654),(415,652),(416,645),(422,645),(427,641),(432,642),(441,633),(458,630),(467,638),(472,638),(479,648),(484,651),(490,661),(495,670),(498,679),(484,682),(463,682),(445,684),(425,688),(404,685),(384,684)])),
            colour('sun-cloud', 'Đám mây che phía trước mặt trời', 'pink', 'cloud with sun behind it',
                   polygon([(263,249),(267,244),(273,241),(280,242),(283,234),(289,230),(296,231),(302,235),(303,228),(309,224),(315,225),(318,232),(325,229),(332,229),(337,233),(338,239),(344,240),(347,245),(347,248),(350,250),(331,252),(303,252),(280,252)])),
            colour('top-leaf', 'Chiếc lá ở trên cùng của cây', 'red', 'leaf at top of tree',
                   polygon([(306,173),(308,174),(310,179),(315,177),(319,179),(318,185),(323,186),(324,190),(319,193),(314,193),(317,198),(315,202),(310,201),(307,197),(306,204),(302,206),(299,203),(299,198),(294,201),(291,200),(291,197),(295,192),(289,191),(287,188),(290,185),(297,183),(295,178),(298,176),(302,177)])),
            text('kite-word', 'Viết tên WINDY vào chiếc diều', 'WINDY', rect(160, 287, 43, 22)),
            colour('boy-sweater', 'Áo len của bạn trai đang ngồi', 'brown', 'boy’s sweater',
                   polygon([(288,422),(295,421),(297,426),(300,428),(304,425),(306,421),(320,419),(323,420),(323,430),(316,431),(315,442),(314,452),(312,456),(303,454),(292,454),(291,435),(285,438),(278,442),(275,440),(272,430),(279,428),(280,434)])),
        ],
        'flyers': [
            colour('entrance-suitcase', 'Va-li đặt trên đất cạnh cửa khách sạn', 'blue', 'suitcase on ground by hotel entrance',
                   polygon([(418,359),(419,351),(422,342),(425,338),(431,337),(437,339),(441,341),(441,351),(438,363),(433,366),(426,365)])),
            text('boat-name', 'Viết SUNNY vào bảng ở phía trước thuyền', 'SUNNY', rect(245, 529, 79, 17)),
            colour('backpack-pocket', 'Chỉ tô chiếc túi nhỏ phía trước ba-lô', 'orange', 'pocket on backpack',
                   polygon([(129,609),(137,612),(148,614),(157,613),(165,610),(165,630),(158,633),(148,635),(139,634),(133,631),(131,625)])),
            text('hotel-name', 'Viết STAR vào bảng tên khách sạn', 'STAR', rect(411, 255, 49, 15)),
            colour('park-flag', 'Lá cờ trong công viên cạnh đường đi', 'yellow', 'flag in park by path',
                   polygon([(266,170),(271,168),(277,171),(287,169),(287,185),(281,185),(275,189),(270,187),(267,185)])),
        ],
    },
    'v2': {
        'starters': [
            colour('box-pineapple', 'Quả dứa ở trong thùng', 'green', 'pineapple in box',
                   polygon([(119,584),(113,577),(119,578),(112,570),(120,572),(115,564),(123,569),(124,558),(128,564),(139,557),(136,566),(145,561),(140,571),(152,567),(147,575),(153,574),(144,586),(148,593),(151,607),(145,617),(135,623),(124,627),(115,622),(109,615),(107,604),(110,593)])),
            colour('lemons-pineapple', 'Quả dứa ở dưới những quả chanh vàng', 'purple', 'pineapple under lemons',
                   polygon([(459,649),(451,640),(458,642),(451,631),(460,635),(462,624),(466,634),(472,625),(470,635),(479,630),(476,639),(486,636),(478,650),(485,656),(490,668),(486,679),(480,687),(470,691),(460,689),(452,684),(447,675),(448,664),(452,655)])),
            colour('computer-pineapple', 'Quả dứa trên màn hình máy tính', 'orange', 'pineapple on computer',
                   polygon([(462,387),(453,385),(458,382),(450,379),(459,379),(452,373),(461,377),(457,367),(463,372),(465,367),(468,377),(471,368),(472,385),(480,388),(487,394),(490,403),(486,413),(479,420),(468,421),(459,416),(453,408),(452,400),(455,393)])),
            colour('melons-pineapple', 'Quả dứa ở giữa hai quả dưa hấu', 'blue', 'pineapple between watermelons',
                   polygon([(116,321),(106,313),(115,314),(105,306),(117,309),(114,302),(121,306),(124,296),(128,301),(135,295),(133,307),(143,301),(138,313),(148,307),(139,324),(145,330),(149,341),(147,351),(140,360),(130,365),(120,365),(109,359),(104,349),(105,337),(110,327)])),
            colour('board-pineapple', 'Quả dứa trên bảng phía sau cô bán hàng', 'red', 'pineapple on board behind woman',
                   polygon([(300,190),(288,179),(299,183),(289,173),(301,179),(297,168),(303,175),(308,163),(311,169),(318,163),(316,177),(325,170),(320,183),(329,177),(317,194),(324,201),(327,211),(325,220),(317,229),(307,233),(297,231),(289,224),(285,215),(287,204),(292,196)])),
        ],
        'movers': [
            colour('island-trees', 'Hai cây trên hòn đảo nhỏ', 'yellow', 'two trees on small island',
                   polygon([(299,338),(303,338),(304,335),(308,336),(310,334),(314,337),(317,337),(319,340),(318,344),(315,347),(311,348),(312,352),(308,353),(308,348),(304,348),(301,346),(297,346),(297,343),(295,343),(297,340)]),
                   polygon([(315,341),(319,337),(323,338),(325,341),(327,341),(326,345),(325,347),(329,349),(323,350),(323,357),(320,356),(320,351),(316,351),(314,348),(316,345)])),
            colour('sailing-boat', 'Chiếc thuyền buồm ở giữa hồ', 'green', 'sailing boat',
                   # The sails and visible hull are separated to preserve the sailor and water.
                   polygon([(340,378),(338,405),(336,433),(309,432)]),
                   polygon([(346,379),(354,387),(374,405),(396,425),(410,439),(415,448),(348,436)]),
                   polygon([(307,438),(315,447),(328,452),(346,457),(371,461),(379,460),(381,468),(373,473),(351,472),(331,466),(317,458),(309,448)])),
            colour('boy-sweater', 'Áo của bạn trai đeo ba-lô', 'purple', 'boy’s sweater',
                   # Only visible shirt fabric: backpack and exposed forearm stay unchanged.
                   polygon([(201,219),(207,222),(210,226),(213,225),(217,230),(214,234),(208,237),(203,233),(201,228)]),
                   polygon([(188,243),(192,247),(199,248),(204,245),(209,243),(211,260),(202,265),(187,267),(183,265),(185,256)])),
            text('bird-paper-word', 'Viết HELLO lên tờ giấy chim đang ngậm', 'HELLO', rect(350, 251, 60, 22)),
            colour('rock-shell', 'Vỏ ốc trên tảng đá', 'brown', 'shell on rock',
                   polygon([(181,588),(182,581),(187,577),(193,575),(198,576),(203,576),(209,577),(213,578),(212,581),(204,584),(198,586),(192,590),(187,591)])),
        ],
        'flyers': [
            colour('waving-penguin', 'Chim cánh cụt ở trên đỉnh đá đang vẫy cánh', 'grey', 'penguin on top of rock waving wings',
                   # White body is the colourable region. Existing dark wings/back and eyes remain visible.
                   polygon([(419,298),(425,301),(431,296),(435,287),(439,291),(439,300),(435,307),(440,314),(444,322),(446,331),(443,338),(439,342),(431,344),(423,343),(417,338),(414,331),(414,320),(415,309)])),
            colour('small-octopus', 'Con bạch tuộc nhỏ ở bên trái', 'pink', 'smaller octopus',
                   polygon([(133.5, 490.5), (144, 491.75), (152, 498), (154.5, 507.5), (152, 516.75), (144.5, 524.75), (140.25, 532.5), (134.25, 535.75), (141.5, 535.5), (156.75, 531.75), (164, 532.25), (168.5, 536.25), (169.5, 542), (167.25, 546.75), (161.25, 554.75), (160.5, 557.75), (161.5, 561), (159.5, 562.25), (157.75, 560.25), (157.75, 555), (160, 549), (162.75, 542.75), (162, 540.25), (159.75, 539), (156.25, 540), (151.25, 542.5), (144, 545.25), (136, 546), (134.25, 546), (139, 553), (140, 560), (138.5, 566), (133.25, 573), (128.5, 578), (127.5, 581.75), (128.75, 583.5), (131, 583), (135.25, 579.5), (142.25, 577), (145, 577.5), (145.25, 579.25), (149.25, 579.25), (156.5, 582), (160.75, 585), (160.75, 586.75), (156.5, 585.25), (152, 584.25), (144.75, 584.25), (139, 585.25), (135, 588.5), (130.5, 590), (126.25, 589.25), (123, 586.25), (121, 581.5), (122, 576.75), (125.5, 571.75), (127.75, 566.25), (129, 561), (128.25, 555), (126.5, 551.25), (124.75, 551.25), (120.25, 557.25), (116.25, 562.75), (111, 566.5), (106.25, 569.5), (101.75, 573.5), (97, 579), (91.75, 585.25), (85.25, 589.75), (82, 590.75), (81.5, 589.5), (86.5, 584.75), (90.25, 578.75), (94.25, 572), (98, 567.25), (103, 563.25), (108.5, 559.5), (112, 553.5), (114.25, 546), (105.25, 545.25), (99, 544.75), (94.25, 544.75), (90.5, 547.5), (86.25, 552.25), (82, 555.5), (76.75, 556.75), (71.75, 555.5), (69.25, 553.75), (69.25, 552.5), (71, 552), (76, 553.5), (80.5, 552.5), (84, 548.75), (86, 543.5), (89.75, 538.25), (94, 536.75), (99.25, 536.5), (108.5, 537), (114, 535.75), (106, 535), (99.25, 532.25), (92.5, 528.25), (86.25, 524), (83.25, 523.75), (80.75, 526.5), (79.75, 531), (76.75, 535), (72, 537.75), (68.75, 537.5), (68.75, 536.25), (73, 535.25), (75, 532.25), (75.75, 527.25), (77, 521), (79.75, 516.75), (83.75, 515.25), (88, 515.75), (94, 518.75), (100, 522.75), (105.5, 525.25), (110, 527), (103.25, 523), (99.25, 517.5), (97.25, 511.5), (97.25, 505.25), (99.5, 498.25), (102.75, 492.25), (104.75, 488.25), (104.25, 484.5), (101.75, 481), (100.75, 476.75), (101.5, 473), (103.25, 471.25), (104.5, 471.25), (103.75, 475.5), (104, 479.25), (106.5, 483.25), (110, 487.75), (111.25, 491.5), (110, 495.75), (106.75, 502.25), (104.75, 508.5), (105, 514), (108.25, 519.75), (113, 524), (117.75, 525.75), (118, 521), (120.5, 514), (121.5, 506.25), (123.5, 500.25), (127.25, 494.75)])),
            text('boat-name-word', 'Viết QUEEN ở phía trên chữ “of the Sea”', 'QUEEN', rect(171, 294, 83, 13)),
            text('treasure-word', 'Viết GOLD vào ô trên hòm kho báu', 'GOLD', rect(379, 589, 40, 22)),
            colour('striped-fish', 'Con cá có sọc', 'purple', 'striped fish',
                   polygon([(132, 382), (137, 379), (146.25, 377.25), (153, 373.5), (163.25, 371), (169.75, 371.25), (165, 376.75), (165.25, 380.25), (159.75, 382), (166, 388), (173.25, 395.25), (180, 393.5), (188.75, 394.75), (191, 398.5), (188.5, 406), (185.5, 410), (181.5, 410.25), (177, 406.75), (172.75, 401.25), (165.25, 404), (158.5, 406.25), (152, 407.5), (152, 411.25), (150.75, 417), (146.5, 414.25), (142.75, 409.25), (140.5, 404.75), (136, 402.75), (132, 400.75), (130.25, 397), (128.25, 393.75), (125.25, 394), (124.25, 393.5), (125, 391.5), (126.75, 390), (129.75, 390.25), (129.5, 387.75), (127.25, 385.25), (126.5, 383.25), (127.25, 381.75), (129.5, 382)])),
        ],
    },
}


def verify_shape(s):
    if s['kind'] == 'polygon':
        assert len(s['points']) >= 3
        assert all(0 <= x <= 1 and 0 <= y <= 1 for x, y in s['points'])
    else:
        assert s['kind'] == 'ellipse'
        assert 0 <= s['x'] < 1 and 0 <= s['y'] < 1
        assert s['w'] > 0 and s['h'] > 0
        assert s['x'] + s['w'] <= 1 and s['y'] + s['h'] <= 1


def build():
    content = json.loads((ROOT / 'content.json').read_text())
    pages = {'starters': (10, 4, 11), 'movers': (35, 5, 37), 'flyers': (69, 5, 70)}
    result = {}
    for paper, levels in DATA.items():
        result[paper] = {}
        volume = int(paper[1:])
        pdf = fitz.open(ROOT / f'assets/cambridge-sample-volume{volume}.pdf')
        for level, targets in levels.items():
            page, part, key_page = pages[level]
            answers = content['examSets'][paper][level]['listening'][-1]['answers']
            assert len(targets) == len(answers) == 5
            assert abs(pdf[page-1].rect.width - PAGE_W) < .01
            assert abs(pdf[page-1].rect.height - PAGE_H) < .01
            for index, target in enumerate(targets):
                target['key'] = f'{part}-{index}'
                target['question'] = index + 1
                target['canonicalAnswer'] = answers[index][0]
                if target['kind'] == 'colour':
                    assert target['expected'] in {'white','pink','purple','brown','orange','yellow','red','blue','green','grey'}
                    assert target['valuePrefix'] + ': ' + target['expected'] in answers[index], (paper,level,index)
                    for shape in target.get('shapes', [target['shape']]):
                        verify_shape(shape)
                else:
                    assert target['canonicalAnswer'].startswith(target['expected'] + ' ')
                    box = target['rect']
                    assert all(0 < box[k] < 1 for k in box)
                    assert box['x'] + box['w'] < 1 and box['y'] + box['h'] < 1
            image_folder = 'exam-v1' if paper == 'v1' else 'exam'
            image = f'assets/{image_folder}/page-{page}.jpg'
            assert (ROOT / image).exists()
            size = Image.open(ROOT / image).size
            result[paper][level] = {
                'page': page, 'part': part, 'image': image,
                'sourcePage': page, 'sourceKeyPage': key_page,
                'sourcePdf': f'assets/cambridge-sample-volume{volume}.pdf',
                'sourceLabel': f'Cambridge Sample Papers Volume {volume} (2018) · {level.title()} Listening Part {part} · PDF {page}; official key PDF {key_page}',
                'coordinateSystem': 'normalized-complete-source-page',
                'sourcePageSize': {'width': PAGE_W, 'height': PAGE_H},
                'sourceImageSize': {'width': size[0], 'height': size[1]},
                'targets': targets,
            }
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n')
    print('Built 6 source-page maps: 30 answers (24 colour objects, 6 fixed writing fields).')
    return result


def qa_overlays(data, output_dir):
    """Private review output only; never alter the actual question/source assets."""
    output_dir.mkdir(parents=True, exist_ok=True)
    colours = {'yellow':'#ffe629','pink':'#f68dc0','green':'#6bcb7d','brown':'#b47b53',
               'orange':'#ff9e3d','blue':'#639df0','purple':'#bc77da','red':'#ed6372','grey':'#acb4bd'}
    for paper, levels in data.items():
        for level, section in levels.items():
            original = Image.open(ROOT / section['image']).convert('RGBA')
            layer = Image.new('RGBA', original.size)
            draw = ImageDraw.Draw(layer)
            w, h = original.size
            for t in section['targets']:
                if t['kind'] == 'colour':
                    fill = colours[t['expected']] + 'a6'
                    for shape in t.get('shapes', [t['shape']]):
                        if shape['kind'] == 'polygon':
                            draw.polygon([(x*w,y*h) for x,y in shape['points']],fill=fill,outline='#dd2277')
                        else:
                            x,y,sw,sh = [shape[k] for k in ['x','y','w','h']]
                            draw.ellipse((x*w,y*h,(x+sw)*w,(y+sh)*h),fill=fill,outline='#dd2277')
                else:
                    b=t['rect'];x,y,sw,sh=[b[k] for k in ['x','y','w','h']]
                    draw.rectangle((x*w,y*h,(x+sw)*w,(y+sh)*h),fill='#ffffffc0',outline='#dd2277',width=2)
                    draw.text((x*w+2,y*h+2),t['expected'],fill='#333333')
            Image.alpha_composite(original,layer).convert('RGB').save(output_dir/f'{paper}-{level}-masks.jpg',quality=92)


if __name__ == '__main__':
    import argparse
    parser=argparse.ArgumentParser()
    parser.add_argument('--qa-dir',type=Path)
    args=parser.parse_args()
    data=build()
    if args.qa_dir:
        qa_overlays(data,args.qa_dir)
