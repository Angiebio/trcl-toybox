# tests/e2e/play_layers.py · play Toy 1.7 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA) (v0.2: right or not under her decision and in the
#   challenge line; it exits non-zero if a check fails)
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4403 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_layers.py [port or base-url]
# The lines to read: the seven tour titles, the editor's sum for helper A, "Same answer" with the
# bend off, "0 of 3" at the challenge's start, "All three parts done", the blep, and "errors: []".
import sys
from playwright.sync_api import sync_playwright
ARG = sys.argv[1] if len(sys.argv) > 1 else "4403"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []
def check(ok, what):
    print(("ok   " if ok else "FAIL ") + what)
    if not ok: fails.append(what)

# Right or not, in words (24 Dec): #challenge-status is the sentence a player sees after every try
# (tour.js mirrors it into the pinned stage on the last step and in free play). Poll it, don't sleep.
def says(pg, *bits, ms=6000):
    try:
        pg.wait_for_function("(bits) => { const t = document.querySelector('#challenge-status').textContent; return bits.every((b) => t.includes(b)); }", arg=list(bits), timeout=ms)
    except Exception:
        pass
    return pg.inner_text("#challenge-status")
def stage_line(pg):
    s = pg.locator(".stage-say")
    return s.inner_text() if s.count() and s.is_visible() else ""

def pick(pg, k):
    # lines are tapped by their knob (where they're apart); circles by themselves
    sel = f'#net [data-knob="{k}"] .knob-hit' if k.startswith("e") else f'#net [data-key="{k}"]'
    pg.click(sel); pg.wait_for_timeout(60)

def slide(pg, v):
    pg.eval_on_selector("#editor input[type=range]", f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)

def setp(pg, k, v):
    pick(pg, k); slide(pg, v)

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/layers/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(1500)
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    print("after last Next:", pg.inner_text("#tour-step"), "| bend shown:", pg.is_visible('[data-group="bend"]'))

    # step 1: the forward pass, and what she does with the mouse
    pg.click("#reset"); pg.wait_for_timeout(1400)
    print("step1:", pg.inner_text("#decision"), pg.inner_text("#answer-readout"), "| tracker:", pg.inner_text("#tracker-count"),
          "| bend hidden:", pg.is_hidden('[data-group="bend"]'))
    pg.click("#run-forward"); pg.wait_for_timeout(100)
    print("mid-pulse dim nodes:", pg.eval_on_selector_all("#net .node.dim", "els=>els.length"))
    pg.wait_for_timeout(1300)
    print("after pulse dim nodes:", pg.eval_on_selector_all("#net .node.dim", "els=>els.length"))

    # step 2: tap helper A, read its sum; zero the squeak pull and watch A go dark
    pg.click("#tour-next"); pg.wait_for_timeout(1200)
    pick(pg, "n1:0")
    print("helper A editor:", pg.inner_text(".net-editor__what").replace("\n", " "))
    setp(pg, "e0:0:1", 0)
    print("A after squeak pull 0:", pg.text_content('#net [data-key="n1:0"] .val'), "| decision:", pg.inner_text("#decision"))

    # step 5: the feather, missed
    for _ in range(3): pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.wait_for_timeout(1200)
    print("step5:", pg.inner_text("#tour-title"), "|", pg.inner_text("#thing-name"), "|", pg.inner_text("#decision"), "| face:", pg.get_attribute("#tour-face", "src"))

    # step 6: no bend, one neuron
    pg.click("#tour-next"); pg.wait_for_timeout(1200)
    print("step6:", pg.inner_text("#collapse"))
    pg.check('input[name="bend"][value="sigmoid"]', force=True); pg.wait_for_timeout(60)
    print("step6 with S:", pg.inner_text("#collapse")[:60], "...")

    # step 7: the challenge, blank, then solved by hand
    pg.click("#tour-next"); pg.wait_for_timeout(1200)
    print("challenge start:", pg.inner_text("#challenge-status"), "| tracker:", pg.inner_text("#tracker-count"))
    st = says(pg, "helper A is dark")
    check(st.startswith("Not yet: helper A is dark for the mouse and the feather.") and "0 of 3 done" in st, f"a blank network: what's wrong, by name ({st})")
    check(st in stage_line(pg), f"the pinned stage shows the same line ({stage_line(pg)})")
    v = pg.inner_text("#verdict")
    check(pg.is_visible("#verdict") and v.startswith("\u2717 Not yet: she should pounce on the mouse"), f"under her decision: right or not for the mouse ({v})")
    for k, v in [("e0:0:0", 4), ("e0:0:2", -4), ("n1:0", -2)]:
        setp(pg, k, v)
    st = says(pg, "helper B")
    check(st.startswith("Not yet: helper B is dark for the vacuum and the dog.") and "1 of 3 done" in st, f"helper A built: the line moves on to B ({st})")
    for k, v in [("e0:1:2", 4), ("n1:1", -2), ("e1:0:0", 4), ("e1:0:1", -4), ("n2:0", -1)]:
        setp(pg, k, v)
    pg.wait_for_timeout(100)
    print("challenge solved:", pg.inner_text("#challenge-status"), "| tracker:", pg.inner_text("#tracker-count"))
    check(pg.inner_text("#challenge-status").startswith("All three parts done"), "all three parts done")
    v = pg.inner_text("#verdict")
    check(v.startswith("\u2713 Right: pounce on the mouse"), f"and her decision for the mouse is right ({v})")
    print("face:", pg.get_attribute("#tour-face", "src"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:layers')"))
    pg.click('[data-load-thing="dog"]'); pg.wait_for_timeout(1300)
    print("dog:", pg.inner_text("#thing-name"), "|", pg.inner_text("#decision"), "| mode:", pg.get_attribute("[data-bench]", "data-mode"))
    print("grid feather row:", " / ".join(pg.eval_on_selector_all('[data-row="feather"] .lg-cell', "els=>els.map(e=>e.innerText.replace(/\\n/g,' '))")))

    # keyboard: Enter on a line opens its slider, with focus on it
    pg.focus('#net [data-key="e1:0:1"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    print("keyboard pick:", pg.evaluate("document.activeElement.type"), "|", pg.inner_text("#editor label"))
    pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(60)
    print("after ArrowRight:", pg.inner_text("#editor output"))

    # instructor view
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    print("instructor:", pg.evaluate("document.documentElement.classList.contains('instructor')"), "| below hidden:", pg.is_hidden(".below"))

    # agents guide
    r = pg.goto(U + "/layers/agents.md")
    print("agents.md:", r.status, r.headers.get("content-type"), "| has code:", "export function forward" in pg.content())
    print("errors:", errs)
    b.close()
check(not errs, "no page errors")
sys.exit(1 if fails else 0)
