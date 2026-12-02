# Programmare i reel nel Planner di Meta (sessione locale sul PC)

Leggi questo file all'inizio della sessione locale.

## Dove trovi tutto
- Video pronti per Instagram (720p, sotto i 7 MB): `reel-studio/consegne/reel-XX-ig.mp4`
- Didascalie e stato di ogni reel: `reel-studio/DICEMBRE.md`
- Calendario del mese: `clients/neuralis/calendario-dicembre-2026.md`
- Profilo: **@neuralcore.studio**. Orario di pubblicazione: **18:30** (ora italiana) del giorno indicato.

## Procedura (provata a novembre)
1. **Browser:** usa **Claude in Chrome**, l'estensione nel Chrome del PC. Il pannello del browser integrato dell'app non riesce a caricare i video.
2. Apri **business.facebook.com**. **L'accesso a Meta lo fa Gabriele**: non chiedere mai la password in chat.
3. Vai su **Planner** → *Crea reel* → scegli l'account Instagram **@neuralcore.studio**.
4. **Caricamento del video:** intercetta l'input file e carica il file con `file_upload`. Il file deve stare sotto i 7 MB, ed è il motivo per cui si usa la versione `-ig.mp4`.
5. Incolla la **didascalia** esatta dal file `DICEMBRE.md`, dalla prima riga fino agli hashtag compresi.
6. Scegli **Programma**:
   - la **data** dal calendario a tendina;
   - l'**ora** 18:30 con i tasti freccia.
7. Conferma, poi controlla nel Planner che il reel compaia nel giorno e all'ora giusti.
8. In `DICEMBRE.md` aggiorna lo stato in 🗓️, poi fai commit e push sul branch `reel-factory`.

## Regole
- Programma solo i reel con stato ✅ in `DICEMBRE.md`.
- Non pubblicare subito e non modificare post già pubblicati.
- Se qualcosa va storto (caricamento fallito, account sbagliato, avvisi di Meta), fermati e avvisa Gabriele.
