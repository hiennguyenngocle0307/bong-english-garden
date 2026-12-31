import {guard,playing} from '../day-pass.js?v=brush1';
import {remind} from '../mom-fairy.js?v=brush1';
if(guard()){
 // Time is up or a new day began: the fairy asks, the game stays exactly where it is.
 const check=()=>{if(!document.hidden&&!playing())remind()};
 window.addEventListener('pageshow',check);
 document.addEventListener('visibilitychange',check);
 setInterval(check,20000);
 import('./city-app.js?v=brush1');
}
