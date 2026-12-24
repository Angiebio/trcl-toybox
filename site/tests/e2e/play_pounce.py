# tests/e2e/play_pounce.py · play toy one end to end in Chromium, the way a learner would.
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: takes the port; checks the new right-or-not verdict)
# Run: pnpm build, serve dist/ (cd dist && python -m http.server 4391), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_pounce.py
# It prints what a learner would see at each beat; the lines to read are the tour titles,
# "All five right", the blep face, "Stays put" for the dog, and "errors: []".
import sys
from playwright.sync_api import sync_playwright
# the port comes first, like every other play script (24 Dec: it was fixed at 4391 and passed only
# because a stray server there happened to serve the same build)
ARG = sys.argv[1] if len(sys.argv) > 1 else "4391"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
def setv(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(U + "/pounce/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    print("after last Next:", pg.inner_text("#tour-step"), "| next hidden:", pg.is_hidden("#tour-next"))
    # step 1 hides the decision; check from a fresh tour
    pg.click("#reset"); pg.wait_for_timeout(100)
    print("step1 decision:", pg.inner_text("#decision"), "| pull group hidden:", pg.is_hidden('[data-group="pull"]'))
    # saturation step numbers
    for _ in range(6): pg.click("#tour-next")
    print("step7:", pg.inner_text("#tour-title"), "|", pg.inner_text("#slope-readout"), "|", pg.inner_text("#answer-readout"))
    # challenge: unsolved at hand-over, then solve
    pg.click("#tour-next"); pg.wait_for_timeout(100)
    print("challenge start:", pg.inner_text("#challenge-status"))
    for i, w in enumerate([3, 1, -6]): setv(pg, f"#pull-{i}", w)
    setv(pg, "#mood", -1); pg.wait_for_timeout(150)
    print("challenge solved:", pg.inner_text("#challenge-status"))
    print("verdict:", pg.inner_text("#verdict"), "| win banner:", pg.is_visible("#win-banner"))
    assert pg.is_visible("#win-banner"), "the win banner shows the moment the challenge is solved"
    print("face:", pg.get_attribute("#tour-face", "src"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:pounce')"))
    print("bee shown:", pg.is_visible("#surprise"), "| bee verdict:", pg.inner_text("#bee-does"), pg.inner_text("#bee-total"))
    pg.click('#surprise [data-load-thing="bee"]'); pg.wait_for_timeout(200)
    print("bee in grass:", pg.inner_text("#thing-name"), "|", pg.inner_text("#decision"), "| face:", pg.get_attribute("#tour-face", "src"))
    # put the dog in the grass: thing shows, she stays put
    pg.click('[data-load-thing="dog"]'); pg.wait_for_timeout(200)
    print("dog:", pg.inner_text("#thing-name"), "|", pg.inner_text("#decision"))
    # activations: tanh with a negative total turns the tail lilac
    pg.check('input[name="activation"][value="tanh"]', force=True); pg.wait_for_timeout(100)
    print("tanh tail color:", pg.evaluate("getComputedStyle(document.querySelector('#tail-glow')).getPropertyValue('--c')"))
    # instructor view + keyboard
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    print("instructor:", pg.evaluate("document.documentElement.classList.contains('instructor')"), "| url:", pg.url.split('/')[-1], "| below hidden:", pg.is_hidden(".below"))
    pg.click("#tour-back"); pg.wait_for_timeout(100); pg.focus("body"); pg.keyboard.press("ArrowLeft"); pg.wait_for_timeout(100)
    print("after ArrowLeft:", pg.inner_text("#tour-step"))
    pg.goto(U + "/"); pg.wait_for_timeout(200)
    print("home badge:", pg.inner_text('[data-solved-slug="pounce"]'))
    print("errors:", errs)
    b.close()
