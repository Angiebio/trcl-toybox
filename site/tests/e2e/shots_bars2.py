# tests/e2e/shots_bars2.py · screenshots of Toys 4.8, 12.3 and 5.6 mid-tour, and an overflow probe.
# v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
# Run (site served on 4427): PYTHONIOENCODING=utf-8 python tests/e2e/shots_bars2.py 4427 [out-dir] [slug ...]
# Saves <slug>-<width>.png at 390 and 1440 in the middle of a lesson (4.8: steadying on after three
# training moves; 12.3: a sampled sentence at a warm temperature with the nucleus cut; 5.6: the
# litter of 25 trained, member borders showing) and prints the scroll width at 360, 390, 768,
# 1440 and 1920 for every page.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4427"
U = f"http://127.0.0.1:{ARG}"
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "../reviews/batch3-bars2/shots")
ONLY = sys.argv[3:] or ["batchnorm", "temperature", "ensembles"]
OUT.mkdir(parents=True, exist_ok=True)


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def batchnorm(pg):
    pg.click("#tour-next"); pg.wait_for_timeout(700)
    pg.click("#steady")
    for _ in range(3): pg.click("#learn"); pg.wait_for_timeout(60)


def temperature(pg):
    for _ in range(4): pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.wait_for_timeout(700)
    pg.click("#finish"); pg.wait_for_timeout(300)


def ensembles(pg):
    for _ in range(3): pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.wait_for_function("document.querySelector('[data-bench]').dataset.busy === 'false'", timeout=60000)
    pg.wait_for_timeout(400)


PLAY = {"batchnorm": batchnorm, "temperature": temperature, "ensembles": ensembles}
with sync_playwright() as p:
    b = p.chromium.launch()
    for slug in ONLY:
        for w, h, mobile in [(390, 844, True), (1440, 900, False)]:
            ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=mobile, has_touch=mobile, device_scale_factor=2 if mobile else 1)
            pg = ctx.new_page()
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(f"{U}/{slug}/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
            PLAY[slug](pg)
            if not mobile: pg.locator("#play").scroll_into_view_if_needed()
            else:  # bring Siggy's card into view under the pinned stage, as the tour's own Next does
                pg.evaluate("""() => { const t = document.querySelector('.tour'), s = document.querySelector('.stage-col');
                  t.style.scrollMarginTop = (s.offsetHeight + 8) + 'px'; t.scrollIntoView({ block: 'start' }); }""")
            pg.wait_for_timeout(500)
            pg.screenshot(path=str(OUT / f"{slug}-{w}.png"))
            print(slug, w, "saved", "| errors:", errs)
            ctx.close()
        for w in (360, 390, 768, 1440, 1920):
            ctx = b.new_context(viewport={"width": w, "height": 900})
            pg = ctx.new_page(); pg.goto(f"{U}/{slug}/"); pg.wait_for_timeout(300)
            over = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            pg.click("#tour-free"); pg.wait_for_timeout(150)
            over2 = pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            print(f"  overflow {slug} @{w}: tour {over}, free play {over2}")
            ctx.close()
    b.close()
