# v1.53.0 — Indicator preview
### New
- Tapping an indicator in the library (or one of your own scripts) opens its preview: a small live chart with the symbol and timeframe you are watching, the indicator already calculated and drawn on it (including separate panes such as RSI or MACD), a short explanation of what it does and how to read it, and buttons to add it to the chart or remove it.
- Every one of the 83 built-in indicators now has a plain-language explanation in 5 languages. For your own scripts, the comments at the top of the script are used as the description.
- The library is tidier: category chips (Averages, Bands, Trend, Oscillators, Volatility, Volume, Levels) with counts, the short name shown first with the full name below, and a "+" button on every row to add an indicator right away.

### Changed
- Indicators that use the visible part of the chart (such as Volume Profile Visible Range) are recalculated in the preview when you scroll or zoom it.
- Dragging on the preview chart moves only the chart, not the whole sheet; the scroll bar no longer overlaps the favourite star.

### Documentation
- README updated in 5 languages: new in 1.53.0, indicator features and roadmap.
