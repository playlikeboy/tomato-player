import {
  bigPlayButton, captionsButton, createSkin, errorOverlay, fullscreenButton, gestureLayer, group, pipButton,
  playButton, settingsMenu, spinner, timeDisplay, timeSlider, volumeControl,
} from '@tomato-player/ui';
import css from './style.css';

export interface FloatOptions {
  pip?: boolean;
  settings?: boolean;
}

/** Ultra-minimal floating pill: quiet monochrome chrome with springy micro-interactions. */
export const float = createSkin<FloatOptions>({
  name: 'float',
  css,
  tokens: { accent: '#111827' },
  build: (p, _root, o) => [
    gestureLayer(p),
    spinner(),
    bigPlayButton(p),
    errorOverlay(p),
    group(
      'tp-controls tp-autohide tp-hide-unstarted',
      playButton(p),
      group('tp-float-seek', timeSlider(p)),
      timeDisplay(p),
      volumeControl(p),
      captionsButton(p),
      o.settings !== false && settingsMenu(p),
      o.pip !== false && pipButton(p),
      fullscreenButton(p),
    ),
  ],
});

export default float;
