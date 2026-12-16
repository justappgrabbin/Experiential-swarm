import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import {residentVoice} from './resident-inference.mjs';
import {main} from './voice-session.mjs';
import {pathToFileURL} from 'node:url';
import {open} from 'node:fs/promises';
export async function launchResident({model,binary='llama-server',port=8080,threads=2,timeout=120000}={}) {
 if(!Number.isInteger(port)||port<1||port>65535||!Number.isInteger(threads)||threads<1||threads>16)throw Error('invalid CPU configuration');
 const f=await open(model,'r');try{const b=Buffer.alloc(4);await f.read(b);if(b.toString()!=='GGUF')throw Error('GGUF required');}finally{await f.close();}
 const base=`http://127.0.0.1:${port}`;
 // Refuse to attach to an unrelated process already listening on this port.
 let occupied=false;try{await fetch(base,{signal:AbortSignal.timeout(500)});occupied=true;}catch{}if(occupied)throw Error('local port occupied');
 const child=spawn(binary,['-m',model,'-ngl','0','-t',String(threads),'-c','2048','--host','127.0.0.1','--port',String(port)],{stdio:['ignore','ignore','inherit']});
 let failure;child.on('error',e=>{failure=e;});const closed=new Promise(resolve=>child.once('close',resolve));
 async function stop(){if(child.exitCode===null&&child.signalCode===null){child.kill();await Promise.race([closed,delay(1000)]);if(child.exitCode===null&&child.signalCode===null)child.kill('SIGKILL');}await closed;}
 try{const deadline=Date.now()+timeout;while(Date.now()<deadline){if(failure)throw failure;if(child.exitCode!==null||child.signalCode!==null)throw Error('inference process exited');try{const r=await fetch(base+'/health',{signal:AbortSignal.timeout(500)});if(r.ok){const data=await r.json();if(data.status==='ok')return {generate:residentVoice({port}),stop,pid:child.pid};}}catch{}await delay(100);}throw Error('inference startup timeout');}catch(e){await stop();throw e;}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){let runtime;try{runtime=await launchResident({model:process.argv[2],binary:process.env.LLAMA_SERVER||'llama-server',port:Number(process.env.LLAMA_PORT||8080)});await main(['--resident',...process.argv.slice(3)]);}catch(e){console.error(e.message);process.exitCode=1;}finally{await runtime?.stop();}}
