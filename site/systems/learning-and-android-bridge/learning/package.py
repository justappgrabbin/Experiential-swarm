from pathlib import Path
def read(f):return Path(f).read_text()
s=read('Morphment-Chain13.html')
def swap(a,b):
 global s
 assert s.count(a)==1,(a,s.count(a))
 s=s.replace(a,b)
swap('root.SemanticSpacetimeCore=load("spacetime/core.mjs");','modules["school.mjs"]=function(require,module,exports){'+read('school.js')+'};root.SemanticSpacetimeCore=load("spacetime/core.mjs");root.SemanticSpacetimeCore.createSchool=load("school.mjs").createSchool;')
swap('<main>','<main>'+read('school-panel.html'))
swap('window.addressLab={find','window.addressLab={corpus:db,find')
swap("await load();","globalThis.initialSwarm=load();await globalThis.initialSwarm;")
swap("async function intake(){","async function intake(){await globalThis.workshopReady;")
swap("this.emit('source',row);","""this.emit('source',row);
  if(this.school&&['research','text'].includes(kind)){
    this.readQueue=(this.readQueue||Promise.resolve()).then(()=>this.school.learn(row,text)).catch(e=>{this.readFailure=e.message});
  }""")
swap(" $('files').value='';status(counts", """ await sys.readQueue;await globalThis.syncWorkshop?.();if(sys.readFailure){counts.push(sys.readFailure);sys.readFailure=null}
 $('files').value='';status(counts""")
swap("interactive=null;showWorld();status('Checkpoint restored","interactive=null;showWorld();await globalThis.resumeWorkshop();status('Checkpoint restored")
swap("synthia-morphment-chain13-v1","synthia-morphment-workshop-v1")
s=s.rsplit('</body>',1)[0]+'<script>'+read('ui.js')+'</script></body></html>'
Path('Synthia-Learning-Swarm.html').write_text(s)
