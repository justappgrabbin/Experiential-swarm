import json,csv
from pathlib import Path
def read(s):return Path(s).read_text()
data={k:json.loads(read(k+'.json')) for k in ['samples','full','masked','pagesIndex']}
data['gates']=json.loads(read('data.json').replace('- ','').replace('endarkenmen t','endarkenment'))
data['pages']=[int(r[1]) for r in list(csv.reader(open('line_audit.csv')))[1:]]
s=read('Morphment-41.html').replace('<main>','<main>'+read('panel.html'),1).replace("const a=completeAddress(value),key=addressKey(a),","const modern=Object.hasOwn(value,'arcSecond')||Object.hasOwn(value,'dimension'),a=modern?Chain13.pack(value):completeAddress(value),key=modern?Chain13.key(a):addressKey(a),").replace("synthia-morphment-41-v1","synthia-morphment-chain13-v1")
s=s.replace('<main>','<script>'+read('chain.js')+'</script><main>',1)
s=s.replace('</body></html>\n','<SCRIPTEND>\n') if False else s
s=s.rsplit('</body>',1)[0]+'<script>'+read('lab.js').replace('DATASET',json.dumps(data).replace('</','<\\/'))+'</script></body></html>'
Path('Morphment-Chain13.html').write_text(s)
