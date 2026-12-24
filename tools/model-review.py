# trcl-toys · tools/model-review.py
# v0.3 · 23DEC2026 · Flame Johnson (v0.3: any toy, from its built AI-helper guide; --root to review a
#                                    builder's worktree before merging)
# v0.2: runs on Angie's subscriptions, Codex and Antigravity, instead of OpenRouter credit.
#
# Practical: outside eyes on a toy, every time (Angie, 23 Dec 2026: "be sure gemini and gpt review
# the technicals on the demos too, sometimes they help catch our framing, and a naive model checks
# readability that we keep the goal simple and clear").
#
#   cd site && pnpm build && cd .. && python tools/model-review.py <toy> <tag> [--only naive|technical]
#                                    [--root <another checkout of this repo, e.g. a worktree>]
#
#   technical  GPT (codex exec, her ChatGPT subscription; model from ~/.codex/config.toml) and
#              Gemini (agy -p, Antigravity, her Google subscription) read the page text, the whole
#              tour, the code, the world's data and four screenshots, and report errors,
#              misleading framing and teaching gaps, each with a rewrite.
#   naive      a smaller Gemini plays a learner with no CS. Stage 1 sees the FIRST SCREEN ONLY (a
#              folder holding one picture) and says what it thinks the goal is. Stage 2 gets the
#              text and two more screenshots and says what confused it.
#
# Writes reviews/<toy>-<tag>/<label>.md and receipts.json (tool, model, seconds). Both CLIs run
# read-only: codex in its read-only sandbox, agy in plan mode, each inside the review folder.
#
# Philosophical: we wrote it, so we're the worst judges of whether it's clear. A reader who
# knows nothing is the honest test of "simple", and a reader from another lab is the honest
# test of "true".

from __future__ import annotations

import concurrent.futures as cf
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrub_paths import scrub  # noqa: E402  (reviews cite screenshots by absolute path)

ROOT = Path(sys.argv[sys.argv.index("--root") + 1]).resolve() if "--root" in sys.argv else Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
# Antigravity's CLI: $AGY, else on PATH, else its default Windows install folder.
AGY = Path(os.environ.get("AGY") or shutil.which("agy") or Path.home() / "AppData" / "Local" / "agy" / "bin" / "agy.exe")
CODEX = shutil.which("codex")
GEMINI_TECH = "gemini-4-carbon-high"     # `agy models` on 23 Dec 2026
GEMINI_NAIVE = "gemini-4-hydrogen-low"   # the small, quick tier, reading cold

AUDIENCE = ("Audience: grad students outside computer science (pharmacy, medicine, nursing, business, law, "
            "policy), teens and undergrads in a nonprofit lab's seminars, and families (the test: a grandpa and "
            "his teen have fun together, and a nursing undergrad says 'that wasn't as scary as CS made it seem'). "
            "It is a free companion to Aggarwal's Neural Networks and Deep Learning (2nd ed.), not a copy of it.")

TECH_PROMPT = """You are reviewing an interactive teaching toy before it goes public. {audience}

You get: the page's visible text; the toy's guide for AI helpers, which holds every step of its
guided tour (only one shows at a time), its little world, the exact JavaScript it runs and its
science notes; and four screenshots (the first screen, a mid-tour step, the challenge, a phone).

Review it as a careful ML educator from outside the team. Look for:
1. Technical errors in any claim: math, code, history, neuroscience, cat facts.
2. Framing that could build a misconception a learner must unlearn later (for example about what a
   weight, a bias or an activation is; decision versus probability; what an output score means;
   what the picture shows versus what the math does; analogies that break; history).
3. Teaching: order, gaps, overload, anything a non-CS adult would trip on.
4. The goal: say in one sentence what the learner is meant to do or achieve, and whether a newcomer
   would see that goal early enough.

Write numbered findings, most important first. For each: severity (P1 must fix, P2 should fix,
P3 nice to have), the exact quoted text, why it's a problem, and a suggested rewrite. Skip praise.
Keep it under 1,200 words. Reply with the review only.

=== PAGE TEXT (as rendered, all collapsible sections opened) ===
{page}

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
{guide}
"""

PERSONAS = {
    "nursing": "a first-year nursing student. You have never taken a computer science or programming class, "
               "and math makes you a little nervous",
    "teen": "a 14-year-old playing this on a tablet with your grandpa. You like cats and games, "
            "and you've never heard the words 'neuron' or 'sigmoid' outside biology class",
}
NAIVE_FIRST = """Pretend you are {persona}. You just opened a web page. The file first-screen.png in this
folder is the first screen you see, before scrolling or clicking anything. Look at it.

Answer in plain, honest words, as that person:
1. In one sentence: what do you think you are supposed to do on this page? What's the goal?
2. How sure are you, from 1 (no idea) to 5 (totally clear)?
3. What is the first thing you would click or touch?"""
NAIVE_REST = """Pretend you are {persona}. Earlier, seeing only the first screen of a web page, you said:

---
{first}
---

Now you've scrolled and clicked through it. In this folder: page-text.txt (all the text on the
page) and two more screenshots, sigmoid-step.png and challenge.png. Read and look at them, then
answer as that person, plainly:

4. Now, in one sentence: what is the goal?
5. List every word or sentence that confused you, quoting it.
6. In your own words, what did you learn?
7. What would make you give up and close the page?
8. One change that would make the goal clearer."""


def free_port() -> int:
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p


def capture(toy: str, out: Path) -> dict:
    """Serve site/dist, take the screenshots, read the page text."""
    from playwright.sync_api import sync_playwright
    dist = SITE / "dist"
    if not (dist / toy / "index.html").exists():
        raise SystemExit("WIRING FAILURE: build the site first (cd site && pnpm build)")
    port = free_port()
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port), "--directory", str(dist)],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        time.sleep(1.0)
        url = f"http://127.0.0.1:{port}/{toy}/"
        shots = {}
        with sync_playwright() as p:
            b = p.chromium.launch()
            pg = b.new_page(viewport={"width": 1280, "height": 860})
            pg.add_init_script("try{localStorage.clear()}catch(e){}")
            pg.goto(url); pg.wait_for_timeout(600)
            shots["first-screen"] = out / "first-screen.png"; pg.screenshot(path=shots["first-screen"])
            for _ in range(5):
                pg.click("#tour-next"); pg.wait_for_timeout(80)
            pg.evaluate("window.scrollTo(0, document.querySelector('[data-bench]').offsetTop - 8)"); pg.wait_for_timeout(500)
            shots["sigmoid-step"] = out / "sigmoid-step.png"; pg.screenshot(path=shots["sigmoid-step"])
            pg.evaluate("(document.querySelector('#try') || document.querySelector('.below')).scrollIntoView()"); pg.wait_for_timeout(300)
            shots["challenge"] = out / "challenge.png"; pg.screenshot(path=shots["challenge"])
            pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
            text = pg.inner_text("main")
            m = b.new_page(viewport={"width": 390, "height": 844})
            m.add_init_script("try{localStorage.clear()}catch(e){}")
            m.goto(url); m.wait_for_timeout(600)
            shots["phone"] = out / "phone.png"; m.screenshot(path=shots["phone"])
            b.close()
        return {"shots": shots, "text": text}
    finally:
        srv.terminate()


def node_json(expr: str, module: str) -> str:
    """Read a toy data module through Node, so reviewers see exactly what the page uses."""
    js = f"import('{(SITE / 'src' / 'toys' / module).as_uri()}').then(m => console.log(JSON.stringify({expr}, null, 1)))"
    return subprocess.run(["node", "-e", js], capture_output=True, text=True, encoding="utf-8", check=True).stdout


def codex(prompt: str, images: list[Path], cwd: Path, out: Path) -> dict:
    if not CODEX:
        raise SystemExit("WIRING FAILURE: codex is not on PATH")
    cmd = [CODEX, "exec", "--skip-git-repo-check", "--sandbox", "read-only", "--ephemeral",
           "-C", str(cwd), "-o", str(out)]
    for i in images:
        cmd += ["-i", str(i)]
    cmd += ["--", "-"]
    t0 = time.time()
    r = subprocess.run(cmd, input=prompt, capture_output=True, text=True, encoding="utf-8", timeout=1800)
    if r.returncode != 0 or not out.exists() or not out.read_text(encoding="utf-8").strip():
        raise RuntimeError(f"codex failed rc={r.returncode}: {r.stderr[-800:]}")
    used = re.findall(r"tokens used\s*\n?\s*([\d,]+)", r.stderr)
    return {"tool": "codex exec", "seconds": round(time.time() - t0), "tokens": used[-1] if used else None}


def agy(prompt: str, model: str, cwd: Path) -> tuple[str, dict]:
    if not AGY.exists():
        raise SystemExit(f"WIRING FAILURE: no Antigravity CLI at {AGY}")
    t0 = time.time()
    # --add-dir: Antigravity sometimes works from its own scratch folder instead of cwd, and then a
    # reader can't find the screenshot it's asked about (two v1 naive reads were blind that way).
    r = subprocess.run([str(AGY), "-p", prompt, "--model", model, "--mode", "plan", "--print-timeout", "1500s",
                        "--add-dir", str(cwd)],
                       cwd=cwd, capture_output=True, text=True, encoding="utf-8", timeout=1800)
    if r.returncode != 0 or not r.stdout.strip():
        raise RuntimeError(f"agy {model} failed rc={r.returncode}: {r.stderr[-800:]}")
    return r.stdout.strip(), {"tool": "agy -p", "seconds": round(time.time() - t0)}


def main() -> None:
    if len(sys.argv) < 3:
        raise SystemExit("usage: python tools/model-review.py <toy> <tag> [--only naive|technical]")
    toy, tag = sys.argv[1], sys.argv[2]
    only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None
    out = ROOT / "reviews" / f"{toy}-{tag}"
    packet = out / "packet"
    packet.mkdir(parents=True, exist_ok=True)
    cap = capture(toy, packet)
    guide_file = SITE / "dist" / toy / "agents.md"
    if not guide_file.exists():
        raise SystemExit(f"WIRING FAILURE: no AI-helper guide at {guide_file}; every toy needs one")
    guide = guide_file.read_text(encoding="utf-8")
    (packet / "page-text.txt").write_text(cap["text"], encoding="utf-8")
    brief = TECH_PROMPT.format(audience=AUDIENCE, page=cap["text"], guide=guide)
    (packet / "BRIEF.md").write_text(brief, encoding="utf-8")

    # The naive reader's first look happens in a folder holding nothing but the first screen.
    first_dir = out / "naive-first-screen"; first_dir.mkdir(exist_ok=True)
    shutil.copy2(cap["shots"]["first-screen"], first_dir / "first-screen.png")
    rest_dir = out / "naive-rest"; rest_dir.mkdir(exist_ok=True)
    for k in ("sigmoid-step", "challenge"):
        shutil.copy2(cap["shots"][k], rest_dir / f"{k}.png")
    (rest_dir / "page-text.txt").write_text(cap["text"], encoding="utf-8")

    def tech_gpt():
        f = out / "technical-gpt.md"
        rec = codex(brief, [cap["shots"][k] for k in ("first-screen", "sigmoid-step", "challenge", "phone")], packet, f)
        f.write_text(scrub("# technical · GPT via codex exec (model from ~/.codex/config.toml)\n\n" + f.read_text(encoding="utf-8")), encoding="utf-8")
        return dict(rec, label="technical-gpt", model="codex default")

    def tech_gemini():
        # The brief goes inline (it's under Windows' 32k command-line limit): asked to read BRIEF.md,
        # Gemini reached for a shell command, which headless mode refuses. Viewing the PNGs works.
        # Over the limit, trim only the page text: the guide already carries the tour and the code.
        gbrief = brief
        if len(gbrief) > 29000:
            room = max(4000, len(cap["text"]) - (len(gbrief) - 29000))
            gbrief = TECH_PROMPT.format(audience=AUDIENCE, page=cap["text"][:room] + "\n[page text trimmed for length]", guide=guide)
        if len(gbrief) > 30500:
            raise SystemExit("WIRING FAILURE: the brief is still too long to pass inline")
        try:
            text, rec = agy(gbrief + "\n\nThe four screenshots are first-screen.png, sigmoid-step.png, challenge.png "
                        "and phone.png in this folder; look at them. You need no tools besides viewing those images: "
                        "don't run commands or read other files. Do not change any file.", GEMINI_TECH, packet)
        except RuntimeError as e:
            # Gemini sometimes reaches for a shell command, which headless mode refuses. Retry once
            # from an empty folder with the text alone: the page and the full guide carry the toy.
            if "permission" not in str(e):
                raise
            blank = out / "gemini-text-only"; blank.mkdir(exist_ok=True)
            text, rec = agy(gbrief + "\n\n(No screenshots this time: review from the text above. Use no tools at all.)",
                            GEMINI_TECH, blank)
            text = "*Text-only review: the screenshot pass was refused a tool and retried without images.*\n\n" + text
        (out / "technical-gemini.md").write_text(scrub(f"# technical · {GEMINI_TECH} via agy\n\n{text}\n"), encoding="utf-8")
        return dict(rec, label="technical-gemini", model=GEMINI_TECH)

    blind = re.compile(r"(couldn't|could not|can't|cannot|unable to) (find|see|locate|open)|wasn't found|not found|no such file", re.I)

    def look(prompt, folder):
        """Ask the naive reader; a reader that couldn't see the picture gets one more try, then fails loud."""
        for attempt in (1, 2):
            text, rec = agy(prompt, GEMINI_NAIVE, folder)
            if not blind.search(text[:600]):
                return text, rec
        raise RuntimeError(f"naive reader couldn't see the screenshots in {folder.name} after two tries")

    def naive(name):
        persona = PERSONAS[name]
        a, r1 = look(NAIVE_FIRST.format(persona=persona) + f"\n\n(The file is {first_dir / 'first-screen.png'}.)", first_dir)
        b, r2 = look(NAIVE_REST.format(persona=persona, first=a), rest_dir)
        (out / f"naive-{name}.md").write_text(scrub(f"# naive reader ({name}) · {GEMINI_NAIVE} via agy\n\n"
                                              f"## First screen only\n\n{a}\n\n## After playing\n\n{b}\n"), encoding="utf-8")
        return {"label": f"naive-{name}", "model": GEMINI_NAIVE, "tool": "agy -p", "seconds": r1["seconds"] + r2["seconds"]}

    jobs = []
    if only in (None, "technical"):
        jobs += [tech_gpt, tech_gemini]
    elif only == "gemini":  # a retry after Gemini alone failed
        jobs += [tech_gemini]
    if only in (None, "naive"):
        jobs += [lambda: naive("nursing"), lambda: naive("teen")]
    elif only == "naive-teen":
        jobs += [lambda: naive("teen")]
    elif only == "naive-nursing":
        jobs += [lambda: naive("nursing")]
    # One reviewer failing must not cost the others their work: each result stands alone.
    with cf.ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(j) for j in jobs]
        recs = []
        for f in futs:
            try:
                recs.append(f.result())
            except Exception as e:  # recorded, reported, and the run exits non-zero below
                recs.append({"label": "FAILED", "model": "?", "tool": "?", "seconds": 0, "error": str(e)[-400:]})
    receipts = out / "receipts.json"
    old = json.loads(receipts.read_text(encoding="utf-8")) if receipts.exists() else []
    receipts.write_text(json.dumps(old + [dict(r, date=time.strftime("%Y-%m-%d %H:%M")) for r in recs], indent=2), encoding="utf-8")
    for r in recs:
        print(f"{r['label']:20s} {r['model']:24s} {r['tool']:11s} {r['seconds']}s")
    print(f"-> {out}")
    if any(r["label"] == "FAILED" for r in recs):
        raise SystemExit("some reviewers failed; see receipts.json")


if __name__ == "__main__":
    main()
