# 2. Architettura

## Motore: Godot 4.8 con GDScript

- Gira su PC modesti ed esporta per Windows e Linux.
- Licenza MIT, nessuna royalty.
- Scene e script sono file di testo: si leggono nei diff e un agente può modificarli.
- Il nodo `SubViewport` permette di mostrare l'interfaccia su un monitor 3D.

Alternative scartate: Unity (più pesante, licenza commerciale), Unreal (sproporzionato), Three.js dentro il sito (più lavoro per fisica, input, salvataggi e Steam).

## Moduli e dipendenze

```text
world ──┐
        ├──> missions ──> sim
ui ─────┤                  ^
        └──> cli ──────────┘
core: salvataggi, impostazioni, bus di eventi
```

`sim` non conosce nessuno. `cli` e `missions` conoscono solo `sim`. `world` e `ui` leggono lo stato e inviano azioni, ma non contengono regole di rete.

Conseguenza: il gioco intero si può provare in console, senza 3D. È il motivo per cui la roadmap parte da lì.

## Motore di rete (`src/sim/`)

| Classe | Responsabilità |
|---|---|
| `Network` | Apparati e collegamenti; punto di accesso unico |
| `Device` | Nome, porte, configurazione attiva e salvata |
| `Port` | Stato, velocità, access/trunk, VLAN, IP |
| `Link` | Due porte e tipo di cavo |
| `Packet` | MAC, IP, protocollo, porte, tag VLAN |
| `Tracer` | Invia un pacchetto e restituisce la traccia |
| `EventLog` | Eventi per i log e per il SOC |

**Non è una simulazione in tempo reale.** `Tracer.send(packet)` calcola subito l'intero percorso e restituisce un elenco di passi: apparato, porta di ingresso, porta di uscita, esito, motivo. Limite di 64 passi contro i loop. Il risultato è deterministico, quindi verificabile; l'animazione è compito della UI.

Ordine di elaborazione:

- **Switch:** porta attiva → port security → VLAN → apprendimento MAC → inoltro o flooding.
- **Router/firewall:** porta attiva → ACL in ingresso → NAT di destinazione → tabella di routing (prefisso più lungo) → NAT di sorgente → ACL in uscita → ARP.
- **Host:** stessa subnet o gateway → ARP → servizio in ascolto.

Semplificazioni dichiarate: niente STP (un loop viene segnalato come guasto), TCP ridotto ad aperto/chiuso/filtrato, DHCP come scambio unico.

Ogni scarto ha un codice stabile (`VLAN_MISMATCH`, `NO_ROUTE`, `ACL_DENY`, `PORT_DOWN`, `NO_GATEWAY`, `PORT_SECURITY`…) che la UI traduce in spiegazione.

## Terminale (`src/cli/`)

La grammatica è un albero di parole chiave e parametri descritto in `data/commands/`. Da quell'unica fonte derivano:

- abbreviazioni: vale ogni prefisso non ambiguo (`sh ip int b`);
- aiuto con `?` e completamento con Tab;
- errori: comando ambiguo, incompleto, non valido con indicazione del punto;
- modalità: utente, privilegiata, configurazione, interfaccia, VLAN, ACL.

Ogni comando richiama un'azione di `sim`; il gestore non stampa direttamente, restituisce righe. Una `Session` conserva modalità, cronologia e metodo di accesso (console o SSH). SSH funziona solo se la rete simulata raggiunge davvero l'apparato.

**Comandi della prima versione:** `enable`, `disable`, `configure terminal`, `exit`, `end`, `hostname`, `interface`, `description`, `shutdown`, `ip address`, `ip default-gateway`, `ip route`, `vlan`, `name`, `switchport mode/access/trunk/port-security`, `ip nat`, `access-list`, `ip access-group`, `username`, `ip ssh`, `line vty`, `show running-config`, `show ip interface brief`, `show vlan brief`, `show mac address-table`, `show ip route`, `show access-lists`, `show port-security`, `show logging`, `ping`, `traceroute`, `copy running-config startup-config`, `reload`; `no` per annullare.

## Missioni (`src/missions/`, `data/missions/`)

Un file JSON per missione: esempio completo in [`m03_vlan.json`](../data/missions/m03_vlan.json).

| Campo | Significato |
|---|---|
| `topology` | Rete di partenza in `data/topologies/` |
| `setup` | Modifiche iniziali o guasti introdotti |
| `goals` | Controlli da soddisfare, tutti insieme |
| `hints` | Tre livelli |
| `debrief` | Spiegazione finale |

Tipi di controllo iniziali:

| Tipo | Vero quando |
|---|---|
| `reachable` / `unreachable` | Il pacchetto arriva / non arriva da A a B (protocollo e porta facoltativi) |
| `port_state` | Una proprietà della porta ha il valore atteso |
| `config_saved` | La configurazione attiva è uguale a quella salvata |
| `session_open` | Accesso riuscito con il metodo indicato |
| `verdict` | L'allarme SOC ha ricevuto la decisione corretta |

I controlli `unreachable` contano quanto gli altri: impediscono di "risolvere" aprendo tutto.

Gli obiettivi si ricalcolano a ogni modifica di `Network`, quindi qualunque soluzione valida viene accettata.

## Mondo e interfaccia

- **Cavi:** si clicca una porta, poi l'altra; il cavo è una curva, senza fisica. Colore a scelta del giocatore.
- **LED:** leggono lo stato di `Port`.
- **Terminale:** a schermo pieno quando è in uso, con testo ridimensionabile; sul monitor 3D ne appare una copia. `SubViewport` non riceve input da solo: serve un `SubViewportContainer` oppure `push_input()`.
- **SOC:** gli allarmi nascono da `EventLog`, più rumore di fondo definito nella missione.

## Salvataggi

JSON in `user://`, con numero di versione: missioni completate, impostazioni, stato di `Network`, sessioni salvate. Si salva a fine missione e su richiesta.

## Test

Runner in GDScript avviato con `godot --headless -s`, senza dipendenze esterne. Il test più utile è per missione: caricata la topologia, gli obiettivi devono **fallire** all'inizio e **passare** dopo la soluzione di riferimento (`reference_solution` nel file).

## Rischi

| Rischio | Contromisura |
|---|---|
| Il motore di rete cresce all'infinito | Si implementa solo ciò che serve alle 12 missioni |
| Il 3D assorbe tutto il tempo | Arriva in Fase 3, con cubi al posto dei modelli |
| Comandi poco credibili | Confronto dell'output con apparati veri o emulatori |
| Difficile per chi parte da zero | Prova con 3-5 principianti alla fine di Fase 2 e Fase 4 |
