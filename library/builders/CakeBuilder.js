import {Cake} from '../models/Cake.js';
import {
    CREAMS, DECOR, INSCRIPTION_MAX_LENGTH, INSCRIPTION_PRICE, SPONGES, TIER_MULTIPLIER,
} from '../models/ingredients.js';
import {PatternJournal} from '../core/PatternJournal.js';

/**
 * ПАТЕРН «БУДІВЕЛЬНИК» (Builder).
 *
 * Торт має багато необов'язкових частин (яруси, декор, напис), а частину
 * обов'язкових (бісквіт, крем). Замість конструктора з 6 параметрами
 * торт збирається покроково, а кожен крок повертає `this` (fluent interface):
 *
 *     new CakeBuilder()
 *         .setSponge('vanilla')
 *         .setTiers(2)
 *         .setCream('strawberry')
 *         .addDecor('strawberries')
 *         .setInscription("З любов'ю")
 *         .build();
 *
 * build() перевіряє, що торт коректний, рахує ціну та скидає будівельника
 * до початкового стану, щоб ним можна було зібрати наступний торт.
 */
export class CakeBuilder {
    #cake;

    constructor() {
        this.reset();
    }

    reset() {
        this.#cake = new Cake();
        return this;
    }

    setSponge(key) {
        if (!(key in SPONGES)) throw new Error(`Невідомий бісквіт: ${key}`);
        this.#cake.sponge = key;
        return this;
    }

    setTiers(count) {
        this.#cake.tiers = Math.min(3, Math.max(1, Number(count) || 1));
        return this;
    }

    setCream(key) {
        if (!(key in CREAMS)) throw new Error(`Невідомий крем: ${key}`);
        this.#cake.cream = key;
        return this;
    }

    addDecor(key) {
        if (!(key in DECOR)) throw new Error(`Невідомий декор: ${key}`);
        if (!this.#cake.decor.includes(key)) this.#cake.decor.push(key);
        return this;
    }

    setInscription(text) {
        this.#cake.inscription = String(text ?? '').trim().slice(0, INSCRIPTION_MAX_LENGTH);
        return this;
    }

    build() {
        const cake = this.#cake;
        if (!cake.sponge || !cake.cream) {
            throw new Error('Торт неможливо зібрати без бісквіта і крему');
        }
        cake.price = CakeBuilder.#calculatePrice(cake);
        this.reset();
        PatternJournal.getInstance().log('builder', `build() → ${cake.title}, ${cake.details}, ${cake.price} ₴`);
        return cake;
    }

    static #calculatePrice(cake) {
        const sponge = SPONGES[cake.sponge].price * TIER_MULTIPLIER[cake.tiers];
        const cream = CREAMS[cake.cream].price * cake.tiers;
        const decor = cake.decor.reduce((sum, key) => sum + DECOR[key].price, 0);
        const inscription = cake.inscription ? INSCRIPTION_PRICE : 0;
        return Math.round(sponge + cream + decor + inscription);
    }
}
