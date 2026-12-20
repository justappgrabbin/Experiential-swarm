from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 c=b.new_context(offline=True,viewport={'width':390,'height':844})
 t=c.new_page();errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.set_default_timeout(3000)
 t.goto(Path('Synthia-Encounters.html').resolve().as_uri())
 print(b.version,errors)
 for _ in range(5):t.click('#step')
 assert t.inner_text('#result')=='100101'
 assert t.evaluate('document.body.scrollWidth<=innerWidth')
 t.fill('#input','111111')
 assert t.inner_text('#result')=='000100'
 with t.expect_download() as d:t.click('#save')
 t.reload();t.click('#restore')
 print(t.inner_text('#notice'))
 assert t.inner_text('#result')=='100101'
 t.click('#reset');t.set_input_files('#file',d.value.path())
 t.wait_for_function('document.querySelector("#count").textContent==="5 / 5"')
 t.locator('summary').first.click();t.select_option('#line','6')
 for _ in range(2):t.click('#step')
 assert 'Local line mismatch' in t.inner_text('#summary')
 t.uncheck('#share')
 for _ in range(2):t.click('#step')
 assert 'disabled' in t.inner_text('#summary')
 t.check('#share');t.select_option('#line','3');t.click('#play')
 t.wait_for_function('document.querySelector("#count").textContent==="5 / 5"',timeout=8500)
 assert t.inner_text('#result')=='100101'
 assert not errors,errors
 print('PASS offline 390px • manual and automatic • custom input • reload • export/import • line and sharing controls')
 b.close()
