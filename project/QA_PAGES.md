# QA Pages — stabilizzazione del pilota

Baseline: collaudo del 2 dicembre 2026 sul commit `f9095ca7b915313090c43a1f4b6800493cadef41`, deploy 46864261984. 56 casi: 39 PASS, 12 FAIL, 5 NV. 86 PDF con hash concordi, 24 riferimenti risolutivi raggiungibili, 27 URL interni HTTP 200. Tre esercizi corretti. Nessun P0; P1 configurazione root. Non sono state certificate le alternative elementari del corpus né WCAG complessive.

## Pubblicazione corrente

La sorgente Pages è GitHub Actions. Il workflow [Pages selective QA and deployment](https://github.com/fantarick/matematica-01/actions/workflows/pages-selective.yml) verifica il contenuto di `docs/` e genera l'artefatto da una lista esplicita di file ammessi. Ogni file ha una copia byte-identica sotto `docs/`, compresi PDF, CSV e sorgenti TeX. I sette HTML dichiarano canonici senza `docs/` e sono elencati nella sitemap. Il repository rimane pubblico. I file esclusi dall'artefatto Pages restano visibili nel repository.

La build aggiunge agli URL relativi di CSS e JavaScript il parametro `v`, ricavato dallo SHA-256 del file. I percorsi senza parametro restano serviti per le pagine già in cache. Il collaudo Chrome verifica che i riferimenti versionati rispondano e che gli stili dello Study Workspace siano applicati anche sotto `/docs/`. Le evidenze sono nel [rapporto sullo Study Workspace](QA_STUDY_WORKSPACE.md).

Il workflow costruisce e verifica l'artefatto nelle pull request. Su `main` pubblica dopo una build riuscita, su push oppure su avvio manuale. Un controllo prima della pubblicazione conferma che il commit sia ancora quello in testa a `main`. Il [collaudo della release](QA_RELEASE_1.0.0.md) riporta i risultati post-migrazione e le verifiche di accessibilità e integrità.

Per una verifica locale usare `python3 scripts/build_pages.py --output _site`, specificando una destinazione nuova. Per ripetere una pubblicazione verificata, aprire **Actions → Pages selective QA and deployment → Run workflow**, selezionare `main` e verificare i job `build` e `deploy`. Dopo il deploy, controllare la home, almeno un alias `/docs/` per ogni sezione, i download, la sitemap e l'assenza di file operativi.

## Rollback del cutover

Prima del cambio di sorgente registrare il ramo `main`, la cartella `/ (root)`, il commit corrente e l'ultimo deploy riuscito. Il riferimento del precedente collaudo è `f9095ca7b915313090c43a1f4b6800493cadef41` (run 46864261984).

Se la home, un alias didattico o un download non funziona dopo la propagazione del nuovo deploy, controllare il job di pubblicazione e correggere l'artefatto. Se il problema persiste, in Settings → Pages ripristinare **Deploy from a branch → main → / (root)**, salvare e attendere il build Pages. Verificare che `/matematica-01/docs/`, la scheda, il PDF, il TeX e l'indice CSV tornino HTTP 200. La home della configurazione precedente è la pagina generata dal README e i documenti del repository possono essere presenti anche su Pages. Lasciare la pubblicazione automatica sospesa finché il cutover non viene ripetuto e verificato.

Per un errore successivo al cutover, ripristinare il contenuto dell'ultimo commit verificato con un revert su `main`. Il workflow ricostruisce il sito, esegue i controlli e pubblica il commit di ripristino. Usare il rollback della sorgente solo se GitHub Actions non riesce a pubblicare un artefatto funzionante.

## Rigenerazione del PDF didattico

La scheda HTML è il sorgente editoriale del PDF. Con Python, `lxml`, WeasyPrint 68.1 e il font DejaVu Sans installati, eseguire `python3 scripts/print_material.py docs/materiali/allenamento-01.html`. Il PDF risultante contiene tag, lingua italiana, consegne e soluzioni su pagine distinte. Controllare anche il sorgente TeX e confrontare i tre formati quando cambia una formulazione matematica.
