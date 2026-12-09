# Groove Lab
A self-contained drum machine for exploratory playing. Eleven synthesized voices, seventeen rhythm generators, adjustable tempo and swing, editable sequencer, and eight local pattern memories. Nine synthesized drum kits (Classic, Linn-inspired, Soft, 808-inspired, 909-inspired, Acoustic-inspired, Lo-fi, Industrial and Ambient). Switch kits during playback; the selection is stored independently of rhythm patterns. These are approximations, not original drum machine samples. No samples or dependencies.

## Harmony and audio export
The 64-bar chord grid drives a soft pad and simple bass. Use Harmony On/Off to switch between full accompaniment and drums only. Pad and bass have independent levels, with selectable bass rhythm and voicing. Empty bars hold the preceding chord; enter N.C. for a rest. Export WAV renders the current loop, with repeat count and exact-length or release-tail options, as stereo 44.1 kHz 16-bit PCM (maximum five minutes). Humanisation is sampled anew for export. Existing drum memory and kit storage keys are retained. Chord progressions can be saved and imported separately.

## Evolve
Evolve moves, re-accents or removes existing hits instead of filling empty steps indiscriminately. Low density cannot increase hit counts; high density can add a limited number of hits up to a reference based on freshly generated patterns of the selected style. Percussion amount independently constrains growth. Variation controls mutation scope.

## Hosting
Enable GitHub Pages in Settings > Pages > Deploy from a branch > main > /(root). The expected URL is https://allanhewitt.github.io/groove-lab/.

## iPhone
Open the deployed site in Safari, use Share > Add to Home Screen and enable Open as Web App if offered. Launch it while online once to allow the service worker to cache the files, then test in airplane mode. Tap Play to unlock audio. Playback stops when the app is hidden; a screen wake lock is requested during play when supported. Browser storage is local to the installed app/device; use Export JSON to back up patterns and transfer them from the standalone HTML version.

## Maintenance
When changing the application shell, update the cache version in sw.js. Close and reopen the app to let an updated service worker activate. iPhone audio and offline installation require physical-device testing.
