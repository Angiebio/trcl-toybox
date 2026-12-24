# tests/e2e/shots_rl.py · screenshots of toys 11.1, 11.2 and 11.4 mid-tour, and an overflow probe.
# v0.1 · 24DEC2026 · Flame Johnson (rl builder)
# Run (site served on 4424): PYTHONIOENCODING=utf-8 python tests/e2e/shots_rl.py 4424 [out-dir]
# Saves <slug>-<width>.png at 390 and 1440 in the middle of a lesson (11.1: UCB1 on the story kitten
# with the lids up; 11.2: after wandering at 100%, the 6-move route on the board; 11.4: the step-closer
# hint's pacing habit) and prints the scroll width at 360, 390, 768, 1440 and 1920.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4424"
U = f"http://127.0.0.1:{ARG}" if ARG.isdigit() else ARG
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "../reviews/batch3-rl/shots")
OUT.mkdir(parents=True, exist_ok=True)


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def ff_trips(pg, n):
    goal = int(pg.inner_text("#t-trips")) + n
    pg.click("[data-rl-fast]")
    pg.wait_for_function(f"+document.querySelector('#t-trips').textContent >= {goal}", timeout=60000)
    pg.click("[data-rl-fast]"); pg.wait_for_timeout(120)


def bandits(pg):
    for _ in range(4):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.wait_for_timeout(700)
    pg.check("#lids")
    for _ in range(30):
        pg.click("[data-rl-step]"); pg.wait_for_timeout(10)


def maze(pg):
    for _ in range(3):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.wait_for_timeout(700)
    setv(pg, "#eps", "1"); ff_trips(pg, 120)


def loophole(pg):
    pg.click("#tour-next"); pg.wait_for_timeout(700)
    ff_trips(pg, 100)
    pg.click('label:has(input[name="habit"][value="habit"])'); pg.wait_for_timeout(60)
    ff_trips(pg, 20)


PLANS = {"bandits": bandits, "maze": maze, "loophole": loophole}
fails = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for slug, plan in PLANS.items():
        for w in [360, 390, 768, 1440, 1920]:
            pg = b.new_page(viewport={"width": w, "height": 844 if w < 800 else 960})
            errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(f"{U}/{slug}/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
            plan(pg)
            sw = pg.evaluate("document.documentElement.scrollWidth")
            ok = sw <= w and not errs
            print(f"{slug:9s} {w:5d}  scrollWidth {sw}  {'ok' if ok else 'OVERFLOW/ERR'} {errs}")
            if not ok: fails.append((slug, w))
            if w in (390, 1440):
                if w >= 800: pg.evaluate("document.querySelector('#play').scrollIntoView()")
                else: pg.evaluate("window.scrollTo(0, document.querySelector('#play').offsetTop)")
                pg.wait_for_timeout(300)
                pg.screenshot(path=str(OUT / f"{slug}-{w}.png"))
            pg.close()
    b.close()
sys.exit(1 if fails else 0)
