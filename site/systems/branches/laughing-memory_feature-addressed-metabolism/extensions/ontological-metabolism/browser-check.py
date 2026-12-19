import json, pathlib, time
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parent
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':430,'height':932},device_scale_factor=1)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto((root/'Synthia-Addressed-Organism.html').as_uri())
    page.wait_for_function("typeof window.synthiaObservation === 'function'")
    page.locator('#pause').click()
    before=page.evaluate('window.synthiaObservation()')
    page.locator('#address-feed').click()
    page.locator('#pause').click()
    page.wait_for_function('window.synthiaObservation().tick >= 24',timeout=30000)
    page.locator('#pause').click()
    after=page.evaluate('window.synthiaObservation()')
    a=after['addressed']
    assert a['counts']['processed']>0 and a['counts']['rejected']>0, a['counts']
    assert after['differentiation'] and after['tissue']>before['tissue']
    assert not errors,errors
    page.locator('#address-effects').scroll_into_view_if_needed()
    page.screenshot(path=str(root/'browser-addressed-outcomes.png'),full_page=True)
    page.locator('#body').scroll_into_view_if_needed()
    page.screenshot(path=str(root/'browser-addressed-body.png'))
    print(json.dumps({'browser':browser.version,'viewport':[430,932],'beforeTick':before['tick'],'afterTick':after['tick'],'accepted':a['accepted'],'excess':a['waste'],'counts':a['counts'],'tissue':after['tissue'],'forms':after['differentiation'],'pageErrors':errors},indent=2))
    browser.close()
