# v1.76.2 — Exact P&L on every instrument
### Fixed
- Paper trading: gold and silver quoted in other currencies (XAUEUR, XAUGBP, XAUAUD, XAGEUR) now calculate P&L and margin in their quote currency instead of USD.
- Paper trading: AUS200 is now calculated in AUD, FR40 and STOXX50 in EUR (previously USD).
- Pending orders on instruments quoted in other currencies now also follow the conversion rate needed to value them.

### Changed
- Platinum and palladium use a realistic simulated spread.

### Tests
- P&L and margin verified against manual calculations on all 51 instruments, with EUR and JPY accounts.

### Documentation
- README updated in 5 languages.
