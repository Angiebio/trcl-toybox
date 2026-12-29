# tests/e2e/play_dying-relu.py · play Toy 4.4 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson
#   v0.3 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (reviews/dying-relu-gemini/): the knock-out card's warnings at 9.2 (pull flipped) and 9.5
#   (no band), each on a fresh page; step 2's blame reads clearly non-zero.
# Run: pnpm build, serve dist/ (python -m http.server 4414 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_dying-relu.py 4414
# The lines to read: the seven tour titles; 3 of 5 laps on the ramp after training; 0 of 5 after
# the giant step; "0 exactly" blame while dead; a warm lap waking it; the leak waking it; the
# challenge done by hand (knock out, wake with a lap, wake with a leak); "3 of 3"; "errors: []".
# v0.2: the rate goes back to 0.5 after a giant step; the back-on-the-ramp counter; a runaway stop.
import sys
from playwright.sync_api import sync_playwright
ARG = sys.argv[1] if len(sys.argv) > 1 else "4414"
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

def txt(pg, sel):
    return (pg.text_content(sel) or "").strip()

def train(pg, presses=1):
    for _ in range(presses):
        pg.click("#train"); pg.wait_for_function("!document.querySelector('#train').disabled", timeout=20000); pg.wait_for_timeout(50)

def rate(pg, v):
    pg.fill("#rate", str(v)); pg.dispatch_event("#rate", "input")

def probe_end(pg):
    pg.focus("#purr"); pg.keyboard.press("End"); pg.wait_for_timeout(60)

def blames(pg):
    return " / ".join(f"{k} {txt(pg, f'[data-blame={chr(34)}{k}{chr(34)}]')}" for k in "wbvc")

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/dying-relu/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(800)
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))

    pg.click("#reset"); pg.wait_for_timeout(300)
    print("step 1 start: on ramp", txt(pg, "#on-ramp"), "| ouch", txt(pg, "#ouch"))
    train(pg, 3)
    print("step 1 after 300:", txt(pg, "#on-ramp"), "| ouch", txt(pg, "#ouch"), "| steps", txt(pg, "#steps"))
    pg.click("#tour-next"); pg.wait_for_timeout(150); pg.click("#one-step"); pg.wait_for_timeout(80)
    print("step 2 blame:", blames(pg))
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    print("step 3 rate:", txt(pg, "#rate-out"), "| on ramp", txt(pg, "#on-ramp"))
    pg.click("#one-step"); pg.wait_for_timeout(80)
    print("step 3 after one giant step:", txt(pg, "#on-ramp"), "|", txt(pg, "#dead-line"), "| rate now", txt(pg, "#rate-out"), "|", txt(pg, "#rate-note"))
    pg.click("#tour-next"); pg.wait_for_timeout(150); train(pg, 3)
    print("step 4 after 300 more:", txt(pg, "#on-ramp"), "| ouch", txt(pg, "#ouch"), "|", blames(pg))
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    print("step 5:", txt(pg, "#wake-line"), "|", txt(pg, "#probe-words"))
    probe_end(pg); print("probe moved:", txt(pg, "#probe-words"))
    pg.click("#add-lap"); pg.wait_for_timeout(60); train(pg)
    print("step 5 after a warm lap + 100:", txt(pg, "#on-ramp"), txt(pg, "#new-on-ramp"), "| ouch", txt(pg, "#ouch"))
    pg.click("#tour-next"); pg.wait_for_timeout(150)
    pg.check('input[name="shape"][value="leaky"]'); pg.wait_for_timeout(60); train(pg)
    print("step 6 leak 0.1 + 100:", txt(pg, "#on-ramp"), "| ouch", txt(pg, "#ouch"), "|", txt(pg, "#back-line"))

    # the challenge, by hand
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    print("challenge:", txt(pg, "#tour-title"), "|", txt(pg, "#on-ramp"), "|", txt(pg, "#tracker-count"))
    # the verdict line, the tracker that was never shown, and "in one step" enforced
    check(said(pg, "First, knock it out"), "the challenge opens with the first part, by name")
    check(pg.is_visible(".relu-tracker"), "the challenge tracker shows (its two-word data-group hid it on every step)")
    rate(pg, 5); pg.click("#one-step")
    check(said(pg, "Not yet: 1 of 5 practice laps is still on the ramp") and said(pg, "Not yet", ".stage-say"), "a step too small: 'Not yet', how many laps are left, in the stage too")
    pg.click("#restart"); pg.wait_for_timeout(60); rate(pg, 5); train(pg)
    check(said(pg, "Knocked out, but by Train") and txt(pg, "#tracker-count") == "0 of 3", "a knock-out by Train (a hundred steps) doesn't count, and the page says why")
    pg.click("#restart"); pg.wait_for_timeout(60); rate(pg, 0.5)
    rate(pg, 7); pg.click("#one-step"); pg.wait_for_timeout(80)
    check(said(pg, "\u2713 Knocked out in one step! 1 of 3 done.") and txt(pg, "#tracker-count") == "1 of 3", "one giant step: the part is named, counted, and the next one")
    print("knocked:", txt(pg, "#on-ramp"), "|", txt(pg, "#tracker-count"), "| rate now", txt(pg, "#rate-out"), "| card:", txt(pg, "#tour-say")[:70])
    train(pg)
    print("still dead after 100:", txt(pg, "#on-ramp"), "| card:", txt(pg, "#tour-say")[:70])
    check(said(pg, "Still knocked out: its blame is exactly 0"), "training a dead helper: the page says why it stays dead")
    probe_end(pg); pg.click("#add-lap"); pg.wait_for_timeout(60); train(pg)
    print("woken by a lap:", txt(pg, "#on-ramp"), "|", txt(pg, "#tracker-count"), "| card:", txt(pg, "#tour-say")[:60])
    check(said(pg, "\u2713 Awake, with a new lap! 2 of 3 done."), "woken by a lap: named and counted")
    pg.click("#restart"); pg.wait_for_timeout(60); rate(pg, 7); pg.click("#one-step"); pg.wait_for_timeout(60); rate(pg, 0.5)
    pg.check('input[name="shape"][value="leaky"]'); pg.wait_for_timeout(60); train(pg, 2)
    print("woken by a leak:", txt(pg, "#on-ramp"), "|", txt(pg, "#tracker-count"), "| card:", txt(pg, "#tour-say")[:60])
    print("status:", txt(pg, "#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:dying-relu')"))

    # a runaway: train at a giant rate on a live helper; training stops with a message, no NaN
    pg.click("#restart"); pg.wait_for_timeout(60); pg.check('input[name="shape"][value="relu"]'); rate(pg, 9.9); train(pg)
    print("runaway:", txt(pg, "#dead-line")[:70], "| numbers:", txt(pg, '[data-num="w"]'), txt(pg, '[data-num="c"]'))

    # the knock-out card's warnings, each from a fresh start of the challenge
    for giant in (9.2, 9.5):
        q = b.new_page(viewport={"width": 1280, "height": 900})
        q.on("pageerror", lambda e: errs.append("warn: " + str(e)))
        q.goto(U + "/dying-relu/"); q.evaluate("localStorage.clear()"); q.reload(); q.wait_for_timeout(500)
        q.click("[data-goto-challenge]"); q.wait_for_timeout(200)
        rate(q, giant); q.click("#one-step"); q.wait_for_timeout(80)
        print(f"knock at {giant}:", txt(q, "#on-ramp"), "| card:", txt(q, "#tour-say")[:150], "|", txt(q, "#wake-line")[:80])
        q.close()

    r = pg.goto(U + "/dying-relu/agents.md")
    print("agents.md:", r.status, r.headers.get("content-type"), "| has code:", "export function blame" in pg.content())

    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/dying-relu/"); ph.wait_for_timeout(600)
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
    print("errors:", errs)
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
