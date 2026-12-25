# NetSim (titolo provvisorio)

Simulatore in prima persona di reti e cybersecurity. Riferimento: [Network & Cyber Security Simulator](https://store.steampowered.com/app/4986050/Network_Cyber_Security_Simulator/).

**Stato:** solo piano e struttura. Non c'è ancora codice di gioco.

| Documento | Contenuto |
|---|---|
| [01-design](docs/01-design.md) | Che gioco è, cosa cambia rispetto al riferimento, cosa resta fuori |
| [02-architettura](docs/02-architettura.md) | Moduli, simulazione, terminale, formato delle missioni |
| [03-missioni](docs/03-missioni.md) | Le 12 missioni della prima versione |
| [04-roadmap](docs/04-roadmap.md) | Fasi con criterio di uscita |

## Ripartire dal fisso

1. Installa [Godot 4.8](https://godotengine.org/download/), versione standard (non .NET).
2. Scarica il branch:

   ```bash
   git fetch origin claude/awesome-knuth-p43aj0
   ```

   ```bash
   git switch claude/awesome-knuth-p43aj0
   ```

3. Copia la cartella `netsim/` in un repository nuovo, dedicato al gioco. Questo repository è sincronizzato con Base44: **non unire il gioco in `main`**.
4. In Godot scegli *Importa* e seleziona `project.godot`.
5. Parti dalla Fase 1 di [04-roadmap](docs/04-roadmap.md).

## Struttura

```text
netsim/
├── project.godot
├── AGENTS.md          regole di sviluppo
├── docs/              piano
├── data/              contenuti, senza codice
│   ├── missions/      una missione per file
│   ├── devices/       modelli di apparato (porte, funzioni)
│   ├── commands/      grammatica della CLI
│   └── topologies/    reti di partenza
├── locale/            traduzioni it/en
├── src/
│   ├── sim/           motore di rete
│   ├── cli/           parser e sessioni del terminale
│   ├── missions/      caricamento, controlli, suggerimenti
│   ├── world/         giocatore, rack, cavi, interazioni
│   ├── ui/            terminale, HUD, SOC, menu
│   └── core/          salvataggi, impostazioni, eventi
├── scenes/            scene Godot (world, ui)
├── assets/            modelli, texture, audio, font
└── tests/             sim, cli, missioni
```
