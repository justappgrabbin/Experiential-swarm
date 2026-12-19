"""Bundle unchanged browser modules into one portable HTML using a generated import map.
No network dependencies. The executable module sources are embedded as base64.
"""
from pathlib import Path
import re, json, base64, posixpath
root=Path(__file__).parent
aliases={'acorn':'node_modules/acorn/dist/acorn.mjs','acorn-walk':'node_modules/acorn-walk/dist/walk.mjs'}
modules={}
# Only static declarations at start of lines, not examples inside source strings.
pattern=re.compile(r'^(\s*import\s+(?:(?:[^\n;]*?)\s+from\s+)?)([\"\'])([^\"\'\n]+)\2', re.M)
def visit(name):
 if name in modules:return
 p=root/name
 data=p.read_text();modules[name]=None
 if p.suffix=='.json':
  modules[name]={'type':'application/json','data':base64.b64encode(data.encode()).decode()};return
 def rewrite(m):
  spec=m[3];target=aliases.get(spec) or posixpath.normpath(posixpath.join(posixpath.dirname(name),spec))
  if not (root/target).is_file():raise ValueError(f'{name}: unresolved {spec}')
  visit(target)
  return m[1]+m[2]+'synthia/'+target+m[2]
 data=pattern.sub(rewrite,data)
 modules[name]={'type':'text/javascript','data':base64.b64encode(data.encode()).decode()}
visit('organism-ui.mjs')
js='const source='+json.dumps(modules,separators=(',',':'))+';const imports={};for(const [name,entry] of Object.entries(source)){const bytes=Uint8Array.from(atob(entry.data),c=>c.charCodeAt(0));imports["synthia/"+name]=URL.createObjectURL(new Blob([bytes],{type:entry.type}));}const map=document.createElement("script");map.type="importmap";map.textContent=JSON.stringify({imports});document.head.append(map);import("synthia/organism-ui.mjs").catch(e=>{document.getElementById("error").textContent="Startup failed: "+e.message;document.getElementById("live").textContent="STARTUP FAILED";console.error(e);});'
atlas=''.join(f'<img alt="Original organism reference {p.stem}" src="data:image/png;base64,{base64.b64encode(p.read_bytes()).decode()}">' for p in sorted((root/'art-references').glob('*.png')))
html=(root/'organism-ui.html').read_text().replace('/*BUNDLE_PLACEHOLDER*/',js).replace('ATLAS_PLACEHOLDER',atlas)
(root/'Synthia-Living-Organism.html').write_text(html)
print(f'{len(modules)} embedded original + integration modules; {len(html.encode())} bytes')
