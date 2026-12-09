# Groove Lab
A self-contained drum machine for exploratory playing. Eleven synthesized voices, seventeen rhythm generators, adjustable tempo and swing, editable sequencer, and eight local pattern memories. No samples or dependencies.

## Hosting
Enable GitHub Pages in Settings > Pages > Deploy from a branch > main > /(root). The expected URL is https://allanhewitt.github.io/groove-lab/.

## iPhone
Open the deployed site in Safari, use Share > Add to Home Screen and enable Open as Web App if offered. Launch it while online once to allow the service worker to cache the files, then test in airplane mode. Tap Play to unlock audio. Playback stops when the app is hidden; a screen wake lock is requested during play when supported. Browser storage is local to the installed app/device; use Export JSON to back up patterns and transfer them from the standalone HTML version.

## Maintenance
When changing the application shell, update the cache version in sw.js. Close and reopen the app to let an updated service worker activate. iPhone audio and offline installation require physical-device testing.
