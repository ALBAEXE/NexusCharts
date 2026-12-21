# v1.76.31 — Clearer plan changes

### Changed
- Paper trading: when a plan changes, accounts over the limit are paused instead of staying fully usable. Balance and history are kept, open trades keep running until they close, pending orders are cancelled. You can choose which account stays active, and paused accounts come back automatically with a higher plan.

### Fixed
- Indicator alerts now follow the plan limit and are listed in "Your usage".
- Volume Profile, custom timeframes and scripts over the limit are paused even when they were already in use, and come back automatically with a higher plan.
- Opening a layout with more indicators than the plan allows no longer turns them all on.
- Symbol comparison, advanced chart types and the second chart switch off if the plan ends while the app is open.

### Documentation
- README updated in 5 languages.
