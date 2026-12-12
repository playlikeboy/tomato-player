# @tomato-player/skin-glass

Frosted glassmorphism with a translucent floating panel, specular edges and icy highlights.

## Install

```sh
npm i @tomato-player/core @tomato-player/skin-glass
```

## Usage

```ts
import { createPlayer } from '@tomato-player/core';
import { glass } from '@tomato-player/skin-glass';

createPlayer('#player', { src: 'movie.mp4', skin: glass() });
```

Options: `title`, `pip` and `settings` booleans. Theme with tokens, e.g. `glass({ tokens: { accent: '#a5f3fc' } })`.

CSS is injected automatically. Prefer a static stylesheet (strict CSP)? Pass `injectStyles: false` and import `@tomato-player/skin-glass/style.css` together with `@tomato-player/ui/base.css`.

Part of [Tomato Player](https://github.com/playlikeboy/tomato-player) · [Docs](../../../docs/README.md) · MIT License
