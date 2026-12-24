# tests/e2e/shots_attention.py · mid-tour screenshots of Toys 3.5, 12.1 and 12.2 at 390 and 1440.
# v0.1 · 24DEC2026 · Flame Johnson (attention builder)
# Run: pnpm build, serve dist/ (python -m http.server 4425 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/shots_attention.py 4425
# Writes reviews/batch3-attention/shots/<slug>-<width>.png: each toy at a step where its idea is on
# screen (the trained map with "salmon" picked; "it" aimed at the mouse with the mix showing; two
# heads doing both jobs), scrolled to the bench, so a person can look at what learners will see.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

PORT = sys.argv[1] if len(sys.argv) > 1 else "4425"
U = f"http://127.0.0.1:{PORT}"
OUT = Path(__file__).resolve().parents[3] / "reviews" / "batch3-attention" / "shots"
OUT.mkdir(parents=True, exist_ok=True)


def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)


def word2vec(pg):
    for _ in range(1): pg.click("#tour-next"); pg.wait_for_timeout(150)   # step 2: trained, salmon picked


def attention(pg):
    for _ in range(4): pg.click("#tour-next"); pg.wait_for_timeout(100)   # step 5: the mix
    setv(pg, "#qx", 1.2); setv(pg, "#qy", 2.0)


def self_attention(pg):
    for _ in range(5): pg.click("#tour-next"); pg.wait_for_timeout(100)   # step 6: two heads
    pg.check("#places"); pg.wait_for_timeout(40)
    for k, turn in ((1, -1), (2, 1)):
        setv(pg, f"#h{k}-meaning", 0); setv(pg, f"#h{k}-place", 6); setv(pg, f"#h{k}-turn", turn)


with sync_playwright() as p:
    b = p.chromium.launch()
    for slug, go in (("word2vec", word2vec), ("attention", attention), ("self-attention", self_attention)):
        for w, h in ((390, 844), (1440, 900)):
            pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=2 if w < 600 else 1)
            pg.add_init_script("try{localStorage.clear()}catch(e){}")
            pg.goto(f"{U}/{slug}/"); pg.wait_for_timeout(400)
            go(pg)
            pg.evaluate("window.scrollTo(0, document.querySelector('[data-bench]').offsetTop - 8)"); pg.wait_for_timeout(400)
            f = OUT / f"{slug}-{w}.png"
            pg.screenshot(path=str(f))
            print(f.name, "| step:", pg.inner_text("#tour-title"))
            pg.close()
    b.close()
