"""Rigenera la matrice multilabel e la pagina consultabile dalle unità codificate.

Uso: python3 scripts/matrice.py [--check]
Non scarica file né presume la frequenza predittiva delle prove.
"""
import argparse
import csv
import io
from collections import Counter
from html import escape
from pathlib import Path
from urllib.parse import urlsplit
from datetime import date

ROOT = Path(__file__).resolve().parents[1]
CORPUS = ROOT / 'docs' / 'corpus'
YEARS = tuple(str(y) for y in range(2023, 2027))
SESSIONS = {'ORD': 'Ordinaria', 'SUP': 'Suppletiva', 'STR': 'Straordinaria'}
PHASES = ('E', 'M', 'A')
EXPECTED_UNITS = {f'P{p}{q}' for p in (1, 2) for q in 'abcd'} | {f'Q{i}' for i in range(1, 9)}

def read(name):
    with (CORPUS / name).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))

def count(rows):
    phases = Counter(r['phase'] for r in rows)
    tags = {p: Counter(t for r in rows if r['phase'] == p for t in r['tags'].split(';')) for p in PHASES}
    return phases, tags

def generate():
    units = read('unita-2023-2026.csv')
    pilot = read('unita-pilota.csv')
    taxonomy = read('tassonomia.csv')
    names = {r['code']: r['name'] for r in taxonomy}
    sources = {r['id']: r for r in read('indice.csv')}
    exams = {f'M-{y}-{s}': [r for r in units if r['exam'] == f'M-{y}-{s}'] for y in YEARS for s in SESSIONS}
    solution_rows = read('soluzioni-2023-2026.csv')
    solutions = {(r['exam'], r['source']): r for r in solution_rows}
    assert len(solutions) == len(solution_rows)
    assert set(solutions) == {(e, provider) for e in exams for provider in ('TOMASI', 'GALILEI')}
    assert len({r['url'] for r in solution_rows}) == len(solution_rows)
    for r in solution_rows:
        url = urlsplit(r['url'])
        assert url.scheme == 'https' and r['official'] == 'no'
        assert r['authors'] and r['coverage'] and date.fromisoformat(r['checked_on'])
        if r['source'] == 'TOMASI':
            assert url.netloc == 'www.matematica.it' and r['format'] == 'indice_html'
            assert r['verification'] == 'indice_consultato'
        else:
            assert url.netloc == 'www.galileivr.edu.it' and url.path.endswith('.pdf')
            assert r['format'] == 'pdf' and r['verification'] == 'pdf_consultato'
    assert len(units) == 192 and len({r['id'] for r in units}) == len(units)
    assert len(pilot) == 64 and [r for r in units if r['exam'].endswith('-ORD')] == sorted(pilot, key=lambda r: (r['exam'], r['unit']))
    for exam, rows in exams.items():
        assert len(rows) == 16 and {r['unit'] for r in rows} == EXPECTED_UNITS, exam
        assert exam in sources
        for r in rows:
            split = r['tags'].split(';')
            assert r['id'] == f"{exam}-{r['unit']}" and r['phase'] in PHASES
            assert split and len(split) == len(set(split)) and set(split) <= names.keys()
            assert r['summary'] and r['entry']
    strata = [('totale', '2023-2026', units)]
    strata += [('anno', y, [r for r in units if r['exam'][2:6] == y]) for y in YEARS]
    strata += [('sessione', s, [r for r in units if r['exam'].endswith('-' + s)]) for s in SESSIONS]
    strata += [('prova', e, rows) for e, rows in exams.items()]
    matrix = []
    summary = []
    for group, value, rows in strata:
        phases, tags = count(rows)
        n = len(rows)
        summary.append(dict(gruppo=group, strato=value, n_unita=n, **{f'n_{p}': phases[p] for p in PHASES}))
        for t, name in names.items():
            total = sum(tags[p][t] for p in PHASES)
            matrix.append(dict(gruppo=group, strato=value, codice=t, famiglia=name,
                               n_unita=n, n_presenze=total, percentuale=f'{100*total/n:.2f}',
                               **{f'n_unita_{p}': phases[p] for p in PHASES},
                               **{f'n_presenze_{p}': tags[p][t] for p in PHASES}))
    def as_csv(rows):
        out = io.StringIO(newline='')
        w = csv.DictWriter(out, fieldnames=rows[0].keys(), lineterminator='\n', quoting=csv.QUOTE_MINIMAL)
        w.writeheader(); w.writerows(rows)
        return out.getvalue()
    e, m, a = (summary[0][f'n_{p}'] for p in PHASES)
    total_rows = sorted(matrix[:len(taxonomy)], key=lambda r: (-r['n_presenze'], r['codice']))
    tag_rows = ''.join(f'<tr><th scope="row">{escape(r["famiglia"])} <span class="num">{r["codice"]}</span></th>'
                       f'<td>{r["n_presenze"]}</td><td>{r["n_presenze_E"]}</td><td>{r["n_presenze_M"]}</td>'
                       f'<td>{r["n_presenze_A"]}</td><td>{float(r["percentuale"]):.1f}%</td></tr>' for r in total_rows)
    session_rows = ''.join(f'<tr><th scope="row">{SESSIONS[r["strato"]]}</th><td>{r["n_unita"]}</td>'
                           f'<td>{r["n_E"]}</td><td>{r["n_M"]}</td><td>{r["n_A"]}</td></tr>'
                           for r in summary if r['gruppo'] == 'sessione')
    year_rows = ''.join(f'<tr><th scope="row">{r["strato"]}</th><td>{r["n_unita"]}</td>'
                        f'<td>{r["n_E"]}</td><td>{r["n_M"]}</td><td>{r["n_A"]}</td></tr>'
                        for r in summary if r['gruppo'] == 'anno')
    exam_sections = []
    for exam, rows in exams.items():
        phases, _ = count(rows)
        url = escape(sources[exam]['url'], quote=True)
        t = solutions[(exam, 'TOMASI')]
        v = solutions[(exam, 'GALILEI')]
        tomasi_url = escape(t['url'], quote=True)
        galilei_url = escape(v['url'], quote=True)
        tomasi_authors = escape(t['authors'])
        galilei_authors = escape(v['authors'])
        solution_links = (
            f'<p><strong>Svolgimenti esterni (dopo un tentativo autonomo):</strong> '
            f'<a href="{tomasi_url}">Soluzioni per problemi e questionario – Tomasi</a> '
            f'({tomasi_authors}) · '
            f'<a href="{galilei_url}">Soluzioni in PDF – Liceo Galilei di Verona</a> '
            f'({galilei_authors}).</p>')
        lis = ''.join(f'<li><span class="label">{r["phase"]}</span> <strong>{r["unit"]} · {escape(r["summary"])}</strong><br>'
                      f'<small>{escape(r["tags"].replace(";", " · "))}</small><br>'
                      f'{escape(r["entry"])}</li>' for r in rows)
        exam_sections.append(f'<details><summary>{exam[2:6]} · {SESSIONS[exam[-3:]]} — '
                             f'{phases["E"]} E / {phases["M"]} M / {phases["A"]} A</summary>'
                             f'<p><a href="{url}">Consulta la traccia di riferimento (PDF esterno)</a>.</p><ol class="units">{lis}</ol>{solution_links}</details>')
    page = f'''<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Matrice delle competenze | Matematica 01</title><meta name="description" content="Classificazione delle 12 sessioni nazionali 2023–2026 per famiglie di abilità e prerequisiti."><link rel="stylesheet" href="../style.css">
<style>.matrix-wrap{{overflow-x:auto;border:1px solid var(--line);border-radius:8px;background:white}}table{{border-collapse:collapse;width:100%;font-size:.92rem}}th,td{{padding:.55rem .65rem;text-align:right;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}}th:first-child{{text-align:left}}thead{{background:#e8f4f2}}caption{{text-align:left;padding:.6rem;font-weight:650}}.units{{list-style:none;padding-left:0}}.units li{{border-bottom:1px solid var(--line);padding:.7rem 0}}.units small{{color:var(--muted)}}.bodypage.matrix{{padding:48px 28px}}@media(max-width:760px){{.bodypage.matrix{{padding:32px 18px}}th,td{{padding:.45rem .5rem}}}}</style>
<link rel="canonical" href="https://fantarick.github.io/matematica-01/corpus/competenze.html"><link rel="icon" type="image/svg+xml" href="../favicon.svg"></head><body><a class="skip" href="#main">Salta al contenuto</a><header class="top"><div class="shell nav"><a class="brand" href="../index.html">matematica<span>01</span></a><nav aria-label="Navigazione principale"><a href="../index.html">Home</a><a href="../percorso.html">Percorso</a><a href="../materiali/index.html">Materiali</a><a href="../archivio.html">Archivio</a></nav></div></header>
<main id="main"><div class="shell bodypage matrix"><p class="breadcrumbs"><a href="index.html">Corpus storico</a> / Matrice</p><div class="kicker" style="color:#006862">Ricerca didattica · 2023–2026</div><h1>Matrice delle competenze</h1>
<p class="section-lead">192 unità tratte dalle 12 sessioni nazionali (ordinarie, suppletive e straordinarie). Una lettura disciplinare e curricolare dei quesiti e dei sottopunti, non una previsione delle tracce future.</p>
<div class="grid"><article class="card"><span class="num">E · Elementare</span><h2>{e} unità</h2><p>Risolvibili con strumenti non infinitesimali, a prerequisiti svolti.</p></article><article class="card"><span class="num">M · Mista</span><h2>{m} unità</h2><p>Estrarre un sottocompito o validare una via alternativa.</p></article><article class="card"><span class="num">A · Analisi</span><h2>{a} unità</h2><p>Rinviare l'unità completa agli strumenti curricolari pertinenti.</p></article></div>
<div class="actions"><a class="button" download href="unita-2023-2026.csv">Scarica le 192 unità</a><a class="button secondary" download href="matrice-2023-2026.csv">Matrice CSV</a><a class="button secondary" download href="sintesi-2023-2026.csv">Sintesi CSV</a><a class="button secondary" download href="soluzioni-2023-2026.csv">Registro svolgimenti</a></div>
<h2>Famiglie di abilità</h2><p>Presenze di ciascun tag nelle unità. Ogni unità può avere più tag: le percentuali non sommano a 100%. E, M e A indicano la fase dell'unità intera, non del singolo tag. Il denominatore complessivo è 192.</p>
<div class="matrix-wrap" tabindex="0" role="region" aria-label="Tabella scorribile delle famiglie"><table><caption>Presenze per famiglia (ordine decrescente)</caption><thead><tr><th scope="col">Famiglia</th><th scope="col">Totale</th><th scope="col">E</th><th scope="col">M</th><th scope="col">A</th><th scope="col">Quota</th></tr></thead><tbody>{tag_rows}</tbody></table></div>
<h2>Distribuzione per sessione e anno</h2>
<div class="matrix-wrap" tabindex="0" role="region" aria-label="Tabella per sessione"><table><caption>Sessioni 2023–2026</caption><thead><tr><th scope="col">Sessione</th><th scope="col">N</th><th scope="col">E</th><th scope="col">M</th><th scope="col">A</th></tr></thead><tbody>{session_rows}</tbody></table></div>
<div class="matrix-wrap" style="margin-top:1rem" tabindex="0" role="region" aria-label="Tabella per anno"><table><caption>Annate 2023–2026</caption><thead><tr><th scope="col">Anno</th><th scope="col">N</th><th scope="col">E</th><th scope="col">M</th><th scope="col">A</th></tr></thead><tbody>{year_rows}</tbody></table></div>
<h2>Consulta le singole prove</h2><p>Espandi una sessione per leggere la sintesi di ciascuna unità, i tag e un possibile punto d'ingresso didattico. Dopo il tuo tentativo, consulta in fondo alla prova i riferimenti agli svolgimenti di Tomasi e del Liceo Galilei di Verona, autori identificati, non soluzioni ministeriali. Le unità E e M vanno vagliate alla luce del percorso svolto. I problemi possono contenere dati da punti precedenti da fornire se isolati.</p>
{''.join(exam_sections)}
<h2>Metodo e limiti</h2><div class="note">Una prima codifica ragionata, non doppia codifica indipendente né verifica completa delle soluzioni alternative. Le 24 fonti risolutive sono state consultate il 2 dicembre 2026; la disponibilità online può cambiare e le risoluzioni non sono certificate da Matematica 01. Non è rappresentativa dell'intero archivio storico o dei bisogni della classe. Non si scelgono le attività soltanto in base alle frequenze: contano il curricolo, la diagnosi e il valore di trasferimento. La geometria, il conteggio e la probabilità non vanno marginalizzati.</div>
<p><a href="https://github.com/fantarick/matematica-01/blob/main/project/MATRICE_COMPETENZE.md">Lettura didattica e prossimi passi</a> · <a href="https://github.com/fantarick/matematica-01/blob/main/project/CORPUS.md">Metodo del corpus</a> · <a href="index.html">Torna alle fonti</a>.</p></div></main>
<footer class="footer"><div class="shell"><p><strong>Matematica 01</strong> · Iniziativa didattica personale di Riccardo Carli.</p><p><a href="https://github.com/fantarick/matematica-01">Repository e documentazione</a> · Nessuna raccolta di dati degli studenti.</p></div></footer></body></html>
'''
    return {'matrice-2023-2026.csv': as_csv(matrix), 'sintesi-2023-2026.csv': as_csv(summary), 'competenze.html': page}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for name, result in generate().items():
        target = CORPUS / name
        if args.check:
            assert target.read_text(encoding='utf-8') == result, f'{name} non aggiornato: eseguire scripts/matrice.py'
        else:
            target.write_text(result, encoding='utf-8')
    print('OK matrice: 192 unità, 12 prove, 19 famiglie, 20 strati.')
if __name__ == '__main__':
    main()
