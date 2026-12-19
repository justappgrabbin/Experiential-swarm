import {build} from 'esbuild'
import fs from 'node:fs'
const result=await build({entryPoints:['ui.mjs'],bundle:true,platform:'browser',external:['node:fs'],format:'esm',write:false,minify:true,legalComments:'inline'})
fs.writeFileSync('Synthia-Encounters.html',fs.readFileSync('page.html','utf8').replace('/*APP*/',()=>result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')))
