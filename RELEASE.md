# v1.31.0 — New oscillators (part 2)
### Added
- Connors RSI (RSI, up/down streak and ROC lengths) with overbought/oversold band.
- Detrended Price Oscillator (length, optional centered line).
- Elder Force Index (length).
- Balance of Power with optional smoothing.
- Choppiness Index (length, offset) with 61.8 / 38.2 band.
- Chop Zone with nine editable colours.
- Mass Index (length, EMA length) with optional reversal levels.
- Relative Volatility Index (length, EMA length, offset) with upper/lower band.
- Correlation Coefficient against another instrument (default EURUSD).
- Most can be calculated on another timeframe and include alerts.

### Changed
- `request.security` now loads the requested symbol instead of the chart's own prices, and understands common exchange prefixes and symbol names. A message appears if the symbol is not available.

### Documentation
- README updated in 5 languages: new in 1.31.0.
