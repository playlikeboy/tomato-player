# Changelog

## Unreleased

- **skin-tube:** follows the video-platform player layout more closely: a red progress line with a round playhead, one row of white icons, a cast button, a circular play overlay and theater mode.
- **skin-feed:** follows the social watch layout more closely: a white progress line at the bottom edge, a compact row with play, mute, time, settings and fullscreen, and a tap-to-unmute pill.
- **docs and site:** README, skin guides and the website catalogue describe the two layouts; community files (Dependabot, CODEOWNERS, funding) added.

## 0.1.0 (2026-12-12)

First public release, published to npm as `tomato-player` and 24 `@tomato-player/*` packages.

- **core:** player engine with immutable store, typed events, provider selection, runtime skin swapping, plugins with `provide`/`inject`, i18n, AbortSignal-scoped lifecycle, SSR-safe imports, autoplay fallback to muted, iPhone pseudo-fullscreen fallback.
- **ui:** accessible primitives (buttons, sliders, settings menu, time and live displays, overlays, caption overlay, cast, in-view autoplay), original icon set, base stylesheet with design tokens and container queries, `createSkin()`.
- **skins:** Minimal, Cinema, Studio, Creator, Learn, Campus (from the CampusLoop landing page), and the unofficial Stream, Tube and Feed.
- **plugins:** hotkeys, gestures, chapters, thumbnails, playlist, analytics, media-session, persist.
- **providers:** HLS (hls.js) and DASH (dash.js), lazy-loaded optional peers.
- **integrations:** React, Vue, Svelte, `<tomato-player>` web component, CDN/IIFE bundle.
- **tooling:** scaffolder, manifest validator, size budgets, playground, llms.txt.
