import {
  bigPlayButton, captionsButton, createSkin, errorOverlay, fullscreenButton, gestureLayer, group, h, pipButton,
  playButton, rateButton, settingsMenu, spinner, timeDisplay, timeSlider, title, volumeControl,
} from '@tomato-player/ui';
import css from './style.css';

export interface CampusLoopOptions {
  /** Violet badge label (default "CampusLoop"). Set to an empty string to hide it. */
  badge?: string;
  /** Show the title beside the badge (default true). */
  title?: boolean;
  settings?: boolean;
}

/**
 * CampusLoop theme: saturated violet, warm cream pill chrome, bold rounded
 * badges and purple progress/volume sliders. Colours and shapes only — no
 * CampusLoop logo or assets. Sponsored by https://campusloop.space/
 */
export const campusloop = createSkin<CampusLoopOptions>({
  name: 'campusloop',
  css,
  tokens: { accent: '#6d28f5' },
  build: (p, _root, o) => {
    const badge = o.badge ?? 'CampusLoop';
    return [
      gestureLayer(p),
      spinner(),
      bigPlayButton(p),
      errorOverlay(p),
      group(
        'tp-campusloop-top tp-autohide',
        badge ? h('span', { class: 'tp-campusloop-badge' }, badge) : null,
        o.title !== false ? title(p) : null,
      ),
      group(
        'tp-controls tp-autohide tp-hide-unstarted',
        playButton(p),
        group('tp-campusloop-seek', timeSlider(p)),
        timeDisplay(p),
        volumeControl(p),
        captionsButton(p),
        rateButton(p),
        o.settings !== false && settingsMenu(p),
        pipButton(p),
        fullscreenButton(p),
      ),
    ];
  },
});

export default campusloop;
