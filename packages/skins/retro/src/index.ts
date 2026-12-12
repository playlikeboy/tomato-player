import {
  bigPlayButton, captionOverlay, captionsButton, createSkin, errorOverlay, fullscreenButton, gestureLayer, group, h,
  playButton, seekButton, settingsMenu, spacer, spinner, timeDisplay, timeSlider, title, volumeControl,
} from '@tomato-player/ui';
import css from './style.css';

export interface RetroOptions {
  /** On-screen-display label (default "PLAY"). Set to an empty string to hide it. */
  osdLabel?: string;
  /** Show scanlines and the warm vignette (default true). */
  scanlines?: boolean;
  /** Seconds for the rewind/forward buttons (default 10). */
  seekStep?: number;
}

/** VHS/CRT retro: warm analog surfaces, chunky controls, scanlines and an OSD readout. */
export const retro = createSkin<RetroOptions>({
  name: 'retro',
  css,
  tokens: { accent: '#ff9f1c' },
  build: (p, _root, o) => {
    const step = o.seekStep ?? 10;
    const label = o.osdLabel ?? 'PLAY';
    return [
      gestureLayer(p),
      o.scanlines !== false && group('tp-retro-scanlines'),
      spinner(),
      bigPlayButton(p),
      errorOverlay(p),
      captionOverlay(p),
      group(
        'tp-retro-osd tp-autohide',
        label ? h('span', { class: 'tp-retro-osd-label' }, label) : null,
        title(p),
      ),
      group(
        'tp-controls tp-autohide tp-hide-unstarted',
        group('tp-retro-seek', timeSlider(p)),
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

export default retro;
