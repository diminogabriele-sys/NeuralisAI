# 1. Design

## In una frase

Sei il nuovo tecnico di rete di una piccola azienda: infili i cavi nel rack, configuri gli apparati da un terminale credibile e, quando qualcosa si rompe o qualcuno attacca, scopri perché.

**Pubblico:** chi parte da zero e chi studia per una certificazione di base.
**Formato:** giocatore singolo, prima persona, PC (Windows e Linux), italiano e inglese.

## Cosa fa il gioco di riferimento

Rilevato dalla pagina Steam, dagli screenshot e dalle recensioni il 25/12/2026: accesso anticipato dal 25/11/2026, 13,99 $, 57 recensioni, 80% positive.

- Ufficio 3D con personaggi che assegnano compiti.
- Inventario di cavi (console, dritto, incrociato, fibra) e rack da collegare.
- Terminale con VLAN, SSH, NAT, port security.
- Suggerimenti a tre livelli pagati in XP, più una guida teorica.
- Banco SOC: coda di allarmi, tre verifiche, decisione finale.
- Desktop da penetration tester con terminale Linux.

## Cosa apprezzano e cosa criticano i giocatori

Le recensioni positive lodano la fedeltà dei comandi. Le critiche ricorrenti diventano nostri requisiti:

| Critica | Nostro requisito |
|---|---|
| `show ip interface brief` funziona, `show ip int b` no | Abbreviazioni, `?` e Tab gestiti dal parser per tutti i comandi |
| Cavi incrociati obbligatori, superati da Auto-MDIX | Rame dritto ovunque; la scelta vera è rame, fibra o console |
| "Non si impara nulla", troppo testo | Ogni guasto si può osservare: la traccia mostra dove si ferma il pacchetto e perché |
| Attesa arbitraria di dieci minuti | Nessuna attesa artificiale |
| Testo minuscolo, non ingrandibile | Dimensione del testo regolabile dal primo prototipo |
| Allarme fastidioso | Volumi separati, allarmi bassi di default |
| Ufficio grande e inutile | Tre stanze, ognuna con una funzione |
| Modelli rotti e stili incoerenti, "AI slop" | Un solo pacchetto grafico low-poly; niente personaggi 3D nella prima versione |
| Indirizzi SSH da ridigitare ogni volta | Rubrica delle sessioni salvate |

## Ciclo di gioco

1. **Ticket:** arriva una richiesta ("la contabilità non stampa").
2. **Indagine:** guardi LED e cavi, usi `show` e `ping`.
3. **Intervento:** cavo, configurazione o regola.
4. **Verifica:** la traccia del pacchetto diventa verde fino a destinazione.
5. **Chiusura:** breve spiegazione, reputazione, nuovo ticket.

La **traccia del pacchetto** è l'elemento distintivo: dopo ogni test si vede il percorso apparato per apparato, con il motivo dello scarto ("porta in VLAN 10, destinazione in VLAN 20").

## Progressione

- La reputazione sblocca aree, apparati e ticket più difficili.
- I suggerimenti sono a tre livelli (dove guardare, quale concetto, quale comando). **Sono gratuiti**; chi non li usa ottiene una medaglia.
- Una missione superata si può rigiocare in modalità *guasto casuale*, senza suggerimenti.

## Ambienti

- **Ufficio:** scrivania con ticket, terminale e postazione SOC.
- **Sala server:** rack e apparati.
- **Reparto:** PC degli utenti e prese a muro.

## Fuori dalla prima versione

Multiplayer, desktop offensivo, personaggi 3D doppiati, IPv6, protocolli di routing dinamico, wireless, editor di missioni, console, macOS. Se ne riparla dopo la Fase 5.

## Da decidere

- [ ] Titolo. Va evitato "Network & Cyber Security Simulator" e ciò che gli somiglia.
- [ ] Gratuito, a pagamento o vetrina di Neuralis AI.
- [ ] Prima di vendere: parere legale sulla somiglianza della CLI con quella di prodotti reali.
