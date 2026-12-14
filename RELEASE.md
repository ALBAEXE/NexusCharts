# v1.75.4 — Faster paper trading alerts
### Changed
- Paper trading levels (SL, TP, pending orders) are kept on the server at all times, not only when the app is closed, and are sent as soon as a trade is opened, modified or closed.
- Each sync carries a sequence number, so an older sync can no longer overwrite newer levels.
- Levels are checked twice per minute; a level that already triggered a notification is not notified again.

### Added
- With one-tap trading enabled, Buy/Sell in the chart long-press menu places the pending order immediately, using the default lots and automatic SL/TP.

### Documentation
- README updated in 5 languages.
