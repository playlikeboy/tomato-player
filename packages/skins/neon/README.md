# @tomato-player/skin-neon

Dark synthwave chrome with glowing progress, a grid horizon, scanlines and electric cyan/magenta accents.

## Install

```sh
npm i @tomato-player/core @tomato-player/skin-neon
```

## Usage

```ts
import { createPlayer } from '@tomato-player/core';
import { neon } from '@tomato-player/skin-neon';

createPlayer('#player', { src: 'movie.mp4', skin: neon() });
```

Options: `seekStep` and `atmosphere` (grid/scanlines). Theme with tokens, e.g. `neon({ tokens: { accent: '#22d3ee' } })`.

CSS is injected automatically. Prefer a static stylesheet (strict CSP)? Pass `injectStyles: false` and import `@tomato-player/skin-neon/style.css` together with `@tomato-player/ui/base.css`.

Part of [Tomato Player](https://github.com/playlikeboy/tomato-player) · [Docs](../../../docs/README.md) · MIT License
