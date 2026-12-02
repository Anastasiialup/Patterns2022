import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';

/** Відгук клієнта. */
export class ReviewElement extends PageElement {
    build() {
        const {author, role, text, rating, avatar} = this.params;
        this.domElement = DOM.tag({
            name: 'figure',
            class: ['review', 'glass', 'glass--hover'],
            content: [
                DOM.tag({
                    name: 'div',
                    class: 'review__stars',
                    attributes: {'aria-label': `Оцінка ${rating} з 5`},
                    content: '★'.repeat(rating) + '☆'.repeat(5 - rating),
                }),
                DOM.tag({name: 'blockquote', class: 'review__text', content: text}),
                DOM.tag({
                    name: 'figcaption',
                    class: 'review__author',
                    content: [
                        DOM.tag({name: 'span', class: 'avatar', content: avatar}),
                        DOM.tag({name: 'span', content: [
                            DOM.tag({name: 'strong', content: author}),
                            DOM.tag({name: 'small', content: role}),
                        ]}),
                    ],
                }),
            ],
        });
    }
}
