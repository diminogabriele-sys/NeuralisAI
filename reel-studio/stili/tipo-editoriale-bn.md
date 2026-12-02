# Stile: tipografia editoriale in bianco e nero

Riferimento: «Money Still Moves Like It's 1973», di David Marcus per Lightspark, su comotion.design (Motion Design, 9:16, 23 s). Fatto con Claude Opus 5.5. Il prompt pubblicato è stato ricostruito dal video finito.
Questi appunti sono una sintesi. Il video e il prompt appartengono all'autore.

## Estetica
- Fondo carta off-white con una griglia quadrata appena visibile. Per i momenti di svolta si passa al quasi nero.
- **Nessun colore d'accento**: solo nero, bianco e grigi.
- Un solo grottesco sans, molto grande e allineato a sinistra, più un monospace per il codice.
- Testata fissa su ogni fotogramma: nome in alto a sinistra, payoff in alto a destra, piccola etichetta di sezione sopra una riga sottile. Su fondo nero si inverte.
- Vietati: sfumature, glow, foto, icone, testo centrato, emoji.

## Ritmo e transizioni
- 9 scene in 23 s, circa 2,5 s l'una.
- Il ritmo nasce dai **tagli netti tra chiaro e scuro**, senza dissolvenze, con un colpo nella musica a ogni inversione.
- Le righe entrano dal basso dietro una maschera, con un ease-out breve.
- Quando arriva una riga nuova, le precedenti scendono al 45% di grigio: così l'occhio segue sempre l'ultima parola.
- Una parola enorme che "sbatte" sotto le altre per dare il colpo.

## Tecniche riutilizzabili
- Slot verticale: una colonna di parole che scorre dietro una finestra di ritaglio e si ferma a tempo.
- Contatore che accelera e poi frena fino al valore finale.
- Linea con un punto che viaggia da A a B e riempie un cerchio con un piccolo impulso.
- Riquadro di codice che si scrive a circa 25 caratteri al secondo, con cursore a blocco.
- Elenco che si costruisce riga per riga, poi tutto si spegne e arriva la frase-chiave in grande.
- Tutto è calcolato dal tempo t, senza stati né transizioni CSS: compatibile con il nostro `renderAt(t)`.

## Come adattarlo ai reel Neuralis
- È uno stile tutto tipografico, 2D e senza 3D. Per avere il 3D che chiedi andrebbe ibridato, per esempio con oggetti 3D monocromi che compaiono solo nelle scene nere.
- La testata fissa può diventare "nome della serie + numero dell'episodio", senza il brand.
- La palette in bianco e nero rispetta la regola "niente colori dell'agenzia prima della CTA".
- Rischio: è sobrio ed elegante, ma meno "animato" di quanto chiedi.
