"""Faithfully restore one clipped 2018 question page from Cambridge's current PDF.
Run with --official-pdf /path/to/verified/current.pdf. Network is used ONLY with
--download. Original PDF/JPG are backed up privately outside deployed assets.
"""
import argparse,hashlib,json,shutil,urllib.request
from pathlib import Path
import fitz
from PIL import Image
ROOT=Path(__file__).parent/'dist'
URL='https://www.cambridgeenglish.org/Images/722536-cambridge-english-young-learners-sample-papers-volume-2.pdf'
SCRATCH=Path('/workspace/scratch/inline-fields')
def digest(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def repair(source):
 target=ROOT/'assets/cambridge-sample-volume2.pdf';image=ROOT/'assets/exam/page-65.jpg'
 old=fitz.open(target)
 assert len(old)==98,'The retained source must have 98 PDF pages.'
 if 'Miss Richards' in old[64].get_text():
  assert 'Which picture did each person paint?' in old[64].get_text()
  print('Sourcepage65alreadyrestored; nochange.');return
 assert all(s in old[64].get_text() for s in ['Part 3','Mr Green','Mrs Hill','Mr Bridges','Mrs Cook','Mrs West'])
 current=fitz.open(source);canonical=current[65]
 assert all(s in canonical.get_text() for s in ['Which picture did each person paint?','Mr Green','Mrs Hill','Mr Bridges','Mrs Cook','Mrs West','Miss Richards'])
 assert canonical.rect==old[64].rect
 before=[p.get_text() for p in old];oldhash=digest(target);SCRATCH.mkdir(parents=True,exist_ok=True)
 shutil.copyfile(target,SCRATCH/f'original-volume2-{oldhash[:12]}.pdf');shutil.copyfile(image,SCRATCH/'original-page65.jpg')
 original_size=Image.open(image).size
 old.delete_page(64);old.insert_pdf(current,from_page=65,to_page=65,start_at=64)
 assert len(old)==98
 assert all(i==64 or page.get_text()==before[i] for i,page in enumerate(old)),'Unrelated source pages must remain intact.'
 temporary=target.with_name('cambridge-sample-volume2.repair.tmp.pdf');old.save(temporary,garbage=4,deflate=True);old.close();temporary.replace(target)
 patched=fitz.open(target);pix=patched[64].get_pixmap(matrix=fitz.Matrix(1.6,1.6),alpha=False)
 assert (pix.width,pix.height)==original_size,((pix.width,pix.height),original_size)
 pix.pil_save(str(image),format='JPEG',quality=92)
 record={'version':1,'repairs':[{'paper':'v2','level':'flyers','skill':'listening','part':3,'asset':'assets/cambridge-sample-volume2.pdf','retainedPdfPage':65,'image':'assets/exam/page-65.jpg','officialSourceUrl':URL,'officialSourcePdfPage':66,'officialSourceCopyrightYear':2024,'reason_vi':'Bản PDF 2018 bị cắt phần đầu câu hướng dẫn và thiếu hàng Miss Richards. Trang này được thay bằng đúng trang câu hỏi đầy đủ cùng nội dung trong bản Cambridge hiện hành; đáp án và audio vẫn khớp.','missingQuestionKeyRestored':'3-2','restoredName':'Miss Richards','originalSha256':oldhash,'patchedSha256':digest(target),'unrelatedPagesPreserved':97}]}
 (ROOT/'source-repairs.json').write_text(json.dumps(record,ensure_ascii=False,indent=2))
 print(json.dumps({'pdfBytes':target.stat().st_size,'pdfPages':len(patched),'imageSize':original_size,'restoredQuestion':'3-2','provenance':'dist/source-repairs.json'}))
if __name__=='__main__':
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--official-pdf',type=Path);parser.add_argument('--download',action='store_true');args=parser.parse_args();source=args.official_pdf
 if args.download:
  source=SCRATCH/'official-volume2-current.pdf';source.parent.mkdir(parents=True,exist_ok=True)
  with urllib.request.urlopen(urllib.request.Request(URL,headers={'User-Agent':'Mozilla/5.0'}),timeout=60) as response:source.write_bytes(response.read())
 if source is None or not source.exists():parser.error('Supply --official-pdf for offline use or explicitly pass --download.')
 repair(source)
