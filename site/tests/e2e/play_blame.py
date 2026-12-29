# tests/e2e/play_blame.py · play Toy 2.1 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4403 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_blame.py [port or base-url]
# The lines to read: the seven tour titles, a nudge that moves only the steps after it, the
# multiplication matching the nudge, two roads adding to 0.800, "0 of 4" at the challenge, all four
# missions done, the blep, the phone shape, and "errors: []".
import sys
from playwright.sync_api import sync_playwright
ARG = sys.argv[1] if len(sys.argv) > 1 else "4403"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")

fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def said(pg, text, sel="#challenge-status", timeout=8000):
    """Poll until `sel` contains `text` (the verdict line, 24DEC2026). Returns True or False."""
    try:
        pg.wait_for_function("([s, t]) => (document.querySelector(s)?.textContent || '').includes(t)", arg=[sel, text], timeout=timeout)
        return True
    except Exception:
        return False

def pick(pg, g, i):
    pg.click(f'#graph-{g} [data-id="{i}"]'); pg.wait_for_timeout(60)

def slide(pg, v):
    pg.eval_on_selector("#gi-slider", f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(40)

def felt(pg, g):
    return pg.eval_on_selector_all(f"#graph-{g} .gr-node.felt", "els=>els.map(e=>e.dataset.id).join(',')")

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/blame/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(500)
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    print("after last Next:", pg.inner_text("#tour-step"))

    # step 1: values only; the clue is picked and has a slider
    pg.click("#reset"); pg.wait_for_timeout(200)
    print("step1 head:", pg.inner_text("#gi-head"), "| nudge hidden:", pg.is_hidden("#gi-nudge"), "| blame shown:", pg.text_content('#graph-relay [data-id="w"] .blame') or "(none)")
    slide(pg, 0.8)
    print("clue 0.8 -> ouch:", pg.text_content('#graph-relay [data-id="L"] .val'))

    # step 2: nudge the pull; only the steps after it move
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    pg.click('[data-nudge="0.1"]'); pg.wait_for_timeout(80)
    print("step2 felt:", felt(pg, "relay"), "|", pg.inner_text("#gi-felt"))

    # step 4: multiply; +0.001 against the road's product
    pg.click("#tour-next"); pg.click("#tour-next"); pg.wait_for_timeout(150)
    pg.click('[data-nudge="0.001"]'); pg.wait_for_timeout(80)
    print("step4 felt:", pg.inner_text("#gi-felt"))
    print("step4 line:", pg.inner_text("#gi-line").replace("\n", " "))

    # step 5: the sweep; the blame for the clue and the pull
    pg.click("#tour-next"); pg.wait_for_timeout(3000)
    print("step5 blame clue:", pg.text_content('#graph-relay [data-id="x"] .blame'), "| pull:", pg.text_content('#graph-relay [data-id="w"] .blame'))

    # step 6: two roads
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    print("step6 graph shown:", pg.is_visible("#graph-roads"), "| relay hidden:", pg.is_hidden("#graph-relay"))
    print("step6 line:", pg.inner_text("#gi-line").replace("\n", " "))

    # step 7: the missions
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    print("challenge start:", pg.inner_text("#challenge-status"), "| graph:", "relay" if pg.is_visible("#graph-relay") else "roads")
    # the verdict line: a mission line under the tracker answers every change
    check(said(pg, "Next, \u201cA toy in the grass\u201d", "#mission-say"), "the mission line under the tracker names the first mission")
    pick(pg, "relay", "w"); slide(pg, 1)
    check(said(pg, "Not yet for \u201cA toy in the grass\u201d: \u201cshould\u201d is 0"), "a change that misses: 'Not yet', by name, and what's wrong")
    pick(pg, "relay", "y"); pg.check('input[name="should"][value="1"]', force=True); pg.wait_for_timeout(60)
    check(said(pg, "\u2713 A toy in the grass! 1 of 4 missions done.", "#mission-say"), "a mission done: named, counted, and the next one")
    print("after should=1:", pg.inner_text("#tracker-count"))
    pg.check('input[name="should"][value="0"]', force=True)
    pick(pg, "relay", "x"); slide(pg, 0)
    print("after clue=0:", pg.inner_text("#tracker-count"))
    slide(pg, 1); pick(pg, "relay", "w"); slide(pg, 6)
    print("after pull=6, clue=1:", pg.inner_text("#tracker-count"), "| ouch", pg.text_content('#graph-relay [data-id="L"] .val'))
    pg.check('input[name="graph"][value="roads"]', force=True); pg.wait_for_timeout(60)
    pick(pg, "roads", "s"); slide(pg, 1)
    print("challenge solved:", pg.inner_text("#challenge-status"), "| tracker:", pg.inner_text("#tracker-count"))
    print("face:", pg.get_attribute("#tour-face", "src"), "| stored:", pg.evaluate("localStorage.getItem('trcl-toys:blame')"))
    print("mission rows:", pg.eval_on_selector_all("[data-mission-row]", "els=>els.map(e=>e.dataset.right).join(',')"))

    # missions stay ticked after a reload
    pg.reload(); pg.wait_for_timeout(400)
    print("after reload:", pg.inner_text("#tracker-count"))

    # keyboard: Enter on a step picks it
    pg.focus('#graph-relay [data-id="b"]') if pg.is_visible("#graph-relay") else None
    pg.check('input[name="graph"][value="relay"]', force=True) if not pg.is_visible("#graph-relay") else None
    pg.focus('#graph-relay [data-id="b"]'); pg.keyboard.press("Enter"); pg.wait_for_timeout(80)
    print("keyboard pick:", pg.inner_text("#gi-head"), "| focus on:", pg.evaluate("document.activeElement.id || document.activeElement.tagName"))

    # the guide
    r = pg.goto(U + "/blame/agents.md")
    print("agents.md:", r.status, r.headers.get("content-type"), "| has code:", "export function blame" in pg.content())

    # a phone: the relay runs top to bottom
    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/blame/"); ph.wait_for_timeout(500)
    print("phone shape:", ph.get_attribute("#graph-relay", "data-shape"), "| overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    print("errors:", errs)
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
