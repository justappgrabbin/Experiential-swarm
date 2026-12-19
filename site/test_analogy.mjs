import {match,plan,parse} from './analogy.js'
import assert from 'node:assert/strict'
const chain=parse('A needs B; B needs C')
assert(match(chain,parse('y needs z; y must precede x')))
assert(!match(chain,parse('a needs b; c needs b')))
assert(!match(chain,parse('a needs b; a needs c')))
assert.equal(parse('a needs b unless c'),null)
const E=parse('a needs b; b needs c; c needs a')
assert.equal(plan(E).alternatives.length,0)
assert.deepEqual(plan(E,[1]).alternatives,[{edge:['b','c'],order:['b','a','c']}])
assert.equal(plan([...E,['d','e'],['e','d']],[0,1,2,3,4]).alternatives.length,0)
console.log('7 graph checks passed')
