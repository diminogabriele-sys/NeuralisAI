# Stile: un solo oggetto guida (il punto rosso) attraverso media diversi

Riferimento: «A Red Dot Showreel», di Ajith, su comotion.design (Motion Design, 16:9, 15 s, 60 fps). Fatto con Claude Opus 5.5. Il prompt pubblicato è stato ricostruito dal video finito.
Questi appunti sono una sintesi. Il video e il prompt appartengono all'autore.
Nota: nasce dalla stessa richiesta di una riga di «Seven Chapters of Motion», quindi ne condivide la cornice da mirino e i tagli a tempo.

## Estetica
- Campi di colore piatti che cambiano sulla battuta: quasi nero, rosso pomodoro, blu freddo, giallo girasole, bianco caldo.
- Tre font:
  - un sans geometrico pesante per i titoli;
  - un serif da libro classico per il nome;
  - un sans condensato, piccolo e spaziato, per le etichette.
- Cornice sottile sopra tutto: angoli a squadra, BPM e battute, numero del fotogramma e timecode.
- Grana da pellicola leggera. Tono caldo e sicuro.
- **Un solo titolo per volta sullo schermo.** Vietati: foto, sfumature, glow, lens flare.

## L'idea forte
- **Il punto rosso non sparisce mai.** Apre il film, si moltiplica in un anello, diventa la pupilla di un disco nero, il centro di una spirale di parole e infine il punto fermo del nome.
- Ogni sezione usa un medium diverso: testo cinetico, editor di forme, particelle, punti 3D, nastro disegnato, spirale tipografica. Il punto le cuce insieme.

## Tecniche riutilizzabili
- Il punto come un **unico oggetto** con posizione, dimensione e ruolo per tutto il film: si passa da una scena all'altra senza salti.
- Un finto editor di forme: riquadro di trasformazione con maniglie, mirino centrale e rotazione che si aggiorna dal vivo, con un morph a ogni battuta.
- Particelle che vorticano, si dispongono in griglia e poi si piegano in una superficie in prospettiva, attraversata da un'onda di punti rossi.
- **Nuvola di punti 3D**: forma un ellissoide, poi un cubo, e la camera ci entra dentro.
- Un nastro a strisce che si disegna lungo un percorso e poi si ritrae.
- Righe di parole che scorrono in direzioni opposte, piene e solo contorno, e si arrotolano in una spirale.

## Come adattarlo ai reel Neuralis
- **È il più adatto ai temi virali.** Ogni reel può avere il suo oggetto guida legato al tema e mai uguale:
  - scrolling: il pallino della notifica rossa;
  - primo video YouTube: il tasto play;
  - altri temi: un cuore, un cursore...
- Per lo scroll il pallino della notifica è perfetto: si moltiplica come i badge, diventa la pallina della slot machine e il punto fermo della frase finale.
- Il 3D a punti si fa bene in three.js con `Points`.
- Da evitare per non copiare: anello di punti in orbita, editor di forme con le stesse etichette, spirale di parole finale, nome in serif con il punto. Usiamo il principio (oggetto guida + cambio di medium), non le scene.
