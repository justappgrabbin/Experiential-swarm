import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const safe=read('Synthia-Semantic-Spacetime.html').replace(/<script id="engine">([\s\S]*?)<\/script>/,(_,js)=>'<script id="engine">'+js.replace(/<script/gi,'<\\x73cript')+'</script>');
const page=safe.replace('<title>Synthia · Semantic Spacetime','<title>Synthia · Morphment').replace('synthia-semantic-spacetime-v1','synthia-morphment-isolated-v1').replace('<body>',()=>'<body>'+read('spacetime/quality.html')+'<div id="qOld" hidden><button id="backQ">← Morphment</button>').replace('<!--__PDF_ASSETS__-->','<!--__PDF_ASSETS__-->').replace('<script type="text/plain" id="pdf-main">','</div><script type="text/plain" id="pdf-main">').replace('\nload();\n</script></body>',()=> '\n'+read('spacetime/qualities.js')+'\n'+read('spacetime/quality-ui.js')+'\n</script></body>');
if(!page.includes('function qualityEngine')||!page.includes('id="qOld"'))throw Error('injection failed');
fs.writeFileSync('Synthia-Morphment.html',page);
