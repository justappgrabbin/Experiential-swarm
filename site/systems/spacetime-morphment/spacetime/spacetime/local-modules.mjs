// Conservative local ESM compilation for the existing copied-app assembler.
// Preserves module source; only static local import/export syntax is transformed.
// Unsupported or cyclic module graphs are explicitly left as multi-file applications.
import {parse} from '../scripts/acorn.mjs';
const decoder=new TextDecoder();
const resolve=(from,ref)=>{
 if(!ref.startsWith('./')&&!ref.startsWith('../'))throw Error('non-relative dependency '+ref);
 const path=from.split('/').slice(0,-1);for(const part of ref.split('/')){if(part==='.'||!part)continue;if(part==='..'){if(!path.length)throw Error('module escapes source root');path.pop();}else path.push(part);}
 return path.join('/');
};
function rejectUnsupported(ast){
 const visit=n=>{
  if(!n||typeof n!=='object')return;
  if(['ImportExpression','MetaProperty'].includes(n.type))throw Error('dynamic imports or import.meta require a normal module host');
  for(const [k,v] of Object.entries(n))if(k!=='start'&&k!=='end'){if(Array.isArray(v))v.forEach(visit);else if(v&&typeof v==='object')visit(v);}
 };visit(ast);
}
export function compileLocalModules(html,sourceFiles){
 const entry=Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)).filter(m=>/\btype\s*=\s*["']module["']/i.test(m[1])&&/data-synthia-origin\s*=\s*["']([^"']+)["']/.test(m[1]));
 if(entry.length!==1)return {ok:false,reason:'Single local module entry required for standalone compilation.'};
 const m=entry[0],entryPath=m[1].match(/data-synthia-origin\s*=\s*["']([^"']+)["']/)[1],files=new Map(sourceFiles.map(f=>[f.name,decoder.decode(f.bytes)])),modules=new Map(),visiting=new Set();
 const walk=id=>{
  if(visiting.has(id))throw Error('cyclic module graph; keep the source tree');
  if(modules.has(id))return;
  const src=files.get(id);if(src===undefined)throw Error('missing local module '+id);
  visiting.add(id);const ast=parse(src,{sourceType:'module',ecmaVersion:'latest'}),edits=[],exports=[],needed=[];
  rejectUnsupported(ast);
  for(const n of ast.body){
   if(n.type==='ImportDeclaration'){
    if(n.attributes?.length)throw Error('import attributes need a normal host');
    const dep=resolve(id,n.source.value);walk(dep);const specifiers=n.specifiers;
    for(const s of specifiers)if(s.type!=='ImportNamespaceSpecifier'){
     const exported=s.type==='ImportDefaultSpecifier'?'default':s.imported.name??s.imported.value;
     if(!modules.get(dep).exports.includes(exported))throw Error('missing export '+exported+' in '+dep);
    }
    let code='';if(!specifiers.length)code='__load('+JSON.stringify(dep)+');';
    for(const s of specifiers){const ref='__load('+JSON.stringify(dep)+')';code+='const '+s.local.name+'='+ref+(s.type==='ImportNamespaceSpecifier'?'':'['+JSON.stringify(s.type==='ImportDefaultSpecifier'?'default':s.imported.name??s.imported.value)+']')+';\n';}
    edits.push([n.start,n.end,code]);needed.push(dep);
   }else if(n.type==='ExportNamedDeclaration'){
    if(n.source||!n.declaration)throw Error('re-exports/live export lists need a normal module host');
    const d=n.declaration;
    if(d.type==='VariableDeclaration'&&(d.kind!=='const'||d.declarations.some(x=>x.id.type!=='Identifier')))throw Error('mutable or destructured exports need a normal module host');
    const names=d.type==='VariableDeclaration'?d.declarations.map(x=>x.id.name):d.id?[d.id.name]:[];
    if(!names.length)throw Error('unsupported export declaration');
    for(const name of names)exports.push({name,local:name});edits.push([n.start,d.start,'']);
   }else if(n.type==='ExportDefaultDeclaration'){
    const d=n.declaration;if(!['FunctionDeclaration','ClassDeclaration'].includes(d.type)||!d.id)throw Error('complex default export needs a normal module host');
    exports.push({name:'default',local:d.id.name});edits.push([n.start,d.start,'']);
   }else if(n.type==='ExportAllDeclaration')throw Error('export * needs a normal module host');
  }
  // To preserve static ESM semantics, imports execute before the module body, even if source put them later.
  let prefix='';
  for(const n of ast.body.filter(n=>n.type==='ImportDeclaration')){
   const e=edits.find(e=>e[0]===n.start);prefix+=e[2];e[2]='';
  }
  let body=src;for(const [a,b,v] of edits.sort((x,y)=>y[0]-x[0]))body=body.slice(0,a)+v+body.slice(b);
  body=prefix+body+'\n'+exports.map(e=>'__exports['+JSON.stringify(e.name)+']='+e.local+';').join('\n');
  modules.set(id,{body,exports:exports.map(e=>e.name),needed});visiting.delete(id);
 };
 try{
  walk(entryPath);let code='const __modules=Object.create(null),__cache=Object.create(null);\n';
  for(const [id,o] of modules)code+='__modules['+JSON.stringify(id)+']=function(__load,__exports){\n'+o.body+'\n};\n';
  code+='function __load(id){if(__cache[id])return __cache[id];const out=Object.create(null);__cache[id]=out;(0,__modules[id])(__load,out);return out;}\n__load('+JSON.stringify(entryPath)+');';
  // Module top-level awaits are rejected here by the ordinary-function syntax check.
  parse(code,{sourceType:'module',ecmaVersion:'latest'});
  code=code.replace(/<\/script/gi,'<\\/script');
  const out=html.slice(0,m.index)+'<script'+m[1]+'>\n'+code+'\n</script>'+html.slice(m.index+m[0].length);
  return {ok:true,html:out,modules:[...modules.keys()]};
 }catch(e){return {ok:false,reason:e.message};}
}
