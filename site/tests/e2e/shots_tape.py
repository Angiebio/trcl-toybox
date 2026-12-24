# tests/e2e/shots_tape.py · screenshots of Toys 8.1, 8.3 and 8.4 mid-tour, and an overflow probe.
# v0.1 · 24DEC2026 · Flame Johnson (tape builder)
# Run (site served on 4423): PYTHONIOENCODING=utf-8 python tests/e2e/shots_tape.py 4423 [out-dir]
# Saves <slug>-<width>.png at 390 and 1440 in the middle of a lesson (8.1: step 4, memory pull 1.5 holding the
# squeak; 8.3: step 4, the held memory with step 1 out of reach; 8.4: step 4, the belt carrying the squeak with
# its "still matters" row) and prints the page's horizontal overflow at 360, 390, 768, 1440 and 1920 for each.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4423"
U = f"http://127.0.0.1:{ARG}" if ARG.isdigit() else ARG
OUT = Path(sys.argv[2] if len(sys.argv) > 2 else "../reviews/batch3-tape/shots")
OUT.mkdir(parents=True, exist_ok=True)

def slide(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)

def to_step(pg, slug, n):
    pg.goto(f"{U}/{slug}/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    for _ in range(n):
        pg.locator("#tour-next").click(); pg.wait_for_timeout(120)

SCENES = {
    "rnn": lambda pg: (to_step(pg, "rnn", 3), slide(pg, "#rn-w", 1.5)),
    "forgetting": lambda pg: to_step(pg, "forgetting", 3),
    "lstm": lambda pg: to_step(pg, "lstm", 3),
}

errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for slug, scene in SCENES.items():
        for w, h in [(390, 844), (1440, 1000)]:
            pg = b.new_page(viewport={"width": w, "height": h})
            pg.on("pageerror", lambda e: errs.append(f"{slug}: {e}"))
            scene(pg)
            pg.evaluate("window.scrollTo(0, document.querySelector('#play').getBoundingClientRect().top + scrollY - 8)")
            pg.wait_for_timeout(300)
            pg.screenshot(path=str(OUT / f"{slug}-{w}.png"))
            pg.close()
        over = []
        for w in [360, 390, 768, 1440, 1920]:
            pg = b.new_page(viewport={"width": w, "height": 900})
            pg.goto(f"{U}/{slug}/"); pg.wait_for_timeout(400)
            over.append(f"{w}:{pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')}")
            pg.close()
        print(slug, "overflow", " ".join(over))
    print("errors:", errs)
    b.close()
