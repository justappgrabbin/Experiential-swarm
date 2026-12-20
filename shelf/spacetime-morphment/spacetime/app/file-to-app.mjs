/**
 * Additive SOURCE -> FUNCTIONING WEB APP adapter for the existing Synthia substrate.
 * Uses Synthia's original format detector, primitive reducer and five-field compiler.
 * Does not invent a new state-space, tool brain, HTML template, or arbitrary-source translator.
 * Actual user's HTML/CSS/JS/assets are retained; compiled output inlines local dependencies.
 * An archive with no HTML receives an explicitly labeled asset-viewer (NOT a synthesized app).
 */
import {normalizeArtifact} from '../donors/primitive-bridge/artifact-normalizer.mjs';
import {PrimitiveReducer, unpackZipEntries} from '../donors/primitive-bridge/primitive-reducer.mjs';
import {FiveFieldCompiler} from '../donors/primitive-bridge/five-field-compiler.mjs';
const decoder=new TextDecoder(), encoder=new TextEncoder();
const MAX_ASSETS=256, MAX_INPUT_BYTES=24*1024*1024, MAX_EMBED_BYTES=18*1024*1024;
const MAX_PRIMITIVE_INSPECTION_BYTES=512*1024;
async function yieldToBrowser(){if(typeof requestAnimationFrame==='function')await new Promise(r=>requestAnimationFrame(()=>r()));else await new Promise(r=>setTimeout(r,0));}
const textTypes=/\.(?:html?|css|[cm]?js|jsx|ts|tsx|txt|md|csv|svg|json|xml|yaml|yml)$/i;
const safe=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const isExternal=x=>/^(?:[a-z][\w+.-]*:|\/\/|#|data:|blob:)/i.test(x);
function cleanPath(name){
 const parts=[];
 for(const piece of String(name).replace(/\\/g,'/').split('/')){
  if(!piece||piece==='.')continue;
  if(piece==='..'){if(!parts.length)throw Error('file path leaves source root');parts.pop();continue;}
  if(/[\u0000-\u001f]/.test(piece))throw Error('invalid source path');parts.push(piece);
 }
 if(!parts.length)throw Error('source file requires a name');return parts.join('/');
}
function resolve(from,href){
 const path=decodeURI(String(href).split(/[?#]/,1)[0]);
 if(path.startsWith('/'))return cleanPath(path.slice(1));
 return cleanPath([...from.split('/').slice(0,-1),path].join('/'));
}
function mime(name){const e=name.split('.').pop().toLowerCase();return ({png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml',wav:'audio/wav',mp3:'audio/mpeg',mp4:'video/mp4',webm:'video/webm',woff:'font/woff',woff2:'font/woff2',css:'text/css',js:'text/javascript'})[e]??'application/octet-stream';}
function b64(bytes){let s='';for(let i=0;i<bytes.length;i+=0x4000)s+=String.fromCharCode(...bytes.subarray(i,i+0x4000));return btoa(s);}
function uri(a){return `data:${mime(a.name)};base64,${b64(a.bytes)}`;}
const asText=a=>decoder.decode(a.bytes);
function keyId(path,bytes){let h=2166136261;for(const c of encoder.encode(path))h=Math.imul(h^c,16777619);for(const v of bytes)h=Math.imul(h^v,16777619);return 'src-'+(h>>>0).toString(16).padStart(8,'0');}
function scanRemote(html){return [...html.matchAll(/(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)["']/gi)].map(x=>x[1]);}
export class FileToAppAssembler {
 constructor({journal=null}={}){this.reducer=new PrimitiveReducer();this.compiler=new FiveFieldCompiler();this.journal=journal;}
 async assemble(inputs,{title=null}={}){
  if(!Array.isArray(inputs)||!inputs.length)throw Error('Add files or a ZIP first');
  const staged=[];const warnings=[];
  for(const item of inputs){
   await yieldToBrowser();
   const norm=await normalizeArtifact(item);
   if(norm.size>MAX_INPUT_BYTES)throw Error('File exceeds bounded intake limit: '+norm.name);
   if(norm.kind==='zip'){
    const unpacked=await unpackZipEntries(norm.bytes);warnings.push(...unpacked.warnings);
    for(const entry of unpacked.entries){
     if(entry.directory||!entry.bytes)continue;
     staged.push({name:entry.name,bytes:entry.bytes});
    }
   }else staged.push({name:norm.name,bytes:norm.bytes});
  }
  if(staged.length>MAX_ASSETS)throw Error('Too many files for bounded browser assembly');
  const assets=new Map();let total=0;
  for(const item of staged){
   const path=cleanPath(item.name);if(assets.has(path))throw Error('Duplicate source path: '+path);
   total+=item.bytes.length;if(total>MAX_INPUT_BYTES)throw Error('Source payload exceeds bounded browser intake');
   assets.set(path,{name:path,bytes:item.bytes});
  }
  let summaries=[];
  for(const a of assets.values()){
   await yieldToBrowser();
   // Keep assembly whole; bound the expensive primitive INSPECTION of each source.
   const inspectedBytes=a.bytes.length>MAX_PRIMITIVE_INSPECTION_BYTES ? a.bytes.subarray(0,MAX_PRIMITIVE_INSPECTION_BYTES) : a.bytes;
   if(inspectedBytes.length<a.bytes.length)warnings.push('Primitive inspection sampled first 512KiB (source retained complete): '+a.name);
   const norm=await normalizeArtifact({name:a.name,bytes:inspectedBytes}), reduction=await this.reducer.reduce(norm), mapping=this.compiler.compile(reduction);
   const summary={id:keyId(a.name,a.bytes),name:a.name,kind:norm.kind,bytes:a.bytes.length,
    primitiveCount:reduction.primitiveCount,inspectedBytes:inspectedBytes.length,dependencies:(reduction.root?.structure?.dependencies??[]).slice(0,30),
    fieldCounts:mapping.counts};
   summaries.push(summary);
   this.journal?.append('app-source-observed',summary);
  }
  const htmlFiles=[...assets.keys()].filter(x=>/\.html?$/i.test(x));
  const htmlFilesSorted=htmlFiles.sort((a,b)=>(/^(?:index|main)\.html?$/i.test(b)?1:0)-(/^(?:index|main)\.html?$/i.test(a)?1:0)||a.split('/').length-b.split('/').length||a.localeCompare(b));
  const entry=htmlFilesSorted[0]??null;
  let resultHtml,mode,links=[];
  if(entry){
   mode='existing-executable-web-app';
   let h=asText(assets.get(entry));
   const used=new Set([entry]);
   function findRelative(ref){
    if(isExternal(ref))return null;
    let path;try{path=resolve(entry,ref);}catch{warnings.push('Unsafe relative path: '+ref);return null;}
    return assets.get(path)??null;
   }
   function cssEmbed(css,parent){
    return css.replace(/url\(\s*(["']?)([^"')]+)\1\s*\)/gi,(whole,q,ref)=>{
     if(isExternal(ref))return whole;
     let path;try{path=resolve(parent,ref);}catch{return whole;}
     const a=assets.get(path);if(!a){warnings.push('Missing CSS asset: '+path);return whole;}
     used.add(path);return `url("${uri(a)}")`;
    });
   }
   h=h.replace(/<link\b([^>]*?)>/gi,(original,attrs)=>{
    if(!/\brel\s*=\s*["']stylesheet["']/i.test(attrs))return original;
    const match=attrs.match(/\bhref\s*=\s*["']([^"']+)["']/i);
    if(!match)return original;
    const a=findRelative(match[1]);if(!a){if(!isExternal(match[1]))warnings.push('Unresolved stylesheet: '+match[1]);return original;}
    used.add(a.name);return `<style data-synthia-origin="${safe(a.name)}">\n${cssEmbed(asText(a),a.name).replace(/<\/style/gi,'<\\/style')}\n</style>`;
   });
   h=h.replace(/<script\b([^>]*?)>\s*<\/script\s*>/gi,(original,attrs)=>{
    const match=attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);if(!match)return original;
    const a=findRelative(match[1]);if(!a){if(!isExternal(match[1]))warnings.push('Unresolved script: '+match[1]);return original;}
    used.add(a.name);
    const other=attrs.replace(/\bsrc\s*=\s*["'][^"']+["']/i,'');
    const js=asText(a);
    if(/\b(?:import\s+(?:[\s\S]*?from\s+)?|import\s*\()\s*["'][.\/]/.test(js))warnings.push('Bundled script imports other modules, which still require separate resolution: '+a.name);
    return `<script${other} data-synthia-origin="${safe(a.name)}">\n${js.replace(/<\/script/gi,'<\\/script')}\n</script>`;
   });
   h=h.replace(/\b(src|poster)\s*=\s*(["'])([^"']+)\2/gi,(original,attr,q,ref)=>{
    const a=findRelative(ref);
    if(!a)return original;
    if(textTypes.test(a.name)&&!/\.svg$/i.test(a.name))return original;
    used.add(a.name);return `${attr}=${q}${uri(a)}${q}`;
   });
   h=h.replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi,(whole,attrs,css)=>`<style${attrs}>${cssEmbed(css,entry)}</style>`);
   const leftover=[...assets.keys()].filter(a=>!used.has(a));
   if(leftover.length)warnings.push('Unlinked source files preserved in input, not embedded in HTML: '+leftover.slice(0,12).join(', '));
   links=scanRemote(h);if(links.length)warnings.push('External URLs detected; this output may not be fully offline: '+links.slice(0,5).join(', '));
   resultHtml=h;
  } else {
   mode='asset-library-not-app';
   // Do not counterfeit a finished app when no executable entrypoint was supplied.
   const images=[...assets.values()].filter(a=>/\.(?:jpe?g|png|gif|webp|svg)$/i.test(a.name));
   const docs=[...assets.values()].filter(a=>/\.(?:txt|md|csv)$/i.test(a.name));
   const items=[...assets.values()].map(a=>`<li><span>${safe(a.name)}</span><small>${Math.round(a.bytes.length/1024)} KB</small></li>`).join('');
   const photos=images.map(a=>`<figure><img loading="lazy" src="${uri(a)}" alt="${safe(a.name)}"/><figcaption>${safe(a.name)}</figcaption></figure>`).join('');
   const texts=docs.slice(0,12).map(a=>`<details><summary>${safe(a.name)}</summary><pre>${safe(asText(a).slice(0,50000))}</pre></details>`).join('');
   resultHtml=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safe(title??'Imported source library')}</title><style>:root{font:16px system-ui;color:#1a2435;background:#f7f8fc}body{max-width:1050px;margin:auto;padding:24px}header{padding:26px 0;border-bottom:1px solid #ddd}h1{margin:0}p{line-height:1.55}input{width:100%;padding:13px;border:1px solid #b6becc;border-radius:12px;margin:20px 0}ul{list-style:none;padding:0}li{display:flex;justify-content:space-between;padding:13px 6px;border-bottom:1px solid #ddd}small{color:#64718a}.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:15px}figure{margin:0;border:1px solid #ddd;border-radius:12px;overflow:hidden;background:white}img{width:100%;height:200px;object-fit:cover}figcaption{padding:10px;overflow-wrap:anywhere}details{margin:12px 0;border:1px solid #ddd;padding:12px;border-radius:10px}pre{white-space:pre-wrap;overflow-wrap:anywhere}</style></head><body><header><h1>${safe(title??'Imported source library')}</h1><p>This is an asset browser, <strong>not</strong> an automatically synthesized application. Supply an existing HTML entrypoint to assemble an executable web app.</p></header><input id="search" aria-label="Search imported files" placeholder="Find a source file…"><ul id="files">${items}</ul><div class="gallery">${photos}</div>${texts}<script>document.getElementById('search').oninput=e=>{for(const li of document.querySelectorAll('#files li'))li.hidden=!li.textContent.toLowerCase().includes(e.target.value.toLowerCase())}</script></body></html>`;
   warnings.push('No HTML entrypoint. Built a usable source/asset viewer only; no app behavior was fabricated.');
  }
  if(encoder.encode(resultHtml).length>MAX_EMBED_BYTES)throw Error('Compiled page exceeds 18MiB budget; split assets or use original folder output');
  this.journal?.append('app-assembly',{entry,mode,sourceIds:summaries.map(x=>x.id),warnings,writtenBytes:encoder.encode(resultHtml).length});
  return {mode,entry,html:resultHtml,title:title??entry??'Source library',sources:summaries,warnings,remoteReferences:links,bytes:encoder.encode(resultHtml).length};
 }
}
