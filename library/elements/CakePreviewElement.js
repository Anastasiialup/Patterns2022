import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';
import {CREAMS, DECOR, SPONGES} from '../models/ingredients.js';

const TIER_SIZES = [
    {width: 230, height: 78},
    {width: 172, height: 64},
    {width: 120, height: 54},
];

/** Живий «малюнок» торта, зібраного Будівельником. */
export class CakePreviewElement extends PageElement {
    build() {
        const p = this.params;
        const sponge = SPONGES[p.sponge];
        const cream = CREAMS[p.cream];

        // яруси знизу вгору: 0 — найширший
        const tiers = Array.from({length: p.tiers}, (_, index) => DOM.tag({
            name: 'div',
            class: 'tier',
            style: {
                '--w': `${TIER_SIZES[index].width}px`,
                '--h': `${TIER_SIZES[index].height}px`,
                '--sponge': sponge.color,
                '--cream': cream.color,
                '--delay': `${(p.tiers - index) * 70}ms`,
            },
            content: [
                DOM.tag({name: 'span', class: 'tier__layer'}),
                DOM.tag({name: 'span', class: 'tier__drip'}),
                index === 0 && p.inscription
                    ? DOM.tag({name: 'span', class: 'tier__text', content: p.inscription})
                    : null,
            ],
        })).reverse();

        const decor = DOM.tag({
            name: 'div',
            class: 'cake__decor',
            content: p.decor.map((key, i) => DOM.tag({
                name: 'span',
                style: {'--i': i},
                attributes: {title: DECOR[key].name},
                content: DECOR[key].emoji,
            })),
        });

        this.domElement = DOM.tag({
            name: 'div',
            class: 'cake-preview',
            content: [
                DOM.tag({name: 'div', class: 'cake', content: [decor, ...tiers, DOM.tag({name: 'div', class: 'cake__plate'})]}),
                DOM.tag({name: 'dl', class: 'cake-summary', content: [
                    DOM.tag({name: 'dt', content: 'Бісквіт'}), DOM.tag({name: 'dd', content: sponge.name}),
                    DOM.tag({name: 'dt', content: 'Крем'}), DOM.tag({name: 'dd', content: cream.name}),
                    DOM.tag({name: 'dt', content: 'Яруси'}), DOM.tag({name: 'dd', content: p.tiers}),
                    DOM.tag({name: 'dt', content: 'Декор'}),
                    DOM.tag({name: 'dd', content: p.decor.length ? p.decor.map((k) => DECOR[k].name).join(', ') : '—'}),
                ]}),
                DOM.tag({name: 'div', class: 'cake-price', content: [
                    DOM.tag({name: 'span', content: 'Вартість'}),
                    DOM.tag({name: 'strong', content: `${p.price} ₴`}),
                ]}),
            ],
        });
    }
}
