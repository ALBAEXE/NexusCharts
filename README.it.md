<div align="center">

<img src="logo-icon.png" alt="NexusCharts" width="120">

# NexusCharts

**Grafici in tempo reale, indicatori, script e alert — sempre in tasca.**
Un'app di grafici veloce e bella per iPhone, Android e computer, con un design nero assoluto ispirato alle orbite.

[English](README.md) · **Italiano** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[![Versione](https://img.shields.io/badge/versione-v1.89.0-d9a441?style=for-the-badge)](../../releases)
![Piattaforma](https://img.shields.io/badge/iPhone%20%7C%20Android%20%7C%20Computer-web%20app-2962ff?style=for-the-badge)
![Lingue](https://img.shields.io/badge/lingue-IT%20%7C%20EN%20%7C%20ES%20%7C%20FR%20%7C%20DE-22ab94?style=for-the-badge)
![Prezzo](https://img.shields.io/badge/installazione-gratis-111111?style=for-the-badge)

</div>

<div align="center">
<table>
  <tr>
    <td align="center" width="25%"><img src="screenshots/it/01-welcome.png" width="190" alt="Benvenuto"><br><sub>1. Benvenuto</sub></td>
    <td align="center" width="25%"><img src="screenshots/it/02-sign-in.png" width="190" alt="Accesso"><br><sub>2. Accesso</sub></td>
    <td align="center" width="25%"><img src="screenshots/it/03-watchlist.png" width="190" alt="Watchlist"><br><sub>3. Watchlist</sub></td>
    <td align="center" width="25%"><img src="screenshots/it/04-signals.png" width="190" alt="Segnali"><br><sub>4. Segnali</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="screenshots/it/05-chart-drawings.png" width="190" alt="Grafico e disegni"><br><sub>5. Grafico e disegni</sub></td>
    <td align="center" width="25%"><img src="screenshots/it/06-indicators.png" width="190" alt="Indicatori"><br><sub>6. Indicatori</sub></td>
    <td align="center" width="25%"><img src="screenshots/it/07-script-editor.png" width="190" alt="Editor di script"><br><sub>7. Editor di script</sub></td>
    <td align="center" width="25%"><img src="screenshots/it/08-bar-replay.png" width="190" alt="Bar Replay"><br><sub>8. Bar Replay</sub></td>
  </tr>
</table>
</div>

---

## 📖 Indice

- [Cos'è NexusCharts](#-cosè-nexuscharts)
- [Funzioni](#-funzioni)
- [Installazione](#-installazione)
- [Come ottenere l'accesso](#-come-ottenere-laccesso)
- [Compatibilità](#-compatibilità)
- [Privacy e sicurezza](#-privacy-e-sicurezza)
- [Come è fatta](#%EF%B8%8F-come-è-fatta)
- [Numeri di versione](#-numeri-di-versione)
- [Domande frequenti](#-domande-frequenti)
- [Prossimamente](#-prossimamente)
- [Riconoscimenti](#-riconoscimenti)

---

## ✨ Cos'è NexusCharts

NexusCharts è una **web app** che si installa sulla schermata Home e funziona come un'app vera: a tutto schermo, con la sua icona, senza passare dall'App Store.
È pensata per i trader che vogliono **grafici puliti, prezzi in tempo reale, indicatori e strumenti di disegno** sul telefono. Il piano Free è gratis per sempre, senza pubblicità.

| | |
|---|---|
| ⚡ **Prezzi live** | I prezzi arrivano in diretta dal nostro server dati, spesso più volte al secondo |
| 📈 **83 indicatori + i tuoi script** | Libreria integrata e un motore compatibile con Pine Script™ |
| 🔔 **Alert veri** | Notifiche push anche ad app chiusa |
| 📱 **Come un'app vera** | Tutto schermo, vibrazione al tocco, animazioni fluide, niente barre del browser |
| 🔄 **Sempre aggiornata** | Ogni volta che la apri hai l'ultima versione, in automatico |
| 🌍 **5 lingue · 2 temi** | Italiano, inglese, spagnolo, francese, tedesco · Scuro e chiaro |

> 📝 Le novità di ogni versione sono nella pagina [Releases](../../releases).

### 🆕 Novità della 1.89.0 — Barre di vetro e indietro con un dito

- 🫧 Trasparenza: scegli barre e pannelli solidi, opachi o di vetro vero, nelle Impostazioni. Col vetro la pagina si piega e si sfoca mentre passa sotto la barra.
- 👉 Trascina verso destra per tornare indietro, nel profilo e nell’Hub del grafico: la pagina di prima compare sotto il dito, e puoi ripensarci a metà.
- 📌 Tornando indietro ritrovi il punto esatto in cui eri.
- ⭕ Mini grafico: il cerchio che gira ora si vede tutto.
- 🛠️ Corretti: quando il piano scende, gli alert in pausa non risultano più scattati e non vengono eliminati con quelli non attivi; watchlist, indicatori e script in pausa sono segnati in modo chiaro.

### In precedenza, nella 1.88.0 — Un Editor più sveglio e un solo grafico in un gesto

- ⌨️ Editor script: il codice viene controllato mentre scrivi. La riga sbagliata si accende con il motivo accanto, e l’icona del terminale dice quanti errori restano.
- ▶️ «Sul grafico» è sempre a portata di dito in basso, e diventa «Aggiorna» quando lo script c’è già.
- ↕️ Due grafici: trascina la maniglia al centro per tenerne uno solo, oppure toccala e scegli quale resta.
- 🌍 Gli errori degli script sono spiegati nella tua lingua.
- 🛠️ Corretti: grafici che sparivano mentre cambiavano misura, vecchi script con study() dati per sbagliati, metodi personali sui valori integrati e lo stesso errore scritto due volte.

### In precedenza, nella 1.87.0 — Un ingresso più chiaro

- 🚪 Nuove schermate di accesso, registrazione e codice amico: ogni strada ha il suo colore, così capisci subito dove toccare.
- ✉️ Il codice via email si può incollare anche con testo e spazi, e ti aspetta se esci dall’app per leggere la posta.
- 🔎 Gli errori di battitura nell’email vengono segnalati prima di inviare il codice, e le password uguali hanno un segno verde.
- 📄 Termini di servizio e Informativa Privacy sono a portata di tocco da dove entri.
- 🛠️ Corretti: errori che restavano dopo la correzione, scritte tagliate sui telefoni piccoli e la pagina con il telefono girato.

<details>
<summary>In precedenza, nella 1.86.0 — Una ruota senza fine e gli indicatori in orbita</summary>

- 🎡 Ruota di simboli e timeframe: gira senza fine sotto il dito, la barra gira insieme e il grafico cambia appena ti fermi.
- 🪐 Indicatori: ognuno di quelli accesi gira attorno al tuo strumento col suo colore. Con due grafici, ognuno ha il suo sistema.
- 🗂️ Indicatori divisi per famiglia, con esempi veri disegnati sui prezzi dal vivo e l’anteprima dentro le impostazioni.
- ✨ Uno stile solo in tutta l’app, fino alle finestre più piccole.
- 🛠️ Corretti: menu che restavano aperti cambiando scheda, la chiusura anticipata degli indici tedesco ed europeo prima delle feste di fine anno e vari piccoli allineamenti.

</details>

<details>
<summary>In precedenza, nella 1.85.0 — Layout con le miniature e un Hub del grafico completo</summary>

- 🗂️ Layout: una pagina sola per salvare, aprire e rinominare, con la miniatura di ogni grafico.
- 🔔 Alert: trascini la linea sul grafico o usi le scelte rapide in percentuale; vedi sempre quanto manca al prezzo.
- ⚖️ Confronta: tutti gli strumenti, divisi per categoria, con le due linee in percentuale.
- 🔎 Dettagli simbolo e Tecnici: pagine più corte, il grafico del periodo che scegli e un pallino col giudizio sui timeframe principali.
- 🛠️ Corretto: toccare il layout in uso non fa più perdere le ultime modifiche.

</details>

<details>
<summary>In precedenza, nella 1.84.0 — Disegni che si vedono all’opera e un Profilo più ordinato</summary>

- ✏️ Disegni: ognuno dei 29 strumenti si vede all’opera sul prezzo, in un elenco compatto: lo riconosci al volo.
- 🎛️ Riquadri del Profilo: una sola finestra per scegliere i tuoi tre, con i valori dal vivo e la ricerca dello strumento.
- 🔐 Account: pagine più chiare per email, password, sessioni attive ed eliminazione dell’account. Puoi vedere la password e le regole si accendono mentre scrivi.
- 🔔 Notifiche: un interruttore per ogni tipo, direttamente nella pagina, e un esempio di come arriva.
- 🛠️ Corretto: le icone dei disegni non erano centrate.

</details>

---

## 🚀 Funzioni

### 📋 Watchlist
- 79 strumenti: Forex, metalli, energia, indici, cripto e 7 azioni USA, divisi per categoria
- Cerca qualsiasi simbolo e aggiungilo con un tocco
- Prezzo live, variazione giornaliera in punti e percentuale, icone con bandiere e monete
- Mini player in basso con il simbolo selezionato e il suo grafichino
- **Più watchlist** (*Tutte le watchlist*: crea, rinomina, elimina) e **Segnali** colorati con le loro schede
- Tieni premuto un pair per Segnale e Rimuovi

### 📊 Grafico
- Grafico a tutto schermo con **aggiornamento live** e **conto alla rovescia** della candela
- **Timeframe:** minuti 1m · 3m · 5m · 15m · 30m · 45m — ore 1H · 2H · 3H · 4H — giorni 1D · 1W · 1M · 3M · 6M · 12M — più i tuoi **timeframe personalizzati** (es. 7m, 90m, 2D) e i **preferiti**
- **Tipi di grafico (18):** Candele · Candele vuote · Heikin Ashi · Barre · Colonne · Candele del volume · Massimo-minimo · Linea · Linea con punti · Linea a gradini · Area · Area HLC · Baseline · e basati sul prezzo: Renko · Line Break · Kagi · Point & Figure · Range (box ATR o fisso)
- **Aspetto del grafico:** candele, sfondo, griglia e legenda in un'unica pagina con anteprima dal vivo
- **Ruota dei simboli:** tocca il simbolo sotto il grafico per scorrere la watchlist, oppure tocca **Cerca** per aprire qualsiasi strumento senza aggiungerlo
- **Finestra dei timeframe:** tocca il timeframe per vederli tutti; tienilo premuto sul grafico per la ruota dei tuoi preferiti
- **Mirino** con etichette di prezzo e orario e **pulsante "+"** per creare alert al volo
- **Confronta** un secondo simbolo in percentuale
- **Multi-grafico:** due grafici uno sopra l'altro, ognuno con strumento, timeframe, indicatori e disegni suoi, mirino collegato e scambio con un tocco
- Pizzica per lo zoom, trascina per scorrere, condividi il grafico come **foto o breve video**

### 📈 Indicatori
- Schermata **Indicatori e metriche** con ricerca, **Preferiti** (tocca la stellina) e **I miei script**
- **Anteprima** di ogni indicatore e script prima di aggiungerlo: mini grafico dal vivo, spiegazione e «come si legge»; libreria divisa in categorie
- **75 Tecnici:** medie mobili (SMA, EMA, WMA, HMA, DEMA, TEMA, ALMA, McGinley…), bande e canali (Bollinger, Keltner, Donchian, Envelopes, Regressione lineare), trend (Supertrend, Ichimoku, Parabolic SAR, Alligator, Fractals, GMMA, Vortex), oscillatori (RSI, Stoch RSI, Stocastico, MACD, CCI, ADX, TSI, Fisher, KST, Connors RSI…), volume (OBV, CMF, Klinger, A/D, Volume Profile VPVR e SVP) e livelli (Pivot Points, ZigZag)
- **8 Fondamentali** (calcolati dai prezzi): massimo/minimo del giorno e della settimana precedente, apertura giornaliera, range medio giornaliero, variazione giornaliera %, volatilità storica, massimo/minimo a 52 settimane, massimo/minimo di sessione
- **Legenda compatta:** tocca un indicatore per **mostrarlo/nasconderlo**, aprire le **impostazioni** o **toglierlo**
- **Finestra impostazioni** con **Input**, **Stile** (visibilità, colore e spessore di ogni linea) e **Visibilità** (minuti / ore / giorni)
- **Menu •••:** ripristina le impostazioni o **salva come predefinito** per la prossima volta che lo aggiungi

### 🧩 Editor script
- Scrivi i tuoi indicatori in un linguaggio **compatibile con Pine Script™** (v5/v6)
- Editor di codice con numeri di riga, controllo errori e console
- Apri il codice di un tuo script direttamente dal grafico: tocca il nome e poi `</>`
- Supporta plot, forme, box, linee, etichette, tabelle, riempimenti, input, alert, timeframe superiori e sessioni
- Salva i tuoi script e aggiungili al grafico da **I miei script**
- **Minimappa** del codice a destra: tocca o trascina per muoverti negli script lunghi

### ✏️ Strumenti di disegno
Salvati in automatico per ogni simbolo.

| Gruppo | Strumenti |
|---|---|
| Trend | Trendline · Raggio · Linea estesa · Linea orizzontale · Raggio orizzontale · Linea verticale · Canale parallelo · Forchetta di Andrews |
| Fibonacci | Ritracciamento · Estensione |
| Previsione e misurazione | Posizione long · Posizione short (con target, stop e R:R) · VWAP ancorato · Volume Profile intervallo · Righello |
| Figure | Pennello · Freccia · Rettangolo · Percorso · Ellisse · Triangolo |
| Pattern | Testa e spalle · ABCD · XABCD · Elliott impulso · Elliott correzione |
| Annotazioni | Testo · Nota · Etichetta prezzo |

Seleziona un disegno per spostarlo, cambiargli colore da una **tavolozza completa con opacità**, **spessore e stile**, o eliminarlo. Il cestino elimina il disegno per sempre; il pulsante **Annulla** torna indietro fino a 30 modifiche sui disegni che restano. Anche «Elimina tutti i disegni» li cancella per sempre, dopo una conferma.

Il **Righello** misura da un punto all'altro differenza di prezzo e %, tick e pip, barre, tempo e volume, e sparisce al tocco successivo. Tieni premuto uno strumento per aggiungerlo ai **Preferiti**, in cima alla finestra dei disegni. In alto trovi la **ricerca** e le **categorie** (Tutti, Preferiti, Trend, Fibonacci, Misura, Figure, Pattern, Note).

I livelli di **Fibonacci** li decidi tu: accendili o spegnili, cambia valori e colori, aggiungine altri, mostra prezzi o percentuali, estendi a destra e salvali come predefiniti.

### 🔔 Alert
- Crea un alert sul prezzo dal **"+"** del mirino o dalla gestione **Alert**
- Linea dell'alert sul grafico: toccala per eliminarla
- Elenco attivi / non attivi, annulla ed elimina
- **Notifiche push anche ad app chiusa** (si disattivano da Profilo › Notifiche)
- **Notifiche delle sessioni di mercato:** apertura e chiusura di Sydney, Tokyo, Londra e New York, ognuna si può spegnere

### ⏪ Bar Replay
- Metti una **linea guida** sulla candela esatta che vuoi e parti da lì, oppure tocca la data e **scegli giorno e ora**: il grafico salta lì su qualsiasi timeframe
- Riproduci da 1x a 10x o avanza una candela alla volta: perfetto per il backtest

### 🧭 Hub del grafico
| Sezione | Cosa fa |
|---|---|
| **Layout** | Nuovo · Salva · Apri le tue configurazioni del grafico |
| **Grafico** | Tipologia di grafico · Aspetto del grafico · Dettagli simbolo · Schermo intero · Multi-grafico |
| **Analisi** | Confronta · Bar Replay · Alert · Tecnici · Editor script |
| **Tecnici** | Indicatore compra/vendi da oscillatori e medie mobili |
| **Condividi** | Foto o breve video animato (originale o verticale 9:16, 6 o 11 secondi) |

### 👤 Profilo e impostazioni
- **Account**: email, password, Face ID, sessioni attive ed eliminazione dell'account in una sola pagina
- **Piano**: visibile accanto al tuo username; Free, Advanced o Premium, con il confronto, il tuo utilizzo e la gestione dell'abbonamento
- Tema (scuro/chiaro), lingua e notifiche
- **Cruscotto personale:** tre riquadri a scelta (watchlist, alert, ADR, variazione, sessioni, chiusure…) e il pannello delle sessioni di mercato
- **Musica di sottofondo** facoltativa, creata dall'app
- Accesso con **Face ID** tramite passkey
- **Informazioni su NexusCharts**: versione, aggiornamenti e note legali
- **Sessioni attive**: i dispositivi collegati al tuo account, con la possibilità di disconnetterli
- Modulo per segnalare un problema o proporre un'idea, con foto e video
- **Lascia una recensione** su Trustpilot
- Social: canale Telegram, Instagram, TikTok, YouTube e X, che si aprono direttamente nelle loro app
- Ripristino sicuro, esci (aggiornamenti e note legali in Informazioni su NexusCharts)

---

## 📲 Installazione

> 🌐 L'indirizzo dell'app è **[nexuscharts.app](https://nexuscharts.app)**.

> NexusCharts si installa dal browser: niente App Store o Play Store.

### 🍎 iPhone (Safari)
1. Apri il link di NexusCharts con **Safari**.
2. Tocca **Condividi** (il quadrato con la freccia). Su iOS 26 tocca prima i **tre puntini ⋯**, poi **Condividi**.
3. Tocca **Aggiungi alla schermata Home** (se non lo vedi, tocca **Mostra altro**).
4. Lascia attivo **Apri come web app**, controlla che il nome sia **NexusCharts** e tocca **Aggiungi**.
5. Apri **NexusCharts** dalla schermata Home.

### 🤖 Android (Chrome)
1. Apri il link di NexusCharts con **Chrome**.
2. Tocca i **tre puntini ⋮** in alto a destra.
3. Tocca **Installa app** (oppure **Aggiungi a schermata Home**) e conferma.

### 💻 Computer (Chrome / Edge)
1. Apri il link di NexusCharts.
2. Clicca l'**icona di installazione** nella barra degli indirizzi, oppure usala in una normale scheda.

> 💡 La stessa guida è dentro l'app: tocca **Installa** in alto a destra nella schermata di accesso (compare solo quando l'app è aperta dal browser).

---

## 🔑 Come ottenere l'accesso

1. Apri **[nexuscharts.app](https://nexuscharts.app)** e tocca **Crea un account**.
2. Scegli username, email e password, e conferma di avere almeno 18 anni e di aver letto l'Informativa Privacy.
3. Inserisci il codice di 6 cifre che arriva per email e sei dentro.

Da quel momento l'app ti fa entrare da sola. Se cambi telefono basta accedere con username o email e password: ritrovi watchlist, disegni, indicatori, script, layout e alert.

> 💬 Serve aiuto? Scrivi a **support@nexuscharts.app**.

---

## ✅ Compatibilità

| Dispositivo | Browser | Stato |
|---|---|---|
| iPhone (iOS 16.4 o successivo) | Safari | ✅ Consigliato |
| iPhone | Chrome / Edge | ✅ Funziona (installa da Condividi) |
| Android 10 o successivo | Chrome | ✅ Supportato |
| Android | Samsung Internet / Edge | ✅ Funziona |
| iPad | Safari | ⚠️ Funziona, pensata per telefoni |
| Computer | Chrome / Edge / Safari | ⚠️ Funziona, versione completa per computer in arrivo |

**Requisiti:** una connessione a internet. Su iPhone le notifiche push richiedono l'app installata sulla schermata Home.

---

## 🔒 Privacy e sicurezza

- 👤 Per l'account servono solo **username, email e password**. La password non la vediamo mai: sul server c'è solo una sua impronta cifrata.
- 📜 Tutti i dettagli sono nell'**[Informativa Privacy](https://nexuscharts.app/privacy.html)**.
- ☁️ Con l'account watchlist, disegni, layout, indicatori, script, alert e impostazioni sono salvati **nel tuo account** e li ritrovi su ogni dispositivo; quando esci spariscono dal dispositivo. Lingua, tema e notifiche restano sul dispositivo.
- 🙂 **Face ID** usa una passkey: il tuo volto non lascia mai il telefono, al server arriva solo una firma.
- 🖥️ Per ogni accesso salviamo tipo di dispositivo, app o browser, sistema e **città approssimativa** (dalla connessione, niente GPS): li vedi in **Sessioni attive** e puoi disconnettere gli altri dispositivi.
- 📡 Il server dati conserva solo i prezzi di mercato: nessun indirizzo IP e nessun dato personale.
- 🔔 Se attivi le notifiche, i tuoi alert attivi vengono tenuti sul server solo per avvisarti; elimini l'alert e sparisce.
- 🔐 In questo repository non ci sono password né chiavi private.
- 🛡️ **Protezione contro chi prova a indovinare i codici**: dopo troppi codici sbagliati dalla stessa rete, l'accesso si mette in pausa per un po' e l'app mostra un messaggio chiaro. I codici validi e i dispositivi collegati non vengono toccati.
- 🧹 **Ripristina l'app** cancella tutto quello che è salvato sul dispositivo.

---

## 🏗️ Come è fatta

- 🖥️ **L'app** (quello che vedi sullo schermo) sta in questo repository ed è pubblicata come web app.
- ⚙️ **Il motore** gira su Cloudflare: un **server degli account** (registrazione, accesso, email e i dati del tuo account), un **server dati** che manda i prezzi in diretta e conserva lo storico delle candele, e un server per gli alert. Sono gestiti a parte e non fanno parte di questo repository.
- 🔐 Chiavi e password stanno solo nelle impostazioni cifrate del motore, mai nel codice.

---

## 🔢 Numeri di versione

Le versioni hanno tre numeri, **MAGGIORE.MINORE.CORREZIONE** (per esempio 1.89.0):

- **Primo numero**: cambiamenti grandi.
- **Numero centrale**: nuove funzioni.
- **Ultimo numero**: correzioni e miglioramenti.

---

## ❓ Domande frequenti

<details>
<summary><b>Devo pagare o abbonarmi?</b></summary>
No. NexusCharts ha un piano **Free**: basta creare un account gratuito con username, email e password. Se vuoi di più (indicatori, grafici, storico e alert) puoi abbonarti ad **Advanced** o **Premium** da Profilo › Account › Piano e annullare quando vuoi.
</details>

<details>
<summary><b>Mi serve un conto con un broker?</b></summary>
No. Entri con il tuo account NexusCharts, senza registrarti da nessun broker.
</details>

<details>
<summary><b>Posso fare trading dall'app?</b></summary>
No. NexusCharts serve solo per grafici e analisi: non apre mai ordini.
</details>

<details>
<summary><b>Posso usare i miei indicatori Pine Script™?</b></summary>
Sì. Incolla lo script nell'Editor script, salvalo e aggiungilo da I miei script. La maggior parte delle funzioni v5/v6 è supportata; se qualcosa non lo è, la console ti dice la riga.
</details>

<details>
<summary><b>Gli alert funzionano ad app chiusa?</b></summary>
Sì, con le notifiche push attive. Su iPhone l'app deve essere installata sulla schermata Home.
</details>

<details>
<summary><b>Devo aggiornare l'app?</b></summary>
No. Si aggiorna da sola ogni volta che la apri.
</details>

<details>
<summary><b>Disegni e indicatori si sincronizzano tra dispositivi?</b></summary>
Sì, con l'account NexusCharts: watchlist, disegni, indicatori, script, layout e alert sono salvati nel tuo account e li ritrovi su ogni dispositivo da cui entri.
</details>

---

## 🗺️ Prossimamente

| Stato | Funzione |
|---|---|
| ✅ | Watchlist, grafico live, timeframe, tipi di grafico, colori personalizzati |
| ✅ | Strumenti di disegno, Bar Replay, Hub del grafico, layout |
| ✅ | 83 indicatori integrati, preferiti, impostazioni indicatore |
| ✅ | Motore compatibile con Pine Script™ ed editor script |
| ✅ | Alert sul prezzo con notifiche push |
| ✅ | 5 lingue (tedesco dalla 0.44.0), tema scuro e chiaro |
| ✅ | Design 3.0: schermate di benvenuto, animazione del logo, menu lingue a orbita |
| ✅ | Accesso Design 3.0: logo a orbite, codice in 8 caselle, bandiere rotonde |
| ✅ | Design 3.0 dentro l'app, più watchlist, Segnali, spessore/stile dei disegni e Annulla |
| ✅ | Server dati nostro: prezzi in diretta, 79 strumenti, nomi in 5 lingue |
| ✅ | Account NexusCharts, nuovo indirizzo nexuscharts.app, Informativa Privacy |
| ✅ | Azioni: Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta, Tesla, con gli orari di Borsa |
| ✅ | Anni di storico delle candele (dal 2011–2012) per oro, argento, petrolio, indici ed EURUSD |
| ✅ | Cruscotto personale, sessioni di mercato e notifiche delle sessioni |
| ✅ | 18 tipi di grafico (anche Renko, Line Break, Kagi, Point & Figure, Range), Aspetto del grafico, timeframe preferiti e personalizzati, schermo intero |
| ✅ | Condivisione come foto o video, notifiche nella tua lingua |
| ✅ | Righello, disegni preferiti, ricerca e categorie dei disegni |
| ✅ | Motore grafico tutto nostro: NexusCharts Engine |
| ✅ | Multi-grafico sul telefono: 2 grafici con mirino collegato |
| ✅ | Indicatori e disegni anche nel secondo grafico |
| ✅ | Anteprima e spiegazione di ogni indicatore |
| ✅ | Dati dell'account su ogni dispositivo |
| ✅ | Sessioni attive: vedi e disconnetti i dispositivi del tuo account |
| ✅ | Piani: Free, Advanced e Premium |
| 🔜 | 3 e 4 grafici su computer e iPad |
| 🔜 | Anni di storico per le altre coppie Forex |
| 🔜 | Versione completa per computer |

---

## 🙏 Riconoscimenti

- Grafici disegnati da NexusCharts Engine, il motore grafico scritto per NexusCharts.
- Parte dello storico dei prezzi (dal 2011) viene da Dukascopy Bank SA.
- Dati di mercato forniti dai server NexusCharts. I prezzi servono per l'analisi e possono essere diversi da quelli del tuo broker.
- Icone cripto da [cryptocurrency-icons](https://github.com/spothq/cryptocurrency-icons) (CC0 1.0).
- Loghi delle azioni: Apple, NVIDIA, Google, Meta e Tesla da [Simple Icons](https://simpleicons.org) (CC0 1.0); Microsoft e Amazon da [Wikimedia Commons](https://commons.wikimedia.org) (pubblico dominio). I loghi sono marchi dei rispettivi proprietari e servono solo a riconoscere il titolo; NexusCharts non è legata a queste aziende.
- Pine Script è un marchio di TradingView, Inc. NexusCharts non è affiliata a TradingView.

---

## ⚠️ Avvertenza

NexusCharts è uno strumento di analisi. Niente nell'app è un consiglio finanziario. Il trading comporta rischi: fai sempre le tue valutazioni.

<div align="center">

**© 2026 NexusCharts — Tutti i diritti riservati.**

</div>
