import {
  bigPlayButton, captionsButton, createSkin, errorOverlay, fullscreenButton, gestureLayer, group, h, pipButton,
  playButton, settingsMenu, spacer, spinner, timeDisplay, timeSlider, title, volumeControl,
} from '@tomato-player/ui';
import css from './style.css';

export interface BrutalOptions {
  /** Sticker label above the title (default "PLAY"). Set to an empty string to hide it. */
  label?: string;
  settings?: boolean;
}

/** Neo-brutalism: cream panels, black borders, hard offset shadows and flat saturated colour. */
export const brutal = createSkin<BrutalOptions>({
  name: 'brutal',
  css,
  tokens: { accent: '#ff4d00' },
  build: (p, _root, o) => {
    const label = o.label ?? 'PLAY';
    return [
      gestureLayer(p),
      spinner(),
      bigPlayButton(p),
      errorOverlay(p),
      group(
        'tp-brutal-top tp-autohide',
        label ? h('span', { class: 'tp-brutal-label' }, label) : null,
        title(p),
      ),
      group(
        'tp-controls tp-autohide tp-hide-unstarted',
        group('tp-brutal-seek', timeSlider(p)),
        group(
          'tp-row',
          playButton(p),
          volumeControl(p),
          timeDisplay(p),
          spacer(),
          captionsButton(p),
          o.settings !== false && settingsMenu(p),
          pipButton(p),
          fullscreenButton(p),
        ),
      ),
    ];
  },
});

export default brutal;
