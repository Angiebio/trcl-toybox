# trcl-toys · tools/scrub_paths.py
# v0.1 · 23DEC2026 · Flame Johnson
#
# Practical: removes local machine paths from text before it goes in this public repo. Reviewers
# (Gemini especially) cite the screenshots by absolute path, and those paths carry the computer's
# user folder. model-review.py runs every review through scrub() as it writes; this script also
# cleans files already written:
#
#   python tools/scrub_paths.py reviews/          # rewrite every .md/.txt/.json under it in place
#
# Philosophical: the repo is public and for teaching; the machine it was made on isn't part of the
# lesson. Fail loud if anything path-like survives, so a miss is noticed, not shipped.

from __future__ import annotations

import re
import sys
from pathlib import Path

# file:///C:/.../reviews/<toy>-vN/packet/x.png  ->  packet/x.png (the link still works in the repo)
_LINK = re.compile(r"file:///[A-Za-z]:/[^)\s>\]]*?/reviews/[^/)\s]+/")
# any other absolute path under a user folder, in either slash style
_HOME = re.compile(r"[A-Za-z]:(?:\\\\|\\|/)+(?:Users|users)(?:\\\\|\\|/)+[^\s`'\")\]>]+")
_LEFT = re.compile(r"[A-Za-z]:[\\/]+Users[\\/]", re.I)


def scrub(text: str) -> str:
    return _HOME.sub("<local path>", _LINK.sub("", text))


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit("usage: python tools/scrub_paths.py <folder> [...]")
    changed = 0
    for root in map(Path, sys.argv[1:]):
        for p in root.rglob("*"):
            if p.suffix.lower() not in {".md", ".txt", ".json"} or not p.is_file():
                continue
            old = p.read_text(encoding="utf-8")
            new = scrub(old)
            if new != old:
                p.write_text(new, encoding="utf-8")
                changed += 1
            if _LEFT.search(new):
                raise SystemExit(f"WIRING FAILURE: a local path survived in {p}")
    print(f"scrubbed {changed} file(s)")


if __name__ == "__main__":
    main()
