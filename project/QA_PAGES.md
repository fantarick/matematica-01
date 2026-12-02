# QA Pages — stabilizzazione del pilota

Baseline: collaudo del 2 dicembre 2026 sul commit `f9095ca7b915313090c43a1f4b6800493cadef41`, deploy 46864261984. 56 casi: 39 PASS, 12 FAIL, 5 NV. 86 PDF con hash concordi, 24 riferimenti risolutivi raggiungibili, 27 URL interni HTTP 200. Tre esercizi corretti. Nessun P0; P1 configurazione root. Non sono state certificate le alternative elementari del corpus né WCAG complessive.

## Soluzione proposta

Artefatto statico costruito esclusivamente dai file ammessi in docs, con copia byte-identica sotto docs/ per compatibilità (anche PDF, CSV e frammenti). Canonici senza docs/ e sitemap dei sette HTML. Nessun file operativo nell'artefatto. Il repository rimane pubblico: l'esclusione da Pages non rende privato un file Git.

1. Verificare CI della PR e controllare il rendering locale dell'artefatto.
2. Integrare la PR; mantenere sorgente branch/root fino al momento del cutover.
3. In Settings → Pages, selezionare GitHub Actions e avviare manualmente il workflow Pages selective QA and deployment dal main. Non avviare da branch. Verificare stato di deploy; in caso di guasto ripristinare la sorgente precedente. Dopo il collaudo live si potrà abilitare deploy automatico su main.
4. Verificare home alla radice, 7 HTML canonici e 7 alias, tutti i download, hash, 7 ancore del baseline e navigazione; verificare 404 per AGENTS.md, project/ e scripts/ su Pages. Le note tecniche restano disponibili tramite GitHub. Ripetere test di browser a 390/760/761/768/810/1440 px, tastiera e contrasto. Aggiornare README rimuovendo l'indicazione di migrazione in corso.

## Stato degli interventi proposti (non ancora collaudati live)

| ID | Intervento | Verifica residua |
|---|---|---|
| QA-01 | Build selettivo e alias | CI, sorgente Pages e deploy effettivo |
| QA-02/08 | Nessuna pagina Jekyll nell'artefatto | Controllo HTTP e console |
| QA-03 | Focus con anello scuro e bordo bianco | Contrasto e tastiera sul browser |
| QA-04 | Padding verticale senza annullare margini orizzontali | Viewport |
| QA-05 | Canonici, metadati specifici, favicon, sitemap | HTTP e indicizzazione (Search Console non verificata); robots.txt a root dominio non sotto controllo del progetto |
| QA-06 | Registrata copia alternativa già consultata e limite MIM | Verifica da rete indipendente |
| QA-07 | Titoli e caption | Audit semantico |
| QA-09 | HTML rimane disponibile in parallelo | PDF taggato e lettore di schermo non verificati |
| QA-10 | Chiarito archivio e consultazione annuale | Precisazione tangenza in HTML, TeX e PDF insieme, non modificare un solo formato |

Restano inoltre compilazione TeX in ambiente funzionante, misure prestazionali a cache fredda e audit assistivo completo. Nessun esito PASS post-deploy dichiarato prima della verifica.

## Rollback del cutover

Prima del cambio di sorgente registrare il ramo `main`, la cartella `/ (root)`, il commit corrente e l'ultimo deploy riuscito. Il riferimento del precedente collaudo è `f9095ca7b915313090c43a1f4b6800493cadef41` (run 46864261984).

Se la home, un alias didattico o un download non funziona dopo la propagazione del nuovo deploy, controllare il job di pubblicazione e correggere l'artefatto. Se il problema persiste, in Settings → Pages ripristinare **Deploy from a branch → main → / (root)**, salvare e attendere il build Pages. Verificare che `/matematica-01/docs/`, la scheda, il PDF, il TeX e l'indice CSV tornino HTTP 200. La home della configurazione precedente è la pagina generata dal README e i documenti del repository possono essere presenti anche su Pages. Lasciare la pubblicazione automatica sospesa finché il cutover non viene ripetuto e verificato.

Per un errore successivo al cutover, ripristinare il contenuto dell'ultimo commit verificato con un revert su `main`. Il workflow ricostruisce il sito, esegue i controlli e pubblica il commit di ripristino. Usare il rollback della sorgente solo se GitHub Actions non riesce a pubblicare un artefatto funzionante.

## Rigenerazione del PDF didattico

La scheda HTML è il sorgente editoriale del PDF. Con Python, `lxml`, WeasyPrint 68.1 e il font DejaVu Sans installati, eseguire `python3 scripts/print_material.py docs/materiali/allenamento-01.html`. Il PDF risultante contiene tag, lingua italiana, consegne e soluzioni su pagine distinte. Controllare anche il sorgente TeX e confrontare i tre formati quando cambia una formulazione matematica.
