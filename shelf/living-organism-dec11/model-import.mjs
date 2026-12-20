// Local model import, never loads unverified partial files.
import {open,copyFile,rename,unlink,mkdir} from 'node:fs/promises';
import {createHash,randomUUID} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {join} from 'node:path';
export async function importModel({source,directory,family,sha256}) {
 if(!['tinyllama','qwen'].includes(family))throw Error('unsupported family');
 if(!/^[a-f0-9]{64}$/i.test(sha256??''))throw Error('expected SHA256 required');
 await mkdir(directory,{recursive:true});
 const temp=join(directory,`.import-${randomUUID()}`), dest=join(directory,`${family}-${sha256.toLowerCase()}.gguf`);
 try {
  await copyFile(source,temp);
  const f=await open(temp,'r');try{const h=Buffer.alloc(24);const {bytesRead}=await f.read(h);if(bytesRead!==24||h.toString('ascii',0,4)!=='GGUF'||![2,3].includes(h.readUInt32LE(4))||h.readBigUInt64LE(8)===0n)throw Error('invalid GGUF header');}finally{await f.close();}
  const hash=createHash('sha256');for await(const chunk of createReadStream(temp))hash.update(chunk);
  if(hash.digest('hex')!==sha256.toLowerCase())throw Error('checksum mismatch');
  await rename(temp,dest);return dest;
 }finally{await unlink(temp).catch(()=>{});}
}
