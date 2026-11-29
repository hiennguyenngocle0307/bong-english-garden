// Rendered from the supplied PDFs with the illustrated content upright.
export const uprightPages={v1:[26,59,60,61,93,94,95,96,97],v2:[27,59,60,61,93,94,95,96,97]};
export function pageImage(folder,page){const paper=folder==='assets/exam-v1'?'v1':folder==='assets/exam'?'v2':null;if(folder==='assets/exam'&&Number(page)===65)return 'assets/exam/page-65.jpg?v=cambridge-complete';return paper&&uprightPages[paper].includes(Number(page))?`assets/speaking-${paper}/page-${Number(page)}.jpg`:`${folder}/page-${Number(page)}.jpg`}
