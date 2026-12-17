import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {inflateRawSync} from 'node:zlib';

const {size,entries}=JSON.parse(readFileSync('dist/reader/catalog.json','utf8'));
const ids=['p1','p5','p9','p13'];
for(let week=1;week<=15;week++){
 for(const course of week===15?'abm':'abms')ids.push(week+course+'1',week+course+'2');
}
assert.deepEqual(Object.keys(entries).sort(),ids.sort());
const data=process.env.SCHOOL_PACK && readFileSync(process.env.SCHOOL_PACK);
if(data)assert.equal(data.length,size);
let end=0;
for(const [id,[start,length,digest]] of Object.entries(entries).sort((a,b)=>a[1][0]-b[1][0])){
 assert(start>=end && length>0 && start+length<=size,id);
 end=start+length;
 assert.equal(Buffer.from(digest,'base64').length,32);
 if(!data)continue;
 const blob=data.subarray(start,end);
 assert.equal(createHash('sha256').update(blob).digest('base64'),digest,id);
 const header=inflateRawSync(blob).subarray(0,4).toString();
 assert(header.startsWith(id.startsWith('2m')?'PK':'%PDF'),id);
}
console.log('EMG',ids.length,data?'files verified':'catalog entries checked');
