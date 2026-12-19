import fs from 'node:fs'
import vm from 'node:vm'
const html=fs.readFileSync('../HexaSwarm.html','utf8')
const imp=JSON.parse(html.split('<script type="importmap">')[1].split('</script>')[0]).imports
const resolved=new Map
function link(name,from){
 if(!imp[name])throw Error(name+' missing in '+from?.identifier)
 if(!resolved.has(name))resolved.set(name,new vm.SourceTextModule(Buffer.from(imp[name].split(',')[1],'base64').toString(),{identifier:name}))
 return resolved.get(name)
}
await link('hx/entry.js').link(link)
console.log('linked static HTML module graph',resolved.size)
