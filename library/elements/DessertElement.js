import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';
import {Atelier} from '../core/Atelier.js';
import {Treat} from '../models/Treat.js';

/** Малюнок десерту чистим CSS: форма задається params.shape, кольори — CSS-змінними. */
function art(shape) {
    const part = (cls) => DOM.tag({name: 'span', class: cls});
    switch (shape) {
        case 'macaron':
            return DOM.tag({name: 'div', class: 'macaron', content: [
                part('macaron__shell'), part('macaron__filling'), part(['macaron__shell', 'macaron__shell--bottom']),
            ]});
        case 'eclair':
            return DOM.tag({name: 'div', class: 'eclair', content: [
                part('eclair__glaze'), part('eclair__body'),
            ]});
        case 'cupcake':
            return DOM.tag({name: 'div', class: 'cupcake', content: [
                part('cupcake__cherry'), part('cupcake__swirl'), part('cupcake__frosting'), part('cupcake__wrapper'),
            ]});
        default:
            return DOM.tag({name: 'div', content: '🍰'});
    }
}

/**
 * Картка десерту на вітрині. Екземпляри створюються НЕ через `new`,
 * а клонуванням прототипів у DessertRegistry (див. prototypes/).
 */
export class DessertElement extends PageElement {
    build() {
        const p = this.params;
        const theme = Atelier.getInstance().themeFactory;

        this.domElement = DOM.tag({
            name: 'article',
            class: ['dessert', 'glass', 'glass--hover'],
            style: {'--c': p.color, '--f': p.filling},
            content: [
                DOM.tag({name: 'div', class: 'dessert__art', content: art(p.shape)}),
                theme.createBadge(p.kind).render(),
                DOM.tag({name: 'h3', class: 'dessert__title', content: p.title}),
                DOM.tag({name: 'p', class: 'dessert__note', content: p.note}),
                DOM.tag({
                    name: 'div',
                    class: 'dessert__footer',
                    content: [
                        DOM.tag({name: 'span', class: 'price', content: `${p.price} ₴`}),
                        theme.createButton({
                            text: 'До кошика',
                            variant: 'ghost',
                            onClick: () => Atelier.getInstance().addToCart(new Treat({
                                title: `${p.kind} «${p.title}»`,
                                emoji: p.emoji,
                                price: p.price,
                                details: p.note,
                            })),
                        }).render(),
                    ],
                }),
            ],
        });
    }
}
