# Groove Lab composition interchange v1

The harmonic-composition engine writes `<stem>_groove_lab.json` on every generated run. Open Groove Lab, choose **Import chords / composition**, and select this file. The entire composition becomes the loop; the named section selector can set the inclusive loop range for a single section.

See [example-composition.json](example-composition.json) for a complete 16-bar file.

## Contract

- `format`: exactly `groove-lab-composition`
- `version`: integer 1
- `title`, `key`, `meter`: strings
- `tempo`: quarter-note beats per minute
- `bars`: total bar count
- `bar_ticks`: integer ticks per bar in the source timeline
- `sections`: ordered objects with `name`, 1-based `start_bar` and positive integer `bars`; contiguous and covering the piece
- `chords`: ordered objects with zero-based integer `start_tick`, positive integer `duration_ticks` and `symbol`; contiguous and covering the piece. The source preserves within-bar timing.

Groove Lab accepts up to 256 bars, tempo 30–280 BPM and meter 3/4, 4/4, 5/4, 6/4, 7/4 or 6/8, using its current sixteenth-note-based drum engine. For chords changing inside a bar, the app asks permission to sample the harmony at each bar start; the interchange file is not modified. Unsupported chord symbols are rejected rather than silently replaced. A named section starts with a visual marker and can be selected for looping. Legacy chord JSON remains supported.

This format transfers architecture only, not generated instrumental parts, drum patterns or energy curves. The current Groove Lab groove is retained/resized to the imported meter.
