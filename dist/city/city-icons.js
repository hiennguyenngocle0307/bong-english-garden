const icons={
 review:'<path fill="#fff2c7" d="M4 5h11l2 3 3-3h8v21H19l-3 2-3-2H4z"/><path d="M16 8v18M8 12h4m-4 5h4m8-5h4m-4 5h4"/>',
 map:'<path fill="#9eeccb" d="M3 8l8-3 10 3 8-3v20l-8 3-10-3-8 3z"/><path d="M11 5v20m10-17v20"/><path fill="#ff8194" d="M16 20q-12-15 0-17 12 2 0 17z"/><circle cx="16" cy="10" r="2" fill="white"/>',
 shop:'<path fill="#ffabcf" d="M6 11h20l2 17H4z"/><path d="M11 13Q10 2 16 3q6-1 5 10M12 19q4 6 8 0"/>',
 guide:'<circle cx="16" cy="16" r="13" fill="#aee3ff"/><path d="M11 12q0-6 6-5 8 2 2 8l-3 3v1m0 5h.1" stroke-width="3"/>',
 closet:'<path fill="#d1adff" d="M10 4q6 8 12 0l8 6-5 7-3-2v13H10V15l-3 2-5-7z"/><path d="M13 16l3 3 4-5" stroke="white" stroke-width="3"/>',
 parent:'<path fill="#ff8e9d" d="M16 28C-13 8 11-2 16 9 23-3 45 8 16 28z"/><path d="M8 12q0-3 3-3" stroke="white"/>',
 rounds:'<rect x="6" y="4" width="21" height="24" rx="4" fill="#ffcc64"/><path d="M11 4v24m5-17h6m-6 5h4"/>',
 crown:'<path fill="#ffcf57" d="M4 8l7 6 5-10 6 10 7-6-3 18H7z"/><path d="M7 22h19"/><circle cx="16" cy="17" r="2" fill="#f68bb2"/>',
 home:'<path fill="#ffeac6" d="M6 14h20v14H6z"/><path fill="#ff9475" d="M2 15L16 3l14 12z"/><path fill="#9eead8" d="M13 28v-9h6v9"/>'
};
export function decorateCity(){
 for(const el of document.querySelectorAll('.top-btns a,.top-btns button')){
   const key=el.dataset.act||(el.href.includes('rounds')?'rounds':el.href.includes('princess')?'crown':'home');
   if(!icons[key])continue;
   el.setAttribute('aria-label',el.title);
   el.querySelector('span').innerHTML=`<svg viewBox="0 0 32 32" stroke="#503662" stroke-width="2.1" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${icons[key]}</svg>`;
 }
}
