# Orion 3D: come è fatto il sito

Questo documento spiega come è costruito il sito 3D di Orion: una moto in un ambiente 3D, con la camera che si muove allo scroll e capitoli di testo. Serve a rifarne uno simile con un altro prodotto: un'altra moto, un'auto, un casco, un orologio.

---

## 1. Cos'è, in breve

- **Una sola pagina** `index.html`, con HTML, CSS e JavaScript dentro lo stesso file. Non serve nessuna build.
- **Three.js 0.160** caricato da CDN con un *importmap*. Non c'è npm nel sito.
- **Tre modelli 3D** in formato `.glb`:
  - `bike.glb`, il prodotto;
  - `wing.glb`, il pezzo su misura;
  - l'ambiente: `park.glb`, prima `room.glb` o `garage.glb`.
- **Lo scroll guida la camera.** Ogni capitolo di testo (`.ch`) corrisponde a una "chiave" della camera. Tra una chiave e l'altra la camera si muove in modo continuo, e la moto non si muove mai.
- **Brand Orion:**
  - fondo #0A0A0B, oro #cda44d, bianco caldo;
  - font Cormorant Garamond per i titoli, Manrope per il testo, JetBrains Mono per le etichette.

## 2. Struttura dei file (`.veloce3d/`)

| File | Cosa contiene |
|---|---|
| `index.html` | Tutta la pagina: testi, stile, scena 3D |
| `bike.glb` | La moto (BMW S1000RR, CC BY di dragos12_), compressa |
| `wing.glb` | L'ala: scansione 3D del pezzo reale, già nelle coordinate della moto |
| `park.glb` | L'ambiente (Parking garage, CC BY di Idmenthal), compresso |
| `carbon.webp` | Foto della trama del carbonio, ripetuta sull'ala |
| `garage-env.jpg` | Panorama di riserva per i riflessi, usato se l'ambiente 3D non carica |
| `garage-1/2/3.webp` | Immagini di fondo di riserva, se il 3D non parte |
| `orion-logo.png` | Il logo |

I `.glb` non si possono servire come file dell'artefatto. Si caricano come *asset* con `upload_asset` e la pagina li prende dalla mappa `ASSET`, cioè dagli id `/_blob/...`. Se quell'indirizzo non risponde, la pagina prende il file locale con lo stesso nome. Così lo stesso `index.html` funziona sia nell'artefatto sia in locale.

## 3. La ricetta, passo per passo

### 3.1 Trovare i modelli (Sketchfab)

1. **Cerca** con l'API pubblica, che non richiede login. Esempio:
   `https://api.sketchfab.com/v3/search?type=models&q=parking%20garage&downloadable=true&sort_by=-likeCount`
2. **Tieni solo licenze pulite:**
   - **CC BY**, cioè CC Attribution: è permesso l'uso commerciale, ma l'autore va citato;
   - **CC0**.

   Da evitare:
   - le licenze **NonCommercial**, perché il sito vende;
   - i modelli estratti dai videogiochi o i "fan art". Chi li carica di solito non è il proprietario, quindi la licenza non vale. Esempi: "nfs ...", "GTA ...", "Rick and Morty".
3. **Scarica** con il token API dell'account Sketchfab:
   - `GET /v3/models/{uid}/download` restituisce i link `glb` e `gltf`;
   - il pacchetto `gltf`, uno zip, spesso ha le texture a risoluzione piena (4K), mentre il `glb` le ha ridotte;
   - per la qualità conviene lo zip `gltf`.
4. **Leggi `license.txt`** o `asset.extras` dentro il file: autore, licenza, link. Servono per i crediti.

### 3.2 Comprimere

```bash
npx @gltf-transform/cli optimize scene.gltf park.glb --texture-compress webp --texture-size 4096 --compress meshopt --simplify false
```

Le texture diventano webp e le mesh vengono compresse con meshopt. Nella pagina serve `loader.setMeshoptDecoder(MeshoptDecoder)`. Il risultato tipico va da 50 MB a 5 MB. Per l'ambiente usa texture a 4096 se il pavimento si vede da vicino, altrimenti 2048.

### 3.3 Controllare il modello prima di usarlo

- **Scala:** 1 unità = 1 metro. La moto deve risultare lunga circa 2 m.
- **Dimensioni e altezza del pavimento:** usa `gltf-transform inspect` e poi un piccolo script che legge i vertici. Attenzione: il pavimento a volte non sta a y=0. La sala brutalista, per esempio, aveva le mattonelle a +1 cm.
- **Dove sono le luci nel modello:**
  - materiali emissivi, come le strisce LED;
  - aperture nel soffitto;
  - una *lightmap* cotta nell'emissivo, cioè una luce "dipinta" nelle texture.

  Si trovano raggruppando i vertici del materiale emissivo, oppure guardando la lightmap. La moto va messa **sotto le luci**.
- **Rendering di prova:** una pagina `probe.html` con vista dall'alto e viste dall'interno, per capire com'è fatto l'ambiente.

### 3.4 Mettere la moto nell'ambiente

- **La moto resta nell'origine e si sposta l'ambiente.** Si sceglie il punto `SPOT` sotto le luci e si fa `garage3d.position.set(-SPOT.x, -fy, -SPOT.z)`.
  - `fy` è l'altezza del pavimento in quel punto, misurata con un **raggio verso il basso** (`Raycaster`).
  - In questo modo tutto il codice della camera resta uguale per qualsiasi ambiente.
- **Ruote a terra:**
  1. si trova il vertice più basso dei materiali `fronttyre` e `backtyre`;
  2. si ruota il gruppo moto+ala attorno al contatto anteriore finché anche il posteriore tocca;
  3. si porta il minimo esatto a y=0.

  Il controllo leggibile sta in `data-tyres` sull'elemento `<html>`.
- **Moto e ala nello stesso gruppo** (`root`), così si muovono insieme.

### 3.5 Le luci: la parte che rende tutto realistico

- **Ogni luce del modello diventa una luce vera.** Per esempio ogni striscia LED o lucernario diventa una `RectAreaLight` della stessa misura e nella stessa posizione. Servono `RectAreaLightUniformsLib.init()` e materiali Standard o Physical.
  - Così la carena e il carbonio riflettono esattamente le luci della stanza.
  - Attenzione: `lookAt` dritto verso il basso è instabile. Per una luce che guarda giù usa `rotation.x = -Math.PI/2`.
- **Ombra:**
  - una `DirectionalLight` quasi verticale, da sopra la moto, con ombra morbida;
  - se il pavimento ha la luce cotta, l'ombra non si vede da sola: serve un piano **shadow catcher** (`ShadowMaterial`, opacità circa 0,5–0,6) appena sopra il pavimento;
  - in più ci sono macchie scure di contatto sotto le gomme.
- **Riflessi (env map):** si genera con `PMREMGenerator.fromScene()` dallo **stesso ambiente**, con i LED molto luminosi. Conviene abbassare l'ambiente di 1 m nella scena dei riflessi, così il pavimento non si vede di taglio.
- **Bloom** (`UnrealBloomPass`, soglia 1,1): fa "brillare" solo ciò che è più luminoso del bianco, cioè i tubi LED. Si attiva solo su desktop.
- **Regolazioni dall'URL**, per provare senza toccare il codice:
  - `?lk=` intensità delle luci;
  - `?led=` LED;
  - `?re=` riflessi del cemento;
  - `?nf=` dettaglio normale;
  - `?rf=` ruvidità;
  - `?wl=` pannello sopra la moto;
  - `?so=` ombra;
  - `?bl=` bloom;
  - `?nobloom`.

  Quando un valore va bene, diventa il default nel codice.

### 3.6 La camera e lo scroll

- **Centro e distanza dell'orbita** si calcolano **solo dall'ingombro della moto** (`Box3`), non dall'ambiente.
  - La distanza è quella a cui la moto riempie il `FILL` dell'inquadratura (0,6 su desktop, 0,86 su mobile) con la lente `FOV` (40°/52°).
- **Chiavi `K`**, una per capitolo:
  - `orbit(gradi, altezza, fattore)` per i giri attorno alla moto. Il capitolo "profilo" fa un giro completo di 360°, interpolando l'angolo, così la traiettoria resta un cerchio.
  - Le chiavi fisse `{p, t}` danno posizione e bersaglio, per i dettagli. L'ala punta al ponte centrale `BR`, calcolato dai vertici dell'ala con |z|<3 cm.
- **`ROOM`:** box dentro cui la camera deve restare, per non uscire dai muri o finire dentro i pilastri.
- **Scroll più lento all'inizio:**
  - il primo capitolo è alto 340vh;
  - `progress()` usa una curva morbida;
  - la camera "insegue" con un'attenuazione esponenziale.
- **`setViewOffset`** sposta la moto a destra su desktop, perché il testo sta a sinistra, e in basso su mobile.
- **Movimenti "wow".** Ogni passaggio tra due chiavi è una ripresa, non una linea retta. Campi opzionali di una chiave:
  - `via`: un punto da cui la camera passa a metà movimento (curva quadratica che lo attraversa). Serve per la gru che sale, il passaggio radente sul pavimento bagnato, il giro alto attorno al muso.
  - `kmid` / `elmid`: sulle orbite, quanto la camera si allarga e sale a metà giro. È lo zoom out che rivela l'ambiente, poi rientra.
  - `fov`: la lente in quella chiave, moltiplicata per quella base. Sotto 1 è un tele lontano e compresso (effetto dolly-zoom), sopra 1 è un grandangolo da primo piano drammatico.
  - `roll`: una leggera inclinazione durante il movimento, come una camera su un braccio.
  - In più c'è una piccola deriva "a mano" continua, così l'inquadratura non è mai ferma.
  - Con "riduci movimento" attivo nel sistema, tutto questo si spegne.
- **Controllo dei movimenti:** `mid.js <progresso> <file.png>` fotografa a metà di un movimento, per esempio 1.5 o 4.5. Lancia al massimo tre browser insieme, altrimenti finisce la memoria.

### 3.7 L'ala in carbonio

- **Una scansione ha una normale piatta per ogni triangolo.** Sotto la vernice trasparente (clearcoat) diventa "tanti quadrati". La correzione è `toCreasedNormals(geometry, 40°)`: superfici lisce, spigoli veri ancora netti.
- **Carbonio:**
  - foto `carbon.webp` ripetuta, una piastrella ogni 10 cm (`CARBON_TILE`);
  - `MeshPhysicalMaterial` con clearcoat 1 e clearcoatRoughness 0,02.
- **Capitolo "il pezzo":** l'ala si stacca (`userData.off`), ruota e poi torna al suo posto.

## 4. Verifica con Playwright, senza GPU

- **Server locale:** `python3 -m http.server 8765` nella cartella che contiene `site/`.
- **Parametro `?snap=1`:** toglie l'attenuazione della camera, così la camera è subito nella posizione giusta e la foto è affidabile.
- **Script:** `shot1.js <capitolo> <file.png> [scala]` apre **una pagina nuova per ogni foto**. Altrimenti il WebGL software perde il contesto e salva fotogrammi neri.
- **Cosa guardare in ogni foto:**
  - gomme a terra;
  - moto illuminata;
  - pavimento non bruciato;
  - nessun buco o oggetto attraversato dalla camera.

### Video "cattura schermo" senza GPU

Una vera registrazione dello schermo non funziona: il rendering software è troppo lento. Il video si fa fotogramma per fotogramma, con un orologio virtuale:

1. `performance.now` viene sostituito da un orologio che avanza di 1/fps a ogni fotogramma (`addInitScript`).
2. Un piano di scroll: pausa iniziale, poi si scorre da un capitolo al successivo con una curva morbida, si sosta un secondo, e così via.
3. Ogni fotogramma: avanza l'orologio, fai lo scroll, cattura con CDP `Page.captureScreenshot` in JPEG.
4. Tre processi in parallelo si dividono i fotogrammi.
5. Montaggio: `ffmpeg -framerate 20 -i vid/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart video.mp4`

Riferimento: circa 20 fotogrammi al minuto a 1280×800. Circa 950 fotogrammi, cioè circa 48 secondi di video, richiedono circa 50 minuti.

## 5. Pubblicare

1. **Repository:** commit sul branch di lavoro e push.
2. **Artefatto:**
   1. `upload_asset` per i `.glb`;
   2. aggiorna la mappa `ASSET` con i nuovi `/_blob/...`;
   3. `publish_files` con `index.html` e le immagini.
3. **Crediti:** ogni modello CC BY va citato nel paragrafo `.credit` con titolo, autore, link e licenza.
4. **Prove con materiale protetto**, come il garage NFS: artefatto separato, privato, mai su GitHub e mai condiviso.

## 6. Errori già fatti, da non ripetere

- **Nessuna aggiunta non richiesta.** Niente pedane o piattaforme sotto la moto se non sono state chieste: la moto sta **sul pavimento**.
- **Panorami a bassa risoluzione = sfocato.** Meglio un ambiente 3D vero, oppure un'immagine ad alta risoluzione con la lente adatta.
- **Primo giro troppo veloce.** Serve una sezione iniziale più lunga e una curva morbida.
- **Ruota posteriore sollevata.** Non fidarti del `Box3`: livella sui vertici reali delle gomme.
- **Pavimento troppo chiaro.** La luce cotta nella lightmap, più le luci vere, più i riflessi, si sommano. Abbassa prima la luce cotta e i riflessi del pavimento, non le luci sulla moto.
- **Pavimento "glitterato".** È il dettaglio normale fine con un materiale metallico sotto i LED: riduci `normalScale` e alza la ruvidità.

## 7. Prompt da riusare per un sito simile

> Crea un sito a pagina singola in Three.js (importmap, nessuna build) per [PRODOTTO] del brand [BRAND] (palette [COLORI], font [FONT]).
> Il prodotto `[prodotto].glb` resta fermo nell'origine: la camera gli gira intorno e si avvicina allo scroll, un capitolo di testo per ogni chiave della camera. Il primo capitolo è lento e il secondo fa un giro di 360° di profilo.
> Ambiente: cerca su Sketchfab un [TIPO DI AMBIENTE] scaricabile, solo CC BY o CC0, non estratto da videogiochi. Comprimilo con gltf-transform (webp + meshopt), scala 1:1 in metri.
> Metti il prodotto sotto le luci dell'ambiente, appoggiato al pavimento (misura il pavimento con un raggio, niente pedane). Trasforma ogni luce del modello in una RectAreaLight della stessa misura, aggiungi un'ombra morbida dall'alto con uno shadow catcher, genera i riflessi dall'ambiente stesso e il bloom sulle luci.
> Calcola orbita e distanza solo dall'ingombro del prodotto. Verifica ogni capitolo con screenshot Playwright (`?snap=1`, una pagina per foto). Cita gli autori CC BY nei crediti.
