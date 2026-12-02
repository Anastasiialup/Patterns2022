import {DOM} from '../DOM.js';
import {ThemeBadge, ThemeButton, ThemeDivider, ThemeFactory} from './ThemeFactory.js';

/* Сімейство продуктів «Полуничний крем»: пігулки з градієнтом і сердечка. */

class StrawberryButton extends ThemeButton {
    render() {
        return this.base('btn--strawberry');
    }
}

class StrawberryBadge extends ThemeBadge {
    render() {
        return DOM.tag({name: 'span', class: ['badge', 'badge--strawberry'], content: ['🍓 ', this.text]});
    }
}

class StrawberryDivider extends ThemeDivider {
    render() {
        return DOM.tag({
            name: 'div',
            class: ['divider', 'divider--strawberry'],
            attributes: {'aria-hidden': 'true'},
            content: [
                DOM.tag({name: 'span', class: 'divider__line'}),
                DOM.tag({name: 'span', class: 'divider__mark', content: '♡ ♡ ♡'}),
                DOM.tag({name: 'span', class: 'divider__line'}),
            ],
        });
    }
}

export class StrawberryThemeFactory extends ThemeFactory {
    key = 'strawberry';
    label = 'Полуничний крем';
    icon = '🍓';
    palette = {
        'bg-1': '#fff8fb',
        'bg-2': '#fff0f5',
        'blob-1': '#ffe0ec',
        'blob-2': '#f3e8ff',
        'accent': '#f472b6',
        'accent-deep': '#db2777',
        'accent-soft': '#ffecf3',
        'line': '#fbd5e4',
        'ink': '#583649',
        'ink-strong': '#4a2e3f',
        'muted': '#9b7489',
        'glow': 'rgb(219 39 119 / 0.14)',
    };

    createButton(params) {
        return new StrawberryButton(params);
    }

    createBadge(text) {
        return new StrawberryBadge(text);
    }

    createDivider() {
        return new StrawberryDivider();
    }
}
