# tests/e2e/play_next-letter.py · play Toy 8.2 end to end in Chromium, the way a learner would.
# v0.2 · 24DEC2026 · Flame Johnson (v0.2: the learner's guesses in their own row; the caption by mode)
# Run: pnpm build, serve dist/ (python -m http.server 4434 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_next-letter.py 4434
# The lines to read: the seven tour titles; ten letters of new story 1 typed on the keyboard (you 10, the model
# fewer); the two g's of "siggy" (g, then y); "sigg" sure and "siggy " torn in the words box; new story 1 on the
# tape (its bits); writing cold (a loop) and hot (new words); the challenge's four ticks, one by one, by hand;
# solved kept after a reload; free play; the phone shape, no page overflow, the pinned stage's height; "errors: []".
# Every wait polls for the page to change (no fixed pauses for results).
import sys
from playwright.sync_api import sync_playwright

PORT = sys.argv[1] if len(sys.argv) > 1 else "4434"
U = f"http://127.0.0.1:{PORT}"


def text(pg, sel):
    return pg.inner_text(sel).replace("\n", " ")


def changed(pg, sel, before, timeout=3000):
    """Wait until an element's text differs from `before` (poll, don't sleep)."""
    pg.wait_for_function("([s, b]) => document.querySelector(s) && document.querySelector(s).innerText !== b", arg=[sel, before], timeout=timeout)
    return text(pg, sel)


def nxt(pg):
    before = pg.inner_text("#tour-title")
    pg.locator("#tour-next").click()
    pg.wait_for_function("(b) => document.querySelector('#tour-title').innerText !== b", arg=before, timeout=3000)


def slide(pg, sel, v):
    pg.eval_on_selector(sel, f"(el)=>{{el.value='{v}';el.dispatchEvent(new Event('input',{{bubbles:true}}))}}")


def story(pg, label):
    """A story's text, read from the page's own list of stories (the h3 names its pile and number)."""
    return pg.evaluate("(l) => [...document.querySelectorAll('.nl-stories article')].find((a) => a.querySelector('h3').textContent.includes(l)).querySelector('p').textContent", label)


def ticks(pg):
    return {t: pg.get_attribute(f'.tracker [data-tick="{t}"]', "data-done") for t in ["beat", "sure", "loop", "invent"]}


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/next-letter/"); pg.evaluate("localStorage.clear()"); pg.reload()
    pg.wait_for_selector("[data-bench][data-ready='true']")
    titles = []
    for i in range(7):
        titles.append(pg.inner_text("#tour-title"))
        if i < 6: nxt(pg)
    print("tour:", " | ".join(titles))

    pg.click("#reset"); pg.wait_for_function("document.querySelector('#tour-title').innerText === 'Guess the next letter'")
    print("step1 start:", text(pg, "#nl-say"), "| shares hidden:", pg.is_hidden("#nl-shares"))
    s1 = story(pg, "sealed (new 1)")
    pg.locator("#tour-next").focus()   # a learner who just clicked Next, then starts typing (spaces included)
    for i, ch in enumerate(s1[:10]):
        before = text(pg, "#nl-score")
        pg.keyboard.press("Space" if ch == " " else ch)
        changed(pg, "#nl-score", before)
    print("step1 after 10 typed letters:", text(pg, "#nl-score"))
    print("step1 readout:", text(pg, "#nl-say"))
    print("step1 shares:", text(pg, "#nl-sh-head"), "|", text(pg, "#nl-sh-foot"))
    print("step1 your-guess boxes (right):", pg.eval_on_selector_all("#nl-tape .nl-ybox.right", "e => e.length"), "| its boxes (right):", pg.eval_on_selector_all("#nl-tape .nl-gbox.right", "e => e.length"))

    nxt(pg)
    print("step2 preset (column 3, the first g):", text(pg, "#nl-look-say"))
    for col in (4, 3):
        before = text(pg, "#nl-look-say")
        pg.locator("#nl-tape .tp-hit").nth(col).click()
        print(f"step2 tap column {col}:", changed(pg, "#nl-look-say", before))

    nxt(pg)
    for words in ("sigg", "siggy "):
        before = text(pg, "#nl-say")
        pg.fill("#nl-text", words)
        changed(pg, "#nl-say", before)
        print(f"step3 typed {words!r}:", text(pg, "#nl-sh-head"), text(pg, "#nl-bars").replace(" ", ""), "|", text(pg, "#nl-say"))

    nxt(pg)
    print("step4 studied story A:", text(pg, "#nl-say"), "| surprise bars:", pg.eval_on_selector_all("#nl-tape .nl-sur", "e => e.length"))
    before = text(pg, "#nl-say")
    pg.select_option("#nl-story", "new1")
    print("step4 new story 1:", changed(pg, "#nl-say", before))

    nxt(pg)
    print("step5 preset:", text(pg, "#nl-say"))
    print("step5 caption (write):", pg.inner_text("#nl-key-mode")[:60], "| guess row says:", pg.evaluate("[...document.querySelectorAll('#nl-tape .tp-labels text')].map(t => t.textContent).join(' / ')"))
    temps = pg.evaluate("[...document.querySelectorAll('#nl-temp')].length")
    for idx, label in ((0, "0.2"), (10, "1.5")):
        before = text(pg, "#nl-say")
        slide(pg, "#nl-temp", idx)
        changed(pg, "#nl-say", before)
        print(f"step5 temperature {pg.inner_text('#nl-temp-out')}:", text(pg, "#nl-say"))
    print("step5 ticks so far (all by hand):", ticks(pg))

    nxt(pg)
    before = text(pg, "#nl-write-out")
    pg.click("#nl-dice")
    print("step6 new dice, seed", pg.inner_text("#nl-seed"), ":", changed(pg, "#nl-write-out", before))

    nxt(pg)
    print("challenge start:", pg.inner_text("#tracker-count"), ticks(pg), "| mode switch shown:", pg.is_visible("[data-group='mode']"))
    # 1. beat it: thirty letters of new story 2, guessed right, with the on-screen keys
    s2 = story(pg, "sealed (new 2)")
    pg.click('[data-passage="new2"]')
    for ch in s2[:30]:
        before = text(pg, "#nl-score")
        pg.locator(f'.nl-key[data-key="{ch}"]').click()
        changed(pg, "#nl-score", before)
    print("challenge new story 2, 30 letters:", text(pg, "#nl-score"), "| beat:", ticks(pg)["beat"])
    # 2. sure and torn, typed by hand
    pg.check('input[name="nl-mode"][value="read"]')
    pg.fill("#nl-text", "the dog next door barked at siggy ")
    pg.wait_for_function("document.querySelector('[data-tick=\"sure\"]').dataset.done === 'true'", timeout=3000)
    print("challenge typed words:", text(pg, "#nl-say"), "| sure/torn:", ticks(pg)["sure"])
    # 3 and 4: a loop (cold) and a new word (hot), with new dice until each shows up
    pg.check('input[name="nl-mode"][value="write"]')
    slide(pg, "#nl-temp", 0)
    for _ in range(12):
        if ticks(pg)["loop"] == "true": break
        before = text(pg, "#nl-write-out"); pg.click("#nl-dice"); changed(pg, "#nl-write-out", before)
    slide(pg, "#nl-temp", 8)
    pg.wait_for_function("document.querySelector('[data-tick=\"invent\"]').dataset.done === 'true'", timeout=3000)
    print("challenge write:", text(pg, "#nl-write-out"))
    print("challenge done:", pg.inner_text("#tracker-count"), "|", pg.inner_text("#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    pg.reload(); pg.wait_for_selector("[data-bench][data-ready='true']")
    print("after reload:", pg.inner_text("#tracker-count"), "|", pg.inner_text("#challenge-status"))
    pg.locator("#tour-next").click(); pg.wait_for_function("document.querySelector('#tour-title').innerText.startsWith('Everything')")
    print("free play:", pg.inner_text("#tour-title"), "|", text(pg, "#tour-say")[:80])

    m = b.new_page(viewport={"width": 390, "height": 844})
    m.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    m.goto(U + "/next-letter/"); m.evaluate("localStorage.clear()"); m.reload(); m.wait_for_selector("[data-bench][data-ready='true']")
    m.locator(".nl-key").first.scroll_into_view_if_needed()
    before = text(m, "#nl-score"); m.locator('.nl-key[data-key="t"]').click(); changed(m, "#nl-score", before)
    print("phone shape:", m.get_attribute("#nl-tape .tp-svg", "data-shape"), "| after one tap:", text(m, "#nl-score"),
          "| page overflow:", m.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"),
          "| stage height:", m.evaluate("Math.round(document.querySelector('.tp-stage-col').getBoundingClientRect().height)"))
    print("errors:", errs)
    b.close()
