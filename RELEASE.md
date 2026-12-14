# v1.75.6 — Paper trading your way
### Added
- Change the leverage of the active paper account from the Account tab (1:1 to 1:1000). With open positions, the change is refused if the margin would not be covered.
- History filter: All, TP, SL, Manual (and Stop-out when present), with the number of trades and the total result of the selection.

### Changed
- "Hide the bar" moved to the trading settings as the "Paper trading bar on the chart" switch; opening paper trading from the Hub no longer turns it back on.
- Paper trading levels sent to the server include the half spread, so stop loss and take profit notifications use the same Bid/Ask prices as the app.
- Notification text: amount first, then the touched price; account on the second line, without line breaks inside amounts or names.

### Documentation
- README updated in 5 languages.
