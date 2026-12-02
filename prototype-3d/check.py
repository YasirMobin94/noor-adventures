"""Loads the 3D test in headless Chrome at phone size, walks, turns to dusk, and saves one screenshot.
Software rendering here says nothing about speed on a real phone."""
import os, sys
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); errors = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--no-sandbox', '--enable-unsafe-swiftshader'])
    page = b.new_context(viewport={'width': 390, 'height': 780}, device_scale_factor=2, has_touch=True, is_mobile=True).new_page()
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None); page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto('file://' + os.path.join(HERE, 'index.html')); page.wait_for_function('window.__garden3d')
    x0 = page.evaluate('window.__garden3d.x'); page.dispatch_event('#right', 'pointerdown'); page.wait_for_timeout(900); page.dispatch_event('#right', 'pointerup')
    walked = page.evaluate('window.__garden3d.x') > x0 + 1
    page.evaluate('window.__garden3d.x = 79'); page.click('#sky'); page.wait_for_timeout(3500)
    page.screenshot(path=os.path.join(HERE, 'check-3d.png'))
    print('walked:', walked, '| dusk:', round(page.evaluate('window.__garden3d.dusk'), 2), '|', page.inner_text('#fps'), '| errors:', errors or 'none')
    b.close()
sys.exit(1 if errors or not walked else 0)
