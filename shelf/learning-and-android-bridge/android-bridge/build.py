from pathlib import Path
root=Path(__file__).resolve().parent
out=root.parent/'app/src/main/assets/Synthia-Swarm.html'
out.write_text((root/'shell.html').read_text().replace('/*ENGINE*/',(root/'engine.js').read_text()).replace('/*RUNTIME*/',(root/'runtime.js').read_text()))
