import {FileToAppAssembler} from '../app/file-to-app.mjs';
import {normalizeArtifact} from '../donors/primitive-bridge/artifact-normalizer.mjs';
import {unpackZipEntries} from '../donors/primitive-bridge/primitive-reducer.mjs';
import {experiment,runCircuit,cloneModule} from '../donors/previous-swarm/lifecycle.js';
import {parse} from '../scripts/acorn.mjs';
const enc=new TextEncoder(),dec=new TextDecoder();
const clean=s=>{const parts=[];for(const p of String(s).replace(/\\/g,'/').split('/')){if(!p||p==='.')continue;if(p==='..'){if(!parts.length)throw Error('path escapes project');parts.pop();}else parts.push(p);}if(!parts.length)throw Error('file path empty');return parts.join('/');};
const pathFor=(from,to)=>clean((to.startsWith('/')?'':from.slice(0,from.lastIndexOf('/')+1))+to.split(/[?#]/)[0]);
const local=s=>!(/^(?:[a-z][\w+.-]*:|\/\/|#)/i.test(s));
const text=f=>dec.decode(f.bytes);
const check=(name,passed,detail='')=>({name,passed:Boolean(passed),detail});
async function unpack(inputs){
 const files=new Map();
 for(const input of inputs){const a=await normalizeArtifact(input);const expanded=a.kind==='zip'?(await unpackZipEntries(a.bytes)).entries.filter(x=>!x.directory&&x.bytes):[{name:a.name,bytes:a.bytes}];
  for(const f of expanded){const name=clean(f.name);if(files.has(name))throw Error('duplicate source path '+name);files.set(name,{name,bytes:new Uint8Array(f.bytes)});}
 }return files;
}
function requirements(f){const r=f??{};if(!Array.isArray(r.requiredIds??[])||!Array.isArray(r.requiredText??[])||!Array.isArray(r.truthTables??[]))throw Error('invalid requirements manifest');return {requiredIds:r.requiredIds??[],requiredText:r.requiredText??[],truthTables:r.truthTables??[]};}
function generateMissing(table,library){
 const {name,path,arity,cases}=table;
 if(typeof name!=='string'||!(/^[a-zA-Z_$][\w$]*$/).test(name)||!Number.isInteger(arity)||arity<1||arity>3||!Array.isArray(cases)||cases.length!==2**arity||cases.some(c=>!Array.isArray(c.args)||c.args.length!==arity||!c.args.every(x=>x===0||x===1)||![0,1].includes(c.out))||new Set(cases.map(c=>c.args.join(''))).size!==2**arity)throw Error('complete independent Boolean truth table required');
 const spec={name,arity,cases},sig=arity+':'+cases.map(c=>c.args.join('')+'>'+c.out).sort().join(',');
 const remembered=library.find(x=>x.signature===sig);
 const candidates=remembered?[{method:'retained arrangement',solution:remembered.solution}]:[];
 for(let budget=1;budget<=4&&!candidates.some(c=>c.solution.gates);budget++){
  const solution=experiment(spec,budget);candidates.push({method:'NAND search '+budget,solution});if(solution.gates)break;
 }
 const tested=candidates.map(c=>({method:c.method,tried:c.solution.tried,passed:c.solution.gates!==null&&cases.every(v=>(c.solution.wire!==undefined?v.args[c.solution.wire]:runCircuit(c.solution.gates,v.args))===v.out),solution:c.solution}));
 const best=tested.find(x=>x.passed);
 if(!best)return {name,path:clean(path),passed:false,candidates:tested};
 const code=cloneModule(name,arity,best.solution);parse(code,{ecmaVersion:'latest',sourceType:'module'});
 return {name,path:clean(path),passed:true,signature:sig,solution:best.solution,code,candidates:tested};
}
function inspectHTML(a,req){
 const h=a.html,checks=[check('Existing executable entrypoint',a.mode==='existing-executable-web-app',a.entry??'No HTML entrypoint')];
 const scripts=[...h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
 for(const [i,m] of scripts.entries()){
  const type=m[1].match(/\btype\s*=\s*["']([^"']+)["']/i)?.[1]??'';
  if(type&&!['module','text/javascript','application/javascript'].includes(type))continue;
  if(/\bsrc\s*=/i.test(m[1])){checks.push(check('Script '+(i+1)+' local inline',false,'External or unresolved script'));continue;}
  try{parse(m[2],{ecmaVersion:'latest',sourceType:type==='module'?'module':'script'});checks.push(check('Script '+(i+1)+' syntax',true));}catch(e){checks.push(check('Script '+(i+1)+' syntax',false,e.message));}
 }
 for(const id of req.requiredIds){if(typeof id!=='string')throw Error('requiredIds must contain strings');const ids=[...h.matchAll(/\bid\s*=\s*(["'])(.*?)\1/g)].map(m=>m[2]);checks.push(check('Element #'+id,ids.includes(id)));}
 for(const s of req.requiredText){if(typeof s!=='string')throw Error('requiredText must contain strings');checks.push(check('Required text: '+s,h.includes(s)));}
 const gaps=a.warnings.filter(w=>/unresolved|missing CSS|imports other modules|external URLs|unsafe relative/i.test(w));
 checks.push(check('Local dependency closure',!gaps.length,gaps.join('; ')));
 return checks;
}
function repairPaths(files){
 let changes=[];
 const entries=[...files.values()];
 for(const f of entries.filter(f=>/\.html?$/i.test(f.name))){
  const next=text(f).replace(/\b(src|href|poster)\s*=\s*(["'])([^"']+)\2/gi,(all,attr,q,ref)=>{
   if(!local(ref))return all;let wanted;try{wanted=pathFor(f.name,ref);}catch{return all;}
   if(files.has(wanted))return all;
   // Only unique exact basename: no heuristic substitution when ambiguous.
   const name=wanted.split('/').at(-1),matches=entries.filter(x=>x.name.split('/').at(-1)===name);
   if(matches.length!==1)return all;
   const match=matches[0];const suffix=ref.match(/[?#].*$/)?.[0]??'';
   const from=f.name.split('/').slice(0,-1),to=match.name.split('/');while(from.length&&to.length&&from[0]===to[0]){from.shift();to.shift();}
   const repaired='../'.repeat(from.length)+to.join('/')+suffix;
   changes.push({file:f.name,from:ref,to:repaired,reason:'unique existing basename'});return attr+'='+q+repaired+q;
  });
  if(next!==text(f))files.set(f.name,{name:f.name,bytes:enc.encode(next)});
 }return changes;
}
export class ProjectEvolution {
 constructor({journal=null}={}){this.journal=journal;this.assembler=new FileToAppAssembler({journal});}
 learn(){return this.journal?.entries.filter(x=>x.type==='project-capability').map(x=>x.payload)??[];}
 emit(type,payload){this.journal?.append('project-'+type,payload);}
 async run(inputs,manifest={},options={}){
  const req=requirements(manifest),original=await unpack(inputs);
  const working=new Map([...original].map(([k,f])=>[k,{name:k,bytes:new Uint8Array(f.bytes)}]));
  const rounds=[],capabilities=[],library=this.learn();
  const initial=await this.assembler.assemble([...working.values()],options),firstChecks=inspectHTML(initial,req);
  rounds.push({iteration:0,changes:[],checks:firstChecks});
  for(const table of req.truthTables){
   const path=clean(table.path);
   if(working.has(path)){capabilities.push({name:table.name,path,passed:false,reason:'Existing module preserved; no arbitrary execution in app host'});continue;}
   const found=generateMissing(table,library);capabilities.push(found);
   this.emit('experiment',{name:found.name,path:found.path,passed:found.passed,candidates:found.candidates});
   if(found.passed){working.set(path,{name:path,bytes:enc.encode(found.code)});const learned={signature:found.signature,solution:found.solution};this.emit('capability',learned);library.push(learned);}
  }
  const changes=repairPaths(working);
  const assembled=await this.assembler.assemble([...working.values()],options),checks=inspectHTML(assembled,req);
  checks.push(...capabilities.map(x=>check('Truth table '+x.name,x.passed,x.reason??'exhaustive independent expected outputs')));
  rounds.push({iteration:1,changes:[...changes,...capabilities.filter(x=>x.passed).map(x=>({file:x.path,reason:'synthesized by original NAND tool-growth engine'}))],checks});
  const sourceFiles=[...working.values()].map(f=>({name:f.name,bytes:f.bytes}));
  // Structural evidence is not device runtime verification. Never mark whole app complete.
  const status=checks.every(c=>c.passed)?'static-and-declared-tests-passed':'needs-more-evidence';
  const receipt={status,entry:assembled.entry,rounds,capabilities,originals:[...original.values()].map(f=>({name:f.name,bytes:f.bytes.length})),outputFiles:sourceFiles.map(x=>x.name),runtime:'not executed; open isolated export and validate behavior',warnings:assembled.warnings};
  this.emit('result',receipt);
  return {...receipt,html:assembled.html,sourceFiles};
 }
}
