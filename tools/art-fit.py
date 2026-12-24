# trcl-toys · tools/art-fit.py
# v0.1 · 23DEC2026 · Flame Johnson
#
# Practical: the three drawings for the fit toys (5.1, 5.2, 5.4), through tools/art.py (the lab's
# generator, cast style, receipts, the trcl-art key; nano-banana, since Siggy isn't in them).
#
#   python tools/art-fit.py draw                 # one candidate of each into design/art/raw/
#   python tools/art-fit.py prep envelope=<stem> leash=<stem> notebook=<stem>
#                                                # cut out the picks, copy them and their receipts
#                                                # to design/art/chosen/, web copies to site/public/art/
#
# Philosophical: a sealed envelope, a leash and a notebook: three ordinary objects that each carry
# one idea. They're drawn without words, so the page's words can say what they mean.

from __future__ import annotations

import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

sys.path.insert(0, str(Path(__file__).resolve().parent))
from art import gen  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "design" / "art" / "raw"
CHOSEN = ROOT / "design" / "art" / "chosen"
ART = ROOT / "site" / "public" / "art"
MODEL = "google/gemini-nano-banana-2.1"
ITEM = "A single object drawn as a game item: "
JOBS = {
    "thing-envelope": ITEM + "a plain cream paper envelope, closed and sealed on the back flap with a round red wax seal pressed with a small cat's paw print, seen straight on at a slight angle, chunky and readable at small size. No writing, no stamps, no address.",
    "thing-leash": ITEM + "a soft purple fabric pet leash loosely coiled into a loop, with a small brass clip at one end and a padded orange hand loop at the other, chunky and readable at small size.",
    "thing-notebook": ITEM + "a small open spiral-bound lab notebook on graph paper, its page covered with a scatter of hand-drawn purple dots and one wavy orange pencil line weaving through them, a pencil lying across the corner, seen from slightly above, chunky and readable at small size. No letters, no numbers, no writing of any kind.",
}


def draw() -> None:
    g = gen()
    for name, subject in JOBS.items():
        g.JOBS[name] = {"style": "cast", "aspect": "1:1", "refs": g.CAST_REFS_STR, "subject": subject + g.WHITE}
        g.run(name, MODEL, 1)


def cut(png: Path) -> Image.Image:
    """White that touches the border (or a big enclosed pool of it) becomes see-through."""
    rgb = np.asarray(Image.open(png).convert("RGB"))
    light = rgb.min(axis=2) > 236
    lab, _ = ndimage.label(light)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, edge[edge > 0])
    # big enclosed pools of white (the hole in the coiled leash) are background too; small ones
    # (a notebook's grid cells, a highlight) stay
    sizes = ndimage.sum(light, lab, index=np.arange(lab.max() + 1))
    bg |= np.isin(lab, [k for k in range(1, lab.max() + 1) if sizes[k] > 15000])
    alpha = np.where(bg, 0, 255).astype(np.uint8)
    alpha = ndimage.gaussian_filter(alpha.astype(float), 0.8).clip(0, 255).astype(np.uint8)
    im = Image.fromarray(np.dstack([rgb, alpha]), "RGBA")
    box = im.getbbox()
    im = im.crop(box)
    side = max(im.size) + 24
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(im, ((side - im.size[0]) // 2, (side - im.size[1]) // 2))
    return sq


def prep(picks: dict[str, str]) -> None:
    CHOSEN.mkdir(parents=True, exist_ok=True)
    for name, stem in picks.items():
        for ext in (".png", ".json"):
            src = RAW / f"{stem}{ext}"
            if not src.exists():
                raise SystemExit(f"WIRING FAILURE: no {src}")
            shutil.copy2(src, CHOSEN / src.name)
        im = cut(RAW / f"{stem}.png")
        im.resize((220, 220), Image.LANCZOS).save(ART / f"thing-{name}.webp", "WEBP", quality=88, method=6)
        print(f"  thing-{name}.webp  220x220  (from {stem})")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "draw":
        draw()
    elif len(sys.argv) > 1 and sys.argv[1] == "prep":
        prep(dict(a.split("=", 1) for a in sys.argv[2:]))
    else:
        raise SystemExit("usage: python tools/art-fit.py draw | prep envelope=<stem> leash=<stem> notebook=<stem>")
