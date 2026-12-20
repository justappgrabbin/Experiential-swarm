import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {residentVoice} from './resident-inference.mjs';
import {createVoiceSession} from './voice-session.mjs';
test('resident loopback transport carries real body consequences across two turns (fixture HTTP server)',async()=>{
 const prompts=[];let fail=false;
 const server=createServer(async(req,res)=>{let raw='';for await(const chunk of req)raw+=chunk;const p=JSON.parse(JSON.parse(raw).messages[0].content);prompts.push(p);if(fail){res.writeHead(503);res.end();return;}res.setHeader('Content-Type','application/json');res.end(JSON.stringify({choices:[{message:{content:p.before?JSON.stringify({forecast:'advance',action:'step'}):'fixture'}}]}));});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const records=[];const session=createVoiceSession({generate:residentVoice({port:server.address().port}),journal:{append:e=>records.push(e)}});assert.equal((await session.ask('move')).after.tick,1);assert.equal((await session.ask('again')).after.tick,2);assert.equal(prompts[1].after.tick,1);assert.equal(prompts[2].before.tick,1);fail=true;await assert.rejects(session.ask('fail'),/503/);assert.equal(records.length,6);}finally{await new Promise(r=>server.close(r));}
});
