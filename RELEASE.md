# v1.88.0 — A sharper script editor, and one chart in a single move

### New
- Script editor: live checking while you type, with the reason shown next to the wrong line and a marker on the code minimap.
- Script editor: “Add to chart” / “Update” button always visible at the bottom.
- Two charts: a handle between them to go back to one, by dragging or by choosing which one to keep.
- Scripts already on the chart are marked in the script list.

### Improved
- Script error messages in 5 languages.
- The terminal icon shows the state of the script: all good, number of errors, just fixed.

### Fixed
- Charts no longer go blank while they change size (chart engine 1.0.8).
- Older scripts that use study() are no longer reported as wrong.
- Custom methods called on built-in values, such as close.myMethod(), are recognized.
- The same script error is no longer listed twice.

### Documentation
- README updated in 5 languages.
