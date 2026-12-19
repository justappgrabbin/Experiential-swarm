from playwright.sync_api import sync_playwright
from pathlib import Path
import json
html=Path('Synthia-Living-Organism.html').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 context=b.new_context(viewport={'width':430,'height':920},device_scale_factor=1,accept_downloads=True)
 page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 # Intercept the origin before loading the portable document. No live site or network use.
 page.route('https://synthia.test/**',lambda route:route.fulfill(status=200,content_type='text/html',body=html))
 page.goto('https://synthia.test/')
 page.wait_for_function('typeof window.synthiaObservation === "function"',timeout=15000)
 page.get_by_role('button',name='Pause',exact=True).click()
 before=page.evaluate('synthiaObservation()'); page.screenshot(path='organism-before.png',full_page=True)
 for _ in range(4):page.get_by_role('button',name='Umami').click()
 for _ in range(5):page.get_by_role('button',name='Citrus').click()
 page.get_by_role('button',name='Resume',exact=True).click();page.wait_for_timeout(3500);page.get_by_role('button',name='Pause',exact=True).click()
 after=page.evaluate('synthiaObservation()');assert after['tissue']>before['tissue'],after;assert after['tick']>before['tick'];assert abs(after['intake']-after['reserve']-after['tissue']-after['spent']-after['waste'])<1e-8
 page.screenshot(path='organism-fed.png',full_page=True)
 page.get_by_role('button',name='+ Resonance').click();page.wait_for_timeout(400)
 memory=page.evaluate('synthiaObservation()');assert memory['memory']['fruit']['humanFeedback']==1
 page.reload();page.wait_for_function('typeof window.synthiaObservation === "function"',timeout=15000);page.get_by_role('button',name='Pause',exact=True).click()
 restored=page.evaluate('synthiaObservation()');assert restored['tick']==memory['tick'];assert restored['memory']==memory['memory'];assert restored['tissue']==memory['tissue']
 page.get_by_placeholder('Say something to the swarm').fill('make a melody');page.get_by_role('button',name='Speak',exact=True).click();voice=page.evaluate('synthiaObservation()');assert voice['voice']['source']=='human';assert voice['tick']==restored['tick']+1
 page.locator('#model').select_option('deterministic');page.get_by_role('button',name='Manifest',exact=True).click();det=page.evaluate('synthiaObservation()');assert det['voice']['source']=='deterministic';assert det['tick']==voice['tick']+1
 with page.expect_download() as dl:page.get_by_role('button',name='Export journal').click()
 dl.value.save_as('organism-browser-journal.json')
 assert not errors,errors
 print(json.dumps({'device':'Chromium desktop, 430x920 mobile viewport','initial':{k:before[k] for k in ('tick','units','reserve','tissue')},'fed':{k:after[k] for k in ('tick','units','reserve','tissue','intake','spent','waste','bonds')},'restored_tick':restored['tick'],'directive_tick':voice['tick'],'deterministic_tick':det['tick'],'errors':errors,'inference':'not attempted in browser test; deterministic explicitly selected','storage':page.locator('#storage').inner_text()},indent=2));b.close()
