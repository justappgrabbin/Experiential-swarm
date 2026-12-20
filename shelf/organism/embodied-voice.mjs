// Local language adapter; the model receives only a bounded body observation.
import {LiveSwarm} from './swarm_live.mjs';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {open} from 'node:fs/promises';
const run=promisify(execFile);
export async function localVoice({binary='llama-cli',model,threads=2}) {
  if(!model || !Number.isInteger(threads)||threads<1||threads>16) throw Error('model and valid CPU threads required');
  const file=await open(model,'r');
  try {const b=Buffer.alloc(4); await file.read(b,0,4,0); if(b.toString()!=='GGUF') throw Error('GGUF required');} finally {await file.close();}
  return async prompt => (await run(binary,['-m',model,'-ngl','0','-t',String(threads),'-n','128','--no-display-prompt','--single-turn','-p',prompt],{timeout:180000,maxBuffer:1048576})).stdout.trim();
}
// Only accept a complete JSON object or a single fenced JSON object.
function decodeChoice(raw){
 if(typeof raw!=='string')return null;
 const text=raw.trim();const fenced=text.match(/^```(?:json)?\s*\n([\s\S]*?)\n```$/i);
 try{return JSON.parse(fenced?fenced[1]:text);}catch{return null;}
}
function observe(body){
 const activity=body.lastActivity??[];
 return {tick:body.t,units:body.units.length,activity:{successful:activity.filter(a=>a.ok).length,failed:activity.filter(a=>!a.ok).length,units:activity.slice(0,16).map(a=>({id:a.id,kind:body.units.find(u=>u.id===a.id)?.kind??null,ok:a.ok})),omitted:Math.max(0,activity.length-16)}};
}
export class EmbodiedVoice {
  #body; #generate; #busy=false; #record;
  constructor({generate,body=new LiveSwarm(),record=()=>{}}){this.#body=body;this.#generate=generate;this.#record=record;}
  async turn(message){
    if(this.#busy)throw Error('turn pending');
    this.#busy=true;
    try {
      const before=observe(this.#body);
      const forecast=await this.#generate(JSON.stringify({message,before,instruction:'Return JSON with forecast string and action: step or observe. No other actions are available.'}));
      await this.#record({kind:'forecast',raw:forecast,before});
      const choice=decodeChoice(forecast);
      const allowed=choice&&typeof choice.forecast==='string'&&['step','observe'].includes(choice.action);
      const receipt=allowed?{action:choice.action,ok:true,result:choice.action==='step'?this.#body.step():before}:{ok:false,reason:'invalid action'};
      const after=observe(this.#body);
      await this.#record({kind:'consequence',receipt,after});
      const reply=await this.#generate(JSON.stringify({message,forecast,receipt,after,instruction:'Describe the observed outcome; do not claim unobserved actions.'}));
      await this.#record({kind:'recall',reply});
      return {reply,receipt,after};
    }finally{this.#busy=false;}
  }
}
