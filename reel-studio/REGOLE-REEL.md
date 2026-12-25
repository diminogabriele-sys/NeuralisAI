# Regole dei reel (standard dal 25 dicembre 2026)

Modello di riferimento: **reel 32, «Come si crimpa un cavo di rete (e i 3 errori che fanno tutti)»**, approvato da Gabriele.
Valgono per **tutti** i reel, compresi quelli della sessione sul PC. Prima di produrre un reel rileggi questo file.

## 1. Contenuto: pratico, concreto, da «non lo sapevo»
- Ogni reel insegna **almeno 3 cose concrete** che lo spettatore può usare o raccontare: passaggi, numeri, errori, trucchi.
- Struttura tipo: **gancio con promessa numerata** («3 errori», «3 trucchi»), poi i passaggi, poi **❌ errore / ✓ soluzione** mostrati entrambi, poi un **risultato visibile** (test 8/8, spie verdi, numero che torna).
- **Numeri e dati veri e verificati**: misure (13 mm, 100 m), date, valori. Se un dato non è certo, non si usa.
- Niente frasi generiche («l'AI fa tutto», «è importante»): ogni frase deve mostrare qualcosa.

## 2. Visivo: 3D realistico e dettagliato
- **Three.js con materiali fisici**:
  - envMap (PMREM da una canvas con softbox);
  - tone mapping ACES;
  - ombre morbide;
  - colori convertiti con `lin()`.
- **Scala reale e primi piani macro**: gli oggetti si vedono come dal vivo, con i dettagli veri (scritte stampate, porte, LED, contatti dorati, viti, etichette).
- Oggetti con le loro parti, non scatole: per esempio un connettore con pareti interne, contatti e fermo, o un tester con le spie numerate.
- **Camera sempre in movimento** con passaggi morbidi (0,4 s) e almeno un cambio di punto di vista che rivela qualcosa: vista dal davanti, dall'alto, l'interno.
- **Indicatori grafici sopra il 3D**:
  - quote con misura (`dim()`);
  - cartellini numerati;
  - banner **rosso «ERRORE n»** e **verde «✓ OK»**;
  - contatori («8 / 8 ✓»).
- Piano di lavoro e luci da studio: sfondo scuro, luce calda principale e controluce freddo.

## 3. Ritmo e aperture
- **Primo fotogramma:** l'oggetto già in scena e il titolo grande con la promessa («3 ERRORI / CHE FANNO TUTTI»).
- Una scena per passaggio, un cambio visivo ogni 2–4 secondi.
- Durata **30–40 s** se il contenuto è denso; mai tempi morti.
- **Voce umana e calda**: OpenAI **«ash»** (scelta da Gabriele il 25 dicembre) registrata **in un'unica traccia** (`"whole": true` nello `script.json`), **senza accelerazione** (`"tempo": 1.0`), con lo stile «persona vera che racconta a un amico» di `voice_ai.py`. Poi `words.py` allinea le parole e ricava da solo i confini delle scene. Mai voce generata frase per frase o velocizzata: suona robotica.
- Sottotitoli parola per parola.

## 4. Chiusura
- **Domanda a cui si risponde con un numero o una parola** («1, 2 o 3?», «sì o no?»), mostrata a schermo con i pulsanti.
- **CTA coerente con il tema**:
  - tecnico (reti, impianti) → **Planimetria**, «Scrivi PROGETTO in DM»;
  - curiosità e attività → **Neuralis**, link in bio.

## 5. Audio
- Effetti sincronizzati alle azioni (clic sul taglio, impatto sulla crimpatura, chime sul ✓), abbassati sotto la voce (`finish.sh` lo fa da solo).

## 6. Controllo prima del render finale
- Fogli di fotogrammi a ogni scena: niente testi tagliati, niente oggetti fuori campo, niente indicatori dietro il canvas (gli elementi HTML sopra il 3D hanno `z-index` > 2).
- **Parole ripetute:** con `wt('parola', n)` scegli l'occorrenza giusta (es. «otto» in «T568B» e in «tutti e otto»). Controlla `vo/words.json`.
- Dopo il render: foglio a 1 fotogramma al secondo del video finale, controllato scena per scena.
