# tests/e2e/play_scaling.py · play Toy 2.6 end to end in Chromium, the way a learner would.
# v0.3 · 29DEC2026 · Flame Johnson (polish) (v0.3: the first argument is a port or a base URL, like play_pounce)
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (24DEC2026): the verdict line. After a wrong attempt and a partly right one, the plain answer in
#   #challenge-status (and the line in the stage) is checked, polled rather than slept on.
# v0.1 · 23DEC2026 · Flame Johnson
# Run: pnpm build, serve dist/ (python -m http.server 4405 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_scaling.py [port]
# The lines to read: the tour titles, the stretch for each ruler, the growth chart that never moves
# when the ruler does, the one-step solve on the round bowl, the blep, and "errors: []".
import sys
from playwright.sync_api import sync_playwright

ARG = sys.argv[1] if len(sys.argv) > 1 else "4405"
U = (ARG if ARG.startswith("http") else f"http://127.0.0.1:{ARG}").rstrip("/")
SIZES = [0.001, 0.002, 0.003, 0.005, 0.007, 0.01, 0.012, 0.013, 0.014, 0.02, 0.03, 0.05, 0.07, 0.1, 0.12, 0.14, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]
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


def size(pg, s):
    pg.eval_on_selector("#size", f"(el)=>{{el.value='{SIZES.index(s)}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")


def walk(pg, cap=40):
    """Press Walk; wait until she arrives, flies off, tires, or passes `cap` steps."""
    pg.click("#walk-btn")
    pg.wait_for_function(f"""() => {{ const s = document.querySelector('#walk-status').dataset.state;
      return s === 'arrived' || s === 'flew' || s === 'tired' || +document.querySelector('#r-step').textContent >= {cap}; }}""", timeout=60000)
    pg.wait_for_timeout(150)
    if pg.inner_text("#walk-btn") == "Pause":
        pg.click("#walk-btn")
    return pg.inner_text("#walk-status"), pg.inner_text("#r-step")


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/scaling/")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.wait_for_timeout(400)

    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        pg.click("#tour-next")
        pg.wait_for_timeout(60)
    print("tour:", " | ".join(titles))

    # free play: flip the switches, read the stretch, and watch the growth chart stay put
    pg.click("#tour-back"); pg.wait_for_timeout(80)  # the challenge step: from birth, 0.01
    line0 = pg.inner_text("#fit-line")
    stretches = {}
    for c, s in [(False, False), (False, True), (True, False), (True, True)]:
        pg.set_checked("#center", c); pg.set_checked("#scale", s); pg.wait_for_timeout(100)
        stretches[(c, s)] = pg.inner_text("#r-stretch")
        check(pg.inner_text("#fit-line") == line0, f"center={c} scale={s}: the growth chart's line is unchanged ({pg.inner_text('#fit-line')})")
    print("stretch:", stretches)
    check(stretches[(False, False)].startswith("768") and stretches[(True, True)].startswith("1.0"), "stretch 768 from birth, 1.0 standardized")

    # from birth: the fastest step size still takes hundreds of steps
    pg.set_checked("#center", False); pg.set_checked("#scale", False); pg.wait_for_timeout(80)
    size(pg, 0.013)
    st, n = walk(pg, cap=40)
    print("from birth at 0.013:", st, n)
    check(int(n) >= 40 and not st.startswith("On her"), "from birth, still walking after 40 steps at the best step size")

    # mid-walk, flipping the rulers carries her line across: the growth chart must not jump (GPT's P1)
    mid = pg.inner_text("#fit-line")
    pg.set_checked("#center", True); pg.set_checked("#scale", True); pg.wait_for_timeout(120)
    check(pg.inner_text("#fit-line") == mid, f"mid-walk ruler switch keeps her line ({mid})")
    check(pg.is_visible(".ls__paw"), "the paw print stays on the map after a switch")

    # the verdict line: a walk on a half-squashed hill, then the right hill at too small a rate
    pg.set_checked("#center", True); pg.set_checked("#scale", False); pg.wait_for_timeout(80)
    pg.click("#paw-btn"); size(pg, 0.1); walk(pg, cap=600)
    check(said(pg, "Not yet: 10 steps") and said(pg, "no learning rate can do it in 3"), "a slow walk on a half-squashed hill: 'Not yet', and why")
    check(said(pg, "Not yet", ".stage-say"), "the verdict shows in the pinned stage")
    check(pg.get_attribute("#walk-status", "data-verdict") == "short", "a 10-step arrival isn't painted green")
    pg.set_checked("#scale", True); pg.wait_for_timeout(80); pg.click("#paw-btn"); size(pg, 0.1); walk(pg, cap=600)
    check(said(pg, "This hill can do it: try a bigger learning rate"), "the squashed hill at too small a rate: try a bigger one")

    # standardized: one step at 0.5 (a new walk starts at the paw print)
    size(pg, 0.5)
    pg.click("#step-btn"); pg.wait_for_timeout(200)
    print("standardized at 0.5, one step:", pg.inner_text("#walk-status"), pg.inner_text("#r-step"))
    check(pg.inner_text("#walk-status").startswith(("On her cushion", "Home in 1 step")) and pg.inner_text("#r-step") == "1", "standardized, 0.5: the cushion in one step")
    check(pg.inner_text('.ls-foot [data-hill-best="both"]') == "1", "the tracker keeps her best on the round bowl")
    check(pg.inner_text("#challenge-status").startswith("Squashed"), "challenge solved")
    check("blep" in (pg.get_attribute("#tour-face", "src") or ""), "Siggy bleps")
    check(pg.is_visible("#found"), "'What we found' opens after a solve")
    check('"solved":true' in pg.evaluate("localStorage.getItem('trcl-toys:scaling')"), "progress saved as solved")

    # a tapped start is carried across rulers as the same line
    box = pg.locator("#map .ls__plot").bounding_box()
    pg.mouse.click(box["x"] + box["width"] * 0.25, box["y"] + box["height"] * 0.25); pg.wait_for_timeout(120)
    tapped = pg.inner_text("#fit-line")
    pg.set_checked("#scale", False); pg.wait_for_timeout(120)
    check(pg.inner_text("#fit-line") == tapped, "a tapped start keeps its line when the ruler changes")
    check("paw print" in pg.inner_text("#challenge-status") or pg.inner_text("#challenge-status").startswith("Squashed"), "status stays honest away from the paw print")

    # instructor view
    pg.click("#instructor-toggle"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.documentElement.classList.contains('instructor')"), "instructor view")

    # phone + reduced motion
    rm = b.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    rm.on("pageerror", lambda e: errs.append("rm: " + str(e)))
    rm.goto(U + "/scaling/"); rm.wait_for_timeout(300)
    rm.click("#tour-free"); rm.click("#step-btn"); rm.wait_for_timeout(100)
    check(rm.evaluate("getComputedStyle(document.querySelector('#map .ls__walker')).transitionDuration").startswith("0s"), "reduced motion: no gliding")
    rm.evaluate("document.querySelector('#size').scrollIntoView({block:'center'})"); rm.wait_for_timeout(200)
    top = rm.evaluate("document.querySelector('#map').getBoundingClientRect().top")
    check(-5 <= top < 120, f"phone: the map stays in view while the step size is in reach (map top {top:.0f}px)")
    over = rm.evaluate("[...document.querySelectorAll('.ls-foot .note')].some(n => n.getBoundingClientRect().right > document.querySelector('.ls-stage').getBoundingClientRect().right + 1)")
    check(not over, "phone: the hill chips fit inside the stage")

    print("errors:", errs)
    check(not errs, "no page errors")
    b.close()

print("FAILED:" if fails else "all good", fails if fails else "")
sys.exit(1 if fails else 0)
