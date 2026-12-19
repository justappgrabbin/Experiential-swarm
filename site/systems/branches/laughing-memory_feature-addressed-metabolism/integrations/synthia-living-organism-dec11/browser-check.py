from playwright.sync_api import sync_playwright
import subprocess, time, urllib.request
p=subprocess.Popen(['node','browser-fixture.mjs'])
try:
    for i in range(50):
        try: urllib.request.urlopen('http://127.0.0.1:18765/').close(); break
        except OSError: time.sleep(.1)
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
        page=b.new_page(viewport={'width':430,'height':900},device_scale_factor=1)
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        # Browser network policy blocks loopback navigation; relay requests to the real server via Python.
        def relay(route):
            req=route.request
            try:
                with urllib.request.urlopen(urllib.request.Request(req.url.replace('http://synthia.test','http://127.0.0.1:18765'),data=req.post_data_buffer,headers={k:v for k,v in req.headers.items() if k in ('x-body-token','content-type')},method=req.method)) as r:
                    route.fulfill(status=r.status,content_type=r.headers['Content-Type'],body=r.read())
            except Exception as e: route.fulfill(status=500,body=str(e))
        page.route('http://synthia.test/**',relay)
        page.goto('http://synthia.test/');page.wait_for_function("document.querySelector('#state').textContent.includes('tick 0')")
        page.screenshot(path='browser-before.png')
        for i in range(1,4):
            page.get_by_role('textbox').fill('advance');page.get_by_role('button',name='Speak').click()
            page.wait_for_function(f"document.querySelector('#state').textContent.includes('tick {i} ·')")
        assert page.locator('#reply').inner_text()=='Fixture: body advanced'
        assert not errors,errors
        page.screenshot(path='browser-after.png');print('Chromium mobile viewport: ticks 0–3, rendered reply, no page errors; fixture only.')
        b.close()
finally:
    p.terminate();p.wait(timeout=5)
