# trcl-toys · tools/art-bumps.py
# v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
#
# Practical: the two drawings for Toy 6.1, "Bumps That Bend Space", through tools/art.py (the lab's
# generator, cast style, receipts, the trcl-art key; nano-banana, since Siggy isn't in them). They
# mark where the warmth comes from on the lab-floor map: the old radiator and the sunny window.
#
#   python tools/art-bumps.py draw                      # one candidate of each into design/art/raw/
#   python tools/art-bumps.py prep heater=<stem> window=<stem>
#                                                       # cut out the picks; chosen/ copies and web copies
#
# Philosophical: warmth fades as you walk away from a radiator, which is exactly what a bump does.
# The drawings are there so the bump is about something a kitten knows in her paws.

from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from art import gen  # noqa: E402

MODEL = "google/gemini-nano-banana-2.1"
ITEM = "A single object drawn as a game item: "
JOBS = {
    "thing-heater": ITEM + "an old-fashioned cast-iron radiator with rounded ribbed sections and little feet, painted cream, with soft wavy heat lines rising from its top, seen straight on at a slight angle, chunky and readable at small size. No writing, no dials with numbers.",
    "thing-window": ITEM + "a small square window with four panes and a wooden frame, bright warm sunlight pouring through it in soft golden rays onto a little round patch of light below, seen straight on, chunky and readable at small size. No writing, no scenery outside except a hint of blue sky.",
}


def draw() -> None:
    g = gen()
    for name, subject in JOBS.items():
        g.JOBS[name] = {"style": "cast", "aspect": "1:1", "refs": g.CAST_REFS_STR, "subject": subject + g.WHITE}
        g.run(name, MODEL, 1)


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "draw":
        draw()
    elif len(sys.argv) > 1 and sys.argv[1] == "prep":
        # the cut-out and web copy are the same as Chapter 5's drawings: reuse art-fit.py's prep
        import importlib.util
        spec = importlib.util.spec_from_file_location("artfit", Path(__file__).resolve().parent / "art-fit.py")
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        m.prep(dict(a.split("=", 1) for a in sys.argv[2:]))
    else:
        raise SystemExit("usage: python tools/art-bumps.py draw | prep heater=<stem> window=<stem>")
