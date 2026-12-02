import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';
import {Atelier} from '../core/Atelier.js';

/** Рядок у кошику. Кнопка «Ще такий» копіює товар через Прототип. */
export class CartItemElement extends PageElement {
    build() {
        const {id, emoji, title, details, price} = this.params;
        const atelier = Atelier.getInstance();
        const theme = atelier.themeFactory;

        this.domElement = DOM.tag({
            name: 'li',
            class: 'cart-item',
            content: [
                DOM.tag({name: 'span', class: 'cart-item__emoji', content: emoji}),
                DOM.tag({name: 'div', class: 'cart-item__info', content: [
                    DOM.tag({name: 'strong', content: title}),
                    DOM.tag({name: 'small', content: details}),
                ]}),
                DOM.tag({name: 'span', class: 'price', content: `${price} ₴`}),
                DOM.tag({name: 'div', class: 'cart-item__actions', content: [
                    theme.createButton({
                        text: '🧬 Ще такий',
                        variant: 'ghost',
                        title: 'Скопіювати товар методом clone()',
                        onClick: () => atelier.duplicate(id),
                    }).render(),
                    theme.createButton({
                        text: '✕',
                        variant: 'ghost',
                        title: 'Прибрати з кошика',
                        onClick: () => atelier.remove(id),
                    }).render(),
                ]}),
            ],
        });
    }
}
