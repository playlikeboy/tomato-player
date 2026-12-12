# @tomato-player/skin-campusloop

Saturated violet and warm cream pill chrome, bold rounded badges and purple progress/volume sliders — inspired by [CampusLoop](https://campusloop.space/), sponsor of Tomato Player. Colours and shapes only; no CampusLoop logo or assets.

## Install

```sh
npm i @tomato-player/core @tomato-player/skin-campusloop
```

## Usage

```ts
import { createPlayer } from '@tomato-player/core';
import { campusloop } from '@tomato-player/skin-campusloop';

createPlayer('#player', { src: 'movie.mp4', skin: campusloop() });
```

Options: `badge`, `title` and `settings`. Theme with tokens, e.g. `campusloop({ badge: 'Loop', tokens: { accent: '#7c3aed' } })`.

CSS is injected automatically. Prefer a static stylesheet (strict CSP)? Pass `injectStyles: false` and import `@tomato-player/skin-campusloop/style.css` together with `@tomato-player/ui/base.css`.

Part of [Tomato Player](https://github.com/playlikeboy/tomato-player) · [Docs](../../../docs/README.md) · MIT License
