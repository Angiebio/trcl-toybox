# tests/e2e/shots_memory.py · batch 3 (memory): mid-tour screenshots of Toys 7.1, 7.2 and 5.8 at 390
# and 1440, and a sideways-overflow check at 360, 390, 768, 1440 and 1920 (first screen and free play).
# v0.1 · 24DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4422 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/shots_memory.py 4422
# Writes reviews/batch3-memory/shots/<slug>-<width>.png. Exits non-zero on any overflow or page error.
# Philosophical: a person has to look at these. The script only makes sure there's something
# true to look at: each toy mid-tour, with the learner's own move made.
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

PORT = sys.argv[1] if len(sys.argv) > 1 else "4422"
U = f"http://127.0.0.1:{PORT}"
OUT = Path(__file__).resolve().parents[3] / "reviews" / "batch3-memory" / "shots"
OUT.mkdir(parents=True, exist_ok=True)
fails = []

def idle(pg, sel):
    pg.wait_for_function(f"() => !document.querySelector('{sel}').disabled", timeout=30000)
    pg.wait_for_timeout(150)

def mid_tour(pg, slug):
    """Walk to a mid-tour step and make the learner's move there."""
    if slug == "hopfield":
        for _ in range(2): pg.click("#tour-next"); pg.wait_for_timeout(120)
        pg.click("#remember"); idle(pg, "#remember")
    elif slug == "rbm":
        pg.click("#study"); idle(pg, "#study")
        for _ in range(4): pg.click("#tour-next"); pg.wait_for_timeout(120)
        for _ in range(2): pg.click("#dream-btn"); idle(pg, "#study")
    elif slug == "denoise":
        for _ in range(2): pg.click("#tour-next"); pg.wait_for_timeout(120)
        pg.click('[data-smudge="specks"]'); pg.wait_for_timeout(150)
    pg.evaluate("document.querySelector('#play').scrollIntoView()"); pg.wait_for_timeout(300)

with sync_playwright() as p:
    b = p.chromium.launch()
    for slug in ["hopfield", "rbm", "denoise"]:
        for w in [360, 390, 768, 1440, 1920]:
            phone = w < 500
            ctx = b.new_context(viewport={"width": w, "height": 844 if phone else 900}, device_scale_factor=2 if phone else 1, is_mobile=phone, has_touch=phone)
            pg = ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto(f"{U}/{slug}/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
            over = [pg.evaluate("document.documentElement.scrollWidth - window.innerWidth")]
            if w in (390, 1440):
                mid_tour(pg, slug)
                pg.screenshot(path=str(OUT / f"{slug}-{w}.png"))
            over.append(pg.evaluate("document.documentElement.scrollWidth - window.innerWidth"))
            pg.click("#tour-free"); pg.wait_for_timeout(200)
            pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)"); pg.wait_for_timeout(100)
            over.append(pg.evaluate("document.documentElement.scrollWidth - window.innerWidth"))
            ok = max(over) <= 0 and not errs
            print(("  ok  " if ok else "  FAIL") + f" {slug} at {w}: overflow {over}, errors {errs}")
            if not ok: fails.append(f"{slug} {w}")
            ctx.close()
    b.close()
print("\nFAILED:" if fails else "\nall checks passed", *fails, sep="\n  ")
sys.exit(1 if fails else 0)
