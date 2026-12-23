# trcl-toys · tools/prep-art.py
# v0.2 · 23DEC2026 · Flame Johnson (v0.2: the things in the grass)
#
# Practical: turns the chosen Siggy drawings into web assets for the toys site, with receipts.
#
#   python tools/prep-art.py
#
#   siggy-sit     the toy pose, drawn UNLIT on purpose. Background cut to alpha, cropped, and the
#                 crop box written to src/toys/siggy-sit.json so the glow overlay (an SVG in the
#                 drawing's original 1024-px coordinates) lands on her whiskers, beans and tail.
#   siggy-face-*  four portraits (happy, puzzled, blep, amazed) for her speech bubble.
#   siggy-wave    the canonical sheet's waving pose, for the home page.
#   siggy-think   the canonical sheet's blep pose, glowing, for the home page.
#   thing-*       the things in the grass (mouse, feather, vacuum, sock, dog, and the mystery tuft).
#   rummage-read  borrowed from jawas.ai, for the history drawer (same lab, same cast style).
#
# Philosophical: the generator draws Siggy on a sheet of white; the page needs her without
# the sheet, and the toys need her dark until the maths lights her. So the picture is only
# half of her. The other half is the overlay, and this script is where the two are made to agree.

from __future__ import annotations

import json
import shutil
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "design" / "art" / "raw"
CHOSEN = ROOT / "design" / "art" / "chosen"
ART = ROOT / "site" / "public" / "art"
DATA = ROOT / "site" / "src" / "toys"
JAWAS_ART = ROOT.parent / "jawas-ai" / "site" / "public" / "art"

# picked by eye from the contact sheets, 23DEC2026
PICKS = {
    "sit": "siggy-toy-base-gemini-3-pro-image-163008-1",
    "faces": "siggy-faces-gemini-3-pro-image-163009-1",
    "canon": "siggy-final-g1-gemini-3-pro-image-162726-1",
}
FACE_NAMES = ["happy", "puzzled", "blep", "amazed"]
THINGS = {  # the things in the grass, one drawing each (nano-banana, cast style)
    "mouse": "thing-mouse-gemini-nano-banana-2.1-163907-1",
    "feather": "thing-feather-gemini-nano-banana-2.1-163909-1",
    "vacuum": "thing-vacuum-gemini-nano-banana-2.1-163905-1",
    "sock": "thing-sock-gemini-nano-banana-2.1-163907-1",
    "dog": "thing-dog-gemini-nano-banana-2.1-163906-1",
    "grass": "thing-grass-gemini-nano-banana-2.1-163903-1",
    "bee": "thing-bee-gemini-nano-banana-2.1-174530-1",   # the unseen test (v0.2, from GPT's review)
}


def flood_cut(rgb: np.ndarray, hole_px: int = 12000) -> np.ndarray:
    """Remove the white that touches the border, and any enclosed white pool bigger than hole_px
    (the gap her tail loops around); keep small interior whites (the flame locket, about 4,000 px).
    Returns RGBA."""
    light = rgb.min(axis=2) > 232
    lab, k = ndimage.label(light)
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    sizes = ndimage.sum(light, lab, range(1, k + 1))
    big = np.where(sizes > hole_px)[0] + 1
    bg = np.isin(lab, np.union1d(edge[edge > 0], big))
    alpha = 1.0 - ndimage.gaussian_filter(bg.astype(np.float32), 1.0)
    alpha[~bg] = 1.0
    return np.dstack([rgb, (alpha * 255).astype(np.uint8)])


def figures(rgba: np.ndarray, n: int) -> list[tuple[int, int, int, int]]:
    """Bounding boxes (x0, y0, x1, y1) of n figures standing side by side, left to right.
    Cuts at the n-1 deepest valleys of the column profile, kept apart from each other: whiskers
    cross the gaps between portraits, so a gap is a valley, not always an empty column. Each
    slice is then trimmed of the whisker-thin columns at its edges before taking its box."""
    mask = rgba[..., 3] > 24
    cols = ndimage.uniform_filter1d(mask.sum(axis=0).astype(float), 9)
    filled = np.where(cols > 12)[0]
    lo, hi = int(filled.min()), int(filled.max())
    sep = (hi - lo) / (n * 1.6)
    prof = cols.copy()
    prof[: lo + int(sep / 2)] = np.inf; prof[hi - int(sep / 2):] = np.inf  # not the outer margins
    cuts = []
    for _ in range(n - 1):
        x = int(np.argmin(prof))
        if not np.isfinite(prof[x]):
            raise SystemExit(f"WIRING FAILURE: wanted {n} figures, found {len(cuts) + 1}")
        cuts.append(x)
        prof[max(0, int(x - sep)): int(x + sep)] = np.inf
    edges = [0] + sorted(cuts) + [mask.shape[1]]
    boxes = []
    for a, b in zip(edges, edges[1:]):
        body = np.where(cols[a:b] > 12)[0]
        a2, b2 = a + int(body.min()), a + int(body.max()) + 1
        ys, xs = np.where(mask[:, a2:b2])
        boxes.append((a2 + int(xs.min()), int(ys.min()), a2 + int(xs.max()) + 1, int(ys.max()) + 1))
    return boxes


def save(im: Image.Image, name: str, width: int) -> None:
    h = round(im.height * width / im.width)
    im.resize((width, h), Image.LANCZOS).save(ART / f"{name}.webp", "WEBP", quality=88, method=6)
    print(f"  {name}.webp  {width}x{h}")


def pad_square(im: Image.Image, pad: int) -> Image.Image:
    side = max(im.width, im.height) + 2 * pad
    can = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    can.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    return can


def main() -> None:
    ART.mkdir(parents=True, exist_ok=True)
    CHOSEN.mkdir(parents=True, exist_ok=True)
    receipts = []
    for key, stem in list(PICKS.items()) + list(THINGS.items()):
        for ext in (".png", ".json"):
            src = RAW / f"{stem}{ext}"
            if not src.exists():
                raise SystemExit(f"WIRING FAILURE: missing {src}")
            shutil.copy2(src, CHOSEN / src.name)
        receipts.append(json.loads((RAW / f"{stem}.json").read_text(encoding="utf-8")))

    # The toy pose: one figure. The crop box is the contract with the SVG overlay.
    sit = flood_cut(np.asarray(Image.open(RAW / f"{PICKS['sit']}.png").convert("RGB")))
    (x0, y0, x1, y1), = figures(sit, 1)
    pad = 40  # room for the glow to bloom past her outline
    x0, y0 = max(x0 - pad, 0), max(y0 - pad, 0)
    x1, y1 = min(x1 + pad, sit.shape[1]), min(y1 + pad, sit.shape[0])
    save(Image.fromarray(sit[y0:y1, x0:x1], "RGBA"), "siggy-sit", 760)
    (DATA / "siggy-sit.json").write_text(json.dumps(
        {"source": PICKS["sit"], "viewBox": [x0, y0, x1 - x0, y1 - y0],
         "note": "Overlay coordinates are in the source drawing's 1024-px space; this box is the crop."},
        indent=2) + "\n", encoding="utf-8")
    print(f"  siggy-sit.json  viewBox {x0} {y0} {x1 - x0} {y1 - y0}")

    # Faces: four portraits, left to right in the order the prompt asked for.
    faces = flood_cut(np.asarray(Image.open(RAW / f"{PICKS['faces']}.png").convert("RGB")))
    for name, (a, b, c, d) in zip(FACE_NAMES, figures(faces, 4)):
        save(pad_square(Image.fromarray(faces[b:d, a:c], "RGBA"), 8), f"siggy-face-{name}", 240)

    # The canonical sheet: wave (pose 1) and the glowing blep (pose 2) for the home page.
    canon = flood_cut(np.asarray(Image.open(RAW / f"{PICKS['canon']}.png").convert("RGB")))
    boxes = figures(canon, 3)
    for name, (a, b, c, d) in zip(["siggy-wave", "siggy-think"], boxes[:2]):
        save(Image.fromarray(canon[b:d, a:c], "RGBA"), name, 480)

    # The things in the grass.
    for name, stem in THINGS.items():
        rgba = flood_cut(np.asarray(Image.open(RAW / f"{stem}.png").convert("RGB")))
        (a, b, c, d), = figures(rgba, 1)
        save(pad_square(Image.fromarray(rgba[b:d, a:c], "RGBA"), 10), f"thing-{name}", 220)

    # Rummage visits from jawas.ai.
    shutil.copy2(JAWAS_ART / "rummage-read.webp", ART / "rummage-read.webp")
    print("  rummage-read.webp  (from jawas.ai)")

    (DATA / "art-receipts.json").write_text(json.dumps(
        [{"file": r.get("file") or r.get("out") or "", "model": r.get("model"), "date": r.get("date") or r.get("created"),
          "cost_usd": r.get("cost_usd") or r.get("cost"), "prompt": r.get("prompt")} for r in receipts],
        indent=2) + "\n", encoding="utf-8")
    print("  art-receipts.json")


if __name__ == "__main__":
    main()
