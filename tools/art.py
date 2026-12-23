# trcl-toys · tools/art.py
# v0.1 · 23DEC2026 · Flame Johnson
#
# Practical: the one door to drawing for the toy box. It borrows the lab's shared generator
# (jawas-ai/tools/gen-art.py, cast style, receipts) and points it at two things of our own:
#   - the drawings land in design/art/raw/ here, each with its JSON receipt;
#   - the bill goes to the trcl-art OpenRouter key ($250 limit, Angie, 23 Dec 2026), read from
#     ~/AppData/Local/trcl-art/.env (or $TRCL_ART_KEY_FILE), outside every repo. Never printed.
#
#   from art import gen          # in a tools/ script
#   g = gen()                    # the generator module, ready
#   g.JOBS["thing-x"] = {"style": "cast", "aspect": "1:1", "refs": g.CAST_REFS_STR, "subject": "..." + g.WHITE}
#   g.run("thing-x", "google/gemini-nano-banana-2.1", 1)
#
# Philosophical: the repo is public and for teaching, so the drawings travel with their
# receipts and the key stays home.

from __future__ import annotations

import importlib.util
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GEN = ROOT.parent / "jawas-ai" / "tools" / "gen-art.py"
# The key file lives outside the repo; TRCL_ART_KEY_FILE can point somewhere else.
KEY_FILE = Path(os.environ.get("TRCL_ART_KEY_FILE", Path.home() / "AppData" / "Local" / "trcl-art" / ".env"))
CANON = ROOT / "design" / "art" / "chosen" / "siggy-final-g1-gemini-3-pro-image-162726-1.png"


def gen():
    if not GEN.exists():
        raise SystemExit(f"WIRING FAILURE: the shared generator is missing at {GEN}")
    if not KEY_FILE.exists():
        raise SystemExit(f"WIRING FAILURE: no trcl-art key file at {KEY_FILE}")
    spec = importlib.util.spec_from_file_location("genart", GEN)
    g = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(g)
    g.RAW = ROOT / "design" / "art" / "raw"
    g.ENV = KEY_FILE                      # gen-art reads OPENROUTER_API_KEY from g.ENV on each call
    g.CAST_REFS_STR = [str(p) for p in g.CAST_REFS]
    g.SIGGY = str(CANON)                  # the canonical Siggy sheet, for any drawing of her
    return g
