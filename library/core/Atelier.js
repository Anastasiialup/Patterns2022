import {PatternJournal} from './PatternJournal.js';
import {THEMES} from '../themes/themes.js';

/**
 * ПАТЕРН «ОДИНАК» (Singleton) №1.
 *
 * Atelier — «серце» кондитерської: дані про власницю, поточна тема оформлення
 * та кошик. Вони мають існувати в одному екземплярі: якщо вітрина і конструктор
 * торта отримають різні кошики, замовлення загубиться.
 *
 * Реалізація через конструктор, що повертає вже створений екземпляр:
 *     new Atelier() === new Atelier() === Atelier.getInstance()  // true
 */
export class Atelier {
    static #instance = null;

    #cart = [];
    #themeKey = 'strawberry';
    #listeners = {cart: [], theme: []};

    constructor() {
        if (Atelier.#instance !== null) {
            return Atelier.#instance;
        }
        this.name = 'SWEET TOOTH';
        this.owner = 'Лупашина Анастасія';
        this.group = 'ІПЗм-26-1';
        Atelier.#instance = this;
        PatternJournal.getInstance().log('singleton', 'Створено єдиний екземпляр Atelier');
    }

    static getInstance() {
        return Atelier.#instance ?? new Atelier();
    }

    // ---------- тема (працює разом з Абстрактною фабрикою) ----------

    get themeKey() {
        return this.#themeKey;
    }

    /** Поточна конкретна фабрика оформлення. */
    get themeFactory() {
        return THEMES[this.#themeKey];
    }

    setTheme(key) {
        if (!(key in THEMES)) throw new Error(`Невідома тема: ${key}`);
        if (key === this.#themeKey) return;
        this.#themeKey = key;
        this.themeFactory.applyPalette(document.documentElement);
        PatternJournal.getInstance().log('abstractFactory',
            `Обрано фабрику ${this.themeFactory.constructor.name} (${this.themeFactory.label})`);
        this.#emit('theme');
    }

    // ---------- кошик ----------

    get cart() {
        return [...this.#cart];
    }

    get total() {
        return this.#cart.reduce((sum, item) => sum + item.price, 0);
    }

    addToCart(product) {
        this.#cart.push(product);
        PatternJournal.getInstance().log('singleton',
            `Atelier.getInstance().addToCart(${product.title}), товарів: ${this.#cart.length}`);
        this.#emit('cart');
    }

    /** «Ще такий самий» — копія через Прототип: товар клонує сам себе. */
    duplicate(id) {
        const original = this.#cart.find((item) => item.id === id);
        if (!original) return;
        const copy = original.clone();
        this.#cart.splice(this.#cart.indexOf(original) + 1, 0, copy);
        PatternJournal.getInstance().log('prototype',
            `${original.constructor.name}.clone(): #${original.id} → #${copy.id} (${copy.title})`);
        this.#emit('cart');
    }

    remove(id) {
        this.#cart = this.#cart.filter((item) => item.id !== id);
        this.#emit('cart');
    }

    clearCart() {
        this.#cart = [];
        this.#emit('cart');
    }

    // ---------- підписки ----------

    on(event, listener) {
        this.#listeners[event].push(listener);
    }

    #emit(event) {
        this.#listeners[event].forEach((listener) => listener());
    }
}
