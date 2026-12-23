# trcl-toys · tools/make-preview.py
# v0.1 · 23DEC2026 · Flame Johnson
#
# Practical: copies site/dist into design/preview/ with relative paths, so the built site can be
# shown as a private claude.ai artifact (which serves files by relative path only).
#   /pounce/  -> index.html      (the toy is the front door of the preview)
#   /         -> home.html
#   /art/ /fonts/ /brand/           -> relative
#   /_astro/                        -> assets/ (the artifact server reserves names starting "_")
#
#   cd site && pnpm build && cd .. && python tools/make-preview.py
#
# Philosophical: the preview is a photograph of the real site, not a second site. It's rebuilt
# from dist every time, and nothing here is ever deployed.

from __future__ import annotations

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "site" / "dist"
OUT = ROOT / "design" / "preview"
SEARCH = ('<meta name="claude:search" content="A playable preview of a free teaching toy: a black cartoon '
          'kitten decides whether to pounce, and sliders for clues, weights and a bias light up her whiskers, '
          'chest, tail and toe beans to show how one artificial neuron and the sigmoid curve work. Lab-notebook '
          'look on graph paper, with a challenge, the science and the code underneath.">')


def rel_html(html: str) -> str:
    html = html.replace('href="/pounce/"', 'href="index.html"').replace('href="/"', 'href="home.html"')
    html = re.sub(r'(src|href)="/_astro/', r'\1="assets/', html)
    html = re.sub(r'(src|href)="/(art|fonts|brand)/', r'\1="\2/', html)
    html = re.sub(r"(<title>[^<]*</title>)", r"\1" + SEARCH, html, count=1)
    return html


def main() -> None:
    if not (DIST / "pounce" / "index.html").exists():
        raise SystemExit("WIRING FAILURE: build the site first (cd site && pnpm build)")
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    for d in ("art", "fonts", "brand"):
        shutil.copytree(DIST / d, OUT / d)
    shutil.copytree(DIST / "_astro", OUT / "assets")
    (OUT / "index.html").write_text(rel_html((DIST / "pounce" / "index.html").read_text(encoding="utf-8")), encoding="utf-8")
    (OUT / "home.html").write_text(rel_html((DIST / "index.html").read_text(encoding="utf-8")), encoding="utf-8")
    for f in (OUT / "assets").iterdir():
        if f.suffix == ".css":   # fonts sit one folder up from the stylesheet
            f.write_text(f.read_text(encoding="utf-8").replace("url(/fonts/", "url(../fonts/"), encoding="utf-8")
        if f.suffix == ".js":    # toy.js swaps pictures by path; the page is the base
            f.write_text(f.read_text(encoding="utf-8").replace("`/art/", "`art/"), encoding="utf-8")
    left = [str(p.relative_to(OUT)) for p in OUT.rglob("*") if p.suffix in (".html", ".css", ".js")
            and re.search(r'(?:src|href|url\()=?"?/(?:_astro|art|fonts|brand)/|`/art/|_astro/', p.read_text(encoding="utf-8"))]
    if left:
        raise SystemExit(f"WIRING FAILURE: absolute paths left in {left}")
    files = sorted(p for p in OUT.rglob("*") if p.is_file())
    print(f"preview: {len(files)} files, {sum(p.stat().st_size for p in files) // 1024} KB")


if __name__ == "__main__":
    main()
