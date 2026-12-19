import fs from 'node:fs';
import {parse} from '../../integrations/synthia-living-organism-dec11/node_modules/acorn/dist/acorn.mjs';
const source=fs.readFileSync(new URL('./authority/human-design.js',import.meta.url),'utf8');
const declaration=parse(source,{ecmaVersion:'latest',sourceType:'module'}).body.find(n=>n.type==='ExportNamedDeclaration'&&n.declaration?.declarations?.some(d=>d.id.name==='GATES'));
function literal(n){if(n.type==='Literal')return n.value;if(n.type==='ArrayExpression')return n.elements.map(literal);if(n.type==='ObjectExpression')return Object.fromEntries(n.properties.map(p=>{if(p.type!=='Property'||p.computed||p.kind!=='init')throw Error('Nonliteral property');return [p.key.name??p.key.value,literal(p.value)]}));throw Error('Nonliteral gate data: '+n.type);}
const gates=literal(declaration.declaration.declarations[0].init);
if(Object.keys(gates).length!==64)throw Error('Expected 64 source gates');
fs.writeFileSync(new URL('./authority/gates.json',import.meta.url),JSON.stringify(gates,null,2)+'\n');
console.log('Extracted 64 gate vocabulary records without executing the donor.');
