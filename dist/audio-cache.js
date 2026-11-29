// A single immutable pack fetch per lesson; each MP3 becomes a local Blob URL.
// The original audio files remain the immediate fallback during the first download.
export function createLessonAudioCache({fetcher=(...args)=>fetch(...args),storage=globalThis.caches,maxBytes=8*1024*1024,maxDisk=12}={}){
 const entries=new Map();let memory=0;
 const valid=pack=>pack&&typeof pack.src==='string'&&['assets/everybody-packs/','assets/audio-packs/'].some(prefix=>pack.src.startsWith(prefix))&&!pack.src.includes('..')&&Number.isSafeInteger(pack.bytes)&&pack.bytes>0&&pack.bytes<4*1024*1024&&pack.clips;
 function dispose(entry){for(const url of entry.urls.values())URL.revokeObjectURL(url);memory-=entry.data?.byteLength||0;entries.delete(entry.src)}
 function touch(entry){entries.delete(entry.src);entries.set(entry.src,entry)}
 function trim(active){for(const entry of entries.values()){if(memory<=maxBytes)break;if(entry!==active&&entry.data)dispose(entry)}}
 async function download(pack){let disk;try{disk=await storage?.open('bong-lesson-audio-v1');const cached=await disk?.match(pack.src);if(cached){const bytes=await cached.arrayBuffer();if(bytes.byteLength===pack.bytes)return bytes;await disk.delete(pack.src)}}catch{disk=null}
  const response=await fetcher(pack.src,{credentials:'same-origin',priority:'high',cache:'force-cache'});if(!response.ok)throw Error('audio_pack_unavailable');const bytes=await response.arrayBuffer();if(bytes.byteLength!==pack.bytes)throw Error('audio_pack_incomplete');
  if(disk)try{await disk.put(pack.src,new Response(bytes.slice(0),{headers:{'Content-Type':'application/octet-stream'}}));const keys=await disk.keys();for(const key of keys.slice(0,Math.max(0,keys.length-maxDisk)))await disk.delete(key)}catch{/* Local storage is optional; memory playback still works. */}
  return bytes;
 }
 function warm(pack){if(!valid(pack))return Promise.resolve(false);const existing=entries.get(pack.src);if(existing){touch(existing);return existing.promise}
  const entry={src:pack.src,data:null,urls:new Map(),promise:null};entries.set(pack.src,entry);entry.promise=download(pack).then(bytes=>{if(entries.get(pack.src)!==entry)return false;entry.data=bytes;memory+=bytes.byteLength;touch(entry);trim(entry);return true}).catch(()=>{entries.delete(pack.src);return false});return entry.promise;
 }
 function source(src,pack){const entry=valid(pack)&&entries.get(pack.src),clip=pack?.clips?.[src];if(!entry?.data||!clip)return src;if(!Number.isSafeInteger(clip.offset)||!Number.isSafeInteger(clip.length)||clip.offset<0||clip.length<=0||clip.offset+clip.length>entry.data.byteLength)return src;touch(entry);if(!entry.urls.has(src))entry.urls.set(src,URL.createObjectURL(new Blob([entry.data.slice(clip.offset,clip.offset+clip.length)],{type:'audio/mpeg'})));return entry.urls.get(src)}
 function clear(){for(const entry of [...entries.values()])dispose(entry)}
 return {warm,source,clear};
}
export const lessonAudioCache=createLessonAudioCache();
