// Stream to disk, verify with the existing importer before publishing.
import {mkdir,unlink} from 'node:fs/promises';
import {createWriteStream} from 'node:fs';
import {pipeline} from 'node:stream/promises';
import {Readable,Transform} from 'node:stream';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {importModel} from './model-import.mjs';
export async function downloadModel({url,family,sha256,directory='models',maxBytes=2_000_000_000,fetcher=fetch}) {
 if(!['tinyllama','qwen'].includes(family)||! /^[a-f0-9]{64}$/i.test(sha256??'')) throw Error('family and expected SHA256 required');
 if(new URL(url).protocol!=='https:')throw Error('HTTPS required');
 await mkdir(directory,{recursive:true});const temp=join(directory,`.download-${randomUUID()}`);
 try {
  const r=await fetcher(url,{signal:AbortSignal.timeout(1800000)});
  if(!r.ok||!r.body||new URL(r.url||url).protocol!=='https:')throw Error(`download failed: ${r.status}`);
  let count=0;const limit=new Transform({transform(chunk,enc,cb){count+=chunk.length;cb(count>maxBytes?Error('download size limit'):null,chunk);}});
  await pipeline(Readable.fromWeb(r.body),limit,createWriteStream(temp,{flags:'wx'}));
  return await importModel({source:temp,directory,family,sha256});
 }finally{await unlink(temp).catch(()=>{});}
}
