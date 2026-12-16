import {two,pairs} from './lessons.js';
const letters='AĂÂBCDĐEÊFGHIJKLMNOÔƠPQRSTUƯVWXYZ';
const ideas=['áo','ăn','ấm','bướm','cá','dê','đèn','em','ếch','fox','gà','hoa','in','jam','kem','lá','mèo','nấm','ong','ô','ớt','pin','quả','rùa','sao','tim','uống','ướt','vịt','water','xe','yến','zip'];
const signs=[...'👕🍴🫖🦋🐟🐐💡👶🐸🦊🐓🌷🖨🍓🍦🍃🐈🍄🐝☂🌶🔋🍎🐢⭐❤🥛💦🦆💧🚲🐦🤐'];
function baseLetter(c){
 return c.toUpperCase().normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/gu,'').normalize('NFC');
}
export function convert(text){
 return (text.normalize('NFC').match(/\d{1,2}|./gu)||[]).map((c,i)=>{
  const j=letters.indexOf(baseLetter(c));
  const n=/^\d/.test(c)?Number(c):null;
  const [image,,label]=pairs[n]||[];
  return {order:i+1,original:c,code:n!==null?two(n):j>=0?'L'+two(j+1):'U+'+c.codePointAt(0).toString(16).toUpperCase(),
    image:n!==null?image:j>=0?signs[j]:c.trim()||'␣',label:n!==null?label:j>=0?ideas[j]:c.trim()||'dấu cách'};
 });
}
