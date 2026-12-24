# trcl-toys · tools/art-rl.py
# v0.1 · 24DEC2026 · Flame Johnson (rl builder)
#
# Practical: the three drawings for Chapter 11 (the rl widget's toys): a treat, a bowl of treats,
# and a glass treat jar.
#   python tools/art-rl.py gen [job ...] [--n 2]   draw candidates (tools/art.py: cast style,
#                                                  nano-banana, receipts in design/art/raw/)
#   python tools/art-rl.py prep                    cut the picks (PICKS below) out of their white
#                                                  ground, square them, write site/public/art/
#                                                  thing-*.webp, copy picks + receipts to
#                                                  design/art/chosen/ and write the receipts to
#                                                  site/src/widgets/rl/art-receipts.json
# The shared helpers (flood_cut, save, pad_square) are borrowed from tools/prep-art.py unchanged.
#
# Philosophical: reinforcement learning is learning from treats, so the treats get drawn with
# care. The jar is drawn once and used four times: the jars must look alike, because a jar that
# looked fuller would give away the answer the learner is meant to find by trying.

from __future__ import annotations

import importlib.util
import json
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from art import gen  # noqa: E402

_spec = importlib.util.spec_from_file_location("prepart", ROOT / "tools" / "prep-art.py")
prep = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(prep)

MODEL = "google/gemini-nano-banana-2.1"
SUBJECTS = {
    "thing-treat": (
        "A single small crunchy cat treat shaped like a little fish, golden brown, with a tiny eye and a "
        "few biscuit crumbs, drawn large and centred, cheerful and appetising. Just the one treat."
    ),
    "thing-bowl": (
        "A round ceramic cat food bowl, cream with a purple rim, heaped high with small golden fish-shaped "
        "cat treats, a couple of treats spilled beside it. Seen from slightly above. A feast for a kitten. "
        "No writing, no name, no paw print on the bowl."
    ),
    "thing-jar": (
        "A plain round glass cookie jar with a simple rounded glass lid with a knob on top, half full of "
        "small golden fish-shaped cat treats, seen straight on from the front. The jar is clear glass with "
        "a soft highlight. No label, no ribbon, no writing, nothing on the jar."
    ),
}
# picked by eye, 24DEC2026: the plainer fish reads at 24 px; the bowl with the tidier heap; the
# straight-sided jar, whose empty upper glass leaves room for the jar's label
PICKS: dict[str, str] = {
    "thing-treat": "thing-treat-gemini-nano-banana-2.1-005027-2",
    "thing-bowl": "thing-bowl-gemini-nano-banana-2.1-005042-2",
    "thing-jar": "thing-jar-gemini-nano-banana-2.1-005107-2",
}


def do_gen(jobs: list[str], n: int) -> None:
    g = gen()
    for job in jobs or list(SUBJECTS):
        g.JOBS[job] = {"style": "cast", "aspect": "1:1", "refs": g.CAST_REFS_STR, "subject": SUBJECTS[job] + g.WHITE}
        g.run(job, MODEL, n)


def do_prep() -> None:
    if set(PICKS) != set(SUBJECTS):
        raise SystemExit(f"WIRING FAILURE: pick a candidate for every drawing first ({sorted(SUBJECTS)})")
    receipts = []
    for name, stem in PICKS.items():
        for ext in (".png", ".json"):
            src = prep.RAW / f"{stem}{ext}"
            if not src.exists():
                raise SystemExit(f"WIRING FAILURE: missing {src}")
            shutil.copy2(src, prep.CHOSEN / src.name)
        # the jar's glass is pale: keep enclosed whites (hole_px large) so the glass stays solid
        rgba = prep.flood_cut(np.asarray(Image.open(prep.RAW / f"{stem}.png").convert("RGB")), hole_px=10**9)
        ys, xs = np.where(rgba[..., 3] > 24)
        crop = Image.fromarray(rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1], "RGBA")
        prep.save(prep.pad_square(crop, 12), name, 240)
        r = json.loads((prep.RAW / f"{stem}.json").read_text(encoding="utf-8"))
        receipts.append({"file": f"{name}.webp", "source": stem, "model": r["model"], "date": r["made"],
                         "cost_usd": r["cost_usd"], "prompt": r["prompt"]})
    out = ROOT / "site" / "src" / "widgets" / "rl" / "art-receipts.json"
    out.write_text(json.dumps(receipts, indent=2) + "\n", encoding="utf-8")
    print(f"  {out.relative_to(ROOT)}")


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in ("gen", "prep"):
        raise SystemExit("usage: python tools/art-rl.py gen|prep [job ...] [--n 2]")
    args = sys.argv[2:]
    n = int(args[args.index("--n") + 1]) if "--n" in args else 2
    jobs = [a for a in args if a in SUBJECTS]
    do_gen(jobs, n) if sys.argv[1] == "gen" else do_prep()
