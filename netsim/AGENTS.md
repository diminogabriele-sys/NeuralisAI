# Istruzioni per chi sviluppa (persone e agenti)

Gioco in Godot 4.8, GDScript tipizzato. Non ha nulla a che fare con il sito Base44 che sta nella radice del repository: le istruzioni di quella cartella qui non valgono.

Prima di scrivere codice leggi `docs/02-architettura.md`. La prossima cosa da fare è in `docs/04-roadmap.md`: si lavora una fase alla volta e non si passa oltre finché il criterio di uscita non è soddisfatto.

## Regole

1. `src/sim/` e `src/cli/` non usano nodi, scene, `Input` o tempo reale. Devono girare nei test senza finestra.
2. Una missione controlla lo **stato della rete**, mai il testo digitato dal giocatore.
3. Missioni, apparati e topologie sono dati in `data/`. Se per aggiungere una missione serve toccare `src/`, manca un tipo di controllo: aggiungilo in modo generico.
4. Ogni comando nuovo arriva con i test: forma completa, forma abbreviata, forma ambigua, modalità sbagliata.
5. Nessun testo visibile al giocatore nel codice: solo chiavi tradotte in `locale/` (italiano e inglese). I comandi e l'output della CLI restano in inglese.
6. Nomi di codice in inglese, documentazione in italiano.
7. Niente marchi reali (Cisco, PuTTY, Kali, Windows) in testi, loghi o interfacce.
8. Gli attacchi esistono solo dentro la simulazione: nessuna connessione di rete reale e nessun payload funzionante contro sistemi veri.
