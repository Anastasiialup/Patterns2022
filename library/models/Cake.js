import {nextId} from './id.js';
import {CREAMS, DECOR, SPONGES} from './ingredients.js';

/**
 * Продукт Будівельника — торт.
 * Також реалізує ПРОТОТИП: метод clone() створює незалежну копію
 * (масив декору копіюється, а не ділиться між двома тортами).
 */
export class Cake {
    constructor() {
        this.id = nextId();
        this.sponge = null;
        this.tiers = 1;
        this.cream = null;
        this.decor = [];
        this.inscription = '';
        this.price = 0;
    }

    get emoji() {
        return '🎂';
    }

    get title() {
        return `Торт «${SPONGES[this.sponge].name}»`;
    }

    get details() {
        const parts = [
            `${this.tiers} яр.`,
            `крем ${CREAMS[this.cream].name.toLowerCase()}`,
        ];
        if (this.decor.length) parts.push(this.decor.map((key) => DECOR[key].emoji).join(''));
        if (this.inscription) parts.push(`«${this.inscription}»`);
        return parts.join(' · ');
    }

    /** ПРОТОТИП: глибока копія з новим id. */
    clone() {
        const copy = new Cake();
        copy.sponge = this.sponge;
        copy.tiers = this.tiers;
        copy.cream = this.cream;
        copy.decor = [...this.decor];
        copy.inscription = this.inscription;
        copy.price = this.price;
        return copy;
    }

    /** Звичайний об'єкт без методів — для передачі як params у елемент сторінки. */
    toJSON() {
        return {
            sponge: this.sponge,
            tiers: this.tiers,
            cream: this.cream,
            decor: [...this.decor],
            inscription: this.inscription,
            price: this.price,
        };
    }
}
