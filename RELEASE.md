# v1.48.1 — More reliable start
### Fixed
- Chart: a rare "Value is null" error when a vertical drag and a price scale gesture ended at the same time (small guard added to the bundled chart library, noted in its header).

### Changed
- App start: app.js and the chart library retry up to 3 times on network errors; if all attempts fail, a translated screen with a "Try again" button is shown.
- Loading errors are reported only after the last attempt and not while the device is offline.

### Documentation
- README updated in 5 languages: new in 1.48.1.
