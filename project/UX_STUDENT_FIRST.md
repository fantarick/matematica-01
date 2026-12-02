# Esperimento student-first

Branch `ux/student-first`, base `1ec3a64`. Main e Pages di produzione intatti; nessun merge previsto senza scelta esplicita. Header, hero, palette e animazioni conservati. Accento arancio limitato a etichette e scheda suggerita.

Home: quattro intenti, mappa per argomento, scheda iniziale, archivio in secondo piano. Biblioteca: indice per tipo, ricerca locale senza tracking, cinque accessi a risorse effettive (tre quesiti della stessa scheda, metodo, autovalutazione), stati vuoti onesti. Nessun nuovo materiale matematico o cambiamento del corpus. La navigazione per argomento punta ai quesiti già pubblicati; gli argomenti non ancora coperti non sono link fittizi.

Preview: `python3 -m http.server 8000 --directory docs` dopo checkout del branch. QA: `node scripts/test_hero_motion.cjs`, `node scripts/test_student_library.cjs`, `python3 scripts/build_pages.py`. Controllare rendering 320–1440 px, tastiera, ricerca, contrasti e chiarezza della navigazione prima di qualsiasi proposta di merge. Il workflow non esegue deploy da PR o branch sperimentali.
