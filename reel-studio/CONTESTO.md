# Contesto per la nuova sessione: reel motion graphics per Neuralis Studio

Leggi tutto questo file prima di iniziare. Poi segui la sezione "Cosa fare adesso".

## Chi sono e cosa sto facendo
- **Gabriele Dimino, Neuralis Studio** (Torino): agenzia di siti web e automazioni AI. Sito: neuralisai.net. Instagram: profilo dell'agenzia.
- Progetto: **circa 25 reel motion graphics** per il mio profilo. Ognuno racconta un **fenomeno virale dei social o di internet** (calendario dei temi in `Calendario-25-reel-virali.md`).
- Requisiti dei reel:
  - molto **animati e originali**: cambi di scena rapidi, 3D, testi cinetici;
  - **voce maschile discorsiva** (OpenAI) e **sottotitoli parola per parola**;
  - musica sotto la voce;
  - formato verticale 1080×1920, 30 fps, durata ideale 30–40 secondi.
- **Il brand compare solo nella scena finale (CTA):** «Vuoi portare l'AI nella tua attività?» + «Siti web + automazioni AI su misura · link in bio» + «NeuralisAI · Neuralis Studio». Il resto del reel non usa i colori dell'agenzia.
- I reel fatti finora (01 scroll infinito, 02 primo video YouTube, 03 prova "Bauhaus cromato") sono **scartati come risultato**. Restano in `esempi/` solo come riferimento tecnico per il codice.

## Cosa fare adesso
1. **Apri https://comotion.design nel browser integrato** dell'app Claude desktop.
2. **Faccio io l'accesso** nel pannello del browser: non chiedermi mai la password in chat.
3. Io ti dico quali video mi piacciono (oppure me ne proponi tu 5–8 dalle categorie *Kinetic Type*, *3D Scene*, *Motion Design*, *Mixed Media*).
4. Per ogni video scelto:
   - leggi il **prompt completo** (si vede solo da loggati);
   - guarda lo stile: colori, font, transizioni, ritmo dei tagli, tipo di 3D;
   - prendi appunti in `stili/<nome-stile>.md`.
5. **Regole di Comotion da rispettare:**
   - niente copia in massa o automatica: apri solo i video che scegliamo, uno alla volta;
   - i video appartengono ai loro autori: prendi **ispirazione** dallo stile (estetica, ritmo, tecniche) e crea un reel **originale**, mai una copia quasi identica;
   - se un risultato si avvicina troppo a un video specifico, segnalamelo.
6. **Crea un nuovo reel di esempio** con lo stile scelto, **coerente dall'inizio alla fine**. Tema consigliato: "Perché non riesci a smettere di scrollare" (dettagli e fonti sotto). Usa la pipeline descritta qui sotto.
7. Mandami il video, la didascalia e un riepilogo dello stile. Se mi piace, quello stile diventa la base per tutti i reel.

## Pipeline (gli strumenti sono in `tools/`)
Prima volta (prerequisiti):
- **Node.js 18+**, **Python 3** con `numpy`, **ffmpeg** nel PATH.
- Nella cartella del kit: `npm install`, poi `npx playwright install chromium`.
- **Chiave OpenAI:** variabile d'ambiente `OPENAI_API_KEY`, impostata dal sistema e mai scritta in chat o nei file. Costo: circa 1–2 centesimi a reel.

Per ogni reel, in una cartella `reel-XX/`:
1. **Copione:** `script.json` con le frasi in tono discorsivo, una per scena. Formato: vedi `esempi/*/script.json`. Voce `echo`, `tempo` 1.12, `lead` 0.05, `tail` 0.2.
2. **Voce:** `python tools/voice_ai.py speak script.json vo` genera le clip e `vo/timing.json`. È la voce a dettare la durata delle scene.
3. **Tempi parola per parola:** `python tools/words.py vo` crea `vo/words.json` con la trascrizione OpenAI. Le animazioni scattano sulle parole con `wt('parola', n)` e i sottotitoli fanno l'effetto karaoke.
4. **Animazione:** `reel.tpl.html` (HTML + three.js r128 da cdnjs). Deve esporre:
   - `window.DURATION`;
   - `window.renderAt(t)`, deterministica: niente `Math.random`, solo `rnd(i)`; il tempo t è in secondi.
   - Poi `python build.py` inserisce tempi, parole e font e genera `reel.html`.
5. **Fotogrammi di controllo:**
   - `node tools/render.mjs reel.html chk/s 30 --stills 1,5,9,...`;
   - poi `python tools/sheet.py chk/s` per il foglio di anteprima;
   - controlla leggibilità, inquadrature e sovrapposizioni prima del render finale.
6. **Musica:**
   - `python tools/music.py music.wav <durata> --style <genere> --cues <secondi dei cambi scena>`;
   - 10 generi: house, trap, lofi, synthwave, dnb, chiptune, cinematic, funk, ambient, afro. Variali da un reel all'altro.
7. **Render:** `BLUR=2 node tools/render.mjs reel.html v.mp4 30` (BLUR=2 aggiunge il motion blur).
8. **Mix e file finale:**
   - `python tools/voice_ai.py mix vo music.wav mix.wav 0.5`;
   - poi `ffmpeg -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v libx264 -crf 21 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 44100 -c:a aac -b:a 192k -movflags +faststart -shortest reel-XX.mp4`.

### Lezioni imparate (evita questi errori)
- **Colori in three.js r128 con `outputEncoding = sRGBEncoding`:** converti i colori con `new THREE.Color(c).convertSRGBToLinear()`, altrimenti escono slavati. Per colori piatti stile poster usa `MeshBasicMaterial` con `toneMapped: false`.
- **Oggetti cromati:** servono un'envMap (canvas equirettangolare con "softbox" chiari, poi PMREM). Una faccia rivolta alla camera riflette il centro della mappa: se è scuro, l'oggetto esce nero.
- **Testi:**
  - sempre leggibili, su fondo pieno o con un riquadro dietro;
  - dentro la zona sicura di Instagram (circa 250–1450 px in verticale, a destra lascia spazio alle icone);
  - il font Unbounded non ha la Ù maiuscola.
- **Sottotitoli:** chunk da massimo 3 parole; la parola detta si illumina; margine tra le parole di almeno 0,3 em.
- **Inquadrature:** controlla sempre i fotogrammi. Spesso la camera è troppo vicina e taglia oggetti o personaggi.
- **Ritmo:** tagli sulle parole chiave, una scena ogni 1–2,5 s, camera sempre in movimento, accelerazioni e frenate.
- Il render di 30–50 s richiede 10–15 minuti.

## Tema consigliato per l'esempio (fatti verificati)
"Perché non riesci a smettere di scrollare":
- Aza Raskin inventa lo scroll infinito nel 2006. In un'intervista alla BBC del 2018 ha espresso rimorso.
- Loren Brichter crea il "tira per aggiornare" (app Tweetie, 2008). In un'intervista al Guardian del 2017 lo ha paragonato a una slot machine.
- Ricompensa variabile: rinforzo a rapporto variabile (B. F. Skinner).
- Consigli finali: spegni le notifiche, metti un timer alle app, togli i social dalla home.

Copione già testato (circa 33 s, `esempi/bauhaus-cromato/script.json`):
«Questo gesto è stato progettato per non farti smettere. / Nel 2006 Aza Raskin inventa lo scroll infinito: la pagina non finisce più. / Due anni dopo arriva il "tira per aggiornare". E funziona come una slot machine. / Tiri… e non sai cosa uscirà. Un like? Un messaggio? Niente? / È proprio la sorpresa che ti tiene incollato. E oggi Raskin si è pentito. / Vuoi un'intelligenza artificiale che lavora per te, non contro di te? Link in bio.»

## Didascalie
- Lunghe e di valore: prima riga d'impatto, spiegazione, un consiglio pratico, una domanda per i commenti, poi la CTA.
- Massimo 5 hashtag.
- Mai inventare numeri, case study o metriche. Se un dato non è verificato, non usarlo, oppure scrivi "centinaia di milioni" invece di un numero preciso.

## Regole generali
- Mai chiedere, scrivere o salvare in file password, token o chiavi: vanno solo nelle impostazioni o variabili d'ambiente.
- Non pubblicare nulla su Instagram e non creare attività programmate senza la mia conferma esplicita.
- Rispondimi in italiano, in modo chiaro e pratico.
