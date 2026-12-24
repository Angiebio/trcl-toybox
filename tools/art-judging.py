# trcl-toys · tools/art-judging.py
# v0.1 · 23DEC2026 · Flame Johnson
#
# Practical: the two drawings for Toy 5.3, "Judging a Model": the two places in its goal card.
#   python tools/art-judging.py gen [job ...] [--n 2]   draw candidates (tools/art.py: cast style,
#                                                      nano-banana, receipts in design/art/raw/)
#   python tools/art-judging.py prep                   cut the picks (PICKS below) out of their white
#                                                      ground, square them, write site/public/art/
#                                                      place-*.webp, copy picks + receipts to
#                                                      design/art/chosen/ and write the toy's receipts
#                                                      to site/src/toys/judging/art-receipts.json
# The shared helpers (flood_cut, save, pad_square) are borrowed from tools/prep-art.py unchanged.
#
# Philosophical: the toy's whole point is that the same test means different things in different
# places, so the places get faces: a clinic where the cats already look poorly, and a show where
# everyone's whiskers are perky. No black cats in either: in this box, the black cat is Siggy.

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
NO_BLACK = " None of the cats is black (no black cats at all)."
SUBJECTS = {
    "place-clinic": (
        "A small group vignette: a short wooden waiting-room bench at a friendly vet clinic, with three "
        "cartoon cats waiting on it and one cat peeking out of a small open travel carrier on the floor beside "
        "it: a ginger tabby, a grey tabby, a white cat with grey patches and a calico. Their whiskers droop "
        "down limply and they look a little poorly and patient, but sweet, not sad or scary. A small potted "
        "plant at one end. No signs, no posters, no writing on anything." + NO_BLACK
    ),
    "place-show": (
        "A small group vignette: a cat show judging table with three cartoon cats on it, proud and alert, "
        "their whiskers perky and fanned out wide: a fluffy cream Persian sitting on a small round velvet "
        "cushion in the middle, a sleek grey cat and a ginger cat on either side. A blank satin rosette ribbon "
        "with no writing lies on the table. Cheerful and a little grand. No signs, no banners, no numbers, no "
        "writing on anything." + NO_BLACK
    ),
}
# picked by eye, 23DEC2026: the clinic cats look patient and a little poorly, not miserable; the show
# cats' whiskers fan out and the rosette is blank
PICKS: dict[str, str] = {
    "place-clinic": "place-clinic-gemini-nano-banana-2.1-223451-1",
    "place-show": "place-show-gemini-nano-banana-2.1-223517-2",
}


def do_gen(jobs: list[str], n: int) -> None:
    g = gen()
    for job in jobs or list(SUBJECTS):
        g.JOBS[job] = {"style": "cast", "aspect": "1:1", "refs": g.CAST_REFS_STR, "subject": SUBJECTS[job] + g.WHITE}
        g.run(job, MODEL, n)


def do_prep() -> None:
    if set(PICKS) != set(SUBJECTS):
        raise SystemExit(f"WIRING FAILURE: pick a candidate for every place first ({sorted(SUBJECTS)})")
    receipts = []
    for name, stem in PICKS.items():
        for ext in (".png", ".json"):
            src = prep.RAW / f"{stem}{ext}"
            if not src.exists():
                raise SystemExit(f"WIRING FAILURE: missing {src}")
            shutil.copy2(src, prep.CHOSEN / src.name)
        rgba = prep.flood_cut(np.asarray(Image.open(prep.RAW / f"{stem}.png").convert("RGB")), hole_px=80000)  # only the big gaps under the bench and table
        ys, xs = np.where(rgba[..., 3] > 24)
        crop = Image.fromarray(rgba[ys.min():ys.max() + 1, xs.min():xs.max() + 1], "RGBA")
        prep.save(prep.pad_square(crop, 16), name, 320)
        r = json.loads((prep.RAW / f"{stem}.json").read_text(encoding="utf-8"))
        receipts.append({"file": f"{name}.webp", "source": stem, "model": r["model"], "date": r["made"],
                         "cost_usd": r["cost_usd"], "prompt": r["prompt"]})
    out = ROOT / "site" / "src" / "toys" / "judging" / "art-receipts.json"
    out.write_text(json.dumps(receipts, indent=2) + "\n", encoding="utf-8")
    print(f"  {out.relative_to(ROOT)}")


if __name__ == "__main__":
    if len(sys.argv) < 2 or sys.argv[1] not in ("gen", "prep"):
        raise SystemExit(__doc__ or "usage: python tools/art-judging.py gen|prep")
    args = sys.argv[2:]
    n = int(args[args.index("--n") + 1]) if "--n" in args else 2
    jobs = [a for a in args if a in SUBJECTS]
    do_gen(jobs, n) if sys.argv[1] == "gen" else do_prep()
