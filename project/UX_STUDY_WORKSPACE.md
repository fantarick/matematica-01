# Alternativa B — Spazio di studio

Esperimento isolato da main, base 1ec3a64c6a9f9bd3e0b92d8b1d0379f2a8e1f1f8. Nessun merge/deploy. Confronto con PR #7: al posto di sei grandi card, indice laterale, vista compatta, ricerca e risorse filtrabili per argomento e tipo. Header e hero identici. Accento arancione funzionale.

La biblioteca conta una scheda con tre quesiti e relative soluzioni, più il metodo generale; non sono inventati formulari o lezioni. Gli svolgimenti rimandano ai quesiti della scheda e richiedono l'apertura della soluzione. La ricerca riguarda testo e prerequisiti; i filtri combinano argomento e tipo. Le ancore sono compatibili con gli alias Pages. Gli ID del catalogo sono verificati in CI; aggiornare la vista insieme al catalogo. Nessun dato degli studenti, dipendenza esterna o modifica ai CSV/PDF.

Preview: python3 scripts/build_pages.py --output _site; python3 -m http.server 8000 --directory _site. La CI produce l'artefatto senza deploy dal branch. Da verificare rendering, tastiera, contrasto e viewport 320/390/768/1440. Confrontare con studenti: trovare esercizio su parabola, trovare soluzione, distinguere contenuti disponibili, tornare all'indice. Non dichiarare test visivi non eseguiti.

## Iconografia

Icone SVG inline originali, monocromatiche, senza dipendenze esterne; simboli x², ∀ e ∫ per algebra, logica e analisi. Grafico, triangolo e istogramma per le altre aree. Matita, spunta, sommatoria, percorso e libro per i tipi di risorsa. Le etichette testuali restano presenti; icone decorative escluse dall'albero di accessibilità. Corretto il disallineamento tra classe HTML dell'indice e selettori CSS. Accento arancione per azioni ed esercitazione. Il collaudo visivo resta necessario.

## Adozione e rollback

Il 2 dicembre 2026 il docente ha approvato l'alternativa B e il deploy. La variante A (PR #7) rimane separata. Il punto di ripristino è il commit stabile 1ec3a64c6a9f9bd3e0b92d8b1d0379f2a8e1f1f8, conservato nel branch `archive/pre-workspace-ux`. In caso di regressione, revertire il merge della PR #8 attraverso una PR correttiva senza riscrivere main; verificare build e deploy. I filtri conservano le altre scelte quando si passa da argomento a tipo. La CI include un nuovo smoke test Chrome sull'artefatto locale a 320/390/768/1440 px, per root e alias docs/. Il risultato effettivo è quello del workflow, non una certificazione WCAG né una prova di usabilità con studenti.
