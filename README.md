# Matematica 01

**Dal liceo scientifico all'università**

Percorsi di consolidamento e sviluppo delle competenze matematiche dal liceo scientifico al primo anno universitario, con esercitazioni, problemi e soluzioni commentate.

Matematica 01 è un'iniziativa didattica personale di Riccardo Carli. L'obiettivo è sviluppare padronanza algebrica, pensiero funzionale, rigore logico, astrazione e autonomia nella risoluzione dei problemi. Il livello di competenza della seconda prova del liceo scientifico costituisce un riferimento; la prosecuzione degli studi, anche in Analisi Matematica I, rappresenta l'orizzonte formativo. I contenuti rispettano i prerequisiti acquisiti e non anticipano la programmazione curricolare.

- [Portale didattico](https://fantarick.github.io/matematica-01/) · [versione corrente prima della migrazione](https://fantarick.github.io/matematica-01/docs/) · [sorgente](docs/index.html)
- [Metodo e finalità](project/METODOLOGIA.md)
- [Traiettoria 2026–2028](project/ROADMAP.md)
- [Corpus storico delle tracce e tassonomia](project/CORPUS.md)
- [Matrice delle competenze 2023–2026](docs/corpus/competenze.html) · [lettura didattica](project/MATRICE_COMPETENZE.md)
- [Fonti delle risoluzioni e riuso didattico](project/FONTI_RISOLUZIONI.md)
- [Catalogo dei materiali](docs/materiali/index.html)
- [Regole di pubblicazione](project/PUBBLICAZIONE.md)
- [Contribuire](CONTRIBUTING.md)

## Struttura

- `docs/`: sito statico GitHub Pages, esclusivamente materiali destinati al pubblico.
- `docs/corpus/`: indice documentale, manifest, codifica e matrice delle tracce pubbliche.
- `project/`: metodologia, roadmap e contratti operativi.
- `templates/`: modelli generici, privi di consegne riservate.
- `scripts/`: controlli di integrità.

Il progetto è in fase pilota. Non costituisce un'adozione istituzionale né un corso universitario. Non raccoglie dati degli studenti. Le prove non somministrate restano fuori dal repository, anche nei branch e nelle pull request.

Per validare il sito: `python3 scripts/check.py`. Per l'anteprima locale: `python3 -m http.server 8000 --directory docs`.

I materiali sono consultabili pubblicamente; la licenza per ulteriori riusi e redistribuzioni va definita e indicata per ogni materiale. Nessun contenuto di terzi viene incorporato senza verifica del diritto di pubblicazione.

## Pubblicazione Pages

La migrazione selettiva è descritta in [QA e deploy](project/QA_PAGES.md). Non cambiare la sorgente fino a quando il workflow di validazione non è verde. La versione attuale continua a funzionare via `/docs/`.
