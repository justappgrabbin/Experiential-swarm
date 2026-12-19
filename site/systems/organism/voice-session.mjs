import {residentVoice} from './resident-inference.mjs';
import {localVoice,EmbodiedVoice} from './embodied-voice.mjs';
import {FileWorldJournal} from './world-journal.mjs';
import {LiveSwarm} from './swarm_live.mjs';
import {createInterface} from 'node:readline';
import {randomUUID} from 'node:crypto';
import {pathToFileURL} from 'node:url';
// One body per session; journal is host-only. Restart does not replay actions.
export function createVoiceSession({generate,journal,body=new LiveSwarm()}) {
 const session=randomUUID(); let turn=0,busy=false;
 const voice=new EmbodiedVoice({generate,body,record:e=>journal.append({...e,session,turn})});
 return {async ask(message){if(busy)throw Error('turn pending');busy=true;turn++;try{return await voice.turn(message);}finally{busy=false;}}};
}
export async function main([model,...words]) {
 const generate=model==='--resident' ? residentVoice({port:Number(process.env.LLAMA_PORT||8080)}) : await localVoice({model,binary:process.env.LLAMA_CLI||'llama-cli'});
 const session=createVoiceSession({generate,journal:new FileWorldJournal(process.env.VOICE_JOURNAL||'voice-session.jsonl')});
 if(words.length){console.log(JSON.stringify(await session.ask(words.join(' '))));return;}
 const rl=createInterface({input:process.stdin,output:process.stdout,terminal:process.stdin.isTTY});
 console.log('Local swarm voice. Enter a message; /quit exits.');
 try{for await(const line of rl){if(line.trim()==='/quit')break;if(!line.trim())continue;try{console.log(JSON.stringify(await session.ask(line)));}catch(e){console.error(e.message);}}}finally{rl.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1;});
