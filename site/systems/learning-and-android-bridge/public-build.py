from pathlib import Path
import json,subprocess,sys
here=Path(__file__).resolve().parent
src=here/'spacetime'
target=here/'android-bridge'
if not (src/'spacetime/bundle.js').exists():
 subprocess.run(['node','scripts/build-spacetime.mjs'],cwd=src,check=True)
engine=(src/'spacetime/bundle.js').read_text()
marker="this.emit('source',row);"
assert engine.count(marker)==1
engine=engine.replace(marker,marker+'''if(this.school&&['research','text'].includes(kind)){
 this.readQueue=(this.readQueue||Promise.resolve()).then(()=>this.school.learn(row,text)).catch(e=>{this.readFailure=e.message});
}''')
key='root.SemanticSpacetimeCore=load("spacetime/core.mjs");'
assert engine.count(key)==1
engine=engine.replace(key,'modules["school.mjs"]=function(require,module,exports){'+(here/'learning/school.js').read_text()+'};'+key+'root.SemanticSpacetimeCore.createSchool=load("school.mjs").createSchool;')
# No Library documents in the public demo. Use an explicit local corpus when supplied.
def name(i):
 return 'sample'+chr(97+i//26)+chr(97+i%26)
corpus=dict(gates=[[name(i)]*8 for i in range(64)],samples=[f'{name(i//6)} follows local patterns across different observations' for i in range(384)],pages=[0]*384)
if len(sys.argv)>1:
 corpus=json.loads(Path(sys.argv[1]).read_text())
engine=engine.replace('<script',r'\x3cscript').replace('</script',r'\x3c/script')
if len(sys.argv)==1:
 engine=engine.replace('Line Companion PDF ','Synthetic fixture ')
(target/'engine.js').write_text(engine+'\nconst corpus='+json.dumps(corpus).replace('<',r'\u003c')+';\n')
(target.parent/'app/src/main/assets').mkdir(exist_ok=True,parents=True)
subprocess.run([sys.executable,'build.py'],cwd=target,check=True)
