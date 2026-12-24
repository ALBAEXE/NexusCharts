<div align="center">

<img src="logo-icon.png" alt="NexusCharts" width="120">

# NexusCharts

**Echtzeit-Charts, Indikatoren, Skripte und Alarme — immer in deiner Tasche.**
Eine schnelle, elegante Chart-App für iPhone, Android und Computer, mit tiefschwarzem Design im Stil von Umlaufbahnen.

[English](README.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch**

[![Version](https://img.shields.io/badge/version-v1.89.0-d9a441?style=for-the-badge)](../../releases)
![Plattform](https://img.shields.io/badge/iPhone%20%7C%20Android%20%7C%20Computer-web%20app-2962ff?style=for-the-badge)
![Sprachen](https://img.shields.io/badge/sprachen-IT%20%7C%20EN%20%7C%20ES%20%7C%20FR%20%7C%20DE-22ab94?style=for-the-badge)
![Preis](https://img.shields.io/badge/installation-kostenlos-111111?style=for-the-badge)

</div>

<div align="center">
<table>
  <tr>
    <td align="center" width="25%"><img src="screenshots/de/01-welcome.png" width="190" alt="Willkommen"><br><sub>1. Willkommen</sub></td>
    <td align="center" width="25%"><img src="screenshots/de/02-sign-in.png" width="190" alt="Anmeldung"><br><sub>2. Anmeldung</sub></td>
    <td align="center" width="25%"><img src="screenshots/de/03-watchlist.png" width="190" alt="Watchlist"><br><sub>3. Watchlist</sub></td>
    <td align="center" width="25%"><img src="screenshots/de/04-signals.png" width="190" alt="Signale"><br><sub>4. Signale</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="screenshots/de/05-chart-drawings.png" width="190" alt="Chart & Zeichnungen"><br><sub>5. Chart & Zeichnungen</sub></td>
    <td align="center" width="25%"><img src="screenshots/de/06-indicators.png" width="190" alt="Indikatoren"><br><sub>6. Indikatoren</sub></td>
    <td align="center" width="25%"><img src="screenshots/de/07-script-editor.png" width="190" alt="Skript-Editor"><br><sub>7. Skript-Editor</sub></td>
    <td align="center" width="25%"><img src="screenshots/de/08-bar-replay.png" width="190" alt="Bar Replay"><br><sub>8. Bar Replay</sub></td>
  </tr>
</table>
</div>

---

## 📖 Inhalt

- [Was ist NexusCharts](#-was-ist-nexuscharts)
- [Funktionen](#-funktionen)
- [Installation](#-installation)
- [So bekommst du Zugang](#-so-bekommst-du-zugang)
- [Kompatibilität](#-kompatibilität)
- [Datenschutz & Sicherheit](#-datenschutz--sicherheit)
- [Wie es gebaut ist](#%EF%B8%8F-wie-es-gebaut-ist)
- [Versionen](#-versionen)
- [FAQ](#-faq)
- [Roadmap](#-roadmap)
- [Danksagungen](#-danksagungen)

---

## ✨ Was ist NexusCharts

NexusCharts ist eine **Web-App**, die du auf deinem Home-Bildschirm installierst und die wie eine echte App funktioniert: Vollbild, mit eigenem Symbol, ohne App Store.
Sie ist für Trader gemacht, die **saubere Charts, Live-Preise, Indikatoren und Zeichenwerkzeuge** auf dem Telefon wollen. Der Free-Plan ist für immer kostenlos, ohne Werbung.

| | |
|---|---|
| ⚡ **Live-Preise** | Preise kommen live von unserem eigenen Datenserver, oft mehrmals pro Sekunde |
| 📈 **83 Indikatoren + deine Skripte** | Integrierte Bibliothek und eine mit Pine Script™ kompatible Engine |
| 🔔 **Echte Alarme** | Push-Benachrichtigungen, auch wenn die App geschlossen ist |
| 📱 **Wie eine native App** | Vollbild, haptisches Feedback, flüssige Animationen, keine Browserleisten |
| 🔄 **Immer aktuell** | Bei jedem Öffnen bekommst du automatisch die neueste Version |
| 🌍 **5 Sprachen · 2 Designs** | Italienisch, Englisch, Spanisch, Französisch, Deutsch · Dunkel und Hell |

> 📝 Was in jeder Version neu ist: siehe die Seite [Releases](../../releases).

### 🆕 Neu in 1.89.0 — Leisten aus Glas und Zurück mit einem Wisch

- 🫧 Transparenz: Wähle deckende, matte oder echte Glasleisten und -flächen in den Einstellungen. Bei Glas krümmt und verwischt sich die Seite, wenn sie unter der Leiste durchgleitet.
- 👉 Wische nach rechts, um zurückzugehen, im Profil und im Chart-Hub: Die vorige Seite erscheint unter deinem Finger, und du kannst es dir auf halbem Weg anders überlegen.
- 📌 Beim Zurückgehen landest du genau dort, wo du warst.
- ⭕ Mini-Chart: Der drehende Ring ist jetzt ganz zu sehen.
- 🛠️ Behoben: Bei einem kleineren Plan gelten pausierte Alarme nicht mehr als ausgelöst und werden nicht mit den inaktiven gelöscht; pausierte Watchlists, Indikatoren und Skripte sind klar markiert.

### Vorher in 1.88.0 — Ein wacherer Editor und ein einzelner Chart mit einer Geste

- ⌨️ Skript-Editor: Der Code wird beim Schreiben geprüft. Die fehlerhafte Zeile leuchtet auf, der Grund steht daneben, und das Terminal-Symbol zeigt, wie viele Fehler noch offen sind.
- ▶️ „Zum Chart“ ist unten immer griffbereit und wird zu „Aktualisieren“, wenn das Skript schon im Chart ist.
- ↕️ Zwei Charts: Zieh den Griff in der Mitte, um nur einen zu behalten, oder tippe ihn an und wähle, welcher bleibt.
- 🌍 Skriptfehler werden in deiner Sprache erklärt.
- 🛠️ Behoben: Charts, die beim Ändern der Größe verschwanden, alte study()-Skripte, die als falsch galten, eigene Methoden auf eingebauten Werten und doppelt angezeigte Fehler.

### Vorher in 1.87.0 — Ein klarerer Einstieg

- 🚪 Neue Seiten für Anmeldung, Registrierung und Freundescode: Jeder Weg hat seine Farbe, du siehst sofort, wo du tippen musst.
- ✉️ Der E-Mail-Code lässt sich auch mit Text und Leerzeichen einfügen und wartet auf dich, wenn du die App zum Lesen verlässt.
- 🔎 Tippfehler in der E-Mail-Adresse werden vor dem Senden des Codes erkannt, und gleiche Passwörter bekommen einen grünen Haken.
- 📄 Nutzungsbedingungen und Datenschutzerklärung sind überall erreichbar, wo du eintrittst.
- 🛠️ Behoben: Fehlermeldungen, die nach der Korrektur stehen blieben, abgeschnittene Texte auf kleinen Handys und die Seite im Querformat.

<details>
<summary>Vorher in 1.86.0 — Ein endloses Rad und Indikatoren im Orbit</summary>

- 🎡 Rad für Symbole und Zeiteinheiten: Es dreht sich endlos unter dem Finger, die Leiste dreht mit und der Chart wechselt, sobald du kurz anhältst.
- 🪐 Indikatoren: Jeder aktive Indikator umkreist dein Instrument in seiner Farbe. Bei zwei Charts hat jeder sein eigenes System.
- 🗂️ Indikatoren nach Familien, mit echten Beispielen auf Live-Kursen und einer Vorschau in den Einstellungen.
- ✨ Ein einheitlicher Stil in der ganzen App, bis in die kleinsten Fenster.
- 🛠️ Behoben: Menüs, die beim Wechsel des Tabs offen blieben, der vorzeitige Handelsschluss des deutschen und europäischen Index vor den Feiertagen zum Jahresende und mehrere kleine Ausrichtungsfehler.

</details>

<details>
<summary>Vorher in 1.85.0 — Layouts mit Miniaturen und ein fertiger Chart-Hub</summary>

- 🗂️ Layouts: eine einzige Seite zum Speichern, Öffnen und Umbenennen, mit einer Miniatur jedes Charts.
- 🔔 Alarme: Zieh die Linie im Chart oder nutze die schnellen Prozentwerte; du siehst immer den Abstand zum Preis.
- ⚖️ Vergleichen: alle Instrumente nach Kategorie, mit beiden Linien in Prozent.
- 🔎 Symboldetails und technische Analyse: kürzere Seiten, der Chart des gewählten Zeitraums und ein Punkt mit dem Urteil bei den wichtigsten Zeiteinheiten.
- 🛠️ Behoben: Ein Tipp auf das aktive Layout verwirft nicht mehr die letzten Änderungen.

</details>

<details>
<summary>Vorher in 1.84.0 — Zeichnungen, die du im Einsatz siehst, und ein klareres Profil</summary>

- ✏️ Zeichnungen: Jedes der 29 Werkzeuge siehst du im Einsatz am Preis, in einer kompakten Liste: Du erkennst es sofort.
- 🎛️ Kacheln im Profil: ein einziges Fenster, um deine drei auszuwählen, mit Live-Werten und Instrumentensuche.
- 🔐 Konto: klarere Seiten für E-Mail, Passwort, aktive Sitzungen und das Löschen des Kontos. Du kannst das Passwort anzeigen, und die Regeln leuchten beim Tippen auf.
- 🔔 Benachrichtigungen: ein Schalter für jede Art, direkt auf der Seite, und ein Beispiel, wie sie ankommt.
- 🛠️ Behoben: Die Symbole der Zeichnungen waren nicht zentriert.

</details>

---

## 🚀 Funktionen

### 📋 Watchlist
- 79 Instrumente: Forex, Metalle, Energie, Indizes, Krypto und 7 US-Aktien, nach Kategorien gruppiert
- Suche jedes Symbol und füge es mit einem Tipp hinzu
- Live-Preis, Tagesveränderung in Punkten und Prozent, Flaggen- und Münzsymbole
- Mini-Player unten mit dem ausgewählten Symbol und seinem Verlauf
- **Mehrere Watchlists** (*Alle Watchlists*: erstellen, umbenennen, löschen) und farbige **Signale** mit eigenen Tabs
- Paar gedrückt halten für Signal und Entfernen

### 📊 Chart
- Vollbild-Chart mit **Live-Aktualisierung** und **Countdown** der Kerze
- **Zeiteinheiten:** Minuten 1m · 3m · 5m · 15m · 30m · 45m — Stunden 1H · 2H · 3H · 4H — Tage 1D · 1W · 1M · 3M · 6M · 12M — dazu deine **eigenen Zeiteinheiten** (z. B. 7m, 90m, 2D) und **Favoriten**
- **Chart-Typen (18):** Kerzen · Hohle Kerzen · Heikin Ashi · Balken · Säulen · Volumenkerzen · Hoch-Tief · Linie · Linie mit Punkten · Stufenlinie · Fläche · HLC-Fläche · Basislinie · und preisbasiert: Renko · Line Break · Kagi · Point & Figure · Range (ATR- oder feste Box)
- **Chart-Darstellung:** Kerzen, Hintergrund, Raster und Legende auf einer Seite mit Live-Vorschau
- **Symbolrad:** tippe auf das Symbol unter dem Chart, um durch deine Watchlist zu scrollen, oder tippe auf **Suchen**, um jedes Instrument zu öffnen, ohne es hinzuzufügen
- **Zeiteinheiten-Fenster:** tippe auf die Zeiteinheit für alle; halte sie im Chart gedrückt für das Rad deiner Favoriten
- **Fadenkreuz** mit Preis- und Zeitangabe und einer **„+“-Taste** für schnelle Alarme
- **Vergleiche** ein zweites Symbol in Prozent
- **Multi-Chart:** zwei Charts übereinander, jeder mit eigenem Symbol, eigener Zeiteinheit, eigenen Indikatoren und Zeichnungen, verbundenem Fadenkreuz und Tausch mit einem Tippen
- Mit zwei Fingern zoomen, ziehen zum Scrollen, den Chart als **Foto oder kurzes Video** teilen

### 📈 Indikatoren
- Bildschirm **Indikatoren & Kennzahlen** mit Suche, **Favoriten** (tippe auf den Stern) und **Meine Skripte**
- **Vorschau** jedes Indikators und Skripts vor dem Hinzufügen: Live-Minichart, Erklärung und „so liest man es“; Bibliothek in Kategorien
- **75 technische:** gleitende Durchschnitte (SMA, EMA, WMA, HMA, DEMA, TEMA, ALMA, McGinley…), Bänder und Kanäle (Bollinger, Keltner, Donchian, Envelopes, lineare Regression), Trend (Supertrend, Ichimoku, Parabolic SAR, Alligator, Fractals, GMMA, Vortex), Oszillatoren (RSI, Stoch RSI, Stochastik, MACD, CCI, ADX, TSI, Fisher, KST, Connors RSI…), Volumen (OBV, CMF, Klinger, A/D, Volume Profile VPVR und SVP) und Niveaus (Pivot Points, ZigZag)
- **8 fundamentale** (aus den Preisen berechnet): Hoch/Tief des Vortags, Hoch/Tief der Vorwoche, Tageseröffnung, durchschnittliche Tagesspanne, Tagesveränderung %, historische Volatilität, 52-Wochen-Hoch/Tief, Hoch/Tief der Session
- **Kompakte Legende:** tippe auf einen Indikator, um ihn **ein- oder auszublenden**, seine **Einstellungen** zu öffnen oder ihn zu **entfernen**
- **Einstellungsfenster** mit **Eingaben**, **Stil** (Sichtbarkeit, Farbe und Stärke jeder Linie) und **Sichtbarkeit** (Minuten / Stunden / Tage)
- **Menü •••:** Einstellungen zurücksetzen oder **als Standard speichern** für das nächste Hinzufügen

### 🧩 Skript-Editor
- Schreibe eigene Indikatoren in einer mit **Pine Script™ kompatiblen** Sprache (v5/v6)
- Code-Editor mit Zeilennummern, Fehlerprüfung und Konsole
- Öffne den Code eines deiner Skripte direkt im Chart: Tippe auf den Namen und dann auf `</>`
- Unterstützt Plots, Formen, Boxen, Linien, Beschriftungen, Tabellen, Füllungen, Eingaben, Alarme, höhere Zeiteinheiten und Sessions
- Speichere deine Skripte und füge sie über **Meine Skripte** zum Chart hinzu
- **Minimap** des Codes rechts: tippen oder ziehen, um durch lange Skripte zu springen
- Der Code der Skripte bleibt wie bei Pine Script™ immer auf Englisch; Menüs und Meldungen des Editors sind auf Deutsch

### ✏️ Zeichenwerkzeuge
Werden für jedes Symbol automatisch gespeichert.

| Gruppe | Werkzeuge |
|---|---|
| Trend | Trendlinie · Strahl · Verlängerte Linie · Horizontale Linie · Horizontaler Strahl · Vertikale Linie · Paralleler Kanal · Andrews-Pitchfork |
| Fibonacci | Retracement · Extension |
| Prognose & Messung | Long-Position · Short-Position (mit Ziel, Stop und R:R) · Verankerter VWAP · Volumenprofil im Bereich · Lineal |
| Formen | Pinsel · Pfeil · Rechteck · Pfad · Ellipse · Dreieck |
| Muster | Kopf-Schulter · ABCD · XABCD · Elliott-Impuls · Elliott-Korrektur |
| Anmerkungen | Text · Notiz · Preisschild |

Wähle eine Zeichnung aus, um sie zu verschieben, ihre Farbe aus einer **vollen Farbpalette mit Deckkraft**, **Linienstärke und Stil** zu ändern oder sie zu löschen. Der Papierkorb löscht die Zeichnung endgültig; die Taste **Rückgängig** nimmt bis zu 30 Änderungen an den verbleibenden Zeichnungen zurück. Auch „Alle Zeichnungen löschen“ entfernt sie nach einer Bestätigung endgültig.

Das **Lineal** misst zwischen zwei Punkten Preisänderung und %, Ticks und Pips, Balken, Zeit und Volumen und verschwindet beim nächsten Tippen. Halte ein Werkzeug gedrückt, um es zu den **Favoriten** oben im Zeichenfenster hinzuzufügen. Oben findest du außerdem die **Suche** und die **Kategorien** (Alle, Favoriten, Trend, Fibonacci, Messen, Formen, Muster, Notizen).

Die **Fibonacci**-Level bestimmst du: ein- oder ausschalten, Werte und Farben ändern, weitere hinzufügen, Preise oder Prozente anzeigen, nach rechts verlängern und als Standard speichern.

### 🔔 Alarme
- Erstelle einen Preisalarm über das **„+“** am Fadenkreuz oder in der Alarmverwaltung
- Alarmlinie auf dem Chart: tippe darauf, um sie zu löschen
- Liste aktiver und inaktiver Alarme, abbrechen und löschen
- **Push-Benachrichtigungen auch bei geschlossener App** (abschaltbar unter Profil › Benachrichtigungen)
- **Mitteilungen zu den Marktsitzungen:** Eröffnung und Schluss von Sydney, Tokio, London und New York, jede einzeln abschaltbar

### ⏪ Bar Replay
- Setze eine **Hilfslinie** genau auf die gewünschte Kerze und starte dort, oder tippe auf das Datum und **wähle Tag und Uhrzeit**: der Chart springt dorthin, in jedem Zeitrahmen
- Abspielen mit 1x–10x oder Kerze für Kerze — ideal für Backtests

### 🧭 Chart-Hub
| Bereich | Was er macht |
|---|---|
| **Layouts** | Neu · Speichern · Öffnen deiner gespeicherten Chart-Einstellungen |
| **Chart** | Chart-Typ · Chart-Darstellung · Symboldetails · Vollbild · Multi-Chart |
| **Analyse** | Vergleichen · Bar Replay · Alarme · Technische Analyse · Skript-Editor |
| **Technische Analyse** | Kauf-/Verkaufsanzeige aus Oszillatoren und gleitenden Durchschnitten |
| **Teilen** | Foto oder kurzes animiertes Video (Original oder Hochformat 9:16, 6 oder 11 Sekunden) |

### 👤 Profil & Einstellungen
- **Konto**: E-Mail, Passwort, Face ID, aktive Sitzungen und Kontolöschung auf einer Seite
- **Plan**: neben deinem Benutzernamen sichtbar; Free, Advanced oder Premium, mit Vergleich, deiner Nutzung und Abo-Verwaltung
- Design (dunkel/hell), Sprache und Benachrichtigungen
- **Persönliches Dashboard:** drei frei wählbare Kacheln (Watchlist, Alarme, ADR, Veränderung, Sitzungen, Schlusskurse…) und das Panel der Marktsitzungen
- Optionale **Hintergrundmusik**, live von der App erzeugt
- Anmeldung mit **Face ID** per Passkey
- **Über NexusCharts**: Version, Updates und rechtliche Hinweise
- **Aktive Sitzungen**: die mit deinem Konto angemeldeten Geräte, mit der Möglichkeit, sie abzumelden
- Formular, um ein Problem zu melden oder eine Idee vorzuschlagen, mit Fotos und Video
- **Bewertung schreiben** auf Trustpilot
- Soziale Netzwerke: Telegram-Kanal, Instagram, TikTok, YouTube und X, die sich direkt in ihren Apps öffnen
- Sicheres Zurücksetzen, Abmelden (Updates und Rechtliches unter Über NexusCharts)

---

## 📲 Installation

> 🌐 Die App ist unter **[nexuscharts.app](https://nexuscharts.app)**.

> NexusCharts wird über den Browser installiert — ohne App Store oder Play Store.

### 🍎 iPhone (Safari)
1. Öffne den NexusCharts-Link in **Safari**.
2. Tippe auf **Teilen** (das Quadrat mit dem Pfeil). Unter iOS 26 tippe zuerst auf die **drei Punkte ⋯**, dann auf **Teilen**.
3. Tippe auf **Zum Home-Bildschirm** (wenn du es nicht siehst, tippe auf **Mehr anzeigen**).
4. Lass **Als Web-App öffnen** aktiviert, prüfe, dass der Name **NexusCharts** ist, und tippe auf **Hinzufügen**.
5. Öffne **NexusCharts** vom Home-Bildschirm.

### 🤖 Android (Chrome)
1. Öffne den NexusCharts-Link in **Chrome**.
2. Tippe oben rechts auf die **drei Punkte ⋮**.
3. Tippe auf **App installieren** (oder **Zum Startbildschirm hinzufügen**) und bestätige.

### 💻 Computer (Chrome / Edge)
1. Öffne den NexusCharts-Link.
2. Klicke auf das **Installationssymbol** in der Adressleiste oder nutze die App in einem normalen Tab.

> 💡 Dieselbe Anleitung gibt es in der App: tippe oben rechts auf dem Anmeldebildschirm auf die Taste **Installieren** (sie erscheint nur, wenn die App im Browser geöffnet ist).

---

## 🔑 So bekommst du Zugang

1. Öffne **[nexuscharts.app](https://nexuscharts.app)** und tippe auf **Konto erstellen**.
2. Wähle Benutzername, E-Mail und Passwort und bestätige, dass du mindestens 18 Jahre alt bist und die Datenschutzerklärung gelesen hast.
3. Gib den 6-stelligen Code aus der E-Mail ein, und du bist drin.

Danach meldet dich die App von selbst an. Auf einem neuen Handy meldest du dich einfach mit Benutzername oder E-Mail und Passwort an: Watchlist, Zeichnungen, Indikatoren, Skripte, Layouts und Alarme sind alle wieder da.

> 💬 Brauchst du Hilfe? Schreib an **support@nexuscharts.app**.

---

## ✅ Kompatibilität

| Gerät | Browser | Status |
|---|---|---|
| iPhone (iOS 16.4 oder neuer) | Safari | ✅ Empfohlen |
| iPhone | Chrome / Edge | ✅ Funktioniert (Installation über Teilen) |
| Android 10 oder neuer | Chrome | ✅ Unterstützt |
| Android | Samsung Internet / Edge | ✅ Funktioniert |
| iPad | Safari | ⚠️ Funktioniert, gemacht für Telefone |
| Computer | Chrome / Edge / Safari | ⚠️ Funktioniert, volle Computer-Version kommt |

**Voraussetzungen:** eine Internetverbindung. Push-Benachrichtigungen auf dem iPhone brauchen die App auf dem Home-Bildschirm.

---

## 🔒 Datenschutz & Sicherheit

- 👤 Für ein Konto braucht es nur **Benutzername, E-Mail und Passwort**. Dein Passwort sehen wir nie: Auf dem Server liegt nur ein verschlüsselter Fingerabdruck davon.
- 📜 Alle Details stehen in der **[Datenschutzerklärung](https://nexuscharts.app/privacy.html)**.
- ☁️ Mit einem Konto werden Watchlist, Zeichnungen, Layouts, Indikatoren, Skripte, Alarme und Einstellungen **in deinem Konto** gespeichert und du findest sie auf jedem Gerät; beim Abmelden werden sie vom Gerät entfernt. Sprache, Design und Benachrichtigungen bleiben auf dem Gerät.
- 🙂 **Face ID** nutzt einen Passkey: Dein Gesicht verlässt nie das Telefon, der Server erhält nur eine Signatur.
- 🖥️ Für jede Anmeldung speichern wir Gerätetyp, App oder Browser, System und **ungefähre Stadt** (aus der Verbindung, kein GPS): du siehst sie unter **Aktive Sitzungen** und kannst deine anderen Geräte abmelden.
- 📡 Der Datenserver speichert nur Marktpreise: keine IP-Adressen und keine persönlichen Daten.
- 🔔 Wenn du Benachrichtigungen aktivierst, bleiben deine aktiven Preisalarme nur auf dem Server, um dich zu benachrichtigen; löschst du einen Alarm, ist er weg.
- 🔐 In diesem Repository sind keine Passwörter oder privaten Schlüssel gespeichert.
- 🛡️ **Schutz gegen das Erraten von Codes**: nach zu vielen falschen Codes aus demselben Netz pausiert die Anmeldung eine Weile und die App zeigt eine klare Meldung. Gültige Codes und verbundene Geräte sind nie betroffen.
- 🧹 **App zurücksetzen** löscht alles, was auf dem Gerät gespeichert ist.

---

## 🏗️ Wie es gebaut ist

- 🖥️ **Die App** (was du auf dem Bildschirm siehst) liegt in diesem Repository und wird als Web-App veröffentlicht.
- ⚙️ **Die Engine** läuft auf Cloudflare: ein **Kontoserver** (Registrierung, Anmeldung, E-Mails und die Daten deines Kontos), ein **Datenserver**, der die Live-Preise liefert und den Kerzenverlauf speichert, und ein Server für Alarme. Sie werden getrennt verwaltet und sind nicht Teil dieses Repositorys.
- 🔐 Schlüssel und Passwörter liegen nur in den verschlüsselten Einstellungen der Engine, nie im Code.

---

## 🔢 Versionen

Versionen haben drei Zahlen, **MAJOR.MINOR.PATCH** (zum Beispiel 1.89.0):

- **Erste Zahl**: große Änderungen.
- **Mittlere Zahl**: neue Funktionen.
- **Letzte Zahl**: Korrekturen und Verbesserungen.

---

## ❓ FAQ

<details>
<summary><b>Muss ich bezahlen oder ein Abo abschließen?</b></summary>
Nein. NexusCharts hat einen **Free**-Plan: Erstelle einfach ein kostenloses Konto mit Benutzername, E-Mail und Passwort. Wenn du mehr willst (Indikatoren, Charts, Historie und Alarme), kannst du unter Profil › Konto › Plan **Advanced** oder **Premium** abonnieren und jederzeit kündigen.
</details>

<details>
<summary><b>Brauche ich ein Broker-Konto?</b></summary>
Nein. Du meldest dich mit deinem NexusCharts-Konto an, ohne Registrierung bei einem Broker.
</details>

<details>
<summary><b>Kann ich in der App handeln?</b></summary>
Nein. NexusCharts dient nur für Charts und Analyse — es platziert nie Orders.
</details>

<details>
<summary><b>Kann ich meine eigenen Pine Script™-Indikatoren nutzen?</b></summary>
Ja. Füge dein Skript im Skript-Editor ein, speichere es und füge es über Meine Skripte hinzu. Die meisten Funktionen von v5/v6 werden unterstützt; wenn etwas nicht geht, zeigt dir die Konsole die Zeile.
</details>

<details>
<summary><b>Funktionieren Preisalarme bei geschlossener App?</b></summary>
Ja, mit aktiven Push-Benachrichtigungen. Auf dem iPhone muss die App auf dem Home-Bildschirm installiert sein.
</details>

<details>
<summary><b>Muss ich die App aktualisieren?</b></summary>
Nein. Sie aktualisiert sich bei jedem Öffnen selbst.
</details>

<details>
<summary><b>Werden Zeichnungen und Indikatoren zwischen Geräten synchronisiert?</b></summary>
Ja, mit einem NexusCharts-Konto: Watchlist, Zeichnungen, Indikatoren, Skripte, Layouts und Alarme werden in deinem Konto gespeichert und du findest sie auf jedem Gerät, mit dem du dich anmeldest.
</details>

---

## 🗺️ Roadmap

| Status | Funktion |
|---|---|
| ✅ | Watchlist, Live-Chart, Zeiteinheiten, Chart-Typen, eigene Farben |
| ✅ | Zeichenwerkzeuge, Bar Replay, Chart-Hub, Layouts |
| ✅ | 83 integrierte Indikatoren, Favoriten, Indikator-Einstellungen |
| ✅ | Mit Pine Script™ kompatible Engine und Skript-Editor |
| ✅ | Preisalarme mit Push-Benachrichtigungen |
| ✅ | Dunkles und helles Design |
| ✅ | Design 3.0: Willkommensbildschirme, Logo-Animation, Sprachmenü mit Umlaufbahn |
| ✅ | Design-3.0-Anmeldung: Logo mit Umlaufbahn, Zugangscode in 8 Feldern, runde Flaggen |
| ✅ | 5 Sprachen: Italienisch, Englisch, Spanisch, Französisch, Deutsch |
| ✅ | Design 3.0 in der App, mehrere Watchlists, Signale, Linienstärke/-stil und Rückgängig |
| ✅ | Eigener Datenserver: Live-Preise, 79 Instrumente, Namen in 5 Sprachen |
| ✅ | NexusCharts-Konten, neue Adresse nexuscharts.app, Datenschutzerklärung |
| ✅ | Aktien: Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta, Tesla, mit Börsenzeiten |
| ✅ | Jahre an Kerzenhistorie (ab 2011–2012) für Gold, Silber, Öl, Indizes und EURUSD |
| ✅ | Persönliches Dashboard, Marktsitzungen und Sitzungs-Mitteilungen |
| ✅ | 18 Chart-Typen (auch Renko, Line Break, Kagi, Point & Figure, Range), Chart-Darstellung, favorisierte und eigene Zeiteinheiten, Vollbild |
| ✅ | Teilen als Foto oder Video, Mitteilungen in deiner Sprache |
| ✅ | Lineal, Lieblingszeichnungen, Suche und Kategorien der Zeichnungen |
| ✅ | Eigene Chart-Engine: NexusCharts Engine |
| ✅ | Multi-Chart auf dem Handy: 2 Charts mit verbundenem Fadenkreuz |
| ✅ | Indikatoren und Zeichnungen auch im zweiten Chart |
| ✅ | Vorschau und Erklärung jedes Indikators |
| ✅ | Kontodaten auf jedem Gerät |
| ✅ | Aktive Sitzungen: Geräte deines Kontos sehen und abmelden |
| ✅ | Pläne: Free, Advanced und Premium |
| 🔜 | 3 und 4 Charts auf Computer und iPad |
| 🔜 | Jahre an Historie für die übrigen Forex-Paare |
| 🔜 | Volle Computer-Version |

---

## 🙏 Danksagungen

- Charts gezeichnet von NexusCharts Engine, der für NexusCharts geschriebenen Chart-Engine.
- Ein Teil der Preishistorie (ab 2011) stammt von Dukascopy Bank SA.
- Marktdaten von den NexusCharts-Servern. Die Preise dienen der Analyse und können von denen deines Brokers abweichen.
- Krypto-Icons von [cryptocurrency-icons](https://github.com/spothq/cryptocurrency-icons) (CC0 1.0).
- Aktien-Logos: Apple, NVIDIA, Google, Meta und Tesla von [Simple Icons](https://simpleicons.org) (CC0 1.0); Microsoft und Amazon von [Wikimedia Commons](https://commons.wikimedia.org) (gemeinfrei). Die Logos sind Marken ihrer jeweiligen Inhaber und dienen nur dazu, die Aktie zu erkennen; NexusCharts ist mit diesen Unternehmen nicht verbunden.
- Pine Script ist eine Marke von TradingView, Inc. NexusCharts ist nicht mit TradingView verbunden.

---

## ⚠️ Haftungsausschluss

NexusCharts ist ein Analysewerkzeug. Nichts in der App ist eine Finanzberatung. Trading ist mit Risiken verbunden: recherchiere immer selbst.

<div align="center">

**© 2026 NexusCharts — Alle Rechte vorbehalten.**

</div>
