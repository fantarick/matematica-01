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

# Verifica dei metadati del corpus (non dipende dai PDF esterni).
import csv, re
def read_csv(name):
    with (DOCS/'corpus'/name).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))
corpus=read_csv('indice.csv'); manifest=read_csv('manifest.csv')
taxonomy=read_csv('tassonomia.csv'); units=read_csv('unita-pilota.csv')
by_id={x['id']:x for x in corpus}; assert len(by_id)==len(corpus)
by_file={x['file']:x for x in manifest}; assert len(by_file)==len(manifest)
assert len({x['id'] for x in manifest})==len(manifest)
for x in manifest:
    assert x['status']=='scaricato' and int(x['pages'])>0 and int(x['bytes'])>0
    assert re.fullmatch(r'[0-9a-f]{64}',x['sha256']) and urlsplit(x['url']).scheme=='https'
for x in corpus:
    assert x['kind'] in {'prova','simulazione','documento_locale'}
    assert urlsplit(x['url']).scheme=='https' and 1924<=int(x['year'])<=2026
    assert x['sha256']==by_file[x['local_file']]['sha256']
    if x['id'].startswith('H-'):
        assert x['section'] and x['url'].endswith('#page='+str(int(x['printed_page'])+28))
        assert int(x['printed_page'])+28<=int(by_file[x['local_file']]['pages'])
    elif x['kind']=='documento_locale':
        assert x['year']=='2022'
    assert x['status'] in {'pdf_scaricato_validato','indicizzata_in_pdf_scaricato'}
codes={x['code'] for x in taxonomy}; assert len(codes)==len(taxonomy)
assert len({u['id'] for u in units})==len(units)
for u in units:
    assert u['exam'] in by_id and u['id']==u['exam']+'-'+u['unit']
    assert u['phase'] in {'E','M','A'} and set(u['tags'].split(';'))<=codes and u['summary'] and u['entry']
print(f'OK corpus: {len(corpus)} voci, {len(manifest)} PDF nel manifest, {len(taxonomy)} famiglie, {len(units)} unità codificate.')

# La matrice e la pagina devono essere allineate alla codifica estesa.
import subprocess, sys
subprocess.run([sys.executable, str(ROOT / "scripts/matrice.py"), "--check"], check=True)
