# 4. Roadmap

L'ordine conta: prima la parte che rende credibile il gioco, poi il 3D.

## Fase 1: motore di rete e terminale, solo testo

- [ ] `Network`, `Device`, `Port`, `Link`, `Tracer` con switching e VLAN
- [ ] Parser con abbreviazioni, `?`, Tab, errori
- [ ] Caricamento missioni e controlli `reachable`, `unreachable`, `port_state`
- [ ] Runner dei test

**Uscita:** la missione 03 si completa da un terminale a schermo, `sh vl br` funziona e i test passano senza finestra.

## Fase 2: è divertente?

- [ ] Interfaccia 2D: ticket, terminale, schema della rete, cavi cliccabili
- [ ] Traccia del pacchetto animata
- [ ] Missioni 01-04, suggerimenti, dimensione del testo

**Uscita:** 3-5 principianti finiscono le missioni 01-04 senza aiuto esterno e sanno spiegare cos'è una VLAN. Se non succede, si corregge qui e non si passa al 3D.

## Fase 3: prima persona

- [ ] Movimento e interazione, tre stanze fatte di cubi
- [ ] Rack, porte, cavi, LED collegati al motore
- [ ] Terminale sul monitor

**Uscita:** le missioni 01-04 si giocano interamente in 3D, a 60 fps su un portatile con grafica integrata.

## Fase 4: contenuto completo

- [ ] Routing, NAT, ACL, SSH, port security
- [ ] SOC e laboratorio web
- [ ] Missioni 05-12, salvataggi, italiano e inglese

**Uscita:** partita completa dall'inizio alla fine; ogni missione ha il suo test di soluzione.

## Fase 5: rifinitura e demo

- [ ] Grafica low-poly coerente, audio, impostazioni, accessibilità
- [ ] Export Windows e Linux
- [ ] Pagina Steam e demo con l'Atto 1

**Uscita:** demo pubblicabile. Da qui si decide in base ai riscontri.

## Primo passo sul fisso

Apri Claude Code nella cartella del gioco e chiedi:

> Leggi AGENTS.md e docs/, poi implementa la prima voce della Fase 1 con i relativi test.
