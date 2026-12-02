# Matematica 01 — Collaudo tecnico v1.0.0

Collaudo del 2 dicembre 2026. La release stabilizza il portale del progetto didattico pilota.

| Gate | Esito ed evidenza |
|---|---|
| 1 · Baseline | Collaudo su `f9095ca`: 39 PASS, 12 FAIL, 5 non verificabili su 56 casi. Un P1 per la sorgente Pages e la home d'ingresso. |
| 2 · Validazione | [PR #1](https://github.com/fantarick/matematica-01/pull/1), head `d0e4f28`, merge `b792983`. [CI](https://github.com/fantarick/matematica-01/actions/runs/46873351137) verde e deploy in PR saltato come previsto. I 44 file dell'artefatto CI corrispondono byte per byte alla build locale. |
| 3 · Migrazione | Sorgente GitHub Actions e [deploy manuale da main](https://github.com/fantarick/matematica-01/actions/runs/46874009684) riuscito su `b792983`. Verifica HTTP di produzione 67/67. Il workflow con deploy su push si attiva dopo la build su `main`. |
| 4 · Regressione | 53 PASS, 0 FAIL, 3 non verificabili sui 56 casi del collaudo iniziale. Il [workflow](https://github.com/fantarick/matematica-01/actions/workflows/pages-selective.yml) espone anche le esecuzioni automatiche dopo il cutover. |

## Riscontri di produzione

- [Home canonica](https://fantarick.github.io/matematica-01/), [sitemap](https://fantarick.github.io/matematica-01/sitemap.xml) e [favicon SVG](https://fantarick.github.io/matematica-01/favicon.svg). Sette canonici dichiarati e sette in sitemap.
- I 67 controlli HTTP comprendono 55 risposte finali 200 con byte identici all'artefatto e 12 risposte 404 attese. Sono inclusi i percorsi canonici, gli alias `/docs/`, gli slash finali, l'upgrade HTTP–HTTPS, gli otto CSV e il PDF e TeX della scheda. GitHub Pages non serve `AGENTS.md`, `scripts/`, `templates/` o le pagine progetto verificate. Le note tecniche si consultano da GitHub.
- Il build verifica 7 HTML, 646 riferimenti e un materiale. Conta 22 file autorizzati e 22 alias byte-identici. La sorgente `docs/` non contiene symlink. L'artefatto Pages verificato non include documenti operativi.
- I CSV del corpus sono identici a quelli di `f9095ca`. Rimangono 504 voci documentarie, 86 PDF acquisiti, 192 unità in 12 sessioni, 19 famiglie e 24 riferimenti a svolgimenti esterni. Le fasi sono 60 E, 57 M e 75 A. Tutti gli 86 PDF scaricati nella regressione coincidono con gli hash del manifest. Tutti i 24 riferimenti rispondono 200 e conservano `official=no`.
- Sette pagine a ciascuno dei viewport 320, 390, 760, 761, 768, 810 e 1440 px, per 49 combinazioni. Nessuno scorrimento orizzontale globale. La tabella larga della matrice mantiene lo scroll interno. Sulla scheda, a 761 e 768 px il margine sinistro torna a 28 px.
- La traversata da tastiera ha verificato il link di salto, l'apertura e la chiusura dei tre pannelli delle soluzioni, un pannello del corpus, un pannello della matrice e il ritorno alla home. Il focus scuro bordato di bianco ripristina il contrasto sui fondi chiari e scuri. L'anello bianco e quello scuro hanno un contrasto reciproco di 14,89:1. L'analisi CSS è affiancata da 14 scansioni axe-core sui contenuti dell'artefatto a 390 e 1440 px, con zero violazioni automatiche e casi di contrasto segnalati per revisione manuale. Nel campione non sono emersi errori JavaScript del sito.
- I tre esercizi sono stati ricalcolati. Nel secondo esercizio la radice è doppia e il punto di contatto è unico in ciascuno dei due casi di tangenza. HTML, PDF e TeX riportano la stessa precisazione.
- Il sorgente TeX è stato compilato due volte con pdfLaTeX, senza errori o avvisi di impaginazione e con output di due pagine A4. Il PDF pubblicato ha due pagine, lingua italiana, testo estraibile, struttura taggata e separazione di consegne e soluzioni. Entrambe le pagine sono state controllate visivamente. veraPDF 1.30.4 ha restituito PASS sul profilo PDF/UA-1 per il file pubblicato.
- Nove GET in processi distinti, con URL di prova distinti e richiesta di rivalidazione, hanno misurato home, corpus e matrice. Tempi totali di 3,09–4,34 s, inclusa la rete del proxy. È un campione HTTP a client freddo. I tempi di rendering e i Core Web Vitals richiedono un ambiente di misura distinto.

## Riesecuzione dei 56 casi

| Gruppo | PASS | FAIL | Non verificabili | Evidenza principale |
|---|---:|---:|---:|---|
| PUB-01–06 | 6 | 0 | 0 | HTTPS, radice didattica, build e inventario selettivo confermati. |
| NAV-01–05 | 5 | 0 | 0 | Percorsi del menu, collegamenti interni e ancore, pannelli e 404 attesa. |
| COR-01–11 | 10 | 0 | 1 | Indici, hash, 423 frammenti di pagina, matrice e fonti. COR-11 aperto per l'URL diretto del decreto. |
| MAT-01–08 | 8 | 0 | 0 | Catalogo, PDF/CSV/TeX, soluzioni e compilazione. |
| UX-01–04 | 4 | 0 | 0 | Sette larghezze e sette pagine, margini ripristinati e tabelle leggibili. |
| ACC-01–09 | 8 | 0 | 1 | Focus, tastiera, semantica, contrasto campionato e struttura PDF. ACC-09 aperto per la verifica WCAG completa. |
| TEC-01–04 | 4 | 0 | 0 | Console, asset locali senza script runtime esterni e misure HTTP a client freddo. |
| SEO-01–04 | 3 | 0 | 1 | Titoli e descrizioni distinti, canonici, favicon e sitemap. SEO-04 aperto per l'indicizzazione effettiva. |
| PRI-01–02 | 2 | 0 | 0 | Artefatto circoscritto ai materiali pubblici, senza form o raccolta di dati. |
| EDI-01–03 | 3 | 0 | 0 | Natura personale, distinzione tra archivio storico e prove di classe, percorso e prerequisiti espliciti. |
| **Totale** | **53** | **0** | **3** | I controlli HTTP, i viewport, le scansioni e i documenti sono misure di copertura, contate separatamente dai 56 casi. |

## Decisione e limiti

Nessun P0, P1 o P2 che comprometta l'utilizzo del portale. Il riferimento diretto al decreto ministeriale rimane soggetto a restrizioni di accesso nella verifica tecnica, con copia del quadro LI02 indicata nella [metodologia](METODOLOGIA.md). L'indicizzazione richiede riscontro dal motore di ricerca. I controlli automatici e manuali campionati non costituiscono una dichiarazione di conformità WCAG completa. La prova con un lettore di schermo resta da effettuare.

Il [runbook di pubblicazione e rollback](QA_PAGES.md) descrive i comandi e il ripristino della sorgente Pages.
