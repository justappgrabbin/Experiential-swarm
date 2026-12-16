import {localVoice,EmbodiedVoice} from './embodied-voice.mjs';
import {appendFile} from 'node:fs/promises';
const [model,message='Take one step and describe what happened.']=process.argv.slice(2);
const generate=await localVoice({model,binary:process.env.LLAMA_CLI||'llama-cli'});
const voice=new EmbodiedVoice({generate,record:e=>appendFile('voice-evidence.jsonl',JSON.stringify(e)+'\n')});
console.log(await voice.turn(message));
