// Trusted Node host only; single writer, local filesystem. No agent access.
import {openSync,closeSync,writeFileSync,readFileSync,fsyncSync} from 'node:fs';
export class FileWorldJournal {
 #path;
 constructor(path){this.#path=path;}
 read(){let raw;try{raw=readFileSync(this.#path,'utf8');}catch(e){if(e.code==='ENOENT')return [];throw e;} if(raw&&!raw.endsWith('\n'))throw Error('Incomplete journal tail');return raw.split('\n').filter(Boolean).map(JSON.parse);}
 append(event){const fd=openSync(this.#path,'a',0o600);try{writeFileSync(fd,JSON.stringify(event)+'\n');fsyncSync(fd);}finally{closeSync(fd);}}
}
