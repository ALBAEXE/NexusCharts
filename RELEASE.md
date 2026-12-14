# v1.75.5 — More accurate paper trading
### Fixed
- When the app is reopened, the 1-minute candles since the last check are always replayed, even after a short absence (previously skipped under 90 seconds), so a stop loss or take profit touched while the app was closed is no longer missed.
- During replay, the candle of the minute in which a position or order was created only uses its close, so price moves from before the entry can no longer trigger it.

### Changed
- Paper trading notifications show the exact amount, without "about".
- The two server checks per minute are now evenly spaced 30 seconds apart.
- When a stop loss triggers, the take profit of the same position is no longer notified (and vice versa).

### Documentation
- README updated in 5 languages.
