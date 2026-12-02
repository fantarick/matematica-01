# Corpus storico e tassonomia delle competenze — v0.3

**Rilevazione: 1 dicembre 2026.** Il corpus è un repertorio di fonti, non un elenco di prove somministrate da Matematica 01. Serve a progettare competenze trasferibili, entro i prerequisiti del curricolo; non a stimare la probabilità di uscita di argomenti nel 2028.

## Perimetro e acquisizione

- Fonte primaria di riferimento: [archivio ministeriale](https://www.istruzione.it/esame_di_stato/default.htm) (risposta 403 nella consultazione web; non dichiarato verificato).
- [Battaia e Suppa, *Matematica alla maturità*, v. 5.1 del 30 giugno 2022](<https://www.esuppa.it/Articoli/Battaia-Suppa_Matematica%20alla%20maturita.pdf>) — PDF di 740 pagine realmente scaricato. Capitoli 3–7 (matematica o matematica/fisica). L'indice contiene 423 sezioni riconducibili a prove ed esempi: 410 voci di sessione, 13 esempi/simulazioni. Ogni riga H individua sezione, anno scolastico finale, pagina stampata e URL con pagina PDF; scarto di 28 pagine verificato sul PDF. Comprende ordinamento, PNI, altre sperimentazioni, scuole all'estero e 2019 interdisciplinare. Le appendici di sola fisica, licenza tecnica pre-1924, liceo classico e magistrale restano fuori; non tutte le varianti/estero sono disponibili.
- [Matefilia](https://www.matefilia.it/maturita/index_esame_di_stato.shtm) e [Luigi Tomasi](https://www.matematica.it/tomasi/matls/index.htm) — 16 documenti delle annate 2023–2026 (12 sessioni nazionali e 4 calendari esteri), più 3 varianti supplementari al volume storico (boreale 2019, due varianti internazionali 2016 e 2018). Per il 2019 sono inoltre scaricati 4 PDF originali in parallelo alle voci del volume (non conteggiati come nuove voci).
- [Matmedia, catalogo 2022](https://www.matmedia.it/il-catalogo-delle-tracce-di-matematica-sorteggiate/) e [Matefilia, raccolta 2022](https://www.matefilia.it/maturita/prove_varie_2022/varie2022.shtm): 62 documenti locali, non un'unica traccia nazionale. La natura di ciascun documento e l'effettiva selezione del testo da parte della commissione vanno confermate prima di qualsiasi confronto statistico.
- [Lorenzo Roi](https://www.lorenzoroi.net/problemiesame.html) — riscontro per testi e soluzioni (1991–2026).
- 2020 e 2021: assenza di seconda prova scritta nazionale nel formato consueto. 1944–1946: nessuna voce nel volume di riferimento; lacuna documentaria da indagare, non prova dell'assenza di prove locali. 2026 calendario australe: non trovato pubblicato alla rilevazione; non considerato recuperato. Repertorio delle varianti e delle prove estere necessariamente incrementale.

**Totale indice:** 504 voci documentarie, NON 504 tracce uniche. Le 13 simulazioni sono identificabili; le 62 prove locali sono separate. Non si presume che tutte le prove mai esistite siano reperibili né che le sezioni storiche siano reciprocamente indipendenti. Il manifest di acquisizione registra 86 PDF scaricati e validati con firma PDF, pdfinfo, dimensione e SHA-256; il volume storico raggruppa molte tracce; 4 copie originali del 2019 sono riscontri, non addendi dell'indice.

## Risoluzioni pubbliche

Aggiornamento 2 dicembre 2026: le 12 sessioni nazionali 2023–2026 hanno ora due riferimenti per ciascuna prova, nell'indice di Luigi Tomasi e nei PDF di Marco Vincoli pubblicati dal Liceo Galilei di Verona. Sono svolgimenti di autori identificati, non soluzioni ministeriali. Si consultano per classificare strumenti e strategie e verificare adattamenti, senza riscrivere ogni prova. Metodo, verifica delle fonti e limiti: [Fonti delle risoluzioni](FONTI_RISOLUZIONI.md).

## File pubblici

- [Indice CSV](../docs/corpus/indice.csv): una riga per sezione storica o documento recente/locale; ID stabili, metadati, link alla fonte.
- [Manifest PDF](../docs/corpus/manifest.csv): URL, percorso relativo nel pacchetto di ricerca, pagine, byte e hash.
- [Tassonomia CSV](../docs/corpus/tassonomia.csv): 19 famiglie di abilità.
- [Codifica pilota](../docs/corpus/unita-pilota.csv): 64 unità della sessione ordinaria 2023, 2024, 2025, 2026: 8 sottopunti dei problemi + 8 quesiti per ciascun anno. Un quesito resta una sola unità anche se contiene più richieste; evitare il confronto grezzo con formati storici diversi.
- [Codifica estesa](../docs/corpus/unita-2023-2026.csv): 192 unità delle 12 sessioni nazionali 2023–2026 (64 ordinarie + 128 suppletive/straordinarie).
- [Matrice multilabel](../docs/corpus/matrice-2023-2026.csv) e [sintesi per strato](../docs/corpus/sintesi-2023-2026.csv): frequenze con denominatori e fasi, rigenerabili con `scripts/matrice.py`.
- [Pagina delle competenze](../docs/corpus/competenze.html) e [lettura didattica](MATRICE_COMPETENZE.md).
- [Registro delle risoluzioni](../docs/corpus/soluzioni-2023-2026.csv): 24 riferimenti collegati agli ID delle 12 prove nazionali (due per prova), con attribuzione e stato di consultazione.
- [Portale fonti](../docs/corpus/index.html): consultazione senza download dei dati.

I PDF sono mantenuti separati dal repository; non si ripubblicano raccolte o soluzioni di terzi. Il volume Battaia–Suppa dichiara [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.it); preservare il PDF integro, attribuire e non redistribuire modifiche. I testi delle prove rimandano alle fonti; nessuna licenza del progetto estesa ai materiali altrui.

## Ontologia operativa

Separiamo **oggetto** (contenuto), **abilità osservabile** (azione), **competenza** (mobilitare strumenti in un problema nuovo), **prerequisiti** e **fase curricolare**. Le famiglie di abilità sono multilabel: una richiesta può integrare algebra, parametri, geometria e rigore. I tag non sono voti né misure di difficoltà. I quattro indicatori del quadro LI02 sono una griglia trasversale e non sostituiscono le famiglie disciplinari.

| Codice | Famiglia | Evidenza osservabile | Presenze nel pilota |
|---|---|---|---:|
| DER | Calcolo differenziale | Derivate, tangenza analitica, monotonia, concavità, teoremi differenziali. | 34 |
| PAR | Parametri | Determinare coefficienti da condizioni, discutere per casi e distinguere variabile e parametro. | 26 |
| GRA | Rappresentazioni | Passare da grafico, tabella e formula; trasformazioni e interpretazione delle intersezioni. | 22 |
| ALG | Algebra | Semplificare, fattorizzare, discutere segni e condizioni di esistenza; impostare equazioni e sistemi. | 18 |
| CON | Geometria analitica e coniche | Equazioni di rette e coniche, distanze, intersezioni e tangenza geometrica. | 18 |
| RIG | Ragionamento e prova | Argomentare equivalenze, dimostrare unicità, controllare ipotesi e produrre controesempi. | 18 |
| FUN | Proprietà delle funzioni | Dominio, immagine, simmetria, segno, monotonia elementare, funzioni a tratti. | 15 |
| LIM | Limiti e continuità | Comportamento locale/asintotico, continuità e teoremi di esistenza. | 14 |
| INT | Calcolo integrale | Primitive, aree, volumi, funzione integrale e media. | 12 |
| GEP | Geometria piana | Angoli, similitudine, aree, poligoni, cerchi, costruzioni e dimostrazioni. | 9 |
| TRI | Trigonometria | Identità, equazioni, periodicità, relazioni metriche e grafici. | 8 |
| MOD | Modellizzazione | Scegliere variabili, vincoli e unità; costruire, stimare e validare modelli. | 7 |
| EXP | Esponenziali e logaritmi | Trasformazioni, equazioni, ordini di grandezza, rapporti e modelli. | 6 |
| SPZ | Geometria nello spazio | Volumi, superfici, vettori, proiezioni, relazioni retta-piano-sfera. | 6 |
| OTT | Ottimizzazione | Definire obiettivo e vincoli, confrontare candidati, dimostrare estremalità; strumenti elementari o analitici. | 6 |
| COM | Combinatoria | Enumerazione con vincoli, permutazioni, disposizioni e combinazioni. | 5 |
| PRO | Probabilità | Spazio campionario, probabilità condizionata, indipendenza, prove ripetute e distribuzioni. | 4 |
| INV | Inversione e composizione | Individuare restrizioni di iniettività, ricavare inverse e comporre funzioni. | 2 |
| STA | Statistica e dati | Leggere dati, stimare quantità, interpretare statistiche descrittive e distribuzioni. | 1 |

### Prerequisiti e disponibilità didattica

- E = elementare: possibile con strumenti non infinitesimali, solo se i prerequisiti sono stati svolti. Alcuni sottopunti richiedono dati di altri punti, da fornire se isolati.
- M = mista o adattabile: si può estrarre un sottocompito elementare **oppure** esaminare una possibile soluzione alternativa che dovrà essere verificata dal docente. Non somministrare l'unità integrale senza controllo.
- A = analisi: unità completa da rinviare dopo i pertinenti contenuti curricolari; l'eventuale richiamo propedeutico non anticipa le definizioni formali.
- Stato di codifica: lettura e classificazione iniziale, non doppia codifica indipendente, non soluzione integrale verificata. La scelta E/M/A è una proposta revisionabile dal docente; le alternative indicate non sono soluzioni già collaudate.

Pilota (conservato per tracciabilità): 19 E, 22 M, 23 A. Estensione nazionale: 60 E, 57 M, 75 A su 192 unità. Le 117 unità E+M sono un bacino di possibili attività o adattamenti, non una misura della quota immediatamente somministrabile in quarta. Le occorrenze dei tag non sono mutuamente esclusive, quindi non sommano a 64. Non estrapolare frequenze all'intero secolo, né confondere la compresenza di tag con difficoltà effettiva degli studenti. La scelta delle quattro annate recenti è intenzionale e non casuale.

## Procedura di codifica estesa

1. Stabilire anno, indirizzo/variante, sessione, fonte e identificativo. Confrontare ristampe e originali; a tracce identiche assegnare un gruppo di equivalenza, senza cancellare la provenienza.
2. Separare i problemi in sottopunti numerati o letterati, mantenere i quesiti come unità, indicare dipendenza da altri sottopunti. Per prove precedenti al 2001 registrare struttura effettiva e non forzare l'unità moderna.
3. Scrivere sintesi autonoma, tag multilabel e prerequisiti minimi; registrare fase E/M/A e motivazione. I tag riflettono una richiesta sostanziale, non ogni operazione incidentale.
4. Registrare indicatori LI02 (comprendere, individuare, sviluppare, argomentare) quando esplicitamente osservabili; distinguere stima docente della complessità da riscontro empirico in classe. Verificare un campione a doppia codifica e concordare divergenze prima delle statistiche.
5. Consultare gli svolgimenti pubblicati, registrarli per ID e confrontare strumenti e strategie. Validare eventuale soluzione elementare alternativa o adattamento (non basta che un argomento sia noto). Separare l'esercizio originale adattato dal testo ministeriale; nessuna traccia di futura verifica nel repository, neppure in branch pubblici.
6. Misurare frequenze per periodo, sessione e formato omogeneo; esporre denominatori. L'analisi dei bisogni degli studenti (osservazione formativa non pubblica) decide la priorità, assieme al curricolo; evita bias di recenza e di selezione.

## Uso in quarta (proposta)

- **Algebra parametrica e vincoli:** determinare coefficienti da punti, radici, dominio, condizioni, segno; distinguere parametro / variabile.
- **Lettura e costruzione di grafici:** coniche, valori assoluti, grafici a tratti, inverse, equazioni come intersezioni; ragionare qualitativamente senza limiti o derivate.
- **Rigore e geometria:** dimostrare entrambi i versi di un'equivalenza, verificare ipotesi e costruire controesempi; coniche, piana e spazio dopo svolgimento.
- **Modellizzazione e scala:** passare da tabella a modello elementare, unità, esponenziali/logaritmi e trigonometria quando svolti.
- **Probabilità e combinatoria:** spazi campionari, vincoli e conteggio; non trascurarli a vantaggio dell'analisi.

La distribuzione mensile si decide sui prerequisiti effettivi. Le attività di recupero non sono prove non somministrate; i soli materiali pubblicati sono risorse formative aperte. I testi d'esame futuri e ogni dato identificabile degli studenti restano esclusi.

## Criteri di completamento

- [x] Reperire e scaricare il nucleo documentale storico/recenti/2022; garantire tracciabilità e integrità del file.
- [x] Prima tassonomia e codifica pilota su quattro ordinarie.
- [ ] Riscontrare lacune storiche/estero/varianti e completare deduplicazione.
- [x] Estendere la codifica alle suppletive e straordinarie nazionali 2023–2026; matrice per anno, tipo di sessione e prova.
- [x] Collegare due riferimenti risolutivi a ciascuna sessione nazionale 2023–2026, senza duplicare i materiali.
- [ ] Estendere il registro delle risoluzioni e la codifica al 2015–2018, 2019 interdisciplinare separato e varianti estere; poi stratificare per epoche.
- [ ] Revisione docente delle categorie e soluzioni elementari; verificare copertura curricolare prima della progettazione mensile.
