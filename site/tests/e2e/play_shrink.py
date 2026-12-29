# tests/e2e/play_shrink.py · play Toy 5.4 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson
#   v0.3 (verdict fixer vC): the verdict line on arrival, after a wrong strength and after a note;
#   the word under the paper green only when right; full note names on a phone.
#   v0.2 (reviews/shrink-gemini/): the look-alikes step's Kept list and Fig. 2's signed biggest weight
#   (−26.3, on u⁴) are read at its preset; step 4's term count waits for the redraw too.
# Run: pnpm build, serve dist/ (python -m http.server 4415 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_shrink.py 4415
# It prints the tour titles, the curve calming under L2, terms dropping under L1, the Fig. 4 dot on a
# corner, "4 of 4", and "errors: []". It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4415"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def slide(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(90)


def kind(pg, k):
    pg.click(f'input[name="kind"][value="{k}"]', force=True)
    pg.wait_for_timeout(90)


def note(pg, key):
    # Waits up to 2 s for the field note to settle: a slider's redraw can land after a fixed pause
    # on a busy machine (one run in two failed at 90 ms on 24 Dec while six toys shared the CPU).
    sel = f'.fit-foot [data-note="{key}"]'
    for _ in range(20):
        if pg.get_attribute(sel, "data-done") == "true":
            return "true"
        pg.wait_for_timeout(100)
    return pg.get_attribute(sel, "data-done")


def status_is(pg, pred, what, tries=40):
    # poll, don't sleep: the line is written on the next animation frame after a slider moves
    for _ in range(tries):
        t = pg.inner_text("#challenge-status")
        if pred(t):
            break
        pg.wait_for_timeout(50)
    check(pred(t), f"{what}: {t!r}")
    return t


def poll_text(pg, sel, ok, tries=20):
    """Wait up to 2 s for a readout to satisfy ok(text): redraws land on the next frame."""
    t = pg.inner_text(sel)
    for _ in range(tries):
        if ok(t):
            return t
        pg.wait_for_timeout(100)
        t = pg.inner_text(sel)
    return t


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/shrink/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(500)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            check(pg.inner_text("#r-prac") == "0.00" and pg.inner_text("#r-used") == "11 of 11", "step 1: the wild curve, all 11 terms")
            check(pg.locator("#weights path.fc-wpos, #weights path.fc-wneg").count() > 0, "step 1: some weights run off Fig. 3 (arrows)")
        if i == 1:
            q0 = float(pg.inner_text("#r-quiz"))
            check(q0 < 5.37, f"step 2: even the faintest L2 leash lowers the quiz miss ({q0})")
        if i == 3:
            used0 = int(pg.inner_text("#r-used").split()[0])
            slide(pg, "#strength", 18)
            used1 = int(poll_text(pg, "#r-used", lambda t: int(t.split()[0]) < used0).split()[0])
            check(used1 < used0, f"step 4: tightening L1 drops terms ({used0} -> {used1})")
            check(pg.locator("#weights .fc-zero").count() == 11 - used1, "Fig. 3 marks every exact zero with a 0")
        if i == 4:
            slide(pg, "#len", 3)
            read = pg.inner_text("#leash-read")
            check("on a corner" in read and "exactly 0" in read, f"step 5: a short L1 leash puts the dot on a corner ({read})")
            kind(pg, "l2"); slide(pg, "#len", 3)
            check("corner" not in pg.inner_text("#leash-read") and "exactly 0" not in pg.inner_text("#leash-read"), "the same length with L2: no zero")
        if i == 5:
            kept = poll_text(pg, "#r-kept", lambda t: t.startswith("Kept"))
            check(kept == "Kept: u, u², u³, u⁴, u⁵, u⁶, u¹¹", f"step 6: the Kept list matches what Siggy says ({kept})")
            read = pg.inner_text("#weights-read")
            check("\u221226.3 (on u⁴)" in read, f"step 6: Fig. 2's biggest weight keeps its sign ({read})")
        pg.click("#tour-next")
        pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    # the challenge from a clean slate
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
    for _ in range(6):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    status_is(pg, lambda t: "doesn't count" in t and t.endswith("0 of 4 notes."), "on arrival the line says the tour's leash doesn't count")
    # a wrong strength first: L2 at notch 15 is leashed but not at its best, and nothing on screen is green
    kind(pg, "l2"); slide(pg, "#strength", 15)
    status_is(pg, lambda t: t.startswith("Not yet: quiz miss") and "with L2 at" in t and "L2's best here is" in t and t.endswith("0 of 4 notes."), "a wrong strength gets a not-yet with its quiz miss and L2's best")
    check(pg.inner_text("#fit-word") == "Leashed" and pg.get_attribute("#fit-word", "data-tone") == "", "the word says Leashed, not in green")
    slide(pg, "#strength", 5)
    check(note(pg, "tamed") == "true", f"L2 at 10⁻⁷: tamed (quiz {pg.inner_text('#r-quiz')})")
    status_is(pg, lambda t: t.startswith("\u2713 Tamed by L2! 1 of 4 notes. Next: L1"), "a partial: the note named, the count, and what's next")
    check(pg.inner_text("#fit-word") == "Tamed" and pg.get_attribute("#fit-word", "data-tone") == "good", "the word turns a green Tamed only when it's right")
    kind(pg, "l1"); slide(pg, "#strength", 18)
    check(note(pg, "few") == "true", f"L1 at 0.32: a few terms ({pg.inner_text('#r-used')})")
    slide(pg, "#len", 2)
    check(note(pg, "corner") == "true", "Fig. 4 at 10%: on a corner")
    slide(pg, "#strength", 21)
    check(note(pg, "flat") == "true" and pg.inner_text("#fit-word") == "Flat", "L1 at 10: every term dropped, a flat line")
    check(pg.inner_text("#notes-count") == "4 of 4", "all four field notes")
    check(pg.inner_text("#challenge-status").startswith("All four field notes!"), "the win line")
    check(pg.is_visible("#found"), "'What we found' opens")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:shrink')")
    check('"solved":true' in stored, "progress saved as solved")

    # dots: drag one at L1 and the bars can change; no leash on few dots refuses to draw
    kind(pg, "none")
    pg.click("#clear-dots"); pg.wait_for_timeout(60)
    box = pg.locator("#plot .fp__svg").bounding_box()
    for fx, fy in ((0.2, 0.5), (0.4, 0.3), (0.6, 0.6), (0.8, 0.4)):
        pg.mouse.click(box["x"] + box["width"] * fx, box["y"] + box["height"] * fy); pg.wait_for_timeout(50)
    check("can't be pinned down" in pg.inner_text("#fit-warn"), "four dots, no leash, 11 terms: refuses, and says why")
    kind(pg, "l2")
    check(pg.inner_text("#fit-warn") == "" and pg.inner_text("#r-used") == "11 of 11", "an L2 leash makes it drawable")
    pg.click("#reset-dots"); pg.wait_for_timeout(60)

    # phone: the paper stays pinned
    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/shrink/"); ph.wait_for_timeout(300)
    ph.evaluate("document.querySelector('#strength').scrollIntoView({block:'center'})"); ph.wait_for_timeout(200)
    top = ph.evaluate("document.querySelector('#plot').getBoundingClientRect().top")
    check(-5 <= top < 120, f"phone: the paper stays pinned (top {top:.0f}px)")
    check(ph.is_visible('.fit-foot [data-note="corner"] .nl') and ph.is_hidden('.fit-foot [data-note="corner"] .ns'), "phone: the field notes show their full names")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
