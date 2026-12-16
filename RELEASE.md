# v1.76.25 — Indicators see your full history

### Changed
- On open, the chart now loads the history allowed by the plan (Free 10,000 candles, Advanced 30,000, Premium up to 50,000) instead of a few days. The server sends at most 20,000 candles per request, so the rest is fetched in chunks right after the chart appears.
- Indicators are recalculated immediately on every closed candle; while a candle is open, heavy scripts refresh at most every 10 seconds. Calculation keeps running in a background worker, so the chart stays smooth.

### Documentation
- README updated in 5 languages.
