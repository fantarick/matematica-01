# Matrice delle competenze — campione nazionale 2023–2026

**Versione 1, 1 dicembre 2026.** Dalle tracce pubbliche alla progettazione didattica. Il benchmark è la seconda prova del liceo scientifico; l'orizzonte è la preparazione matematica necessaria alla prosecuzione degli studi, inclusa Analisi I. La matrice non è una mappa dei programmi universitari e non autorizza anticipazioni.

## Base empirica e riproducibilità

- 12 sessioni nazionali (4 ordinarie, 4 suppletive, 4 straordinarie).
- 192 unità: 96 sottopunti dei problemi e 96 quesiti. Il singolo quesito può comprendere più richieste; l'unità non corrisponde a un peso di valutazione o tempo di risoluzione uniforme.
- 19 famiglie disciplinari, codifica multilabel. La singola unità è contrassegnata E, M o A; la fase si riferisce all'intera unità, non a ogni suo tag.
- Le 64 ordinarie della versione pilota restano immutate; sono state aggiunte 128 unità delle altre sessioni. Per leggere le tracce si usi l'ID dell'esame, collegato all'indice e al relativo PDF.
- [Unità codificate](../docs/corpus/unita-2023-2026.csv) · [Matrice](../docs/corpus/matrice-2023-2026.csv) · [Sintesi](../docs/corpus/sintesi-2023-2026.csv) · [Pagina consultabile](../docs/corpus/competenze.html).
- Rigenerazione deterministica: `python3 scripts/matrice.py`. Verifica di coerenza: `python3 scripts/matrice.py --check` (inclusa anche in `scripts/check.py`). La matrice distingue totale, singoli anni, tipi di sessione e singole prove (20 strati × 19 famiglie = 380 righe); ogni riga riporta denominatori e frequenze anche per fase.

| Disponibilità curricolare | N | Quota delle 192 unità |
|---|---:|---:|
| E — con strumenti elementari, a prerequisiti svolti | 60 | 31,25% |
| M — sottocompito estraibile o alternativa da validare | 57 | 29,69% |
| A — unità integrale da rinviare all'analisi | 75 | 39,06% |

117 unità su 192 (60,94%) sono potenzialmente utili come repertorio di attività elementari **o di adattamenti**. Non significa che 117 unità siano immediatamente somministrabili in quarta. Geometria nello spazio, probabilità, logaritmi o altri nuclei potrebbero non essere ancora stati affrontati; i riferimenti a variabili provenienti da altri sottopunti vanno resi espliciti. Nelle miste non attribuire automaticamente tutti i tag al sottocompito utilizzabile.

Le frequenze maggiori sono DER (97), PAR (73), ALG (68), GRA (60), RIG (53), FUN (51). Il calcolo differenziale è il più frequente nel complesso, ma è concentrato nelle fasi M e A: non deve guidare l'ordine del lavoro in quarta. L'algebra compare in 24 unità E e 28 M; il rigore in 27 E e 11 M; i parametri in 7 E e 31 M; le rappresentazioni in 4 E e 30 M. La frequenza non è una misura del rendimento della classe né di importanza assoluta.

## Risoluzioni di riferimento

Dal 2 dicembre 2026, ogni sessione ha due riferimenti pubblici di svolgimento, Tomasi e Vincoli. [Registro CSV](../docs/corpus/soluzioni-2023-2026.csv) · [Metodo di riuso e controllo](FONTI_RISOLUZIONI.md). Le risoluzioni esterne sono riferimenti, non dimostrazioni già validate di ogni alternativa elementare: confrontare e verificare le strategie pertinenti prima dell'impiego in classe.

## Dal tag all'abilità osservabile

| Nucleo trasferibile | Tag di riferimento | Evidenze di apprendimento | In quarta: ingresso possibile |
|---|---|---|---|
| Algebra e vincoli | ALG, PAR | Imposta equazioni equivalenti; controlla i domini; distingue parametro e incognita; filtra i casi | Ricostruire una formula da zeri o punti; discutere un sistema parametrico |
| Pensiero funzionale | FUN, GRA, INV, EXP, TRI | Legge dominio, immagine e segno; coordina rappresentazioni; riconosce simmetrie; sceglie restrizioni | Grafici noti, trasformazioni, equazioni come intersezioni; inverse elementari |
| Geometria e misura | GEP, CON, SPZ | Traduce una figura in relazioni, dimostra proprietà, verifica vincoli metrici | Similitudine, coniche, tangenza geometrica; spazio dopo svolgimento |
| Conteggio e incertezza | COM, PRO, STA | Definisce gli esiti, distingue eventi; motiva un conteggio e interpreta dati | Esiti equiprobabili, complementari e vincoli combinatori; dati quando pertinenti |
| Modellizzazione e ottimi | MOD, OTT | Sceglie variabili e unità, ottiene il vincolo, interpreta il risultato | Funzioni note e ottimi elementari (per esempio con parabole), senza derivate |
| Rigore | RIG (trasversale) | Formula ipotesi e tesi, giustifica passaggi, costruisce controesempi | Implicazioni e conversi, verifica dei casi eccezionali, argomentazioni in ogni nucleo |
| Analisi | LIM, DER, INT | Controlla ipotesi e conclusioni dei teoremi; interpreta variazione e accumulo | Solo richiamo dei prerequisiti; strumenti formali dopo il loro svolgimento |

## Esempi di punti d'ingresso, non nuove verifiche

| ID | Fase | Opportunità didattica |
|---|---|---|
| M-2024-SUP-P1b | E | Leggere zeri, molteplicità e punti esclusi in un grafico razionale per ricostruire una formula. Fornire il grafico. |
| M-2025-SUP-Q6 | E | Combinare dominio, esponenziali ed equazioni trigonometriche; filtrare le soluzioni. |
| M-2025-SUP-Q7 | E | Risolvere la tangenza a una parabola con discriminante e distanza minima con una quadratica. |
| M-2025-STR-Q3 | E | Contare casi complementari tenendo conto della prima cifra. |
| M-2026-SUP-P1c | M | Ricostruire due archi parabolici da simmetria, punti e vertice; separare la verifica della tangenza al raccordo. |
| M-2026-SUP-P2d | M | Determinare i coefficienti della scomposizione in fratti semplici; rinviare l'area tramite integrazione. |
| M-2026-STR-Q7 | M | Isolare l'incognita usando logaritmi e discutere l'iniettività; rinviare la parte sugli asintoti. |
| M-2023-SUP-Q8 | A | Preparare il linguaggio delle implicazioni con enunciati elementari, senza anticipare Fermat. |

Sono riferimenti per la progettazione o lo studio autonomo, non una selezione di tracce destinate alla prossima verifica. Le eventuali vie elementari vanno effettivamente risolte e verificate dal docente prima di pubblicare un materiale. La notazione di M-2024-STR-Q8 merita un riscontro sul PDF e sulla correttezza dell'enunciato prima dell'impiego.

## Un raccordo con i quattro indicatori LI02

La tassonomia non assegna punti, non attribuisce risultati individuali. Per ogni attività costruita dal corpus, si può osservare:

| Indicatore trasversale | Evidenza concreta, con strumenti svolti |
|---|---|
| Comprendere | Riformula la richiesta, individua dati ed eventuali vincoli nascosti, distingue variabili e parametri. |
| Individuare | Sceglie una rappresentazione e uno strumento pertinenti, motivando la scelta. |
| Sviluppare | Esegue passaggi coerenti e controlla i risultati rispetto a dominio, vincoli e unità. |
| Argomentare | Giustifica conclusioni, esplicita condizioni, discute casi ed eventuali controesempi. |

Riferimento e pesi: [metodologia del progetto](METODOLOGIA.md). Gli indicatori si intrecciano con la padronanza dei contenuti, non vanno conteggiati automaticamente a partire dai tag. Per la progettazione mensile occorre stabilire i prerequisiti effettivi e una rubrica diagnostica adatta ai compiti (non solo un punteggio complessivo).

## Uso nel percorso

1. **Diagnosi iniziale:** pochi compiti nuovi, ciascuno con abilità osservabili; distinguere errore algebrico, interpretativo, strategico o argomentativo. Non pubblicare dati della classe.
2. **Ciclo mensile:** richiamo distribuito, compito di trasferimento con strumenti noti, correzione ragionata e breve ripresa delle fragilità; lasciare spazio alle altre discipline e al curricolo.
3. **Progressione:** riproporre lo stesso nucleo in contesti diversi e aumentare gradualmente l'autonomia, senza esercitare meccanicamente il formato d'esame.
4. **Raccordo alla quinta:** introdurre gli strumenti di analisi quando previsti e riconnetterli ai modelli, alle proprietà e alle argomentazioni già consolidate.
5. **Verifica del progetto:** rivedere le categorie in base alle evidenze formative e verificare la coerenza con le indicazioni ministeriali applicabili. Per documentare l'orizzonte universitario, confrontare separatamente prerequisiti e sillabi pubblici di Analisi I, non inferirli dalle sole tracce d'esame.

## Limiti e prossima espansione

La codifica è manuale e iniziale: non è stata svolta una doppia codifica indipendente né una verifica risolutiva di tutte le alternative elementari. Il perimetro è completo **per le tre sessioni nazionali di matematica delle annate 2023–2026**, non per ogni variante/estero o per l'intero corpus storico. I dati sono descrittivi, non predittivi. Tenere separati 2015–2018 (matematica), 2019 (matematica e fisica), 2022 (prove locali), calendari esteri e formati storici; non aggregare senza denominatori commensurabili. La prossima estensione deve controllare equivalenze, formati e dipendenze tra unità. Le prove effettive future della classe e qualsiasi risultato identificabile restano fuori dal repository.
