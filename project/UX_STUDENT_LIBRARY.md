# Esperimento UX — Biblioteca dello studente

Branch isolato da main (base 1ec3a64c6a9f9bd3e0b92d8b1d0379f2a8e1f1f8). Nessuna pubblicazione o merge autorizzati.

- Header, hero, script di animazione e palette di base invariati.
- Accento arancione riservato ad azioni primarie e stato "in preparazione".
- Homepage per intenzione: esercizi, svolti, formulari, strategie, lezioni, prove d'esame. Mappa per argomenti e risorsa iniziale.
- Catalogo con navigazione per sezioni, ricerca e filtri su materiale effettivamente pubblicato. Una scheda può appartenere a più argomenti. Nessuna risorsa fittizia.
- Approcci: collegamento al metodo già pubblicato. Formulari e lezioni non ancora pubblicati.
- Archivio storico e matrice separati dall'esperienza quotidiana, URL invariati.
- Nessun dato personale, dipendenza esterna, contenuto matematico nuovo o modifica dei CSV/PDF.
- Il catalogo statico va mantenuto allineato al JSON; test automatico verifica gli identificativi. Se crescerà, prevedere generazione automatica della vista.
- Test: build Pages, alias, test animazione e test biblioteca. Da verificare con browser a 320/390/768/1440px, tastiera, contrasto, orientamento degli studenti, mantenimento dell'header. Nessun risultato di test visivo dichiarato prima dell'esecuzione.

Preview locale: `python3 scripts/build_pages.py --output _site` poi `python3 -m http.server 8000 --directory _site`. La CI della PR produce un artefatto ma non esegue deploy da branch.
