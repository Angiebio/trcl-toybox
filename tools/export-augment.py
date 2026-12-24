# trcl-toys · tools/export-augment.py · the digits for Toy 9.4, "Same Cat, New Angle".
# v0.1 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
#
# Practical: run from the repo root (`python tools/export-augment.py`). It
#   1. reuses tools/train-digits.py's loaders: UCI's "Optical Recognition of Handwritten Digits"
#      (Alpaydin & Kaynak 1998, doi:10.24432/C50P49, CC BY 4.0), checked by SHA-256, and its
#      original 32x32 bitmaps;
#   2. shrinks each bitmap to 16x16 gray squares (the share of ink in each 2x2 patch: 0, 1/4, 1/2,
#      3/4 or 1), the same recipe as Toy 5.8 (tools/train-denoise.py), written one digit 0-4 per
#      square, so a 16x16 digit is a 256-character string;
#   3. picks the lessons: 20 of each digit (200 in all), at random with a fixed seed, from the
#      training writers' first two files (optdigits-orig.tra and .cv: 30 people, 1,934 + 946
#      digits). The bench trains its reader on these, in the browser;
#   4. picks the test: 50 of each digit (500 in all), at random with a fixed seed, from the 1,797
#      digits written by 13 other people (optdigits-orig.windep). The bench scores every reader
#      on these, as written and nudged;
#   5. with --dev, writes a design set instead: the same lessons, tested on optdigits-orig.wdep
#      (943 more digits by the 30 training writers). Every setting of the toy (the step budget,
#      the changes, the challenge's lines) was chosen on that set, into a scratch folder, before
#      the strangers' digits were scored (see the facts file the survey writes).
#
# Philosophical: a toy about "learn the digit, not the spot" has to be careful about its own
# spots. The lessons and the test come from different people, chosen by a seed anyone can rerun,
# and the test we designed on isn't the test the page reports.

from __future__ import annotations

import argparse
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("train_digits", ROOT / "tools" / "train-digits.py")
td = importlib.util.module_from_spec(spec)
spec.loader.exec_module(td)

OUT = ROOT / "site" / "src" / "toys" / "augment"
SEED = 24122026
LESSONS_EACH = 20
TEST_EACH = 50


def to16(bitmaps: np.ndarray) -> np.ndarray:
    """32x32 0/1 bitmaps -> 16x16 quarters (0..4): the count of inked pixels in each 2x2 patch."""
    return bitmaps.reshape(-1, 16, 2, 16, 2).sum(axis=(2, 4)).reshape(-1, 256)


def pick(y: np.ndarray, each: int, rng) -> np.ndarray:
    """`each` of every digit, at random, kept in digit order (0s first) for a tidy file."""
    return np.concatenate([np.sort(rng.choice(np.where(y == k)[0], each, replace=False)) for k in range(10)])


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dev", metavar="FILE", help="write the design set (test on wdep) to FILE instead")
    args = ap.parse_args()
    d = td.fetch()
    parts = {n: td.load_bitmaps(td.unz(d / f"optdigits-orig.{n}.Z")) for n in ["tra", "cv", "wdep", "windep"]}
    lx = np.concatenate([parts["tra"][0], parts["cv"][0]])
    ly = np.concatenate([parts["tra"][1], parts["cv"][1]])
    tx, ty = parts["wdep" if args.dev else "windep"]
    rng = np.random.default_rng(SEED)
    li = pick(ly, LESSONS_EACH, rng)
    ti = pick(ty, TEST_EACH, np.random.default_rng(SEED + 1))
    L, T = to16(lx[li]), to16(tx[ti])
    if L.max() > 4 or T.max() > 4:
        raise SystemExit("WIRING FAILURE: a 2x2 patch can't hold more than 4 inked pixels")
    enc = lambda row: "".join(str(int(v)) for v in row)
    out = {
        "about": ("Toy 9.4's digits, from UCI's Optical Recognition of Handwritten Digits (Alpaydin & Kaynak 1998, "
                  "doi:10.24432/C50P49, CC BY 4.0). Each digit is 16x16 squares, written row by row from the top left, one "
                  "character per square: how many of the four original pixels under it were inked (0-4, so divide by 4). "
                  "lessons: 20 of each digit by the 30 training writers. test: 50 of each digit by "
                  + ("the same 30 writers (wdep, the design set)." if args.dev else "13 other writers (windep), never used in training.")
                  + " Made by tools/export-augment.py."),
        "version": "0.1 · 24DEC2026",
        "seed": SEED,
        "source": {"lessons": "optdigits-orig.tra + .cv", "test": "optdigits-orig.wdep" if args.dev else "optdigits-orig.windep",
                   "lessonPool": int(len(ly)), "testPool": int(len(ty)), "lessonWriters": 30, "testWriters": 30 if args.dev else 13},
        "lessons": [[int(ly[i]), enc(r)] for i, r in zip(li, L)],
        "test": [[int(ty[i]), enc(r)] for i, r in zip(ti, T)],
    }
    path = Path(args.dev) if args.dev else OUT / "digits.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(out, separators=(",", ":"), ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {len(out['lessons'])} lessons and {len(out['test'])} test digits ({out['source']['test']}) to {path.name}")


if __name__ == "__main__":
    sys.exit(main())
