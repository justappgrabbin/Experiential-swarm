import os
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844})
 page.set_default_timeout(3500)
 errors=[]
 page.on('pageerror',lambda e: (errors.append(str(e)),print(str(e)[:300])))
 page.on("console",lambda m:print(m.text[:200]));page.add_init_script("window.onunhandledrejection=e=>console.log(String(e.reason.stack))")
 page.goto(Path('Synthia-Morphment.html').resolve().as_uri())
 page.wait_for_timeout(200);print(errors);assert not errors
 page.wait_for_selector("#qLearn:enabled")
 for i in [0,1,0]:
  page.select_option('#qSample',str(i));page.click('#qLearn');page.wait_for_timeout(250);print(page.inner_text('#qMsg'),page.inner_text('#qSave'))
 page.screenshot(path='/tmp/ql.png')
 page.mouse.move(180,212);page.mouse.down();page.mouse.move(180,285);assert int(page.input_value("#qP"))>0
 page.mouse.up();page.wait_for_timeout(100);assert page.input_value("#qP")=="0";print("Drag and release OK")
 assert 'Recognized' in page.inner_text('#qMsg')
 page.click('#qSound');page.click('#qSound')
 page.click('#qOpen');page.click('#backQ')
 page.reload();page.wait_for_selector('#qLearn:enabled')
 assert page.locator('#qHistory button').count()==3
 print('restore OK')
 assert not errors
