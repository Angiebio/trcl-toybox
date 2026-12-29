# tests/e2e/play_gan.py · play Toy 12.5 end to end in Chromium, the way a learner would.
# v0.4 · 29DEC2026 · Flame Johnson (polish) (v0.4: the first argument is a port or a base URL, like play_pounce)
# v0.3 · 24DEC2026 · Flame Johnson (v0.3: checks the verdict on the tour's own run, a partial find and the page's-settings twenty)
# v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: "Neither hump"; the stage's own Play on phones)
# Run: pnpm build, serve dist/ (python -m http.server 4436 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_gan.py 4436
# It walks the tour (Play, +10 rounds, the collapse at round 300, the hops to round 3,000, twenty
# forgers, a quicker detective), checks that the tour's own run earns no field note, earns the three
# notes from a clean slate with runs and settings of its own, checks free play and the phone layout,
# and prints "errors: []". It waits for results by polling, never by fixed pauses. Exits non-zero if
# a promise breaks.
import sys
import time
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4436"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
RATES_D = [0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5]
fails = []


def check(ok, what):
    print(("  ok  " if ok else "  FAIL ") + what)
    if not ok:
        fails.append(what)


def wait_for(pg, cond, secs=60):
    t = time.time()
    while time.time() - t < secs:
        try:
            if cond():
                return True
        except Exception:
            pass
        pg.wait_for_timeout(120)
    return False


def rnd(pg):
    return int(pg.inner_text("#r-round").replace(",", ""))


def note(pg, key):
    return pg.get_attribute(f'.fit-foot [data-note="{key}"]', "data-done")


def slide(pg, sel, i):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{i}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")


def finish(pg):
    pg.click("#train-play")
    return wait_for(pg, lambda: pg.inner_text("#train-play") == "Finished", 90)


def batch(pg):
    pg.click("#batch-go")
    return wait_for(pg, lambda: "cover both humps (" in pg.inner_text("#batch-read"), 120)


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/gan/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    wait_for(pg, lambda: pg.get_attribute("[data-bench]", "data-ready") == "true", 10)
    pg.select_option("#speed", "fast")

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i == 0:
            check(rnd(pg) == 0 and pg.inner_text("#fit-word") == "Neither hump", "step 1 starts at round 0, fakes between the humps")
            check(pg.locator("#naps .gn-arrow").count() == 21, "21 arrows carry random numbers up to fakes")
            pg.click("#train-play")
            check(wait_for(pg, lambda: rnd(pg) >= 60, 20), "Play trains")
            pg.click("#train-play")  # pause
            check(pg.inner_text("#train-play") == "Play on", "and pauses")
        if i == 1:
            check(rnd(pg) == 0, "step 2 starts the run over")
            for _ in range(3):
                pg.click("#step10")
            check(wait_for(pg, lambda: rnd(pg) == 30, 5), "+10 rounds three times reaches round 30")
            say = pg.inner_text("#tour-say")
            check("Round 30: my fakes are between" in say and "100% of them in the long-nap zone" in say, "Siggy reads where the fakes went")
        if i == 2:
            check(rnd(pg) == 300 and pg.inner_text("#r-long") == "100%" and pg.inner_text("#r-catnap") == "0%", "step 3 arrives at round 300, every fake a long nap")
            say = pg.inner_text("#tour-say")
            check("20-minute nap 0.90" in say and "80-minute nap 0.34" in say, "and reads the detective's scores (0.90, 0.34)")
        if i == 3:
            check(finish(pg), "Play runs to round 3,000")
            check(pg.inner_text("#r-hops") == "3", f"three hops ({pg.inner_text('#r-hops')})")
            say = pg.inner_text("#tour-say")
            check("round 600, round 1,560, round 2,430" in say and "catnaps only" in say, "Siggy names the hops and the ending")
            check(pg.locator("#ouch .gn-st").count() >= 4, "the strip records the stretches")
            check(note(pg, "hop") != "true", "the tour's own run earns no field note")
        if i == 4:
            check(batch(pg), "twenty forgers train")
            read = pg.inner_text("#batch-read")
            print("   ", read)
            check(read.startswith("4 of 20 cover both humps"), "4 of 20 at the page's settings (as the survey says)")
            check(pg.locator("#tiles .gn-tile").count() == 20 and pg.locator('#tiles .gn-tile[data-verdict="both"]').count() == 4, "20 tiles, 4 marked both")
            pg.click('#tiles .gn-tile[data-run="1"]')
            check(wait_for(pg, lambda: pg.input_value("#run-no") == "1", 5) and rnd(pg) == 0, "a tile loads its run onto the bench")
        if i == 5:
            slide(pg, "#rate-d", RATES_D.index(0.5))
            check(wait_for(pg, lambda: pg.inner_text("#rate-d-out") == "0.5", 5), "the detective's learning rate moves to 0.5")
            check(batch(pg), "twenty forgers train again")
            check(pg.inner_text("#batch-read").startswith("18 of 20"), f"18 of 20 with a quicker detective ({pg.inner_text('#batch-read')[:24]})")
            check("against 4 of 20" in pg.inner_text("#tour-say"), "Siggy compares with the page's settings")
            check(note(pg, "odds") == "true", "settings you chose: 'better odds'")
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))
    check(pg.inner_text("#tour-step").startswith("Free play"), "after the last Next: free play")
    check(all(pg.is_visible(f'[data-group="{g}"]') for g in ["train", "settings", "run", "batch"]), "free play shows the whole bench")

    # the challenge from a clean slate
    pg.evaluate("localStorage.clear()"); pg.reload()
    wait_for(pg, lambda: pg.get_attribute("[data-bench]", "data-ready") == "true", 10)
    pg.select_option("#speed", "fast")
    for _ in range(6):
        pg.click("#tour-next"); pg.wait_for_timeout(40)
    print("challenge:", pg.inner_text("#tour-title"), "|", pg.inner_text("#challenge-status"))
    check(pg.inner_text("#notes-count") == "0 of 3", "the challenge starts at 0 of 3")
    finish(pg)
    check(int(pg.inner_text("#r-hops")) >= 1 and note(pg, "hop") != "true", "the preset run hops, but it isn't yours: no note")
    st = pg.inner_text("#challenge-status")
    print("  wrong (the tour's run):", st, "| stage line:", pg.inner_text(".stage-say"))
    check("The tour's own run doesn't count" in st, "the tour's own run says it doesn't count")
    pg.click("#new-run")
    check(pg.input_value("#run-no") == "28", "New run steps to run no. 28")
    finish(pg)
    check(note(pg, "hop") == "true", f"run 28 hops ({pg.inner_text('#r-hops')}): 'caught hopping'")
    st = pg.inner_text("#challenge-status")
    print("  partial:", st)
    check(st.startswith("\u2713 Caught hopping! 1 of 3 done. Next:"), "a partial find says so, and what's next")
    pg.fill("#run-no", "1"); pg.dispatch_event("#run-no", "change")
    check(wait_for(pg, lambda: rnd(pg) == 0, 5), "run no. 1 typed in")
    finish(pg)
    check(pg.inner_text("#fit-word") == "Both humps" and note(pg, "both") == "true", "run 1 ends on both humps: 'both humps'")
    batch(pg)
    st = pg.inner_text("#challenge-status")
    print("  twenty at the page's settings:", st)
    check(st.startswith("These twenty used the page's settings") and note(pg, "odds") != "true", "the page's settings' twenty don't count, and it says so")
    slide(pg, "#rate-d", RATES_D.index(0.5))
    batch(pg)
    check(note(pg, "odds") == "true", "18 of 20 with the detective at 0.5: 'better odds'")
    check(pg.inner_text("#notes-count") == "3 of 3", "all three field notes")
    check(pg.is_visible("#found"), "'What we found' opens")
    stored = pg.evaluate("localStorage.getItem('trcl-toys:gan')")
    check('"solved":true' in stored, "progress saved as solved")

    # phone: both figures pinned above the controls, nothing sideways
    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/gan/")
    wait_for(ph, lambda: ph.get_attribute("[data-bench]", "data-ready") == "true", 10)
    ph.evaluate("document.querySelector('#train-play').scrollIntoView({block:'center'})"); ph.wait_for_timeout(200)
    check(ph.is_visible("#stage-play") and not pg.is_visible("#stage-play"), "the stage's own Play shows on phones only")
    ph.click("#stage-play")
    check(wait_for(ph, lambda: rnd(ph) > 0, 10), "phone: the stage's Play trains without scrolling to the panel")
    ph.click("#stage-play")
    top = ph.evaluate("document.querySelector('#naps').getBoundingClientRect().top")
    bottom = ph.evaluate("document.querySelector('.stage-col').getBoundingClientRect().bottom")
    check(-5 <= top < 60, f"phone: Fig. 1 stays pinned (top {top:.0f}px)")
    check(bottom < 450, f"phone: the pinned stage leaves room below (bottom {bottom:.0f}px)")
    ph.click("#tour-free")
    ph.evaluate("document.querySelector('#batch-go').scrollIntoView({block:'center'})")
    ph.click("#batch-go")
    wait_for(ph, lambda: "cover both humps (" in ph.inner_text("#batch-read"), 120)
    sw = ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
    check(sw <= 0, f"phone: no sideways scroll, tiles showing ({sw}px)")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
