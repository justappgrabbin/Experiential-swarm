// Explicit test fixture, never production inference.
import {embodiedWeb} from './embodied-web.mjs';
let n=0;
const server=embodiedWeb({generate:async()=>++n%2?' {"forecast":"advance","action":"step"}':'Fixture: body advanced',journal:{append(){}}});
server.listen(18765,'127.0.0.1');
