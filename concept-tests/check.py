"""Headless check of the story concept test kit.

Loads the page at phone width, walks every story's pictures and read-aloud,
plays each scene to its end with real pointer taps, and compares the three
packages for size so that none is given more material than the others.
Needs Playwright for Python and Google Chrome.
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
results = []

def check(name, ok, detail=""):
    results.append(ok)
    print(("PASS " if ok else "FAIL ") + name + (" (" + str(detail) + ")" if detail != "" else ""))

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True)
    page = browser.new_page(viewport={"width": 360, "height": 740}, device_scale_factor=2, has_touch=True)
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    requests = []
    page.on("request", lambda r: requests.append(r.url))
    page.goto(HERE.joinpath("index.html").as_uri())

    stories = page.evaluate("window.__kit.stories")
    check("three stories are offered", len(stories) == 3, stories)
    check("home shows three story buttons", page.locator("button.story").count() == 3)
    check("no sideways scroll at phone width", page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"))

    frames = {k: page.evaluate("k => window.__kit.frames(k)", k) for k in stories}
    check("each story has five pictures", all(v == 5 for v in frames.values()), frames)
    words = {k: page.evaluate("k => window.__kit.readWords(k)", k) for k in stories}
    check("each read-aloud is 230 to 280 words", all(230 <= v <= 280 for v in words.values()), words)
    check("read-aloud lengths are within 10% of each other", max(words.values()) <= min(words.values()) * 1.10, words)

    page.locator("summary").click()
    page.select_option("select", "3")
    first = page.locator("button.story").first.get_attribute("data-story")
    check("the order control changes which story comes first", first == "cat", first)
    page.select_option("select", "0")

    taps = {}
    for key in stories:
        page.locator(f'button.story[data-story="{key}"]').click()
        seen = 1
        while page.locator("#next").inner_text() == "Next picture":
            page.locator("#next").click(); seen += 1
        check(f"{key}: five pictures can be stepped through", seen == 5, seen)
        check(f"{key}: picture mode shows no story text", page.locator("#read").count() == 0)
        page.locator("#next").click()  # to read aloud
        texts = [page.locator("#read").inner_text()]
        while page.locator("#next").inner_text() == "Next picture":
            page.locator("#next").click(); texts.append(page.locator("#read").inner_text())
        check(f"{key}: five read-aloud pages", len(texts) == 5 and all(len(t) > 80 for t in texts))
        longest = max(len(s.split()) for t in texts for s in t.replace("?", ".").replace("!", ".").split(".") if s.strip())
        check(f"{key}: longest read-aloud sentence is 25 words or fewer", longest <= 25, longest)
        page.locator("#next").click()  # to play
        check(f"{key}: the scene opens with a spoken line", len(page.locator("#line").inner_text()) > 10)
        box = page.locator("#stage").bounding_box()
        n = 0
        for _ in range(400):
            if page.evaluate("window.__kit.scene().phase") == "done":
                break
            t = page.evaluate("window.__kit.scene().targets()")
            if t:
                x, y = t[0]
                page.mouse.click(box["x"] + x * box["width"] / 360, box["y"] + y * box["height"] / 300)
                n += 1
            page.wait_for_timeout(120)
        taps[key] = n
        check(f"{key}: the scene can be played to its end by tapping", page.evaluate("window.__kit.scene().phase") == "done", n)
        check(f"{key}: Play again appears at the end", page.locator("#again").is_visible())
        page.screenshot(path=str(HERE / f"check-{key}.png"))
        check(f"{key}: no sideways scroll in play", page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"))
        page.locator("#back").click()

    check("each scene needs 5 to 9 taps", all(5 <= v <= 9 for v in taps.values()), taps)
    check("the page makes no network requests", all(u.startswith("file:") for u in requests), len(requests))
    check("no console or page errors", not errors, errors[:3])
    browser.close()

print(f"{sum(results)} of {len(results)} checks passed")
sys.exit(0 if all(results) else 1)
