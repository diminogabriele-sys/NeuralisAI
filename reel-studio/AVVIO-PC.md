# Avvio sul PC: produzione + programmazione in una sola sessione

Questa sessione locale fa tutto: produce i reel del calendario e li programma nel Planner di Meta con Claude in Chrome.
Leggi anche, in quest'ordine (e PRIMA DI TUTTO `REGOLE-REEL.md`, lo standard dei reel):
1. `README.md`: gli strumenti e la checklist;
2. `REEL-PUBBLICATI.md`: i temi già usati, da non ripetere;
3. `DICEMBRE.md`: stato dei reel e didascalie;
4. `PROGRAMMAZIONE.md`: come si programma nel Planner;
5. `../clients/neuralis/calendario-dicembre-2026.md`: il calendario del mese.

## Prima volta: installazione (Windows)
Da fare con Gabriele, un comando alla volta, in PowerShell:
```
winget install OpenJS.NodeJS.LTS
winget install Python.Python.3.12
winget install Gyan.FFmpeg
winget install Git.Git
```
Poi chiudi e riapri il terminale. Nella cartella `reel-studio`:
```
npm install
npx playwright install chromium
python -m pip install numpy pillow
```
**Chiave OpenAI:** Gabriele la imposta da solo in una finestra PowerShell, con `setx OPENAI_API_KEY "..."`, poi riapre l'app Claude.
- Non chiedergliela mai in chat.
- Non scriverla in nessun file.
- Per controllare che ci sia, usa solo `python -c "import os;print(bool(os.environ.get('OPENAI_API_KEY')))"`.

`tools/finish.sh` è uno script bash: su Windows lancialo con **Git Bash**, che si installa insieme a Git.

**Chrome:** serve l'estensione **Claude in Chrome**, con Gabriele già connesso a business.facebook.com.

## Il comando settimanale
Quando Gabriele scrive «**produci e programma la settimana**»:
1. `git pull` del branch `reel-factory`.
2. Dal calendario, prendi i contenuti dei prossimi 7 giorni non ancora programmati (stato in `DICEMBRE.md`).
3. **Reel virali (🔥):**
   - verifica i fatti su fonti affidabili;
   - scrivi `script.json` e produci il reel con la procedura del `README.md`: voce OpenAI «echo», sottotitoli, stile diverso da quelli recenti, solo effetti sonori, CTA del brand;
   - poi la checklist completa.
4. **Contenuti per i clienti (🎯):** reel nello stile dell'agenzia oppure caroselli 1080×1350. Niente numeri o casi inventati.
5. **Planimetria (📐):** usa i reel che fornisce Gabriele e scrivi solo la didascalia.
6. Mostra a Gabriele un'**anteprima unica della settimana**: un foglio con i fotogrammi di ogni reel, più le didascalie. Aspetta un solo «ok».
7. Dopo l'ok, programma tutto nel Planner alle 18:30 del giorno giusto, seguendo `PROGRAMMAZIONE.md`.
8. Aggiorna `DICEMBRE.md`, poi fai commit e push. I video `-ig.mp4` vanno in `consegne/` con `git add -f`.

## Stato all'avvio (2 dicembre)
- **Reel 24** (gatti e meme, giovedì 3 alle 18:30): pronto in `consegne/reel-24-ig.mp4`, didascalia in `DICEMBRE.md`. **Va solo programmato.**
- I reel successivi del calendario sono ancora da produrre.
