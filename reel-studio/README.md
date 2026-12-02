# reel-studio

Kit per produrre i reel motion graphics di @neuralcore.studio: 1080×1920, 30 fps, voce OpenAI «echo» e sottotitoli parola per parola.
Spostato dal laptop il 2 dicembre 2026. Contesto completo in `CONTESTO.md`, elenco dei reel già fatti in `REEL-PUBBLICATI.md`.

## Cosa contiene
- `tools/`:
  - `voice_ai.py` (voce e mix), `words.py` (tempi parola per parola), `render.mjs` (Playwright);
  - `sfx.py` + `events.mjs` + `mixfx.py` (effetti sonori al posto della musica), `finish.sh` (render, audio e file finali);
  - `check_text.mjs` e `check_all.mjs` (controllo delle scritte), `sheet.py` (fogli di anteprima);
  - `img_ai.py` (immagini OpenAI), `assemble.py` (monta il template da testa, motore e corpo);
  - `music.py` è ancora presente, ma la musica sintetizzata **non si usa**: suona distorta.
- `lib/`:
  - `kit.js` (utility comuni, testi cinetici, sottotitoli che si adattano da soli, CTA del brand);
  - motori riusabili: `collage_*`, `clay_*`, `riso_*`.
- `stili/`: le note di stile (punto rosso, editoriale B/N, capitoli a colori, collage, pixel art, plastilina, risograph, cromo liquido).
- `reel-04` … `reel-17`: copione, template, corpo, tempi della voce (`vo/*.json`) e immagini. Mancano video, audio e fotogrammi.
- `reel-18` … `reel-24`: copioni del lotto 3, da produrre.

## Primo avvio
```
npm install
npx playwright install chromium
```
Servono anche Python 3 con numpy e Pillow, e ffmpeg.
Le chiavi vanno **solo** nelle variabili d'ambiente (`OPENAI_API_KEY`, `HF_API_KEY`), mai nei file.

## Produrre un reel
1. Scrivi `reel-XX/script.json`: un segmento per scena, con il CTA come ultimo segmento.
2. Nella cartella del reel lancia `python ../tools/voice_ai.py speak script.json vo`, poi `python ../tools/words.py vo`.
3. Scrivi `reel.tpl.html`, oppure `body.js` + `python tools/assemble.py`, poi `python build.py`.
4. Lancia `node ../tools/render.mjs reel.html chk/a 30 --stills ...` e `python ../tools/sheet.py chk/a`, e controlla i fotogrammi.
5. Lancia `bash tools/finish.sh XX <stile_sfx> "parola:effetto,..."`. Escono:
   - `reel-XX.mp4`;
   - `-telefono.mp4`, da mandare per la revisione;
   - `-ig.mp4`, a 720p e sotto i 7 MB, da caricare in Meta Business Suite.

## Checklist di controllo, prima di programmare
- [ ] Fatti e date verificati su fonti affidabili. Niente numeri inventati; se le fonti non concordano, togli il numero.
- [ ] `node tools/check_all.mjs reel-XX/reel.html` dice OK. Fa eccezione il contatore del reel 12, che dà un falso allarme per le cifre nascoste.
- [ ] Foglio a 1 fotogramma al secondo del video finale (`ffmpeg -vf "fps=1,scale=180:320,tile=6x5"`) controllato a occhio. Cerca: scritte tagliate o sovrapposte, scene vuote per più di 1,5 s, oggetti fuori dallo schermo, sfondo che si vede attraverso le immagini.
- [ ] Doppio controllo per ogni lotto nuovo.
- [ ] Audio: solo voce ed effetti, a −14 LUFS, senza musica sintetizzata.
- [ ] Il CTA finale resta «NeuralisAI · Neuralis Studio».
- [ ] Nessuna persona reale nelle immagini generate.

## Pubblicazione
Meta Business Suite → Create reel → Schedule, alle 18:30.
Il browser integrato dell'app non riesce a caricare i video: serve Claude in Chrome. Si intercetta l'input file, poi si usa `file_upload` con file sotto i 7 MB. La data si sceglie dal calendario a tendina, l'ora con i tasti freccia.
