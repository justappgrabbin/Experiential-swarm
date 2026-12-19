from pathlib import Path
import re,json,posixpath,base64
html=Path('living.html').read_text()
src=html.split('<script type="module">')[1].split('</script>')[0]
files={}
resources={}
for path in Path('.').rglob('*'):
 if not path.is_file() or any(x in path.parts for x in ('node_modules','evidence','tests','research-only','pdfjs','tesseract','research','external_sources')):continue
 if path.name in ('integration.mjs','pocket-integration.mjs'):continue
 if path.suffix in ['.js','.mjs','.json','.txt'] and not path.name.startswith('test'):
  if path.suffix=='.json' or path.suffix=='.txt':resources[str(path)]=path.read_text()
  else:files[str(path)]=path.read_text()
files['entry.js']=src.replace('import("./" + f)','import("hx/" + f)')
files['lexicon.js']=files['lexicon.js'].replace('import LEX from "./lexicon.json" with { type: "json" };','const LEX='+resources['lexicon.json']+';')
def rewrite(name,src):
 def sub(m):
  path=posixpath.normpath(posixpath.join(posixpath.dirname(name),m[2]))
  if path not in files:return m[0]
  return m[1]+'hx/'+path+m[3]
 src=re.sub(r"""((?:from\s*|import\s*\(?\s*)["'])(\.\.?/[^"'\n]+)(["'])""",sub,src)
 return src.replace('import.meta.url','new URL('+json.dumps(name)+',location.href).href')
mods={'hx/'+k:rewrite(k,v) for k,v in files.items()}
pre="""<script>
(()=>{const resources=DATA,base=new URL('.',location.href),original=window.fetch.bind(window)
window.fetch=(url,...rest)=>{
 const p=new URL(url.url||url,location.href).href
 if(p.startsWith(base.href)){
  const k=p.slice(base.href.length)
  if(Object.hasOwn(resources,k))return Promise.resolve(new Response(resources[k]))
 }
 return original(url,...rest)
}
})()</script>""".replace('DATA',json.dumps(resources,ensure_ascii=False).replace('<',r'\u003c'))
imports={k:'data:text/javascript;base64,'+base64.b64encode(v.encode()).decode() for k,v in mods.items()}
for k in ('node:fs','node:path','node:child_process'):imports[k]=imports['hx/node_shim.js']

pre+='<script type="importmap">'+json.dumps({'imports':imports})+'</script>'
html=html.replace(src,'import "hx/entry.js"')
html=re.sub('<script type="importmap">.*?</script>',lambda m:pre,html,count=1)
Path('../HexaSwarm.html').write_text(html)
# Pocket loads only the transitive dependencies of its own entry point.
small={}
def take(k):
 if k in small:return
 code=mods[k]
 if k=='hx/pocket-ui.js':code=code.replace('DEMO_LONGITUDES',json.dumps(json.loads(resources['check_chart.json'])['lons']))
 small[k]='data:text/javascript;base64,'+base64.b64encode(code.encode()).decode()
 for dep in re.findall(r"""['"](hx/[^'"]+)['"]""",code):take(dep)
take('hx/pocket-ui.js')
Path('../HexaSwarm-Pocket.html').write_text(Path('pocket.html').read_text().replace('IMPORTS',json.dumps({'imports':small})))
# MRNN PureMemorySubstrate contract. No examples or private profile data baked in.
Path('../HexaSwarm-Operator.js').write_text("""const runtimeOperator = (() => {
 let view
 function destroy(){ if(view){view.remove();view=null} }
 function init(target,context){
  destroy()
  view=document.createElement('iframe')
  view.title='HexaSwarm Pocket'
  view.setAttribute('sandbox','allow-scripts allow-downloads allow-modals')
  view.style.cssText='width:100%;height:min(76vh,750px);border:0;border-radius:20px'
  view.srcdoc="""+json.dumps(Path('../HexaSwarm-Pocket.html').read_text())+"""
  target.appendChild(view)
 }
 return {init,destroy}
})()
""")
small={}
take('hx/nursery.js')
Path('../HexaSwarm-First-Encounters.html').write_text("""<!doctype html><html lang="en"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>HexaSwarm · First encounters</title><style>body{margin:0;background:#101923}</style><main></main><script type=importmap>"""+json.dumps({'imports':small})+"""</script><script type=module>import {nursery} from 'hx/nursery.js';nursery(document.querySelector('main'))</script></html>""")
