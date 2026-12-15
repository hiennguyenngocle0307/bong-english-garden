// Use the initial comfortable grip as centre, also after a screen rotation.
export function tiltControl(key,toast){
 let centre=null,angle,previous='',pending=false,timer,generation=0;
 function motion(e){
   if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;
   const a=window.screen?.orientation?.angle??window.orientation??0;
   const rad=a*Math.PI/180;
   const value=e.gamma*Math.cos(rad)+e.beta*Math.sin(rad);
   if(centre===null||angle!==a){angle=a;centre=value;previous='';clearTimeout(timer);toast('Nghiêng trái hoặc phải để đổi làn');return}
   const d=value-centre;
   const k=d>11?'rightLane':d< -11?'leftLane':Math.abs(d)<6?'middleLane':'';
   if(k&&k!==previous&&key(k))previous=k;
 }
 function stop(){
   generation++;pending=false;centre=null;clearTimeout(timer);
   window.removeEventListener('deviceorientation',motion);
 }
 async function enable(button){
   if(pending)return;
   if(button.getAttribute('aria-pressed')==='true'){stop();button.setAttribute('aria-pressed','false');return}
   const api=window.DeviceOrientationEvent,token=generation;
   pending=true;
   try{
     if(!api||api.requestPermission&&await api.requestPermission()!=='granted')throw Error();
     if(token!==generation)return;
     window.addEventListener('deviceorientation',motion);
     button.setAttribute('aria-pressed','true');
     timer=setTimeout(()=>{stop();button.setAttribute('aria-pressed','false');toast('Chưa nhận được cảm biến. Con dùng nút tròn nhé!')},3500);
   }catch{if(token===generation)toast('Máy chưa cho phép nghiêng. Con dùng nút tròn nhé!')}
   finally{if(token===generation)pending=false}
 }
 return {enable,stop};
}
