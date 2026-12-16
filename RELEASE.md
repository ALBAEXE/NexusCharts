# v1.76.24 — Clearer connection status

### Changed
- Replaced the misleading "Slow connection to the broker" toast with a compact status pill at the top: "Reconnecting to live prices…" (animated orbit), "You're offline" when the device has no network, and "Live prices are back" for 2 seconds on recovery. It appears only after 4 seconds without a connection.
- While reconnecting, watchlist prices stay visible but dimmed.

### Documentation
- README updated in 5 languages.
