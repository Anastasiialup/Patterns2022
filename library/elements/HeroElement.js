import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';
import {Atelier} from '../core/Atelier.js';
import {PATTERNS} from '../core/PatternJournal.js';
import {THEMES} from '../themes/themes.js';

/** Шапка сайту: назва ательє, авторка, перемикач тем і легенда патернів. */
export class HeroElement extends PageElement {
    build() {
        const atelier = Atelier.getInstance();
        const theme = atelier.themeFactory;

        const themeSwitcher = Object.values(THEMES).map((factory) =>
            theme.createButton({
                text: `${factory.icon} ${factory.label}`,
                variant: 'chip',
                active: factory.key === theme.key,
                title: factory.constructor.name,
                onClick: () => atelier.setTheme(factory.key),
            }).render());

        const legend = this.params.sections.map(({pattern, anchor}) =>
            DOM.tag({
                name: 'a',
                class: 'legend__item',
                attributes: {href: `#${anchor}`},
                content: [PATTERNS[pattern].emoji, ' ', PATTERNS[pattern].name],
            }));

        this.domElement = DOM.tag({
            name: 'header',
            class: ['hero', 'glass'],
            content: [
                theme.createBadge(this.params.badge).render(),
                DOM.tag({
                    name: 'h1',
                    class: 'hero__title',
                    content: [this.params.title, ' ', DOM.tag({name: 'em', content: this.params.accent})],
                }),
                DOM.tag({name: 'p', class: 'hero__subtitle', content: this.params.subtitle}),
                theme.createDivider().render(),
                DOM.tag({
                    name: 'div',
                    class: 'hero__author',
                    content: [
                        DOM.tag({name: 'span', class: 'hero__name', content: atelier.owner}),
                        DOM.tag({name: 'span', class: 'hero__group', content: atelier.group}),
                    ],
                }),
                DOM.tag({
                    name: 'div',
                    class: 'hero__themes',
                    attributes: {id: 'themes'},
                    content: [
                        DOM.tag({name: 'span', class: 'hint', content: 'Смак оформлення (абстрактна фабрика):'}),
                        DOM.tag({name: 'div', class: 'chips', content: themeSwitcher}),
                    ],
                }),
                DOM.tag({name: 'nav', class: 'legend', attributes: {'aria-label': 'Патерни'}, content: legend}),
            ],
        });
    }
}
