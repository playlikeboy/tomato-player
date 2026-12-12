import {
  bigPlayButton, captionsButton, createSkin, errorOverlay, fullscreenButton, gestureLayer, group, pipButton,
  playButton, settingsMenu, spacer, spinner, timeDisplay, timeSlider, title, volumeControl,
} from '@tomato-player/ui';
import css from './style.css';

export interface GlassOptions {
  /** Show the frosted title chip (default true). */
  title?: boolean;
  pip?: boolean;
  settings?: boolean;
}

/** Frosted glassmorphism: a translucent floating panel with specular edges and icy highlights. */
export const glass = createSkin<GlassOptions>({
  name: 'glass',
  css,
  tokens: { accent: '#67e8f9' },
  build: (p, _root, o) => [
    gestureLayer(p),
    spinner(),
    bigPlayButton(p),
    errorOverlay(p),
    o.title !== false && group('tp-glass-title tp-autohide', title(p)),
    group(
      'tp-controls tp-autohide tp-hide-unstarted',
      group('tp-glass-seek', timeSlider(p)),
      group(
        'tp-row',
        playButton(p),
        volumeControl(p),
        timeDisplay(p),
        spacer(),
        captionsButton(p),
        o.settings !== false && settingsMenu(p),
        o.pip !== false && pipButton(p),
        fullscreenButton(p),
      ),
    ),
  ],
});

export default glass;
