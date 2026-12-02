# Story concept test kit

One web page with three story ideas, each as five pictures, a two-minute read-aloud and one short scene to play. It exists so a grown-up can sit with a child and see which story, if any, holds them. The plan for using it is in `docs/concept-test-plan.md`.

It has not been used with any child, and it has not been opened on a real phone or tablet.

## Use it

Open `index.html` in a browser. It needs no network, saves nothing and sends nothing.

## Check it

```
python3 check.py      # 34 checks; needs Playwright for Python and Google Chrome
```

The check plays each scene to its end with real taps at phone width, and fails if the three packages drift apart in size: five pictures each, read-alouds within 10% of each other, and 5 to 9 taps a scene.

## Rules it follows

- **Equal treatment.** One drawing kit, one flat style, one animal a story, no faces on any person.
- **Tap only.** No dragging, no timing and nothing that can be failed.
- **No religious text.** The scenes contain everyday speech only.
- **Sound** is short generated tones, started only by a tap. It can be switched off in the grown-up guide.

`window.__kit` is a test hook and would not ship in a product.
