# tests/e2e/shots_conv.py · screenshots of toys 9.1, 9.2 and 9.3 mid-tour, and an overflow probe.
# v0.1 · 24DEC2026 · Flame Johnson (conv builder, batch 3)
# Run (site served on 4421): PYTHONIOENCODING=utf-8 python tests/e2e/shots_conv.py 4421 [out-dir]
# Saves <slug>-<width>.png (the bench, mid-lesson) at 390 and 1440, and checks the page's scroll
# width at 360, 390, 768, 1440 and 1920, mid-tour and in free play (where every control shows):
# it should equal the window width (no sideways scrolling). Exits non-zero on overflow or errors.
# Philosophical: a screenshot nobody looks at proves nothing; this one is for looking at. The
# overflow numbers are for the widths nobody remembers to try.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4421"
U = f"http://127.0.0.1:{ARG}" if ARG.isdigit() else ARG.rstrip("/")
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else Path(__file__).resolve().parents[3] / "reviews" / "batch3-conv" / "shots")
OUT.mkdir(parents=True, exist_ok=True)

def mid_convolution(pg):
    # step 5, an up-and-down finder half built: the strip and the map mid-lesson
    for sel in ['[data-inc="0,1"]', '[data-inc="2,1"]']: pg.click(sel)
def mid_stride(pg):
    # step 6 (the step that doesn't fit), slid, with "how often" on
    pg.click("#slide"); pg.wait_for_timeout(3200)
def mid_pooling(pg):
    # step 5 (the wiggle test), the dot slid one square left: noticed
    pg.eval_on_selector('[data-slide="-1,0"]', "el => el.click()")

PLANS = {"convolution": (4, mid_convolution), "stride": (5, mid_stride), "pooling": (4, mid_pooling)}
fails = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for slug, (step, act) in PLANS.items():
        for w in [360, 390, 768, 1440, 1920]:
            pg = b.new_page(viewport={"width": w, "height": 844 if w < 800 else 960})
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(f"{U}/{slug}/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
            for _ in range(step): pg.click("#tour-next"); pg.wait_for_timeout(60)
            act(pg); pg.wait_for_timeout(250)
            over = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            if w in (390, 1440):
                pg.evaluate("window.scrollTo(0, document.querySelector('[data-bench]').offsetTop - 8)"); pg.wait_for_timeout(300)
                pg.screenshot(path=str(OUT / f"{slug}-{w}.png"))
            pg.click("#tour-free"); pg.wait_for_timeout(200)
            over_free = pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            print(f"{slug:12} {w:5}  overflow mid-tour {over:3}  free play {over_free:3}  errors {errs}")
            if over > 0 or over_free > 0 or errs: fails.append(f"{slug} at {w}")
            pg.close()
    b.close()
print("\nFAILED:" if fails else "\nno overflow, no errors", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
