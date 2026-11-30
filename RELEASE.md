# v1.41.0 — Custom timeframes
### Added
- Custom timeframe button in the timeframe window: choose a number and a unit (minutes, hours, days, weeks, months) to create a new timeframe, with a live name preview. No limit on how many can be created.
- New timeframes can be added to favourites (and the wheel) when created; custom ones are marked with a gold dot and can be deleted with a long press.
- Equivalent timeframes are detected (for example 60 minutes = 1H) and are not duplicated.

### Changed
- Custom timeframes are built from the largest base timeframe that divides them exactly (for example 90m from 15m), so more history loads.

### Documentation
- README updated in 5 languages: new in 1.41.0.
