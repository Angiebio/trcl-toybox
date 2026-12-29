# tests/e2e/play_early-stop.py · play Toy 5.7 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: the verdict line on arrival, after a run
#   paused short, at an impatient stop and when the note lands; Stop here then Open earns the honest
#   score; the chip says "Too impatient" on a phone, as the card does)
# v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
# Run: pnpm build, serve dist/ (python -m http.server 4426 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_early-stop.py 4426
# It walks the tour (train to the end, an impatient stop and what came after, a patient stop, the
# envelope, a new world), earns the four field notes again from a clean slate, checks the phone
# layout, and prints "errors: []". It exits non-zero if a promise breaks.
import sys
import time
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4426"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
PATIENCES = [1, 3, 10, 30, 100]
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def steps(pg):
    return int(pg.inner_text("#r-step").replace(",", ""))


def wait_for(pg, cond, secs=40):
    t = time.time()
    while time.time() - t < secs:
        if cond():
            return True
        pg.wait_for_timeout(150)
    return False


def patience(pg, p):
    pg.eval_on_selector("#patience", f"(el)=>{{el.value='{PATIENCES.index(p)}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(60)


def note(pg, key):
    return pg.get_attribute(f'.fit-foot [data-note="{key}"]', "data-done")


def status_is(pg, pred, what, secs=10):
    # poll, don't sleep: the line follows the run frame by frame
    ok = wait_for(pg, lambda: pred(pg.inner_text("#challenge-status")), secs)
    t = pg.inner_text("#challenge-status")
    check(ok, f"{what}: {t!r}")
    return t


def stopped(pg):
    return pg.inner_text("#fit-word") == "Kept the best"


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/early-stop/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(500)
    pg.select_option("#speed", "fast")

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            start_prac, start_quiz = float(pg.inner_text("#r-prac")), float(pg.inner_text("#r-quiz"))
            pg.click("#train-play")
            check(wait_for(pg, lambda: pg.inner_text("#fit-word") == "Finished", 60), "Play trains to the end")
            prac, quiz = float(pg.inner_text("#r-prac")), float(pg.inner_text("#r-quiz"))
            print(f"   start practice {start_prac} quiz {start_quiz}; end practice {prac} quiz {quiz}")
            check(prac < start_prac / 3 and quiz > start_quiz, "practice fell a long way while the quiz ended worse than it started")
            check("3,780" in pg.inner_text("#chart-read"), "Fig. 2 rings the quiz's best at step 3,780")
            check(note(pg, "over") == "true", "training to the end earns 'overtrained'")
        if i == 1:
            check(pg.inner_text("#r-step") == "50,000", "step 2 keeps the finished run")
            check("50,000 steps" in pg.inner_text("#tour-say"), "and Siggy reads it out")
        if i == 2:
            check(pg.inner_text("#r-step") == "0" and pg.is_checked("#auto"), "step 3 starts over with stopping by patience on")
            patience(pg, 1)
            pg.click("#train-play")
            check(wait_for(pg, lambda: stopped(pg)), "patience 1 stops by itself")
            check(pg.inner_text("#r-step") == "20", f"at step 20 ({pg.inner_text('#r-step')})")
            check("I stopped at step 20" in pg.inner_text("#tour-say"), "Siggy says where she stopped")
            check(pg.inner_text("#train-play") == "Keep training", "the button offers to keep training")
            pg.click("#train-play")
            check(wait_for(pg, lambda: "There it is" in pg.inner_text("#tour-say")), "keeping on, the quiz beats the kept curve")
            pg.click("#train-play")  # pause
            check(note(pg, "impatient") == "true", "which earns 'too impatient'")
        if i == 3:
            patience(pg, 30)
            pg.click("#train-play")
            check(wait_for(pg, lambda: stopped(pg)), "patience 30 stops by itself")
            check(pg.inner_text("#r-step") == "4,080" and "3,780" in pg.inner_text("#stop-read"), f"at 4,080, keeping step 3,780 ({pg.inner_text('#r-step')})")
            check(note(pg, "patient") == "true", "'patient'")
            check(pg.locator("#plot .fp-curve--kept").count() == 1, "the kept curve shows as green dashes")
        if i == 4:
            check(stopped(pg) and pg.inner_text("#r-step") == "4,080", "step 5 arrives already stopped (the tour trained it)")
            pg.click("#open-env")
            pg.wait_for_timeout(100)
            read = pg.inner_text("#env-read")
            print("   envelope:", read)
            check("the envelope says" in read and pg.locator("#plot .fp-dot--test").count() == 20, "opening shows the envelope's 20 checks and its score")
            check(note(pg, "honest") == "true", "'honest score'")
        if i == 5:
            pg.click("#new-world")
            pg.wait_for_timeout(100)
            check(pg.inner_text("#world-out") == "world no. 16", "New world steps to world 16")
        pg.click("#tour-next")
        pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    # the challenge from a clean slate
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
    pg.select_option("#speed", "fast")
    for _ in range(6):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#notes-count") == "0 of 4", "the challenge starts at 0 of 4")
    check(pg.is_disabled("#open-env"), "the envelope can't open before a stop")
    status_is(pg, lambda t: "the tour's runs don't count" in t and t.endswith("0 of 4 notes."), "on arrival the line says the tour's runs don't count")
    # a wrong try first: train a moment and pause (a teen's first press), far short of overtraining
    pg.click("#train-play"); wait_for(pg, lambda: steps(pg) > 0, 10); pg.click("#train-play")
    status_is(pg, lambda t: t.startswith("Not yet: paused at ") and "steps; Overtrained needs 20,000+" in t and t.endswith("0 of 4 notes."), "a short run gets a not-yet that says how far off")
    pg.click("#restart")
    pg.check("#auto"); patience(pg, 1)
    pg.click("#train-play"); wait_for(pg, lambda: stopped(pg))
    status_is(pg, lambda t: t.startswith("Stopped at step") and "Keep training" in t, "an impatient stop says what to try next")
    pg.click("#train-play"); wait_for(pg, lambda: note(pg, "impatient") == "true")
    status_is(pg, lambda t: t.startswith("\u2713 Too impatient! 1 of 4 notes. Next:"), "a partial: the note named, the count, and what's next")
    pg.click("#train-play")
    check(note(pg, "impatient") == "true", "an impatient stop, beaten after")
    pg.click("#restart"); patience(pg, 100)
    pg.click("#train-play"); wait_for(pg, lambda: stopped(pg))
    check(note(pg, "patient") == "true", f"patience 100 is patient too (stopped at {pg.inner_text('#r-step')})")
    pg.click("#open-env"); pg.wait_for_timeout(80)
    check(note(pg, "honest") == "true", "the envelope opened after a stop")
    pg.click("#restart"); pg.uncheck("#auto")
    pg.click("#train-play"); wait_for(pg, lambda: steps(pg) >= 20000, 60)
    wait_for(pg, lambda: note(pg, "over") == "true", 20)
    check(note(pg, "over") == "true", "training on past 20,000 steps: overtrained")
    check(pg.inner_text("#notes-count") == "4 of 4", "all four field notes")
    check(pg.inner_text("#challenge-status").startswith("All four field notes!"), "the win line")
    check(pg.is_visible("#found"), "'What we found' opens")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:early-stop')")
    check('"solved":true' in stored, "progress saved as solved")

    # Stop here, then open: a stop by hand counts for the honest score (it used to earn nothing)
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
    pg.select_option("#speed", "fast")
    for _ in range(6):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    pg.click("#train-play"); wait_for(pg, lambda: steps(pg) > 300, 20); pg.click("#train-play")
    pg.click("#keep-best"); pg.wait_for_timeout(80)
    status_is(pg, lambda t: t.startswith("Stopped. Now open the envelope"), "a stop by hand points to the envelope")
    pg.click("#open-env"); pg.wait_for_timeout(80)
    check(note(pg, "honest") == "true", "Stop here, then open the envelope: an honest score")
    status_is(pg, lambda t: t.startswith("\u2713 Honest score! 1 of 4 notes."), "and the line says so")

    # phone: the paper and the chart stay pinned above the controls
    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/early-stop/"); ph.wait_for_timeout(300)
    ph.evaluate("document.querySelector('#train-play').scrollIntoView({block:'center'})"); ph.wait_for_timeout(200)
    top = ph.evaluate("document.querySelector('#plot').getBoundingClientRect().top")
    chart = ph.evaluate("document.querySelector('#chart').getBoundingClientRect().bottom")
    check(-5 <= top < 120, f"phone: the paper stays pinned (top {top:.0f}px)")
    check(chart < 560, f"phone: the chart is pinned too, and leaves room below (bottom {chart:.0f}px)")
    sw = ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check(sw <= 0, f"phone: no sideways scroll ({sw}px)")
    check(ph.is_visible('.fit-foot [data-note="impatient"] .nl') and ph.inner_text('.fit-foot [data-note="impatient"] .nl') == "Too impatient", "phone: the chip says Too impatient, the card's word")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
