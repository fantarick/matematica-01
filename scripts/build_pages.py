"""Assembla solo file pubblici esplicitamente ammessi; conserva gli URL docs/."""
from pathlib import Path
import shutil
import tempfile
import argparse
import subprocess
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
FILES = set([".nojekyll","index.html","percorso.html","archivio.html","style.css","hero-motion.js","workspace-filter.js","favicon.svg","sitemap.xml","materiali/index.html","materiali/allenamento-01.html","materiali/allenamento-01.pdf","materiali/allenamento-01.tex","materiali/catalogo.json","corpus/index.html","corpus/competenze.html","corpus/indice.csv","corpus/manifest.csv","corpus/tassonomia.csv","corpus/unita-pilota.csv","corpus/unita-2023-2026.csv","corpus/matrice-2023-2026.csv","corpus/sintesi-2023-2026.csv","corpus/soluzioni-2023-2026.csv"])
BASE = "https://fantarick.github.io/matematica-01/"

class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canon = []
        self.h1 = 0
        self.main = 0
        self.lang = None
    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if tag == "html": self.lang = d.get("lang")
        if tag == "h1": self.h1 += 1
        if tag == "main": self.main += 1
        if tag == "link" and d.get("rel") == "canonical": self.canon.append(d.get("href"))

def inventory(folder):
    assert not any(p.is_symlink() for p in folder.rglob("*")), "Symlink non consentito"
    return {p.relative_to(folder).as_posix() for p in folder.rglob("*") if p.is_file()}

def build(out):
    assert inventory(DOCS) == FILES, "Inventario docs cambiato: aggiornare allowlist dopo revisione"
    assert not out.exists(), "Destinazione deve essere nuova"
    out.mkdir(parents=True)
    for name in sorted(FILES):
        for prefix in ("", "docs/"):
            dest = out / (prefix + name)
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(DOCS / name, dest)
    assert inventory(out) == FILES | {"docs/" + f for f in FILES}
    canonicals = set()
    for name in FILES:
        assert (out/name).read_bytes() == (out/"docs"/name).read_bytes() == (DOCS/name).read_bytes()
        if name.endswith(".html"):
            p = Head()
            p.feed((out/name).read_text(encoding="utf-8"))
            canonical = BASE + (name[:-10] if name.endswith("index.html") else name)
            assert p.canon == [canonical], (name,p.canon,canonical)
            assert p.lang == "it" and p.h1 == 1 and p.main == 1, name
            canonicals.add(canonical)
    ns = {"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}
    loc = ET.parse(out/"sitemap.xml").findall("s:url/s:loc", ns)
    assert {e.text for e in loc} == canonicals and len(loc) == len(canonicals)
    print(f"OK Pages: {len(FILES)} file ammessi, {len(FILES)} alias byte-identici, {len(canonicals)} canonici.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    subprocess.run([sys.executable, str(ROOT/"scripts/check.py")], check=True)
    if args.output:
        build(args.output.resolve())
    else:
        with tempfile.TemporaryDirectory() as tmp:
            build(Path(tmp)/"site")
