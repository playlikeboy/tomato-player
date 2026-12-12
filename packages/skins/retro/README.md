# @tomato-player/skin-retro

Warm VHS/CRT surfaces, scanlines, chunky transport controls and a green OSD readout.

## Install

```sh
npm i @tomato-player/core @tomato-player/skin-retro
```

## Usage

```ts
import { createPlayer } from '@tomato-player/core';
import { retro } from '@tomato-player/skin-retro';

createPlayer('#player', { src: 'movie.mp4', skin: retro() });
```

Options: `osdLabel`, `scanlines` and `seekStep`. Theme with tokens, e.g. `retro({ tokens: { accent: '#ffb703' } })`.

CSS is injected automatically. Prefer a static stylesheet (strict CSP)? Pass `injectStyles: false` and import `@tomato-player/skin-retro/style.css` together with `@tomato-player/ui/base.css`.

Part of [Tomato Player](https://github.com/playlikeboy/tomato-player) · [Docs](../../../docs/README.md) · MIT License
