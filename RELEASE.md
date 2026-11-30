# v1.38.0 — Background music and new dialogs
### Added
- Optional background music: a chill lo-fi track generated in real time by the app (Web Audio), always looping and never exactly the same. Off by default; Profile › Settings › Music, with a volume control. On iPhone it starts at the first tap after opening the app and stops when leaving it. No audio files are downloaded.
- The app version is shown at the bottom of the Profile.

### Changed
- All confirmations (reset the app, delete or open a layout, leave the editor without saving, remove an indicator) use the app's own dialog instead of the system one.
- In-app notices appear as a pill at the bottom of the screen, with a green dot for successful actions.
- Sign out: the message now depends on whether you signed in with an account or a friend code.
- Face ID: turning it off pauses the passkey; turning it back on only asks for Face ID. A new passkey is created only if the old one is no longer on the device.

### Fixed
- An internal error code could appear during Refresh when the data server was slow; it now retries and shows a clear message.

### Documentation
- README updated in 5 languages: new in 1.38.0.
