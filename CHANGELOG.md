# Changelog

## 0.2.0 (2026-12-12)

Six new skins, bringing the total to 15 skins across 31 npm packages. The `tomato-player` bundle is now 0.2.0; the six new skin packages start at 0.1.0.

- **skin-glass:** frosted glassmorphism — translucent floating panel, backdrop blur, specular borders, frosted title chip and icy gradient progress.
- **skin-neon:** dark synthwave — glowing cyan/magenta progress, perspective grid, scanlines and an uppercase neon title.
- **skin-brutal:** neo-brutalism — cream panels, chunky black borders, hard offset shadows, sticker label and striped progress. Zero blur.
- **skin-retro:** VHS/CRT warmth — scanlines and vignette, chunky transport controls, styled captions and a green OSD readout.
- **skin-float:** ultra-minimal detached pill — quiet monochrome chrome, generous whitespace and springy micro-interactions.
- **skin-campusloop:** CampusLoop sponsor theme — saturated violet, warm cream pill chrome, bold rounded badges and purple progress/volume sliders.
- **sponsor:** Tomato Player is now sponsored by [CampusLoop](https://campusloop.space/), a verified-students campus community with an Academic Vault, streaks and Loop Points. Sponsor credit added to the README and website; bundle `funding` field points to CampusLoop.
- **skin-tube:** follows the video-platform player layout more closely: a red progress line with a round playhead, one row of white icons, a cast button, a circular play overlay and theater mode.
- **skin-feed:** follows the social watch layout more closely: a white progress line at the bottom edge, a compact row with play, mute, time, settings and fullscreen, and a tap-to-unmute pill.
- **docs and site:** README, skin guides and the website catalogue describe all 15 skins; community files (Dependabot, CODEOWNERS, funding) added.

## 0.1.0 (2026-12-12)

First public release, published to npm as `tomato-player` and 24 `@tomato-player/*` packages.

- **core:** player engine with immutable store, typed events, provider selection, runtime skin swapping, plugins with `provide`/`inject`, i18n, AbortSignal-scoped lifecycle, SSR-safe imports, autoplay fallback to muted, iPhone pseudo-fullscreen fallback.
- **ui:** accessible primitives (buttons, sliders, settings menu, time and live displays, overlays, caption overlay, cast, in-view autoplay), original icon set, base stylesheet with design tokens and container queries, `createSkin()`.
- **skins:** Minimal, Cinema, Studio, Creator, Learn, Campus (from the CampusLoop landing page), and the unofficial Stream, Tube and Feed.
- **plugins:** hotkeys, gestures, chapters, thumbnails, playlist, analytics, media-session, persist.
- **providers:** HLS (hls.js) and DASH (dash.js), lazy-loaded optional peers.
- **integrations:** React, Vue, Svelte, `<tomato-player>` web component, CDN/IIFE bundle.
- **tooling:** scaffolder, manifest validator, size budgets, playground, llms.txt.
