import {guard} from '../day-pass.js';
if(guard()){
 window.addEventListener('pageshow',guard);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)guard()});
 setInterval(()=>{if(!document.hidden)guard()},60000);
 import('./city-app.js?v=study-world1');
}
