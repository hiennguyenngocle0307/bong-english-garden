// File and HTTP checks at the actual project subpath; no visual-browser claim.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import {parseHTML} from 'linkedom';
import {buildLessonPptx} from './dist/lesson-pptx.js';
import {storyLevelAudio} from './dist/story-level-audio.js';

const root=path.resolve('dist'), prefix='/bong-english-garden/';
const publicBase='https://hiennguyenngocle0307.github.io'+prefix;
const html=await fs.readFile(path.join(root,'index.html'),'utf8');
const {document}=parseHTML(html);
const paths=new Set(['index.html','.nojekyll']);
for(const clip of Object.values(storyLevelAudio))paths.add(clip.src);
for(const node of document.querySelectorAll('script[src],link[href]')){
 const src=node.getAttribute('src')||node.getAttribute('href');
 if(!/^(?:data:|https?:)/.test(src))paths.add(src);
}
async function visit(file){
 file=file.split(/[?#]/)[0];
 const text=await fs.readFile(path.join(root,file),'utf8');
 if(file.endsWith('.js'))for(const m of text.matchAll(/(?:from\s*|import\s*)['"](\.\/[^'"]+)['"]/g)){
  const dest=path.posix.normalize(path.posix.join(path.posix.dirname(file),m[1]));
  if(!paths.has(dest)){paths.add(dest);await visit(dest)}
 }
 if(file.endsWith('.css'))for(const m of text.matchAll(/url\(\s*['"]?([^'"\s)]+)/g)){
  if(!/^(?:data:|https?:|#)/.test(m[1]))paths.add(path.posix.join(path.posix.dirname(file),m[1]));
 }
}
for(const file of [...paths])if(/\.(?:js|css)(?:[?#]|$)/.test(file))await visit(file);
function assets(value){
 if(typeof value==='string'&&value.startsWith('assets/'))paths.add(value);
 else if(Array.isArray(value))value.forEach(assets);
 else if(value&&typeof value==='object')Object.values(value).forEach(assets);
}
for(const file of await fs.readdir(root))if(file.endsWith('.json')){
 paths.add(file);assets(JSON.parse(await fs.readFile(path.join(root,file),'utf8')));
}
for(const file of paths){
 assert(!file.startsWith('/'),'Root-relative asset: '+file);
 const absolute=path.resolve(root,decodeURIComponent(file.split(/[?#]/)[0]));
 assert(absolute.startsWith(root+path.sep),'Outside artifact: '+file);
 const info=await fs.stat(absolute);
 if(info.isDirectory()){paths.delete(file);continue} // JSON also declares image-folder prefixes.
 assert(info.isFile(),'Missing asset: '+file);
 const url=new URL(file,publicBase);
 assert(url.pathname.startsWith(prefix),'Asset escaped Pages subpath: '+file);
}

const server=http.createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,'http://localhost').pathname;
  if(!pathname.startsWith(prefix)){res.writeHead(404).end();return}
  const file=path.resolve(root,decodeURIComponent(pathname.slice(prefix.length)||'index.html'));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
  const body=await fs.readFile(file);res.writeHead(200,{'Content-Length':body.length});res.end(req.method==='HEAD'?undefined:body);
 }catch{res.writeHead(404).end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
try{
 const base=`http://127.0.0.1:${server.address().port}${prefix}`;
 const app=await fetch(base);assert.equal(app.status,200);assert((await app.text()).includes('Khu vườn tiếng Anh của Bông'));
 const all=[...paths];
 for(let at=0;at<all.length;at+=24)await Promise.all(all.slice(at,at+24).map(async file=>{
  const result=await fetch(new URL(file,base),{method:'HEAD'});assert.equal(result.status,200,file);
 }));
}finally{await new Promise(resolve=>server.close(resolve))}

// Exercise the browser default, not a manually supplied origin: downloaded PPTX
// must retain /bong-english-garden/ when opened outside the app.
const old=Object.getOwnPropertyDescriptor(globalThis,'document');
Object.defineProperty(globalThis,'document',{configurable:true,value:{baseURI:publicBase+'#everybody'}});
try{
 const data=JSON.parse(await fs.readFile(path.join(root,'everybody-lessons.json'),'utf8'));
 for(const lesson of data.lessons){
  const file=Buffer.from(await(await buildLessonPptx(lesson,{fetchAsset:async()=>null})).arrayBuffer());
  for(const word of lesson.words)if(word.audio)assert(file.includes(Buffer.from(new URL(word.audio,publicBase).href)),lesson.id+' audio link');
  assert(!file.includes(Buffer.from('chatgpt.site')),'Old host in generated PowerPoint');
 }
}finally{if(old)Object.defineProperty(globalThis,'document',old);else delete globalThis.document}
console.log(`PASS: ${paths.size} local resource URLs exist and return HTTP 200 under ${prefix}; 96 generated PowerPoints retain the GitHub Pages subpath.`);
