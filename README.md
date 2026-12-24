<div align="center">

<img src="logo-icon.png" alt="NexusCharts" width="120">

# NexusCharts

**Real-time charts, indicators, scripts and alerts — right in your pocket.**
A fast, beautiful charting app for iPhone, Android and desktop, with a pure-black, orbit-inspired design.

**English** · [Italiano](README.it.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

[![Version](https://img.shields.io/badge/version-v1.89.1-d9a441?style=for-the-badge)](../../releases)
![Platform](https://img.shields.io/badge/iPhone%20%7C%20Android%20%7C%20Desktop-web%20app-2962ff?style=for-the-badge)
![Languages](https://img.shields.io/badge/languages-IT%20%7C%20EN%20%7C%20ES%20%7C%20FR%20%7C%20DE-22ab94?style=for-the-badge)
![Price](https://img.shields.io/badge/install-free-111111?style=for-the-badge)

</div>

<div align="center">
<table>
  <tr>
    <td align="center" width="25%"><img src="screenshots/en/01-welcome.png" width="190" alt="Welcome"><br><sub>1. Welcome</sub></td>
    <td align="center" width="25%"><img src="screenshots/en/02-sign-in.png" width="190" alt="Sign-in"><br><sub>2. Sign-in</sub></td>
    <td align="center" width="25%"><img src="screenshots/en/03-watchlist.png" width="190" alt="Watchlist"><br><sub>3. Watchlist</sub></td>
    <td align="center" width="25%"><img src="screenshots/en/04-signals.png" width="190" alt="Signals"><br><sub>4. Signals</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><img src="screenshots/en/05-chart-drawings.png" width="190" alt="Chart & drawings"><br><sub>5. Chart & drawings</sub></td>
    <td align="center" width="25%"><img src="screenshots/en/06-indicators.png" width="190" alt="Indicators"><br><sub>6. Indicators</sub></td>
    <td align="center" width="25%"><img src="screenshots/en/07-script-editor.png" width="190" alt="Script editor"><br><sub>7. Script editor</sub></td>
    <td align="center" width="25%"><img src="screenshots/en/08-bar-replay.png" width="190" alt="Bar Replay"><br><sub>8. Bar Replay</sub></td>
  </tr>
</table>
</div>

---

## 📖 Contents

- [What is NexusCharts](#-what-is-nexuscharts)
- [Features](#-features)
- [Installation](#-installation)
- [How to get access](#-how-to-get-access)
- [Compatibility](#-compatibility)
- [Privacy & security](#-privacy--security)
- [How it's built](#%EF%B8%8F-how-its-built)
- [Versioning](#-versioning)
- [FAQ](#-faq)
- [Roadmap](#-roadmap)
- [Credits](#-credits)

---

## ✨ What is NexusCharts

NexusCharts is a **web app** that installs on your Home Screen and works like a real app: full screen, with its own icon, no App Store needed.
It's built for traders who want **clean charts, live prices, indicators and drawing tools** on their phone. The Free plan is free forever, with no ads.

| | |
|---|---|
| ⚡ **Live prices** | Prices stream live from our own data server, often several times per second |
| 📈 **83 indicators + your scripts** | Built-in library and a Pine Script™-compatible engine |
| 🔔 **Real alerts** | Push notifications even when the app is closed |
| 📱 **Native feel** | Full screen, haptic feedback, smooth animations, no browser bars |
| 🔄 **Always updated** | Every time you open it you get the latest version automatically |
| 🌍 **5 languages · 2 themes** | Italian, English, Spanish, French, German · Dark and light |

> 📝 What's new in each version: see the [Releases](../../releases) page.

### 🆕 New in 1.89.1 — Glass that follows your chart

- 🫧 With glass, the bars on the chart now follow the colour of your chart, not the app theme: on a black chart they are dark, on a white one they are light.
- 🎨 The chart page takes the colour of your chart all the way to the top edge, with any background.
- 📈 Paper trading, plans and the other panels now follow the Transparency setting too.
- 📌 In Drawings, Indicators and the Watchlist, the categories stay attached to the title and the list no longer shows through.
- 🛠️ Fixed: in Bar Replay the covered part now follows the chart colour, and shadows are softer in the light theme.

### Previously in 1.89.0 — Glass bars, and a swipe to go back

- 🫧 Transparency: choose solid, frosted or real glass for bars and panels, in Settings. With glass, the page bends and blurs as it slides under the bar.
- 👉 Swipe right to go back, in your profile and in the chart hub: the previous page appears under your finger, and you can change your mind halfway.
- 📌 Going back takes you to the exact point you left.
- ⭕ Mini chart: the spinning ring is now fully visible.
- 🛠️ Fixed: when a plan goes down, paused alerts are no longer shown as triggered or deleted with the inactive ones, and paused watchlists, indicators and scripts are clearly marked.

### Previously in 1.88.0 — A sharper script editor, and one chart in a single move

- ⌨️ Script editor: your code is checked while you type. The wrong line lights up with the reason next to it, and the terminal icon shows how many errors are left.
- ▶️ “Add to chart” is always one tap away at the bottom of the editor, and it becomes “Update” when the script is already on the chart.
- ↕️ Two charts: drag the handle between them to keep just one, or tap it and choose which one stays.
- 🌍 Script errors are now explained in your language.
- 🛠️ Fixed: charts going blank while changing size, older study() scripts reported as wrong, custom methods on built-in values, and the same error listed twice.

<details>
<summary>Previously in 1.87.0 — A clearer way in</summary>

- 🚪 New sign-in, sign-up and friend code screens: each path has its own color, so you know where to tap at first glance.
- ✉️ The email code now accepts pasted text and spaces, and it waits for you if you leave the app to check your inbox.
- 🔎 Typos in the email domain are spotted before the code is sent, and matching passwords get a green check.
- 📄 The Terms of Service and the Privacy Policy are linked wherever you enter.
- 🛠️ Fixed: errors that stayed on screen after being corrected, labels cut on small phones, and the layout with the phone turned sideways.

</details>

<details>
<summary>Previously in 1.86.0 — A wheel that never ends, and indicators in orbit</summary>

- 🎡 Symbol and timeframe wheel: it spins endlessly under your finger, the bar turns with it, and the chart changes as soon as you pause.
- 🪐 Indicators: every active indicator orbits your instrument in its own color. With two charts, each one has its own system.
- 🗂️ Browse indicators by family, with real examples drawn on live prices, and a live preview inside the settings.
- ✨ One consistent style across the whole app, down to the smallest sheets.
- 🛠️ Fixed: menus left open when changing tab, the early close of German and euro indices before year-end holidays, and several small alignment issues.

</details>

<details>
<summary>Previously in 1.85.0 — Layouts with thumbnails, and a finished Chart hub</summary>

- 🗂️ Layouts: one page to save, open and rename, with a thumbnail of each chart.
- 🔔 Alerts: drag the line on the chart or use quick percentages; you always see the distance from the price.
- ⚖️ Compare: every instrument, by category, with the two lines in percent.
- 🔎 Symbol details and Technicals: shorter pages, the chart of the period you choose, and a verdict dot on the main timeframes.
- 🛠️ Fixed: tapping the layout in use no longer discards your latest changes.

</details>

---

## 🚀 Features

### 📋 Watchlist
- 79 instruments: Forex, metals, energy, indices, crypto and 7 US stocks, grouped by category
- Search any symbol and add it with one tap
- Live price, daily change in points and percent, flag/coin icons
- Mini player at the bottom with the selected symbol and its sparkline
- **Multiple watchlists** (*All watchlists*: create, rename, delete) and colour **Signals** with their own tabs
- Long-press a pair for Signal and Remove

### 📊 Chart
- Full-screen chart with **live updates** and a candle **countdown**
- **Timeframes:** minutes 1m · 3m · 5m · 15m · 30m · 45m — hours 1H · 2H · 3H · 4H — days 1D · 1W · 1M · 3M · 6M · 12M — plus your own **custom timeframes** (e.g. 7m, 90m, 2D) and **favourites**
- **Chart types (18):** Candles · Hollow candles · Heikin Ashi · Bars · Columns · Volume candles · High-low · Line · Line with markers · Step line · Area · HLC area · Baseline · and price-based: Renko · Line Break · Kagi · Point & Figure · Range (ATR or fixed box)
- **Chart appearance:** candles, background, grid and legend in one page with a live preview
- **Symbol wheel:** tap the symbol under the chart to scroll your watchlist, or tap **Search** to open any instrument without adding it
- **Timeframe window:** tap the timeframe for every timeframe; press and hold it on the chart for the wheel of your favourites
- **Crosshair** with price and time labels and a **"+" button** for quick alerts
- **Compare** a second symbol in percentage mode
- **Multi-chart:** two charts one above the other, each with its own symbol, timeframe, indicators and drawings, linked crosshair and one-tap swap
- Pinch to zoom, drag to scroll, share the chart as a **photo or short video**

### 📈 Indicators
- **Indicators & metrics** screen with search, **Favorites** (tap the star) and **My scripts**
- **Preview** of every indicator and script before adding it: live mini chart, explanation and "how to read it"; library split into categories
- **75 Technicals:** moving averages (SMA, EMA, WMA, HMA, DEMA, TEMA, ALMA, McGinley…), bands and channels (Bollinger, Keltner, Donchian, Envelopes, Linear Regression), trend (Supertrend, Ichimoku, Parabolic SAR, Alligator, Fractals, GMMA, Vortex), oscillators (RSI, Stoch RSI, Stochastic, MACD, CCI, ADX, TSI, Fisher, KST, Connors RSI…), volume (OBV, CMF, Klinger, A/D, Volume Profile VPVR and SVP) and levels (Pivot Points, ZigZag)
- **8 Fundamentals** (computed from prices): Previous Day High/Low, Previous Week High/Low, Daily Open, Average Daily Range, Daily Change %, Historical Volatility, 52-Week High/Low, Session High/Low
- **Compact legend:** tap an indicator to **show/hide** it, open its **settings** or **remove** it
- **Settings window** with **Inputs**, **Style** (visibility, color, width of each line) and **Visibility** (minutes / hours / days)
- **••• menu:** reset settings or **save as default** for the next time you add it

### 🧩 Script editor
- Write your own indicators in a **Pine Script™-compatible** language (v5/v6)
- Code editor with line numbers, error check and console
- Open the code of one of your scripts right from the chart: tap its name, then `</>`
- Supports plots, shapes, boxes, lines, labels, tables, fills, inputs, alerts, higher timeframes and sessions
- Save your scripts and add them to the chart from **My scripts**
- **Minimap** of the code on the right: tap or drag to move through long scripts

### ✏️ Drawing tools
Saved automatically for each symbol.

| Group | Tools |
|---|---|
| Trend | Trend line · Ray · Extended line · Horizontal line · Horizontal ray · Vertical line · Parallel channel · Andrews' pitchfork |
| Fibonacci | Retracement · Extension |
| Forecasting & measurement | Long position · Short position (with target, stop and R:R) · Anchored VWAP · Range Volume Profile · Ruler |
| Shapes | Brush · Arrow · Rectangle · Path · Ellipse · Triangle |
| Patterns | Head and shoulders · ABCD · XABCD · Elliott impulse · Elliott correction |
| Annotations | Text · Note · Price label |

Select a drawing to move it, change its color from a **full palette with opacity**, its **line width and style**, or delete it. The trash can removes the drawing for good; the **Undo** button takes back up to 30 changes on the drawings you keep. "Delete all drawings" also removes them for good, after a confirmation.

The **Ruler** measures price change and %, ticks and pips, bars, time and volume between two points, and disappears on the next tap. Long-press a tool to add it to **Favourites**, at the top of the drawing tools. At the top you also find **search** and **categories** (All, Favourites, Trend, Fibonacci, Measure, Shapes, Patterns, Notes).

**Fibonacci** levels are yours: turn them on or off, change values and colours, add new ones, show prices or percentages, extend to the right and save them as default.

### 🔔 Alerts
- Create a price alert from the crosshair **"+"** or from the **Alerts** manager
- Alert line on the chart: tap it to delete it
- Active / inactive list, cancel and delete
- **Push notifications even when the app is closed** (can be turned off in Profile › Notifications)
- **Market session notifications:** Sydney, Tokyo, London and New York opening and closing, each one can be turned off

### ⏪ Bar Replay
- Place a **guide line** on the exact candle you want and start from there, or tap the date and **pick a day and time**: the chart jumps there on any timeframe
- Play at 1x–10x speed or step one candle at a time — perfect for backtesting

### 🧭 Chart Hub
| Section | What it does |
|---|---|
| **Layouts** | New · Save · Open your saved chart setups |
| **Chart** | Chart type · Chart appearance · Symbol details · Full screen · Multi-chart |
| **Analysis** | Compare · Bar Replay · Alerts · Technicals · Script editor |
| **Technicals** | Buy/sell gauge from oscillators and moving averages |
| **Share** | Photo or short animated video (original or vertical 9:16, 6 or 11 seconds) |

### 👤 Profile & settings
- **Account**: email, password, Face ID, active sessions and account deletion on one page
- **Plan**: shown next to your username; Free, Advanced or Premium, with the comparison, your usage and subscription management
- Theme (dark/light), language and notifications
- **Personal dashboard:** three tiles you choose (watchlist, alerts, ADR, daily change, sessions, closes…) and the market sessions panel
- Optional **background music**, created live by the app
- **Face ID** sign-in with a passkey
- **About NexusCharts**: version, updates and legal notes
- **Active sessions**: the devices signed in to your account, with the option to sign them out
- Feedback form to report a problem or suggest an idea, with photos and video
- **Leave a review** on Trustpilot
- Social: Telegram channel, Instagram, TikTok, YouTube and X, opened straight in their apps
- Safe reset, sign out (updates and legal notes in About NexusCharts)

---

## 📲 Installation

> 🌐 The app lives at **[nexuscharts.app](https://nexuscharts.app)**.

> NexusCharts is installed from the browser — no App Store or Play Store needed.

### 🍎 iPhone (Safari)
1. Open the NexusCharts link in **Safari**.
2. Tap **Share** (the square with the arrow). On iOS 26 tap the **three dots ⋯** first, then **Share**.
3. Tap **Add to Home Screen** (if you don't see it, tap **View More**).
4. Keep **Open as Web App** on, check the name is **NexusCharts**, tap **Add**.
5. Open **NexusCharts** from your Home Screen.

### 🤖 Android (Chrome)
1. Open the NexusCharts link in **Chrome**.
2. Tap the **three dots ⋮** at the top right.
3. Tap **Install app** (or **Add to Home screen**) and confirm.

### 💻 Desktop (Chrome / Edge)
1. Open the NexusCharts link.
2. Click the **install icon** in the address bar, or open it in a normal tab.

> 💡 The same guide is available inside the app: tap **Install** at the top right of the sign-in screen (it appears only when the app is opened from the browser).

---

## 🔑 How to get access

1. Open **[nexuscharts.app](https://nexuscharts.app)** and tap **Create an account**.
2. Pick a username, email and password, and confirm you are 18 or older and have read the Privacy Policy.
3. Enter the 6-digit code sent by email and you're in.

From then on the app signs you in by itself. On a new phone just sign in with your username or email and password: you'll find your watchlists, drawings, indicators, scripts, layouts and alerts.

> 💬 Need help? Write to **support@nexuscharts.app**.

---

## ✅ Compatibility

| Device | Browser | Status |
|---|---|---|
| iPhone (iOS 16.4 or later) | Safari | ✅ Recommended |
| iPhone | Chrome / Edge | ✅ Works (install via Share) |
| Android 10 or later | Chrome | ✅ Supported |
| Android | Samsung Internet / Edge | ✅ Works |
| iPad | Safari | ⚠️ Works, designed for phones |
| Desktop | Chrome / Edge / Safari | ⚠️ Works, full desktop version coming |

**Requirements:** an internet connection. Push notifications on iPhone need the app installed on the Home Screen.

---

## 🔒 Privacy & security

- 👤 An account needs only a **username, email and password**. We never see your password: the server keeps only an encrypted fingerprint of it.
- 📜 All the details are in the **[Privacy Policy](https://nexuscharts.app/privacy.html)**.
- ☁️ With an account, watchlists, drawings, layouts, indicators, scripts, alerts and settings are saved **in your account** and you find them on every device; when you sign out they are removed from the device. Language, theme and notifications stay on the device.
- 🙂 **Face ID** uses a passkey: your face never leaves your phone, the server only receives a signature.
- 🖥️ For each sign-in we store the device type, app or browser, system and **approximate city** (from the connection, no GPS): you see them in **Active sessions** and can sign out your other devices.
- 📡 The data server stores only market prices: no IP addresses and no personal data.
- 🔔 If you turn on notifications, your active price alerts are kept on the server only to notify you; delete an alert and it's gone.
- 🔐 No passwords or private keys are stored in this repository.
- 🛡️ **Protection against code guessing**: after too many wrong codes from the same network, sign-in pauses for a while and the app shows a clear message. Valid codes and linked devices are never affected.
- 🧹 **Reset app** erases everything saved on the device.

---

## 🏗️ How it's built

- 🖥️ **The app** (what you see on your screen) lives in this repository and is published as a web app.
- ⚙️ **The engine** runs on Cloudflare: an **account server** (sign-up, sign-in, emails and your account data), a **data server** that streams live prices and keeps the candle history, and a server for alerts. They are managed separately and are not part of this repository.
- 🔐 Keys and passwords live only in the engine's encrypted settings, never in the code.

---

## 🔢 Versioning

Versions use three numbers, **MAJOR.MINOR.PATCH** (for example 1.89.1):

- **First number**: big changes.
- **Middle number**: new features.
- **Last number**: fixes and improvements.

---

## ❓ FAQ

<details>
<summary><b>Do I need to pay or subscribe?</b></summary>
No. NexusCharts has a **Free** plan: just create a free account with a username, email and password. If you want more (indicators, charts, history and alerts), you can subscribe to **Advanced** or **Premium** from Profile › Account › Plan and cancel any time.
</details>

<details>
<summary><b>Do I need a broker account?</b></summary>
No. You sign in with your NexusCharts account, without any broker registration.
</details>

<details>
<summary><b>Can I trade from the app?</b></summary>
No. NexusCharts is for charts and analysis only — it never places orders.
</details>

<details>
<summary><b>Can I use my own Pine Script™ indicators?</b></summary>
Yes. Paste your script in the Script editor, save it and add it from My scripts. Most v5/v6 features are supported; if something isn't, the console tells you the line.
</details>

<details>
<summary><b>Do price alerts work when the app is closed?</b></summary>
Yes, with push notifications on. On iPhone the app must be installed on the Home Screen.
</details>

<details>
<summary><b>Do I need to update the app?</b></summary>
No. It updates itself every time you open it.
</details>

<details>
<summary><b>Do my drawings and indicators sync between devices?</b></summary>
Yes, with a NexusCharts account: watchlists, drawings, indicators, scripts, layouts and alerts are saved in your account and you find them on every device you sign in from.
</details>

---

## 🗺️ Roadmap

| Status | Feature |
|---|---|
| ✅ | Watchlist, live chart, timeframes, chart types, custom colors |
| ✅ | Drawing tools, Bar Replay, Chart Hub, layouts |
| ✅ | 83 built-in indicators, favorites, indicator settings |
| ✅ | Pine Script™-compatible engine and script editor |
| ✅ | Price alerts with push notifications |
| ✅ | 5 languages (German added in 0.44.0), dark and light theme |
| ✅ | Design 3.0: welcome screens, logo animation, orbit language menu |
| ✅ | Design 3.0 sign-in: orbit logo, 8-box access code, round flags |
| ✅ | Design 3.0 inside the app, multiple watchlists, Signals, drawing width/style and Undo |
| ✅ | Our own data server: live streaming, 79 instruments, names in 5 languages |
| ✅ | NexusCharts accounts, new address nexuscharts.app, Privacy Policy |
| ✅ | Stocks: Apple, Microsoft, NVIDIA, Amazon, Alphabet, Meta, Tesla, with exchange hours |
| ✅ | Years of candle history (from 2011–2012) for gold, silver, oil, indices and EURUSD |
| ✅ | Personal dashboard, market sessions and session notifications |
| ✅ | 18 chart types (including Renko, Line Break, Kagi, Point & Figure, Range), Chart appearance, favourite and custom timeframes, full screen |
| ✅ | Share as photo or video, notifications in your language |
| ✅ | Ruler, favourite drawings, drawing search and categories |
| ✅ | Our own chart engine: NexusCharts Engine |
| ✅ | Multi-chart on the phone: 2 charts with linked crosshair |
| ✅ | Indicators and drawings on the second chart too |
| ✅ | Preview and explanation of every indicator |
| ✅ | Account data on every device |
| ✅ | Active sessions: see and sign out your account's devices |
| ✅ | Plans: Free, Advanced and Premium |
| 🔜 | 3 and 4 charts on computer and iPad |
| 🔜 | Years of history for the other Forex pairs |
| 🔜 | Full desktop version |

---

## 🙏 Credits

- Charts drawn by NexusCharts Engine, the chart engine written for NexusCharts.
- Part of the price history (from 2011) comes from Dukascopy Bank SA.
- Market data served by the NexusCharts servers. Prices are for analysis and may differ from your broker's.
- Crypto icons from [cryptocurrency-icons](https://github.com/spothq/cryptocurrency-icons) (CC0 1.0).
- Stock logos: Apple, NVIDIA, Google, Meta and Tesla from [Simple Icons](https://simpleicons.org) (CC0 1.0); Microsoft and Amazon from [Wikimedia Commons](https://commons.wikimedia.org) (public domain). The logos are trademarks of their respective owners and are only used to identify the stock; NexusCharts is not affiliated with these companies.
- Pine Script is a trademark of TradingView, Inc. NexusCharts is not affiliated with TradingView.

---

## ⚠️ Disclaimer

NexusCharts is an analysis tool. Nothing in the app is financial advice. Trading involves risk: always do your own research.

<div align="center">

**© 2026 NexusCharts — All rights reserved.**

</div>
