"""One end-to-end pass through the real page in headless Chrome at phone size.
Run: python3 tests/browser_check.py   (needs Playwright for Python and Google Chrome)"""
import os, re, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'file://' + os.path.join(ROOT, 'dist', 'index.html')
errors, checks, spoken = [], [], []
def ok(name, cond):
    checks.append((name, bool(cond))); print(('PASS ' if cond else 'FAIL ') + name)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 390, 'height': 780}, device_scale_factor=2, has_touch=True, is_mobile=True)
    page = ctx.new_page()
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    js = page.evaluate
    st = lambda: js('JSON.parse(JSON.stringify(window.__garden.state()))')
    panel = lambda: page.inner_text('#panel')
    def warp(x): js(f'window.__garden.warp({x})'); page.wait_for_timeout(120)
    def act(): page.click('#act'); page.wait_for_timeout(60)
    def close(): page.click('#panel .top button'); page.wait_for_timeout(50)
    def drain(pick=0):
        """Click through the speech bubble. Where there is a choice, take option `pick` (or the last one)."""
        said = []
        for _ in range(40):
            if not page.is_visible('#speech'): break
            said.append(page.inner_text('#speech p'))
            n = page.locator('#speech button').count()
            page.click(f'#speech button >> nth={min(pick, n - 1) if n > 1 else 0}'); page.wait_for_timeout(35)
        spoken.extend(said); return ' | '.join(said)
    plus = lambda i, k=1: [page.click(f'.feeders > div:nth-child({i}) .primary') for _ in range(k)]
    minus = lambda i, k=1: [page.click(f'.feeders > div:nth-child({i}) .pm button:not(.primary)') for _ in range(k)]
    reload = lambda: (page.reload(), page.wait_for_function('window.__garden'))

    page.goto(URL); page.wait_for_function('window.__garden')
    ok('the story opens with the garden supper', 'garden supper' in drain())
    ok('first run offers a colour choice', 'Pick your colour' in panel()); page.click('.swatch >> nth=2')
    ok('the chosen colour is kept', st()['settings']['look'] == 2)
    x0 = st()['player']['x']; page.dispatch_event('#right', 'pointerdown'); page.wait_for_function(f'window.__garden.state().player.x > {x0 + 120}'); page.dispatch_event('#right', 'pointerup')
    ok('holding the right arrow walks the character', st()['player']['x'] > x0 + 120)
    page.tap('#world', position={'x': 60, 'y': 600}); page.wait_for_timeout(500); ok('tapping the garden walks toward the tap', js('window.__garden.rt.face') == -1)

    warp(430); ok('action button names the nearby friend', page.inner_text('#act') == 'Talk to Amal'); act()
    ok('child build greets with the plain stand-in', 'Hello!' in page.inner_text('#speech')); a = drain()
    ok('quest 1 started, and Amal names her feeling', st()['quests']['water']['stage'] == 'seek' and 'worried' in a)
    act(); h1 = drain(); act(); h2 = drain(); act(); h3 = drain()
    ok('hints get clearer each time the child asks', len({h1, h2, h3}) == 3 and 'red roof' in h3 and 'red roof' not in h1)
    warp(2760); act(); ok('watering can picked up', st()['inv']['can'] is True)
    js('window.__garden.save()'); reload()
    s = st(); ok('interruption mid-quest: step and inventory survive a reload', s['quests']['water']['stage'] == 'seek' and s['inv']['can'] is True and abs(s['player']['x'] - 2760) < 5)
    warp(430); act(); d = drain()
    ok('Amal thanks the child for what they did', 'walked such a long way' in d)
    ok('quest 1 gift is labelled as a game gift and framed as thanks', 'garden gift' in panel().lower() and 'Amal wants you to have' in panel())
    ok('child build shows no lesson card while content is unapproved', page.locator('#panel .lesson').count() == 0); close()

    warp(1760); act(); drain(); plus(1, 12)
    ok('uneven sharing gets a description, not "wrong"', 'What could we move?' in panel() and 'wrong' not in panel().lower())
    minus(1); plus(2); ok('a second stuck try gets a clearer nudge', 'What if every feeder had 4?' in panel())
    minus(1, 7); plus(2, 3); plus(3, 4); t = drain(0)
    ok('fair sharing is praised as effort, and a harder round is offered', 'kept moving seeds' in t and page.locator('.feeders > div').count() == 4)
    for i in (1, 2, 3, 4): plus(i, 3)
    drain(); ok('quest 2 done after the optional four-feeder round', st()['quests']['seeds']['stage'] == 'done'); close()

    warp(2260); act(); drain()
    for x in (690, 1640, 2130): warp(x); act()
    ok('three lanterns found', len(st()['inv']['found']) == 3)
    warp(2260); act(); t = drain(2)
    ok('the perspective question takes the child\'s answer seriously', 'How do you think' in t and 'just the word' in t)
    ok('quest 3 done', st()['quests']['lanterns']['stage'] == 'done'); close()
    f = drain()
    ok('the ending names what the child did for each friend', 'supper begins' in f and 'all the way to the well' in f and 'until it was fair' in f and 'our neighbour' in f)
    ok('the ending is remembered', st()['finale'] is True)
    warp(1575); ok('friends gather at the supper', page.inner_text('#act') == 'Talk to Amal'); act(); l1 = drain(); act(); l2 = drain()
    ok('a friend does not repeat the same line twice running', l1 != l2)

    warp(1500); act(); body = page.inner_text('body')
    ok('bench shows stand-in labels only in the child build', 'Phrase A' in body and 'Subhan' not in body and 'Alhamd' not in body and 'Assalamu' not in body)
    ok('no countdown to a reward is shown to the child', 'of 100' not in panel())
    page.click('#count'); ok('the button shows a pace cue while it rests', page.inner_text('#countLabel') == 'Breathe')
    page.click('#count'); page.wait_for_timeout(950); ok('the cue returns when ready', page.inner_text('#countLabel') == 'Tap'); page.click('#count')
    ok('fast second tap ignored, paced taps counted', st()['counts']['d1'] == 2)
    js('window.__garden.state().counts.d2 = 97'); page.wait_for_timeout(950); page.click('#count')
    ok('100th logged count earns one box', js('window.__garden.core.boxesWaiting(window.__garden.state())') == 1)
    page.click('#panel button:text-is("Open the surprise box")'); ok('box gives the first fixed gift', 'sunflowers' in panel().lower()); close()
    warp(780); act(); page.click('#panel .tile >> nth=1'); ok('decoration placed on plot 1', st()['placed'].get('0') == 'tulips')
    page.click('#btnCards'); ok('cards screen explains cards await review', 'waiting for a qualified reviewer' in panel()); close()
    warp(1640); page.wait_for_timeout(700); page.screenshot(path=os.path.join(ROOT, 'dist', 'check-portrait.png'))

    js('window.__garden.rt.sessionStart = Date.now() - 13.2 * 60000'); page.wait_for_timeout(300)
    ok('a heads-up comes two minutes before the limit', 'Nearly time to rest' in page.inner_text('#toast'))
    js('window.__garden.rt.sessionStart = Date.now() - 15.1 * 60000'); page.wait_for_timeout(300); e = drain()
    ok('the limit belongs to the garden, not the child', 'sleepy' in e and 'Time to rest' in panel())
    page.click('#panel button:text-is("Say goodnight to the garden")'); ok('goodnight screen shown', page.is_visible('#rest'))
    page.click('#rest button'); page.fill('#gateAnswer', str(js('window.__garden.rt.gate'))); page.click('#panel button[type=submit]')
    ok('a grown-up can add more time through the gate', not page.is_visible('#rest'))

    page.add_init_script("if (sessionStorage.getItem('damage')) { sessionStorage.removeItem('damage'); localStorage.setItem('garden.save', '{broken'); }")
    js("sessionStorage.setItem('damage', '1')"); reload()
    s = st(); ok('damaged save recovers from the backup slot', js('window.__garden.rt.source') == 'backup' and s['quests']['lanterns']['stage'] == 'done' and s['finale'] is True)
    ok('the ending does not replay on return', not page.is_visible('#speech'))
    page.click('#btnParent'); page.fill('#gateAnswer', '1'); page.click('#panel button[type=submit]'); ok('wrong gate answer is refused', 'not right' in page.inner_text('#gateMsg'))
    page.fill('#gateAnswer', str(js('window.__garden.rt.gate'))); page.click('#panel button[type=submit]')
    ok('grown-ups area lists every record as not shown to children', panel().count('Yes') == 0 and 'withheld' in panel())
    ok('grown-ups see the box countdown that the child does not', 'Counts toward the next surprise box' in panel())
    page.click('#panel button:text-is("Off")'); ok('sound setting saved', st()['settings']['sound'] is False)
    page.click('#panel button:text-is("Shown at the bench")'); ok('a grown-up can switch the countdown on', st()['settings']['boxBar'] is True)
    page.click('#panel button:text-is("Reviewer preview")'); ok('reviewer preview shows the red banner', page.is_visible('#banner')); close()
    warp(1500); act(); ok('with the switch on, the countdown shows at the bench', 'of 100' in panel())
    ok('reviewer preview shows the draft phrase under a draft label', 'Subhan Allah' in panel() and page.locator('#panel .tag.draft').count() == 1); close()
    page.click('#btnCards'); ok('reviewer preview shows drafts, labelled, and never the withheld item', page.locator('#panel .tag.draft').count() == 3 and 'Ikhlas' not in panel()); close()
    page.set_viewport_size({'width': 844, 'height': 390}); page.wait_for_timeout(400)
    ok('no sideways page scroll at phone width', js('document.documentElement.scrollWidth <= window.innerWidth'))
    b.close()
longest = max((len(s.split()) for line in spoken for s in re.split(r'[.!?]+', line) if s.strip()), default=0)
ok(f'every spoken sentence is 12 words or fewer (longest: {longest}; {len(spoken)} lines heard)', 0 < longest <= 12)
ok('no console or page errors', not errors)
for e in errors: print('  error:', e)
failed = [n for n, c in checks if not c]
print(f'{len(checks) - len(failed)} of {len(checks)} checks passed'); sys.exit(1 if failed else 0)
