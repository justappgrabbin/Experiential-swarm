import fs from 'node:fs'
const read=p=>fs.readFileSync(p,'utf8')
const code=['native/kingwen.js','native/hexagram.js','native/klein4.js','mesh.mjs','core.mjs'].map(p=>read(p).replace(/^import .*$/gm,'')).join('\n')
fs.writeFileSync('Synthia-Contact.html',read('page.html').replace('// BUNDLE',()=>code).replace('=EXAMPLE','='+read('example.json')))
