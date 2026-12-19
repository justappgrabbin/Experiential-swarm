// Real-runtime acceptance harness: no fixture fallback.
import {launchResident} from './resident-launch.mjs';
import {createVoiceSession} from './voice-session.mjs';
import {FileWorldJournal} from './world-journal.mjs';
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {platform,arch,release} from 'node:os';
import {randomUUID} from 'node:crypto';
const [model,binary=process.env.LLAMA_SERVER||'llama-server']=process.argv.slice(2);
let runtime;
try {
 if(!model)throw Error('provide GGUF path');
 const hash=createHash('sha256');for await(const chunk of createReadStream(model))hash.update(chunk);
 const version=execFileSync(binary,['--version'],{encoding:'utf8',timeout:10000});
 const path=`cpu-proof-${randomUUID()}.jsonl`,journal=new FileWorldJournal(path);
 journal.append({kind:'environment',model,sha256:hash.digest('hex'),binary,version,platform:platform(),arch:arch(),release:release(),node:process.version});
 runtime=await launchResident({model,binary});
 const session=createVoiceSession({generate:runtime.generate,journal});
 const result=await session.ask('Advance your body by one step, then describe what you actually observed.');
 const events=journal.read();
 const forecast=events.find(e=>e.kind==='forecast'),consequence=events.find(e=>e.kind==='consequence'),recall=events.find(e=>e.kind==='recall');
 const passed=Boolean(forecast&&consequence&&recall&&result.receipt.ok&&result.receipt.action==='step'&&result.after.tick===forecast.before.tick+1&&result.reply.trim());
 journal.append({kind:'acceptance',passed,result});console.log(JSON.stringify({passed,path,result}));if(!passed)process.exitCode=2;
} catch(e){console.error(e.stack);process.exitCode=1;}finally{await runtime?.stop();}
