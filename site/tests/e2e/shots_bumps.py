# tests/e2e/shots_bumps.py · screenshots of toys 5.7, 6.1 and 6.2 mid-tour, at 390 and 1440.
# v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
# Run (site served on 4426): PYTHONIOENCODING=utf-8 python tests/e2e/shots_bumps.py 4426 [out-dir]
# Saves <slug>-<width>.png in the middle of a lesson: 5.7 stopped by patience 30 (the kept curve
# and the flag on Fig. 2); 6.1 two bumps on the two warm spots with the cut trained (two loops in
# the room, one straight cut in bump space); 6.2 shaky at 4 hours with the nudge on (huge weights,
# the gauge past a million). Then prints the sideways scroll at 360, 390, 768, 1440 and 1920.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4426"
U = f"http://127.0.0.1:{ARG}"
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "../reviews/batch3-bumps/shots")
OUT.mkdir(parents=True, exist_ok=True)


def slide(pg, sel, i):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{i}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(80)


def early_stop(pg):
    for _ in range(3): pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.select_option("#speed", "fast")
    slide(pg, "#patience", 3)  # 30 checks
    pg.click("#train-play")
    pg.wait_for_function("document.querySelector('#fit-word').textContent === 'Kept the best'", timeout=30000)
    pg.wait_for_timeout(300)


def bumps(pg):
    for _ in range(4): pg.click("#tour-next"); pg.wait_for_timeout(80)
    pg.wait_for_timeout(600)
    for lab, to in [("A", (0.27, 0.3)), ("B", (0.73, 0.72))]:
        h = pg.locator(f'#room .handle:has(text:text-is("{lab}")) .handle-dot').bounding_box()
        pg.mouse.move(h["x"] + h["width"] / 2, h["y"] + h["height"] / 2); pg.mouse.down()
        tx, ty = pg.evaluate("""([x, y]) => { const s = document.querySelector('#room svg.plane-svg');
          const p = new DOMPoint(44 + x * 348, 30 + (1 - y) * 348).matrixTransform(s.getScreenCTM()); return [p.x, p.y]; }""", list(to))
        pg.mouse.move(tx, ty, steps=10); pg.mouse.up(); pg.wait_for_timeout(120)
    pg.select_option("#space [data-plane-speed]", "fast"); pg.click("#space [data-plane-play]")
    pg.wait_for_function("document.querySelector('#space-status').textContent.startsWith('The cut splits them')", timeout=30000)
    pg.wait_for_timeout(300)


def interpolate(pg):
    for _ in range(2): pg.click("#tour-next"); pg.wait_for_timeout(60)
    for i in range(5, 12): slide(pg, "#width", i)  # drag from 1.25 h to 4 h
    pg.click("#nudge"); pg.wait_for_timeout(300)


with sync_playwright() as p:
    b = p.chromium.launch()
    for slug, act in [("early-stop", early_stop), ("bumps", bumps), ("interpolate", interpolate)]:
        for W, H in [(390, 844), (1440, 900)]:
            pg = b.new_page(viewport={"width": W, "height": H})
            pg.goto(f"{U}/{slug}/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
            act(pg)
            # the bench in view: on a phone, the pinned stage over the tour card; on a desktop, the whole bench
            pg.evaluate("document.querySelector('.tour').scrollIntoView({block: 'start'})" if W < 600 else "window.scrollTo(0, document.querySelector('#play').offsetTop - 8)")
            pg.wait_for_timeout(400)
            pg.screenshot(path=str(OUT / f"{slug}-{W}.png"))
            pg.close()
        widths = []
        for W in [360, 390, 768, 1440, 1920]:
            pg = b.new_page(viewport={"width": W, "height": 900}); pg.goto(f"{U}/{slug}/"); pg.wait_for_timeout(250)
            widths.append(f"{W}:{pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')}")
            pg.close()
        print(slug, "sideways scroll:", " ".join(widths))
    b.close()
print("saved to", OUT)
