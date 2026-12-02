import {DOM} from '../DOM.js';
import {ThemeBadge, ThemeButton, ThemeDivider, ThemeFactory} from './ThemeFactory.js';

/* Сімейство продуктів «Ванільний зефір»: м'які персикові кнопки та хвиляста лінія. */

class VanillaButton extends ThemeButton {
    render() {
        return this.base('btn--vanilla');
    }
}

class VanillaBadge extends ThemeBadge {
    render() {
        return DOM.tag({name: 'span', class: ['badge', 'badge--vanilla'], content: ['☁ ', this.text]});
    }
}

const WAVE_SVG =
    '<svg viewBox="0 0 240 14" preserveAspectRatio="none" width="100%" height="14">' +
    '<path d="M0 7 Q 10 0 20 7 T 40 7 T 60 7 T 80 7 T 100 7 T 120 7 T 140 7 T 160 7 T 180 7 T 200 7 T 220 7 T 240 7" ' +
    'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

class VanillaDivider extends ThemeDivider {
    render() {
        return DOM.tag({
            name: 'div',
            class: ['divider', 'divider--vanilla'],
            attributes: {'aria-hidden': 'true'},
            html: WAVE_SVG, // довірена розмітка — створена нами, не користувачем
        });
    }
}

export class VanillaThemeFactory extends ThemeFactory {
    key = 'vanilla';
    label = 'Ванільний зефір';
    icon = '☁️';
    palette = {
        'bg-1': '#fffcf7',
        'bg-2': '#fff4ec',
        'blob-1': '#ffe8d6',
        'blob-2': '#ffe1ea',
        'accent': '#f2a59d',
        'accent-deep': '#d9776f',
        'accent-soft': '#fff0e6',
        'line': '#f6dccb',
        'ink': '#5a4038',
        'ink-strong': '#48322b',
        'muted': '#9c8176',
        'glow': 'rgb(217 119 111 / 0.14)',
    };

    createButton(params) {
        return new VanillaButton(params);
    }

    createBadge(text) {
        return new VanillaBadge(text);
    }

    createDivider() {
        return new VanillaDivider();
    }
}
