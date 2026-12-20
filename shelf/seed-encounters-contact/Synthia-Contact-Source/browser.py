import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 c=b.new_context(offline=True,viewport={'width':390,'height':844})
 t=c.new_page()
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.set_default_timeout(2500)
 t.goto(Path('Synthia-Contact.html').resolve().as_uri())
 print(b.version,errors)
 t.select_option('#mode','isolated');t.click('#launch')
 assert 'stayed local' in t.inner_text('#headline') and t.is_disabled('#module')
 t.select_option('#mode','ring');t.click('#launch')
 t.fill('#round','0')
 assert '21' in t.text_content('#map')
 t.fill('#round','5')
 assert '70 messages' in t.inner_text('#counter')
 with t.expect_download() as module:t.click('#module')
 assert module.value.path().read_bytes()==Path('Synthia-Tool.mjs').read_bytes()
 print('PASS disconnected, round playback, executable download')
 t.click('#go')
 print(t.inner_text('#route'),t.inner_text('#notice'))
 assert t.inner_text('#out')=='011010'
 t.click('#next');t.click('#go')
 assert 'reuse' in t.inner_text('#route') and t.inner_text('#out')=='100101'
 assert t.evaluate('document.body.scrollWidth<=innerWidth')
 with t.expect_download() as download:t.click('#save')
 t.reload();t.click('#restore')
 assert t.inner_text('#out')=='100101'
 t.evaluate('document.querySelector("#notice").textContent=""'); t.set_input_files('#file',download.value.path())
 t.wait_for_function('document.querySelector("#notice").textContent.includes("matched")')
 assert not errors,errors
 print('PASS offline file, composition, 390px width, reload, replay, export/import')
 b.close()
