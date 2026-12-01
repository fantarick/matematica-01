"""Verifica il catalogo e i riferimenti locali del sito senza dipendenze."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'docs'
class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links=[]; self.ids=set()
    def handle_starttag(self, tag, attrs):
        d=dict(attrs)
        if 'id' in d: self.ids.add(d['id'])
        for key in ('href','src'):
            if key in d: self.links.append(d[key])
pages={}
for p in DOCS.rglob('*.html'):
    parser=Links(); parser.feed(p.read_text(encoding='utf-8')); pages[p.resolve()]=parser
for p, parser in pages.items():
    for link in parser.links:
        u=urlsplit(link)
        if u.scheme or u.netloc: continue
        assert not u.path.startswith('/'), (p,link,'URL assoluta')
        dest=(p.parent/u.path).resolve() if u.path else p
        assert dest.is_relative_to(DOCS.resolve()), (p,link,'fuori da docs')
        if dest.is_dir(): dest=dest/'index.html'
        assert dest.is_file(), (p,link,'link non disponibile')
        if u.fragment and dest in pages: assert u.fragment in pages[dest].ids, (p,link,'ancora assente')
catalog=json.loads((DOCS/'materiali/catalogo.json').read_text(encoding='utf-8'))
ids=set()
for item in catalog:
    assert item['id'] not in ids, item['id']
    ids.add(item['id'])
    assert item['stato']=='pubblico'
    assert item['tipo'] in ('esercitazione','prova_somministrata')
    if item['tipo']=='prova_somministrata': assert item.get('somministrata_e_autorizzata') is True
    assert item['prerequisiti'] and item['competenze'] and item['tempo_min']>0 and item['fonte']
    for key in ('html','tex','pdf'):
        p=(DOCS/item[key]).resolve()
        assert p.is_relative_to(DOCS.resolve()) and p.is_file(), (item['id'],key)
    assert (DOCS/item['pdf']).read_bytes().startswith(b'%PDF')
assert (DOCS/'.nojekyll').is_file()
print(f'OK: {len(pages)} pagine HTML, {sum(len(p.links) for p in pages.values())} link verificati, {len(catalog)} materiali.')
