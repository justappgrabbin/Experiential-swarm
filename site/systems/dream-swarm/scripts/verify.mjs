import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const vendor=path.join(root,'vendor/pure-synthia-swarm-body');
function run(cmd,args,cwd=root){const r=spawnSync(cmd,args,{cwd,stdio:'inherit',shell:false});if(r.status!==0)process.exit(r.status||1)}
run(process.execPath,['VERIFY-SWARM.mjs'],vendor);
run(process.execPath,['--test','tests/dream-integration.test.mjs','tests/dream-v2.test.mjs'],root);
console.log('\nDream v0.2 verification passed.');
