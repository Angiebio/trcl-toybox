# tests/e2e/play_holdout.py · play Toy 5.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: the verdict line on arrival, after a wrong wiggle and after
#   a note; full note names on a phone)
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4415 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_holdout.py 4415
# It prints the tour titles, the quiz pick moving on reshuffle, the turns, the honest open, the
# peeks flattering, "4 of 4", and "errors: []". It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4415"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def wiggle(pg, d):
    pg.eval_on_selector("#wiggle", f"(el)=>{{el.value='{d}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(60)


def mode(pg, m):
    pg.click(f'input[name="mode"][value="{m}"]', force=True)
    pg.wait_for_timeout(80)


def note(pg, key):
    return pg.get_attribute(f'.fit-foot [data-note="{key}"]', "data-done")


def status_is(pg, pred, what, tries=40):
    # poll, don't sleep: the line is written on the next render after a move
    for _ in range(tries):
        t = pg.inner_text("#challenge-status")
        if pred(t):
            break
        pg.wait_for_timeout(50)
    check(pred(t), f"{what}: {t!r}")
    return t


def best(pg, which):
    """The wiggle with the lowest value on the current quiz or turns line, read the way a learner reads Fig. 2."""
    vals = []
    for d in range(9):
        wiggle(pg, d)
        vals.append(float(pg.inner_text("#r-quiz")))
    return vals.index(min(vals))


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/holdout/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(500)

    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title"))
        if i == 1:
            check(pg.locator("#plot .fp-dot--hidden").count() == 10, "step 2: ten hollow quiz dots")
        if i == 3:
            check(pg.locator("#plot path.fp-dot--practice").count() > 0, "step 4: groups get their own shapes")
            pg.eval_on_selector("#turn", "(el)=>{el.value='2';el.dispatchEvent(new Event('input',{bubbles:true}))}"); pg.wait_for_timeout(80)
            check(pg.locator("#plot .fp-dot--hidden").count() == 8, "Turn 2: one group of 8 sits out")
            check(pg.inner_text("#r-quiz-k").startswith("Turn 2"), "the readout names the turn")
        if i == 5:
            check(pg.inner_text("#r-env") != "sealed", "step 6 opens the envelope for the peeking demo")
            pg.click("#peek-ten"); pg.click("#peek-ten"); pg.wait_for_timeout(120)
            read = pg.inner_text("#peek-read")
            print("   step 6 after 20 peeks:", read)
            check("20 peeks" in read, "twenty peeks")
            check("peeked" in pg.inner_text("#r-env"), "the envelope score is stamped peeked")
        pg.click("#tour-next")
        pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")
    check(note(pg, "flatter") == "true", "the step-6 peeks (the learner's own presses) earn 'caught flattering'")

    # the challenge from a clean slate
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
    for _ in range(7):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    status_is(pg, lambda t: "doesn't count" in t and t.endswith("0 of 4 notes."), "on arrival the line says the tour's wiggle doesn't count")
    mode(pg, "quiz")
    # a wrong move first: wiggle 8 (a teen's guess) is not the quiz's pick, and the line says how far off
    wiggle(pg, 8)
    if note(pg, "quiz") != "true":
        rq = pg.inner_text("#r-quiz")
        status_is(pg, lambda t: t.startswith(f"Not yet: quiz miss {rq} at wiggle 8; the lowest in Fig. 2 is") and t.endswith("0 of 4 notes."), "a wrong wiggle gets a not-yet with its quiz miss and the lowest")
    # then the hunt, the way a learner reads Fig. 2 a wiggle at a time: the line names the note the moment it lands
    for d in range(9):
        wiggle(pg, d)
        if note(pg, "quiz") == "true":
            break
    status_is(pg, lambda t: t.startswith("\u2713 Quiz pick! 1 of 4 notes. Next: reshuffle"), "a partial: the note named, the count, and what's next")
    q = best(pg, "quiz"); wiggle(pg, q)
    check(note(pg, "quiz") == "true", f"setting the quiz's pick (wiggle {q}) earns 'quiz pick'")
    picks = {q}
    for _ in range(6):
        pg.click("#reshuffle"); pg.wait_for_timeout(60)
        picks.add(best(pg, "quiz"))
        if note(pg, "luck") == "true":
            break
    check(note(pg, "luck") == "true", f"reshuffling shows a different pick (saw {sorted(picks)})")
    mode(pg, "turns")
    c = best(pg, "turns"); wiggle(pg, c)
    pg.click("#open-env"); pg.wait_for_timeout(100)
    print("   honest open:", pg.inner_text("#env-read"))
    check(note(pg, "honest") == "true", f"opening at the turns' pick (wiggle {c}) earns 'honest score'")
    check(pg.inner_text("#fit-word") == "Honest score", "the word under the paper says Honest score")
    check(pg.locator("#plot .fp-dot--test").count() == 20, "the envelope's 20 checks appear")
    wiggle(pg, (c + 1) % 9)
    check("peeked" in pg.inner_text("#r-env") and pg.inner_text("#fit-word") == "Peeked", "moving the wiggle after opening stamps it peeked")
    for _ in range(2):
        pg.click("#peek-ten"); pg.wait_for_timeout(60)
    check(note(pg, "flatter") == "true", "twenty peeks: caught flattering")
    check(pg.inner_text("#notes-count") == "4 of 4", "all four field notes")
    check(pg.inner_text("#challenge-status").startswith("All four field notes!"), "the win line")
    check(pg.is_visible("#found"), "'What we found' opens")
    pg.click("#seal-env"); pg.wait_for_timeout(80)
    check(pg.inner_text("#r-env") == "sealed" and pg.locator("#plot .fp-dot--test").count() == 0, "Seal a new envelope closes it again")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:holdout')")
    check('"solved":true' in stored, "progress saved as solved")

    # phone: the paper stays pinned above the controls
    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/holdout/"); ph.wait_for_timeout(300)
    ph.evaluate("document.querySelector('#wiggle').scrollIntoView({block:'center'})"); ph.wait_for_timeout(200)
    top = ph.evaluate("document.querySelector('#plot').getBoundingClientRect().top")
    check(-5 <= top < 120, f"phone: the paper stays pinned (top {top:.0f}px)")
    check(ph.is_visible('.fit-foot [data-note="luck"] .nl') and ph.is_hidden('.fit-foot [data-note="luck"] .ns'), "phone: the field notes show their full names")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
