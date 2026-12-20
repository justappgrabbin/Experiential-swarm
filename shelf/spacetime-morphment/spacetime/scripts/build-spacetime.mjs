// Build-only ESM packaging with Acorn from user's shared-skills archive.
import {readFileSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {parse} from './acorn.mjs';
const root=path.resolve(import.meta.dirname,'..'),entry='spacetime/core.mjs',mods=new Map();
const names=p=>p.type==='Identifier'?[p.name]:p.type==='ArrayPattern'?p.elements.flatMap(x=>x?names(x):[]):p.type==='ObjectPattern'?p.properties.flatMap(x=>names(x.value??x.argument)):p.type==='RestElement'?names(p.argument):p.type==='AssignmentPattern'?names(p.left):[];
function load(id){
 if(mods.has(id))return;
 const src=readFileSync(path.join(root,id),'utf8'),ast=parse(src,{ecmaVersion:'latest',sourceType:'module'}),edits=[],exports=[];
 mods.set(id,'');
 const dep=s=>{if(!s.startsWith('.'))throw Error('external module '+s);const next=path.posix.normalize(path.posix.join(path.posix.dirname(id),s));if(next.startsWith('..'))throw Error('path escape');load(next);return 'require('+JSON.stringify(s)+')';};
 for(const node of ast.body){
  if(node.type==='ImportDeclaration'){
   const req=dep(node.source.value),lines=[];
   for(const sp of node.specifiers){
    if(sp.type==='ImportNamespaceSpecifier')lines.push('const '+sp.local.name+'='+req+';');
    else lines.push('const '+sp.local.name+'='+req+'['+JSON.stringify(sp.type==='ImportDefaultSpecifier'?'default':(sp.imported.name??sp.imported.value))+'];');
   }
   edits.push([node.start,node.end,lines.length?lines.join('\n'):req+';']);
  }else if(node.type==='ExportNamedDeclaration'){
   if(node.declaration){
    const d=node.declaration,nn=d.type==='VariableDeclaration'?d.declarations.flatMap(x=>names(x.id)):[d.id.name];
    edits.push([node.start,d.start,'']);for(const n of nn)exports.push('exports['+JSON.stringify(n)+']='+n+';');
   }else{
    const req=node.source?dep(node.source.value):null;
    for(const sp of node.specifiers){exports.push('exports['+JSON.stringify(sp.exported.name??sp.exported.value)+']='+ (req?req+'['+JSON.stringify(sp.local.name??sp.local.value)+']':sp.local.name)+';');}
    edits.push([node.start,node.end,'']);
   }
  }else if(node.type==='ExportDefaultDeclaration'){
   const d=node.declaration;if(d.id&&['ClassDeclaration','FunctionDeclaration'].includes(d.type)){edits.push([node.start,d.start,'']);exports.push('exports.default='+d.id.name+';');}
   else edits.push([node.start,d.start,'exports.default=']);
  }else if(node.type==='ExportAllDeclaration'){
   const req=dep(node.source.value);exports.push('Object.assign(exports,'+req+');');edits.push([node.start,node.end,'']);
  }
 }
 let out=src;for(const [a,b,v] of edits.sort((a,b)=>b[0]-a[0]))out=out.slice(0,a)+v+out.slice(b);
 mods.set(id,out+'\n'+exports.join('\n'));
}
load(entry);
let result='(function(root){"use strict";const modules=Object.create(null),cache=Object.create(null);\n';
for(const [id,src] of mods)result+='modules['+JSON.stringify(id)+']=function(require,module,exports){\n'+src+'\n};\n';
result+='function resolve(id,request){const p=(id.slice(0,id.lastIndexOf("/")+1)+request).split("/"),s=[];for(const k of p){if(!k||k===".")continue;if(k==="..")s.pop();else s.push(k);}return s.join("/");}\nfunction load(id){if(cache[id])return cache[id].exports;const m={exports:{}};cache[id]=m;if(!modules[id])throw Error("Missing "+id);modules[id](r=>load(resolve(id,r)),m,m.exports);return m.exports;}root.SemanticSpacetimeCore=load('+JSON.stringify(entry)+');})(globalThis);';
writeFileSync(path.join(root,'spacetime/bundle.js'),result);
const pdfMain=readFileSync(path.join(root,'spacetime/pdf/pdf.min.mjs')).toString('base64');
const pdfWorker=readFileSync(path.join(root,'spacetime/pdf/pdf.worker.min.mjs')).toString('base64');
const pdfExtract=readFileSync(path.join(root,'spacetime/pdf-intake.mjs'),'utf8').replace('export async function','async function');
const pdfLoader=pdfExtract+`
globalThis.extractLocalPDF=async file=>{
 const makeURL=id=>{const raw=atob(document.getElementById(id).textContent.trim()),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return URL.createObjectURL(new Blob([bytes],{type:'text/javascript'}));};
 const main=makeURL('pdf-main'),worker=makeURL('pdf-worker');try{const pdfjs=await import(main);pdfjs.GlobalWorkerOptions.workerSrc=worker;return await extractPDF(pdfjs,new Uint8Array(await file.arrayBuffer()));}finally{URL.revokeObjectURL(main);URL.revokeObjectURL(worker);}
};`;
const html=readFileSync(path.join(root,'spacetime/app.template.html'),'utf8').replace('/*__SEMANTIC_BUNDLE__*/',()=>result.replace(/<\/script/gi,'<\\/script')).replace('/*__VISUAL_RUNTIME__*/',()=>readFileSync(path.join(root,'spacetime/visual-runtime.js'),'utf8')).replace('<!--__PDF_ASSETS__-->',()=>'<script type="text/plain" id="pdf-main">'+pdfMain+'</script><script type="text/plain" id="pdf-worker">'+pdfWorker+'</script><script type="module">'+pdfLoader+'</script>');
writeFileSync(path.join(root,'Synthia-Semantic-Spacetime.html'),html);
console.log('Built '+mods.size+' exact source modules, '+Buffer.byteLength(result)+' JS bytes');
