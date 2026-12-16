// Runs only in the bundled app. Saved files always go through the Android picker.
(() => {
 window.bongUpdate = () => prompt("bong:update","");
 window.bongApply = () => prompt("bong:apply","");
 const send = (name,href) => {
   if(href.startsWith('blob:')){
     fetch(href).then(r=>r.blob()).then(blob=>{
       const reader=new FileReader();
       reader.onload=()=>prompt('bong:save:'+name,reader.result);
       reader.readAsDataURL(blob);
     }).catch(()=>alert('Chưa đọc được tệp. Con thử lại nhé.'));
   } else prompt('bong:save:'+name,href);
 };
 const save = link=>{
   if(!link.hasAttribute('download'))return false;
   send(link.download,link.href);return true;
 };
 const old = HTMLAnchorElement.prototype.click;
 HTMLAnchorElement.prototype.click = function(){if(!save(this))old.call(this)};
 document.addEventListener('click',event=>{
   const a=event.target.closest?.('a[download]');
   if(a&&save(a))event.preventDefault();
 },true);
 if(!window.speechSynthesis){
   class Voice {
     constructor(text){this.text=text;this.lang='en-US';this.rate=1;this.pitch=1}
   }
   const queue=new Map();
   let n=0;
   window.SpeechSynthesisUtterance=Voice;
   window.speechSynthesis={
     getVoices:()=>[],get speaking(){return queue.size>0},
     addEventListener(){}, removeEventListener(){},
     speak(v){
       const id=++n;queue.set(id,v);
       prompt('bong:speak',JSON.stringify({id,text:v.text,lang:v.lang,rate:v.rate,pitch:v.pitch}));
     },
     cancel(){queue.clear();prompt('bong:quiet','')}
   };
   window.bongSpeech=(id,kind)=>{
     const v=queue.get(id);
     if(kind!=='start')queue.delete(id);
     if(v)v['on'+kind]?.({type:kind});
   };
 }
})();
