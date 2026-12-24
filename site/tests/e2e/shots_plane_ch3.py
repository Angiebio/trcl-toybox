# tests/e2e/shots_plane_ch3.py · screenshots of toys 3.1, 3.2 and 3.3 mid-tour, and an overflow probe.
# v0.1 · 23DEC2026 · Flame Johnson (plane builder)
# Run (site served on 4411): PYTHONIOENCODING=utf-8 python tests/e2e/shots_plane_ch3.py 4411 [out-dir]
# Saves <slug>-<width>.png at 390 and 1440 in the middle of a lesson (3.1: the yarn dragged into the
# toy corner; 3.2: softmax trained, the probe at the borders' meeting point; 3.3: settled, the ring
# on the box, Pearson's line on) and prints the scroll width at 360, 390, 768, 1440 and 1920.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4411"
U = f"http://127.0.0.1:{ARG}" if ARG.isdigit() else ARG
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "../reviews/batch2-plane/shots")
OUT.mkdir(parents=True, exist_ok=True)
BOX = {"left": 44, "top": 30, "size": 348}

def at(pg, x, y):
    return pg.evaluate("""([sx, sy]) => { const s = document.querySelector('.plane-svg'); s.scrollIntoView({ block: 'center' });
      const p = new DOMPoint(sx, sy).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", [BOX["left"] + x * BOX["size"], BOX["top"] + (1 - y) * BOX["size"]])

def drag(pg, a, b):
    ax, ay = at(pg, *a); bx, by = at(pg, *b)
    pg.mouse.move(ax, ay); pg.mouse.down()
    for k in range(1, 16): pg.mouse.move(ax + (bx - ax) * k / 15, ay + (by - ay) * k / 15); pg.wait_for_timeout(15)
    pg.mouse.up(); pg.wait_for_timeout(150)

def play_until(pg, cond):
    pg.select_option("[data-plane-speed]", "fast"); pg.click("[data-plane-play]")
    pg.wait_for_function(cond, timeout=30000)
    if pg.inner_text("[data-plane-play]") == "Pause": pg.click("[data-plane-play]")
    pg.wait_for_timeout(150)

def four_lines(pg):
    for _ in range(5): pg.click("#tour-next"); pg.wait_for_timeout(50)
    pg.wait_for_timeout(800)  # on a phone each step scrolls the card into view smoothly; let it land
    drag(pg, (0.72, 0.40), (0.97, 0.03))

def multiclass(pg):
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(80)
    play_until(pg, "document.querySelector('#st-more').textContent.startsWith('solved')")
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(80)
    segs = pg.evaluate("""() => [...document.querySelectorAll('.edge')].map(l => [+l.getAttribute('x1'), +l.getAttribute('y1'), +l.getAttribute('x2'), +l.getAttribute('y2')])""")
    ends = [(s[0], s[1]) for s in segs] + [(s[2], s[3]) for s in segs]
    j = max(ends, key=lambda e: sum(1 for f in ends if abs(f[0] - e[0]) < 0.5 and abs(f[1] - e[1]) < 0.5))
    x, y = at(pg, (j[0] - BOX["left"]) / BOX["size"], 1 - (j[1] - BOX["top"]) / BOX["size"]); pg.mouse.click(x, y); pg.wait_for_timeout(120)

def autoencoder(pg):
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(80)
    play_until(pg, "document.querySelector('#st-mistakes').textContent === 'Settled'")
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(80)
    x, y = at(pg, 0.8, 0.22); pg.mouse.click(x, y); pg.wait_for_timeout(120)

PLANS = {"four-lines": four_lines, "multiclass": multiclass, "autoencoder": autoencoder}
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
            print(f"{slug:12s} {w:5d}  scrollWidth {sw}  {'ok' if ok else 'OVERFLOW/ERR'} {errs}")
            if not ok: fails.append((slug, w))
            if w in (390, 1440):
                if w >= 800: pg.evaluate("document.querySelector('#play').scrollIntoView()")
                else: pg.evaluate("window.scrollTo(0, document.querySelector('#play').offsetTop)")
                pg.wait_for_timeout(250)
                pg.screenshot(path=str(OUT / f"{slug}-{w}.png"))
            pg.close()
    b.close()
sys.exit(1 if fails else 0)
