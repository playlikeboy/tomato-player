# @tomato-player/skin-brutal

Neo-brutalist cream panels, black borders, hard offset shadows, striped progress and zero blur.

## Install

```sh
npm i @tomato-player/core @tomato-player/skin-brutal
```

## Usage

```ts
import { createPlayer } from '@tomato-player/core';
import { brutal } from '@tomato-player/skin-brutal';

createPlayer('#player', { src: 'movie.mp4', skin: brutal() });
```

Options: `label` sticker text and `settings`. Theme with tokens, e.g. `brutal({ label: 'WATCH', tokens: { accent: '#2563eb' } })`.

CSS is injected automatically. Prefer a static stylesheet (strict CSP)? Pass `injectStyles: false` and import `@tomato-player/skin-brutal/style.css` together with `@tomato-player/ui/base.css`.

Part of [Tomato Player](https://github.com/playlikeboy/tomato-player) · [Docs](../../../docs/README.md) · MIT License
