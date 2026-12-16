import {importModel} from './model-import.mjs';
import {main} from './voice-session.mjs';
const [family,source,sha256,...message]=process.argv.slice(2);
try {const model=await importModel({family,source,sha256,directory:process.env.MODEL_DIR||'models'});await main([model,...message]);}catch(e){console.error(e.message);process.exitCode=1;}
