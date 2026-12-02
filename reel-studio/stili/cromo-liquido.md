# Stile: cromo liquido cinematografico

Riferimento: «Evolve», di Pierrick Chevallier, su comotion.design (Kinetic Type, 16:9, 15 s). Fatto con **MiniMax H3**, un generatore video AI, non con codice.
Questi appunti sono una sintesi. Il video e il prompt appartengono all'autore.

## Estetica
- Fiumi di mercurio liquido su un ambiente nero e vuoto. Superfici a specchio che riflettono luci da studio.
- Gocce metalliche che salgono contro la gravità, si uniscono e si separano.
- Il metallo si ricompone in una parola-titolo, continua a deformarsi, poi esplode in migliaia di gocce.
- Riferimento estetico dichiarato: titoli sci-fi da studio di design cinematografico.

## Ritmo
- Un'unica sequenza fluida, senza tagli: è un titolo d'apertura, non un montaggio.
- Lento e ipnotico, con il climax nell'esplosione finale.

## Fattibilità nella nostra pipeline
- **In three.js non si ottiene a questa qualità:** la simulazione del liquido è fuori portata, e il nostro tentativo cromato (Bauhaus) è già stato scartato.
- **Si può generare con Higgsfield** (Seedance, Kling, Wan): clip da 5–10 s da usare come sfondo o come transizione, sopra cui il nostro HTML aggiunge testi e sottotitoli.
- Limiti:
  - le clip AI non sono deterministiche;
  - una parola scritta in modo esatto è difficile da ottenere, quindi il testo va sovrapposto da noi;
  - costano crediti;
  - lo stile è molto vicino al "cromato" che hai scartato.

## Come adattarlo ai reel Neuralis
- Meglio come **singolo momento** (per esempio la transizione sulla parola "slot machine"), non come stile di tutto il reel.
- Senza tagli frequenti va contro la tua regola "una scena ogni 1–2,5 s".
