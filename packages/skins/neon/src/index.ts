import {
  bigPlayButton, captionsButton, createSkin, errorOverlay, fullscreenButton, gestureLayer, group, playButton,
  seekButton, settingsMenu, spacer, spinner, timeDisplay, timeSlider, title, volumeControl,
} from '@tomato-player/ui';
import css from './style.css';

export interface NeonOptions {
  /** Seconds for the rewind/forward buttons (default 10). */
  seekStep?: number;
  /** Show the synthwave grid and scanline atmosphere (default true). */
  atmosphere?: boolean;
}

/** Dark neon synthwave: glowing progress, electric accents and a subtle grid horizon. */
export const neon = createSkin<NeonOptions>({
  name: 'neon',
  css,
  tokens: { accent: '#00f5d4' },
  build: (p, _root, o) => {
    const step = o.seekStep ?? 10;
    return [
      gestureLayer(p),
      o.atmosphere !== false && group('tp-neon-atmosphere'),
      spinner(),
      bigPlayButton(p),
      errorOverlay(p),
      group('tp-neon-title tp-autohide', title(p)),
      group(
        'tp-controls tp-autohide tp-hide-unstarted',
        group('tp-neon-seek', timeSlider(p)),
        group(
          'tp-row',
          seekButton(p, -step),
          playButton(p),
          seekButton(p, step),
          volumeControl(p),
          timeDisplay(p),
          spacer(),
          captionsButton(p),
          settingsMenu(p),
          fullscreenButton(p),
        ),
      ),
    ];
  },
});

export default neon;
