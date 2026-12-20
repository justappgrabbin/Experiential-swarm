// Local llama-server transport: retain model in RAM between body turns.
export function residentVoice({port=8080,timeout=180000}={}) {
 if(!Number.isInteger(port)||port<1||port>65535) throw Error('invalid local port');
 const base=`http://127.0.0.1:${port}`;
 return async prompt=>{
  const response=await fetch(`${base}/v1/chat/completions`,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(timeout),body:JSON.stringify({messages:[{role:'user',content:prompt}],max_tokens:128,temperature:0.2,stream:false})});
  if(!response.ok)throw Error(`local inference HTTP ${response.status}`);
  const data=await response.json();const content=data.choices?.[0]?.message?.content;
  if(typeof content!=='string'||!content.trim())throw Error('empty local generation');
  return content.trim();
 };
}
