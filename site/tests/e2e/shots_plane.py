# tests/e2e/shots_plane.py · screenshots of toys 1.2, 1.3 and 1.8 mid-tour, and an overflow probe.
# v0.1 · 23DEC2026 · Flame Johnson (plane builder)
# Run (site served on 4401): PYTHONIOENCODING=utf-8 python tests/e2e/shots_plane.py [base-url] [out-dir]
# Saves <slug>-<width>.png (the bench, mid-tour) and prints the page's scroll width at 360, 390,
# 768, 1440 and 1920: it should equal the window width (no sideways scrolling).
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

U = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4401"
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "../reviews/batch1-plane/shots")
OUT.mkdir(parents=True, exist_ok=True)

# each toy: which tour step to show, and what to do there so it's mid-lesson
PLANS = {
    "perceptron": {"step": 4, "do": "play", "ms": 900, "speed": "medium"},
    "bias": {"step": 4, "do": "mood-on", "ms": 0},
    "xor": {"step": 3, "do": "play", "ms": 700, "speed": "slow"},
}
fails = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for slug, plan in PLANS.items():
        for w in [360, 390, 768, 1440, 1920]:
            pg = b.new_page(viewport={"width": w, "height": 844 if w < 800 else 960})
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(f"{U}/{slug}/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
            for _ in range(plan["step"]): pg.click("#tour-next"); pg.wait_for_timeout(50)
            # (on phones the pinned map can sit over the radio Playwright aims at; click it directly)
            if plan["do"] == "mood-on": pg.eval_on_selector('input[name="mood"][value="on"]', "el => el.click()")
            if plan["do"] == "play":
                pg.select_option("[data-plane-speed]", plan["speed"]); pg.click("[data-plane-play]"); pg.wait_for_timeout(plan["ms"])
                if pg.inner_text("[data-plane-play]") == "Pause": pg.click("[data-plane-play]")
            pg.wait_for_timeout(350)
            sw = pg.evaluate("document.documentElement.scrollWidth")
            wide = pg.evaluate("""() => [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed').slice(0, 3).map(e => e.tagName + '.' + (e.className.baseVal ?? e.className))""")
            ok = sw <= w and not errs
            print(f"{slug:10s} {w:5d}  scrollWidth {sw}  {'ok' if ok else 'OVERFLOW/ERR'} {wide if sw > w else ''} {errs}")
            if not ok: fails.append((slug, w))
            if w in (390, 1440):
                if w >= 800: pg.evaluate("document.querySelector('#play').scrollIntoView()")
                pg.wait_for_timeout(150)
                pg.screenshot(path=str(OUT / f"{slug}-{w}.png"))
            pg.close()
    b.close()
sys.exit(1 if fails else 0)
