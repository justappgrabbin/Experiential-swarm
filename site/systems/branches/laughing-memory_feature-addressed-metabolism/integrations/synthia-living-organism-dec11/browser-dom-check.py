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
        # Load actual served HTML into a blank document; bridge fetch to the real local server.
        import json
        def bridge(source, path, opts):
            req=urllib.request.Request('http://127.0.0.1:18765'+path,data=opts.get('body','').encode() if opts.get('body') else None,headers=opts.get('headers',{}),method=opts.get('method','GET'))
            with urllib.request.urlopen(req) as r: return {'status':r.status,'body':r.read().decode()}
        page.expose_binding('localFetch',bridge)
        html=urllib.request.urlopen('http://127.0.0.1:18765/').read().decode()
        shim="<script>window.fetch=async (path,opts={})=>{const r=await window.localFetch(path,opts);return new Response(r.body,{status:r.status});};</script>"
        page.set_content(html.replace('<script type="module">',shim+'<script type="module">'))
        page.wait_for_function("document.querySelector('#state').textContent.includes('tick 0')")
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
