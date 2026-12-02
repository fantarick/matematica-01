# Matematica 01 — Collaudo dello Study Workspace

Collaudo del 2 dicembre 2026. Baseline pubblica `5ac5fcf0a61f05a52fe1441fbc99982478c97ed1`, integrata dalla [PR #9](https://github.com/fantarick/matematica-01/pull/9) e pubblicata dal [workflow Pages](https://github.com/fantarick/matematica-01/actions/runs/46929759899).

## Anomalie osservate

| Gravità | Evidenza | Causa e correzione |
| --- | --- | --- |
| Alta | Nella scheda Chrome già aperta, a 1440 px, la home aveva perso la griglia e la prima icona misurava 1064 px. La stessa pagina sotto `/docs/` aveva indice sticky e icona da 19 px. Una scheda nuova mostrava il layout previsto. | La risposta HTTP del CSS era 200 e il corpo corrispondeva al sorgente corrente. La scheda più vecchia conservava la resa del foglio precedente sotto lo stesso URL. Gli SVG inline, privi di dimensioni intrinseche, si espandevano in assenza delle regole dello Workspace. La build ora versiona CSS e JS con il digest del contenuto e gli SVG dichiarano larghezza e altezza di 19 px nel markup. |
| Media | Con una finestra desktop bassa, la parte inferiore dell’indice sticky poteva restare fuori dalla vista durante lo scorrimento. Il ritaglio del pannello poteva nascondere parte dell’indicatore di focus. | L’indice ha un’altezza massima legata al viewport e può scorrere internamente. Il pannello dei risultati lascia visibile il contorno di focus. |
| Media | Su smartphone, i preset aprivano la pagina prima dell’indice e obbligavano a scorrerlo per vedere i filtri. Uno svolgimento richiedeva di aprire a mano la soluzione dopo avere raggiunto il quesito. | Argomenti, tipi e ricerca puntano alla barra dei filtri. Gli svolgimenti puntano al contenuto dei rispettivi elementi `details`, che Chrome espande all’arrivo. Biblioteca e scheda includono un ritorno all’indice. |
| Bassa | Il pulsante di scaricamento apriva il PDF nel visualizzatore e la biblioteca non spiegava la disponibilità dei filtri con JavaScript disattivato. | I collegamenti al PDF attivano il download. Con JavaScript disattivato, la biblioteca mostra tutte le risorse e spiega la disponibilità della ricerca e dei filtri. |

## Validazione della correzione

- `node scripts/test_hero_motion.cjs` e `node scripts/test_study_workspace.cjs` superati. Verificati cadenza, alternanza, pausa con tastiera, preferenza di movimento ridotto, conservazione dei filtri, azzeramento e stati vuoti.
- `python3 scripts/check.py` e `python3 scripts/build_pages.py --output _site` superati. Verificati sette HTML, 689 collegamenti, 24 file ammessi con altrettanti alias identici, 504 voci del corpus e 86 PDF nel manifest.
- `node scripts/test_workspace_browser.cjs _site` superato con Google Chrome for Testing 158.0.8127.91, in modalità headless. Verificate tutte le sette pagine, nei due prefissi e a 320, 390, 768, 1024, 1440 e 1920 px, per 84 combinazioni. Il test copre HTTP degli asset, stili calcolati, dimensioni delle icone, overflow, finestra bassa, accesso statico e sorgente senza CSS.
- Ulteriore collaudo con Chrome sull’artefatto locale. Verificati Tab e Invio, focus di ritorno all’indice, ricerca dalla home storica, filtri combinati, download con firma PDF, zero errori di pagina o di risorse, apertura delle soluzioni con JavaScript disattivato e resa con `prefers-reduced-motion`. Con movimento consentito, riprodotti il passaggio da `01` a `00`, il simbolo successivo e la pausa da tastiera.
- Contrasto delle combinazioni principali nella palette pubblicata. Testo secondario sulla carta 5,66:1, link petrolio sul bianco 6,65:1, testo bianco sul pulsante arancione 5,38:1, turchese del titolo sul blu profondo 8,49:1.
- Corpo degli esercizi, svolgimenti, catalogo, corpus, TeX e PDF verificati rispetto alla baseline. Le sole modifiche alla scheda riguardano navigazione e download.

### Evidenze grafiche

| Vista | Evidenza |
| --- | --- |
| Home pubblica precedente, 1440 px, Chrome con CSS in cache | [Screenshot prima](evidenze/workspace/prima-home-1440.jpg) |
| Home corretta, 1440 px | [Screenshot dopo](evidenze/workspace/dopo-home-1440.jpg) |
| Biblioteca corretta, 768 px | [Screenshot tablet](evidenze/workspace/dopo-biblioteca-768.jpg) |
| Biblioteca corretta, 390 px, preset Funzioni e grafici | [Screenshot smartphone](evidenze/workspace/dopo-biblioteca-390.jpg) |

## Pubblicazione e ripristino

La PR correttiva registra CI, commit di merge, esito di Pages e riscontri sulla produzione. In caso di regressione, aprire una PR di revert del commit correttivo e seguire il [runbook Pages](QA_PAGES.md). Per ripristinare l’interfaccia precedente allo Study Workspace, resta disponibile [archive/pre-workspace-ux](https://github.com/fantarick/matematica-01/tree/archive/pre-workspace-ux) al commit `1ec3a64c6a9f9bd3e0b92d8b1d0379f2a8e1f1f8`.

Gli HTML già in cache seguono il normale ciclo di rivalidazione di Pages. Appena ricevuto l’HTML corretto, Chrome richiede il CSS dall’URL con la nuova versione. Il percorso didattico è stato simulato da un collaudatore.
