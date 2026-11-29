// A small original music-box loop, made on the device. No audio is uploaded.
export function createGameMusic(ctx){
 const defaults=()=>({enabled:ctx.progress()?.enabled===true,volume:Number.isFinite(ctx.progress()?.volume)?Math.max(.03,Math.min(.45,ctx.progress().volume)):.15});
 let prefs=defaults(),engine=null,master=null,active=false,ducked=false,timer=null,beat=0,next=0;const voices=new Set();
 const tune=[72,76,79,76,74,77,81,77,72,76,79,83,81,79,76,74,69,72,76,72,71,74,77,74,67,71,74,79,77,74,71,67];
 function persist(){ctx.save({...prefs})}
 function gain(){if(master&&engine){master.gain.cancelScheduledValues?.(engine.currentTime);master.gain.setTargetAtTime(prefs.volume*(ducked ? .12 : 1),engine.currentTime,.12)}}
 function schedule(){if(!engine||!active||!prefs.enabled||document.hidden)return;next=Math.max(next,engine.currentTime+.02);while(next<engine.currentTime+.5){const melody=ctx.progress()?.dance?[72,76,79,84,83,79,77,74,77,81,84,81,79,76,74,79]:tune;const note=melody[beat%melody.length],hz=440*2**((note-69)/12);for(const [frequency,level,duration] of [[hz,.23,.5],...(beat%4===0?[[hz/4,.12,1.4]]:[])]){const tone=engine.createOscillator(),amp=engine.createGain();voices.add(tone);tone.onended=()=>voices.delete(tone);tone.type='sine';tone.frequency.value=frequency;amp.gain.setValueAtTime(.0001,next);amp.gain.exponentialRampToValueAtTime(level,next+.015);amp.gain.exponentialRampToValueAtTime(.0001,next+duration);tone.connect(amp);amp.connect(master);tone.start(next);tone.stop(next+duration+.03)}beat++;next+=ctx.progress()?.dance ? .23 : .32}timer=setTimeout(schedule,180)}
 async function start(){if(!active||!prefs.enabled||document.hidden)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('unsupported');if(!engine){engine=new Audio();master=engine.createGain();master.connect(engine.destination)}await engine.resume();if(!active||!prefs.enabled||document.hidden){engine.suspend?.();return}gain();clearTimeout(timer);next=engine.currentTime+.04;schedule()}catch{prefs.enabled=false;persist();ctx.toast('Thiết bị chưa bật được nhạc. Mẹ thử bấm nút nhạc một lần nữa nhé.');update()}}
 function pause(){for(const tone of voices){try{tone.stop()}catch{}}voices.clear();clearTimeout(timer);timer=null;engine?.suspend?.()}
 function update(){for(const b of document.querySelectorAll('[data-action="music-toggle"]')){b.setAttribute('aria-pressed',String(prefs.enabled));b.textContent=prefs.enabled?'♫ Tắt nhạc nền':'♫ Bật nhạc nền'}for(const input of document.querySelectorAll('[data-music-volume]'))input.value=String(Math.round(prefs.volume*100))}
 function controlsHTML(){return `<div class="game-music"><button data-action="music-toggle" aria-pressed="${prefs.enabled}">${prefs.enabled?'♫ Tắt nhạc nền':'♫ Bật nhạc nền'}</button><label>Âm lượng<input data-music-volume type="range" min="3" max="45" value="${Math.round(prefs.volume*100)}" aria-label="Âm lượng nhạc nền"></label></div>`}
 function bind(){for(const input of document.querySelectorAll('[data-music-volume]'))input.oninput=()=>{prefs.volume=Math.max(.03,Math.min(.45,Number(input.value)/100));gain();persist()};update()}
 function action(name){if(name!=='music-toggle')return;prefs.enabled=!prefs.enabled;persist();if(prefs.enabled)start();else pause();update()}
 function enter(){active=true;prefs=defaults();if(prefs.enabled)start()}
 function leave(){active=false;ducked=false;pause()}
 function duck(value){ducked=value===true;gain()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else if(active&&prefs.enabled)start()});
 window.addEventListener('pagehide',()=>{leave();engine?.close?.();engine=null;master=null});
 return {controlsHTML,bind,action,enter,leave,duck};
}
