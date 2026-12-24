# trcl-toys · tools/readme-toys.py
# v0.1 · 23DEC2026 · Flame Johnson
# Practical: rewrites the README's toy table from site/src/toys/registry.js (live toys only), between
# the <!-- toys:start --> and <!-- toys:end --> markers, so the table can't drift from the site.
#   python tools/readme-toys.py
import json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
js = f"import('{(ROOT / 'site/src/toys/registry.js').as_uri()}').then(m => console.log(JSON.stringify(m.TOYS.filter(t => t.status === 'live'))))"
toys = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, encoding="utf-8", check=True).stdout)
rows = ["| No. | Toy | Book | Play | Source | AI-helper guide |", "|---|---|---|---|---|---|"]
for t in toys:
    rows.append(f"| {t['n']} | {t['title']}: {t['blurb']} | {t['book']} | [play](https://toybox.therealcat.ai/{t['slug']}/) "
                f"| [code](site/src/toys/{t['slug']}/) | [agents.md](https://toybox.therealcat.ai/{t['slug']}/agents.md) |")
readme = ROOT / "README.md"
s = readme.read_text(encoding="utf-8")
block = "<!-- toys:start -->\n" + "\n".join(rows) + "\n<!-- toys:end -->"
if "<!-- toys:start -->" in s:
    s = re.sub(r"<!-- toys:start -->.*?<!-- toys:end -->", block, s, flags=re.S)
else:
    s = re.sub(r"\| No\. \| Toy \|.*?\n\n", block + "\n\n", s, count=1, flags=re.S)
readme.write_text(s, encoding="utf-8")
print(f"README: {len(toys)} live toys")
