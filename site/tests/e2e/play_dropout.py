# tests/e2e/play_dropout.py · play Toy 5.5 end to end in Chromium, the way a learner would.
# v0.2 · 24DEC2026 · Flame Johnson
#   v0.2 (reviews/dropout-gemini/): reads the probe line (both guesses), the verdict's typical misses
#   and the list of single-whisker tries.
# Run: pnpm build, serve dist/ (python -m http.server 4414 --directory dist), then
#      PYTHONIOENCODING=utf-8 python tests/e2e/play_dropout.py 4414
# The lines to read: the eight tour titles; the memorizer's tiny practice ouch and bigger new-slide
# ouch; whiskers flickering off during practice; dropout's lower new-slide ouch; one whisker off
# wrecking the no-dropout guess; the 256-team average equal to the full network; the challenge
# done by hand (a keep that helps, one that hurts, the fragile whisker); "3 of 3"; "errors: []".
import sys
from playwright.sync_api import sync_playwright
PORT = sys.argv[1] if len(sys.argv) > 1 else "4414"
U = f"http://127.0.0.1:{PORT}"

def txt(pg, sel):
    return (pg.text_content(sel) or "").strip()

def practice(pg):
    pg.click("#practice"); pg.wait_for_function("!document.querySelector('#practice').disabled && !document.querySelector('#rounds').textContent.includes(' of ')", timeout=30000); pg.wait_for_timeout(60)

def rows(pg):
    return f"no dropout {txt(pg, '#row-plain [data-practice]')} / {txt(pg, '#row-plain [data-new]')} · dropout {txt(pg, '#row-drop [data-practice]')} / {txt(pg, '#row-drop [data-new]')}"

def keep(pg, v):
    pg.fill("#keep", str(v)); pg.dispatch_event("#keep", "input")

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1280, "height": 900})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" else None)
    pg.goto(U + "/dropout/"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(800)
    titles = []
    for i in range(8):
        titles.append(pg.inner_text("#tour-title")); pg.click("#tour-next"); pg.wait_for_timeout(150)
    print("tour:", " | ".join(titles))

    pg.click("#reset"); pg.wait_for_timeout(300)
    print("step 1 before:", txt(pg, "#rounds"), "| drop row hidden:", pg.is_hidden("#row-drop"))
    practice(pg); print("step 1 after:", rows(pg))
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    print("step 2:", txt(pg, "#tour-say")[:90])
    pg.click("#tour-next"); pg.wait_for_timeout(200)
    pg.click("#practice"); pg.wait_for_timeout(250)
    offs = pg.eval_on_selector_all("#net .node.hidden.off", "els => els.length")
    print("step 3 mid-practice: whiskers off right now:", offs, "|", txt(pg, "#rounds"))
    pg.wait_for_function("!document.querySelector('#practice').disabled", timeout=30000); pg.wait_for_timeout(60)
    print("step 3 after:", rows(pg), "|", txt(pg, "#verdict"), "| off after:", pg.eval_on_selector_all("#net .node.hidden.off", "els => els.length"))
    print("step 3 probe:", txt(pg, "#probe-words"))
    pg.click("#tour-next"); pg.wait_for_timeout(300); pg.click("#tour-next"); pg.wait_for_timeout(300)
    pg.click('#net [data-key="n1:3"]'); pg.wait_for_timeout(100)
    print("step 5 whisker 4 off:", txt(pg, "#whisker-note"))
    pg.click("#all-on"); pg.wait_for_timeout(60)
    pg.click("#tour-next"); pg.wait_for_timeout(300)
    pg.check("#show-avg"); pg.wait_for_timeout(200)
    print("step 6 average:", txt(pg, "#avg-words"))
    pg.check("#show-teams"); pg.wait_for_timeout(100)
    print("step 6 faint teams drawn:", pg.eval_on_selector_all("#fit .curves__line.is-faint", "els => els.length"))
    pg.click("#tour-next"); pg.wait_for_timeout(300)
    keep(pg, 0.5); practice(pg); print("step 7 keep 0.5:", rows(pg), "|", txt(pg, "#verdict"))
    keep(pg, 0.8); pg.check('input[name="world"][value="many"]'); pg.wait_for_timeout(60); practice(pg)
    print("step 7 24 slides keep 0.8:", rows(pg), "|", txt(pg, "#verdict"))

    # the challenge, by hand
    pg.click("#tour-next"); pg.wait_for_timeout(300)
    print("challenge:", txt(pg, "#tour-title"), "| keep", txt(pg, "#keep-out"), "|", txt(pg, "#rounds"), "|", txt(pg, "#tracker-count"))
    keep(pg, 0.8); practice(pg); print("keep 0.8:", rows(pg), "|", txt(pg, "#tracker-count"), "| card:", txt(pg, "#tour-say")[:60])
    keep(pg, 0.65); practice(pg); print("keep 0.65:", rows(pg), "|", txt(pg, "#tracker-count"), "| card:", txt(pg, "#tour-say")[:60])
    # the fragile whisker: try each, one at a time, and keep the worst
    worst, worst_j = -1, 0
    for j in range(8):
        pg.click(f'#net [data-key="n1:{j}"]'); pg.wait_for_timeout(40)
        note = txt(pg, "#whisker-note")
        after = float(note.split("without dropout ")[1].split(" → ")[1].split(";")[0])
        if after > worst: worst, worst_j = after, j
        pg.click(f'#net [data-key="n1:{j}"]'); pg.wait_for_timeout(40)
        if txt(pg, "#tracker-count") == "3 of 3": break
    print("fragile whisker:", worst_j + 1, "| tracker", txt(pg, "#tracker-count"))
    print("tried list:", txt(pg, "#tried-words"))
    print("status:", txt(pg, "#challenge-status"), "| face:", pg.get_attribute("#tour-face", "src"))
    print("stored:", pg.evaluate("localStorage.getItem('trcl-toys:dropout')"))

    r = pg.goto(U + "/dropout/agents.md")
    print("agents.md:", r.status, r.headers.get("content-type"), "| has code:", "export function averageThinned" in pg.content())

    ph = b.new_page(viewport={"width": 390, "height": 844})
    ph.on("pageerror", lambda e: errs.append("phone: " + str(e)))
    ph.goto(U + "/dropout/"); ph.wait_for_timeout(600)
    print("phone overflow:", ph.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"), "| net shape:", ph.get_attribute("#net", "data-shape"))
    print("errors:", errs)
    b.close()
