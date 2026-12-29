# tests/e2e/play_interpolate.py · play Toy 6.2 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson (v0.2, verdict fixer vC: the verdict line on arrival, after a
#   width that misses the hug and after a note; full note names on a phone)
# v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
# Run: pnpm build, serve dist/ (python -m http.server 4426 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_interpolate.py 4426
# It walks the tour (picket fence, shaky, the nudge, the refusal, the wobbly day, the leash), earns
# the four field notes from a clean slate, checks the phone layout, and prints "errors: []".
# It exits non-zero if a promise breaks.
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4426"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
WIDTHS = [0.25, 0.35, 0.5, 0.7, 1, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 10]
LEASHES = [0, 1e-5, 1e-4, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 1]
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def slide(pg, sel, i):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{i}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")
    pg.wait_for_timeout(60)


def width(pg, sigma):
    slide(pg, "#width", WIDTHS.index(sigma))


def status_is(pg, pred, what, tries=40):
    # poll, don't sleep: the line is written on the next render after a move
    for _ in range(tries):
        t = pg.inner_text("#challenge-status")
        if pred(t):
            break
        pg.wait_for_timeout(50)
    check(pred(t), f"{what}: {t!r}")
    return t


def note(pg, key):
    return pg.get_attribute(f'.fit-foot [data-note="{key}"]', "data-done")


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/interpolate/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(500)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            check(pg.inner_text("#fit-word") == "Picket fence", "step 1 opens on a picket fence")
            check(pg.inner_text("#r-through") == "0", f"the curve passes through every dot ({pg.inner_text('#r-through')})")
            width(pg, 1)
            check(pg.inner_text("#fit-word") == "Through every dot", "widening fills in the gaps")
            check(note(pg, "picket") != "true", "a picket fence the learner didn't make earns nothing")
        if i == 1:
            check(pg.locator("#plot .fp-curve--part").count() > 0, "step 2 shows the separate bumps")
            check(pg.locator("#plot .fp-curve--truth").count() == 1, "and her real rhythm")
        if i == 2:
            for s in [1.5, 2, 2.5, 3, 3.5, 4]:  # a drag passes through every notch on the way
                width(pg, s)
            check(pg.inner_text("#fit-word") == "Shaky", "4 hours is shaky")
            check("million" in pg.inner_text("#r-shaky"), f"shakiness in the millions ({pg.inner_text('#r-shaky')})")
            pg.click("#nudge"); pg.wait_for_timeout(100)
            read = pg.inner_text("#nudge-read")
            print("   nudge at 4 h:", read)
            check("weights moved by up to" in read and pg.locator("#plot .fp-curve--ghost").count() == 1, "the nudge reports both moves and keeps the old curve")
            check(note(pg, "shaky") == "true", "making it shaky yourself earns 'shaky'")
            check(note(pg, "hug") == "true", "passing through the hugging widths on the way earns 'hug'")
        if i == 3:
            width(pg, 7)
            check(pg.inner_text("#fit-word") == "Can't trust it" and "won't draw" in pg.inner_text("#fit-warn"), "7 hours: the toy refuses to draw")
            check(pg.locator("#plot .fp-curve--main").count() == 0, "and draws no curve")
            print("   card:", pg.inner_text("#tour-say")[:90])
        if i == 4:
            check(pg.is_checked('input[name="data"][value="day"]'), "step 5 switches to one day's checks")
            offs = []
            for s in WIDTHS:
                width(pg, s)
                t = pg.inner_text("#r-off")
                if t != "–":
                    offs.append(float(t))
            bench = float(pg.inner_text("#bench-read").split("off by ")[1].split(" ")[0])
            check(abs(min(offs) - bench) < 0.0011, f"the benchmark on screen is the best curve through every dot ({min(offs):.3f} vs {bench:.3f})")
        if i == 5:
            slide(pg, "#leash", LEASHES.index(0.01))
            off = float(pg.inner_text("#r-off"))
            bench = float(pg.inner_text("#bench-read").split("off by ")[1].split(" ")[0])
            check(off < bench and pg.inner_text("#fit-word") == "Smoothed", f"a leash at 3 hours beats today's best curve through every dot ({off} < {bench})")
            check(note(pg, "smooth") == "true", "and earns 'smooth the wobbles'")
        pg.click("#tour-next")
        pg.wait_for_timeout(80)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")

    # the challenge from a clean slate
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(400)
    for _ in range(6):
        pg.click("#tour-next"); pg.wait_for_timeout(60)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#notes-count") == "0 of 4", "the challenge starts at 0 of 4")
    status_is(pg, lambda t: "doesn't count" in t and t.endswith("0 of 4 notes."), "on arrival the line says the tour's width doesn't count")
    # a near miss first: at 1.25 h the curve is off her rhythm by 0.126, and the hug needs under 0.1
    width(pg, 1.25)
    status_is(pg, lambda t: t.startswith("Not yet: off her rhythm by 0.126; Hug the rhythm needs under 0.1") and t.endswith("0 of 4 notes."), "a near miss gets a not-yet with the number and the target")
    width(pg, 1.5)
    check(note(pg, "hug") == "true", "1.5 hours: hug the rhythm")
    status_is(pg, lambda t: t.startswith("\u2713 Hug the rhythm! 1 of 4 notes. Next: Picket fence"), "a partial: the note named, the count, and what's next")
    width(pg, 0.35)
    check(note(pg, "picket") == "true", "a narrow width: picket fence")
    width(pg, 2.5)
    check(note(pg, "hug") == "true", "2.5 hours: hug the rhythm")
    width(pg, 5)
    check(note(pg, "shaky") == "true", "5 hours: shaky")
    pg.click('input[name="data"][value="day"]', force=True); pg.wait_for_timeout(80)
    pg.click('input[name="bumps"][value="few"]', force=True); pg.wait_for_timeout(80)
    width(pg, 3)
    best = None
    for k in range(3, 12):
        slide(pg, "#count", k)
        t = pg.inner_text("#r-off")
        if t != "–" and (best is None or float(t) < best[1]):
            best = (k, float(t))
        if note(pg, "smooth") == "true":
            break
    check(note(pg, "smooth") == "true", f"a few bumps smooth the wobbly day (best seen {best})")
    check(pg.inner_text("#notes-count") == "4 of 4", "all four field notes")
    check(pg.inner_text("#challenge-status").startswith("All four field notes!"), "the win line")
    check(pg.is_visible("#found"), "'What we found' opens")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:interpolate')")
    check('"solved":true' in stored, "progress saved as solved")

    # phone: the paper stays pinned above the controls
    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/interpolate/"); ph.wait_for_timeout(300)
    ph.evaluate("document.querySelector('#width').scrollIntoView({block:'center'})"); ph.wait_for_timeout(200)
    top = ph.evaluate("document.querySelector('#plot').getBoundingClientRect().top")
    check(-5 <= top < 120, f"phone: the paper stays pinned (top {top:.0f}px)")
    sw = ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check(sw <= 0, f"phone: no sideways scroll ({sw}px)")
    check(ph.is_visible('.fit-foot [data-note="smooth"] .nl') and ph.is_hidden('.fit-foot [data-note="smooth"] .ns'), "phone: the field notes show their full names")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
