# @tomato-player/skin-float

An ultra-minimal detached pill with quiet monochrome chrome and springy micro-interactions.

## Install

```sh
npm i @tomato-player/core @tomato-player/skin-float
```

## Usage

```ts
import { createPlayer } from '@tomato-player/core';
import { float } from '@tomato-player/skin-float';

createPlayer('#player', { src: 'movie.mp4', skin: float() });
```

Options: `pip` and `settings` booleans. Theme with tokens, e.g. `float({ tokens: { accent: '#7c3aed' } })`.

CSS is injected automatically. Prefer a static stylesheet (strict CSP)? Pass `injectStyles: false` and import `@tomato-player/skin-float/style.css` together with `@tomato-player/ui/base.css`.

Part of [Tomato Player](https://github.com/playlikeboy/tomato-player) · [Docs](../../../docs/README.md) · MIT License
