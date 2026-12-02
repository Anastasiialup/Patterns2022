import {DOM} from '../DOM.js';
import {ThemeBadge, ThemeButton, ThemeDivider, ThemeFactory} from './ThemeFactory.js';

/* Сімейство продуктів «Лавандовий макарон»: контурні кнопки та зірочки. */

class LavenderButton extends ThemeButton {
    render() {
        return this.base('btn--lavender');
    }
}

class LavenderBadge extends ThemeBadge {
    render() {
        return DOM.tag({name: 'span', class: ['badge', 'badge--lavender'], content: ['✦ ', this.text]});
    }
}

class LavenderDivider extends ThemeDivider {
    render() {
        return DOM.tag({
            name: 'div',
            class: ['divider', 'divider--lavender'],
            attributes: {'aria-hidden': 'true'},
            content: [
                DOM.tag({name: 'span', class: 'divider__line'}),
                DOM.tag({name: 'span', class: 'divider__mark', content: '✦ · ✧ · ✦'}),
                DOM.tag({name: 'span', class: 'divider__line'}),
            ],
        });
    }
}

export class LavenderThemeFactory extends ThemeFactory {
    key = 'lavender';
    label = 'Лавандовий макарон';
    icon = '🪻';
    palette = {
        'bg-1': '#fbf8ff',
        'bg-2': '#f6f0ff',
        'blob-1': '#ece2ff',
        'blob-2': '#ffe4ef',
        'accent': '#b794f4',
        'accent-deep': '#8b5fd6',
        'accent-soft': '#f3ecff',
        'line': '#e2d6fb',
        'ink': '#4b3b5c',
        'ink-strong': '#3c2e4b',
        'muted': '#8a7a9c',
        'glow': 'rgb(139 95 214 / 0.14)',
    };

    createButton(params) {
        return new LavenderButton(params);
    }

    createBadge(text) {
        return new LavenderBadge(text);
    }

    createDivider() {
        return new LavenderDivider();
    }
}
