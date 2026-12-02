# Stile: capitoli numerati a colori piatti, con mirino

Riferimento: «Seven Chapters of Motion», di Stephan Livera, su comotion.design (Motion Design, 16:9, 15 s, 60 fps). Fatto con Claude Opus 5.5. Il prompt pubblicato è stato ricostruito dal video finito.
Questi appunti sono una sintesi. Il video e il prompt appartengono all'autore.

## Estetica
- **Cinque colori piatti** che si alternano a ogni capitolo: quasi nero, rosso corallo, blu elettrico, crema caldo, verde acido.
- Tre font:
  - un sans nero molto largo e pesante per i titoli;
  - un serif corsivo condensato per i sottotitoli;
  - un monospace piccolo e spaziato per le etichette tecniche.
- **Cornice da mirino** sempre ferma sopra tutto:
  - angoli a squadra;
  - titolo del capitolo;
  - timecode che scorre;
  - BPM, quadratini di battuta e contatore delle battute;
  - barra di avanzamento in basso.
- Look preciso e un po' "nerd", da designer che mostra come lavora.
- Vietati: foto, sfumature, glow, luci 3D, ombre portate.

## Ritmo e transizioni
- 7 capitoli in 15 s. Ogni capitolo mostra un'abilità e la nomina.
- **Tutti i tagli cadono sulla battuta**: un unico orologio di battuta comanda tagli, contatore e quadratini.
- Motion blur solo sui movimenti veloci, fatto con sotto-fotogrammi.
- Testo cinetico con una parola per battuta, ognuna su un colore nuovo. Le parole entrano lettera per lettera, si ripetono in righe piene e solo contorno, e vengono spazzate via da forme piatte.
- Gag finale: l'unica inquadratura a velocità costante è quella con la parola "LINEAR".

## Tecniche riutilizzabili
- Righe di "lezione" con punti che vanno da A a B con curve diverse, scie fantasma e tacche.
- Morph tra forme: i contorni ricampionati allo stesso numero di punti e interpolati, con rotazione a molla smorzata.
- Campo di tessere a quarto d'arco attraversato da un impulso che le gira.
- **3D a punti**: una sfera di punti ruota, si appiattisce in un toro e viene addosso alla camera fino a riempire lo schermo.
- Testo che orbita su un cerchio e un simbolo ad asterisco che gira con il blur.
- Letture tecniche accanto alle forme (angoli, parametri) come decorazione.

## Come adattarlo ai reel Neuralis
- Molto animato, con molti cambi e il 3D a punti: è quello che chiedi.
- Il mirino diventa una cornice della serie: numero dell'episodio, capitolo, timecode e battute della nostra musica. I BPM vengono da `music.py`.
- I capitoli si mappano bene sul copione: ogni frase è un capitolo con un nome ("01 Il gesto", "02 Lo scroll infinito"...).
- Da ripensare per il 9:16: mirino più compatto e testi nella zona sicura.
- Rischio: la palette a cinque colori è forte. Per tenerla diversa dal brand serve una palette nostra, non quella del riferimento.
