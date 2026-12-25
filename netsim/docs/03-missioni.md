# 3. Missioni della prima versione

Ogni missione introduce un solo concetto e riusa i precedenti.

| # | Ticket | Concetto | Obiettivo verificato |
|---|---|---|---|
| **Atto 1** | **Collegare** | | |
| 01 | Il PC nuovo non va in rete | Cavi, LED, porte | PC raggiunge il file server |
| 02 | Due PC, stesso indirizzo | IP, maschera, conflitti | Entrambi raggiungono il server |
| 03 | La contabilità va separata | VLAN, porte access | Contabilità comunica al suo interno, non con gli ospiti |
| 04 | Il secondo piano è isolato | Trunk | Stessa VLAN attraverso due switch |
| **Atto 2** | **Instradare** | | |
| 05 | Reparti che devono parlarsi | Gateway, router | Contabilità raggiunge il server in un'altra VLAN |
| 06 | Niente Internet | Rotta predefinita, NAT | PC interno raggiunge un host esterno |
| 07 | Basta andare in sala server | SSH, utenti, salvataggio | Accesso SSH riuscito e configurazione che resiste al riavvio |
| **Atto 3** | **Proteggere** | | |
| 08 | Un portatile sconosciuto | Port security | PC autorizzato passa, intruso bloccato |
| 09 | Gli ospiti vedono troppo | ACL | Ospiti su Internet, ma non sul server |
| 10 | Troppi accessi falliti | SOC, lettura dei log | Attacco vero distinto da un utente distratto, sorgente bloccata |
| 11 | Il sito mostra dati altrui | SQL injection e XSS | Vulnerabilità individuata nel codice e corretta; richieste legittime ancora valide |
| 12 | Lunedì mattina | Tutto | Tre guasti insieme, di cui uno causato da un attacco |

La missione 11 si svolge in un editor con frammenti di codice: si sceglie la riga vulnerabile e la correzione (query parametrizzate, codifica dell'output). Il simulatore rigioca una richiesta malevola fittizia e una legittima.

## Piano di indirizzamento

| VLAN | Nome | Rete | Gateway |
|---|---|---|---|
| 10 | CONTABILITA | 10.0.10.0/24 | 10.0.10.1 |
| 20 | OSPITI | 10.0.20.0/24 | 10.0.20.1 |
| 30 | SERVER | 10.0.30.0/24 | 10.0.30.1 |
| 99 | GESTIONE | 10.0.99.0/24 | 10.0.99.1 |

Esterno simulato: `203.0.113.0/24`, rete riservata alla documentazione.

Le missioni 01-03 si svolgono prima che la rete sia segmentata: tutti i PC sono in `10.0.10.0/24`, VLAN 1.
