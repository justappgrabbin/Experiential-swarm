import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import {LiveSwarm} from './swarm_live.mjs';
import {createVoiceSession} from './voice-session.mjs';
import {FileWorldJournal} from './world-journal.mjs';
import {launchResident} from './resident-launch.mjs';
import {pathToFileURL} from 'node:url';
export function embodiedWeb({generate,journal,body=new LiveSwarm()}) {
 const token=randomBytes(24).toString('hex'), session=createVoiceSession({generate,journal,body});
 const snapshot=()=>({tick:body.t,units:body.units.map(u=>({id:u.id,kind:u.kind,dimension:u.address.dimension,active:body.lastActivity.some(a=>a.id===u.id && a.ok),bonds:u.bonds.map(e=>({a:e.a,b:e.b}))}))});
 return createServer(async(req,res)=>{
 const send=(status,data,type='application/json')=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(type==='application/json'?JSON.stringify(data):data);};
 try{
 if(req.method==='GET'&&req.url==='/'){send(200,(await readFile(new URL('./embodied-body.html',import.meta.url),'utf8')).replace('TOKEN_PLACEHOLDER',token),'text/html; charset=utf-8');return;}
 if(req.headers['x-body-token']!==token){send(403,{error:'session token required'});return;}
 if(req.method==='GET'&&req.url==='/body'){send(200,snapshot());return;}
 if(req.method==='POST'&&req.url==='/turn'){let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>8192){send(413,{error:'message too large'});return;}}const {message}=JSON.parse(raw);if(typeof message!=='string'||!message.trim()){send(400,{error:'message required'});return;}const result=await session.ask(message);send(200,{...result,body:snapshot()});return;}
 send(404,{error:'not found'});
 }catch(e){send(500,{error:e.message});}
 });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const runtime=await launchResident({model:process.argv[2],binary:process.env.LLAMA_SERVER||'llama-server'});const server=embodiedWeb({generate:runtime.generate,journal:new FileWorldJournal('embodied-web.jsonl')});server.listen(8765,'127.0.0.1',()=>console.log('http://127.0.0.1:8765'));for(const sig of ['SIGINT','SIGTERM'])process.once(sig,async()=>{server.close();await runtime.stop();process.exit(0);});}
