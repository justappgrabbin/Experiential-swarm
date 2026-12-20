/* Offline one-file CommonJS-to-browser pack of existing .mjs source for local file://.
 * Build-only transform with installed TypeScript compiler; no runtime dependencies.
 * This is a packaging step, not a new execution or state-space engine.
 */
const fs=require('fs'), path=require('path');
let ts;try{ts=require('typescript');}catch(e){const cp=require('child_process');const globalRoot=cp.execFileSync('npm',['root','-g'],{encoding:'utf8'}).trim();try{ts=require(path.join(globalRoot,'typescript'));}catch{throw new Error('Rebuilding browser bundle requires TypeScript as a build tool; runtime has no dependencies.');}}
const ROOT=path.resolve(__dirname,'..'),entry='substrate/living-substrate.mjs';
const modules=new Map();
function load(id){
 if(modules.has(id))return;
 const full=path.resolve(ROOT,id);
 if(!full.startsWith(ROOT+path.sep))throw new Error('Unsafe import path');
 const src=fs.readFileSync(full,'utf8');
 const ast=ts.createSourceFile(id,src,ts.ScriptTarget.ES2022,true,ts.ScriptKind.JS);
 const imports=ast.statements.filter(n=>(ts.isImportDeclaration(n)||ts.isExportDeclaration(n))&&n.moduleSpecifier).map(n=>n.moduleSpecifier.text);
 modules.set(id,{src});
 for(const dep of imports){
  if(!dep.startsWith('.'))throw new Error(`External import in ${id}: ${dep}`);
  const next=path.posix.normalize(path.posix.join(path.posix.dirname(id),dep));
  load(next);
 }
}
load(entry);
let out='/* SWARM-OS browser bundle: source-owned modules, no network, no backend, no workers. */\n(function(root){"use strict";\nconst modules=Object.create(null),cache=Object.create(null);\n';
for(const [id,{src}] of modules){
 const code=ts.transpileModule(src,{fileName:id.replace(/\.mjs$/,'.ts'),compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,removeComments:false}}).outputText;
 out+=`modules[${JSON.stringify(id)}]=function(require,module,exports){\n${code}\n};\n`;
}
out+=`function resolve(id,request){if(!request.startsWith('.'))throw Error('No external imports: '+request);const parts=(id.slice(0,id.lastIndexOf('/')+1)+request).split('/'),stack=[];for(const p of parts){if(!p||p==='.')continue;if(p==='..')stack.pop();else stack.push(p);}return stack.join('/');}\n`;
out+=`function load(id){if(cache[id])return cache[id].exports;if(!modules[id])throw Error('Missing source module: '+id);const mod={exports:{}};cache[id]=mod;modules[id](request=>load(resolve(id,request)),mod,mod.exports);return mod.exports;}\n`;
out+=`root.SynthiaLivingSubstrate=load(${JSON.stringify(entry)});\n})(globalThis);\n`;
fs.writeFileSync(path.join(ROOT,'browser','substrate-bundle.js'),out);
console.log('Bundled',modules.size,'existing JavaScript modules,',Buffer.byteLength(out),'bytes');
