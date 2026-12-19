import {downloadModel} from './model-download.mjs';
import {main} from './voice-session.mjs';
const [family,url,sha256,...message]=process.argv.slice(2);
try {const model=await downloadModel({family,url,sha256,directory:process.env.MODEL_DIR||'models'});await main([model,...message]);}catch(e){console.error(e.message,e.cause?.message||'');process.exitCode=1;}
