import {DessertElement} from '../elements/DessertElement.js';
import {PatternJournal} from '../core/PatternJournal.js';

/**
 * ПАТЕРН «ПРОТОТИП» (Prototype) — реєстр прототипів.
 *
 * У реєстрі зберігаються «еталонні» десерти (макарон, еклер, капкейк).
 * Нові картки вітрини не створюються з нуля: беремо еталон і клонуємо,
 * змінюючи лише те, що відрізняється (смак, колір, ціна).
 * Так у фісташкового макарона автоматично є все від базового:
 * форма, тип, опис за замовчуванням тощо.
 */
export class DessertRegistry {
    #prototypes = new Map();

    register(key, prototype) {
        this.#prototypes.set(key, prototype);
        return this;
    }

    create(key, overrides = {}) {
        const prototype = this.#prototypes.get(key);
        if (!prototype) throw new Error(`Прототип «${key}» не зареєстровано`);
        const copy = prototype.clone(overrides);
        PatternJournal.getInstance().log('prototype', `clone(«${key}») → «${copy.params.title}»`);
        return copy;
    }
}

/** Реєстр з еталонними десертами ательє. */
export function createDefaultRegistry() {
    return new DessertRegistry()
        .register('macaron', new DessertElement({
            shape: 'macaron', kind: 'Макарон', emoji: '🍬',
            title: 'Базовий', color: '#f9c5d5', filling: '#fff6f0',
            note: 'Мигдальне безе з ніжною начинкою', price: 45,
        }))
        .register('eclair', new DessertElement({
            shape: 'eclair', kind: 'Еклер', emoji: '🥐',
            title: 'Базовий', color: '#f6b6c8', filling: '#f1d2a6',
            note: 'Заварне тісто, ванільний крем', price: 75,
        }))
        .register('cupcake', new DessertElement({
            shape: 'cupcake', kind: 'Капкейк', emoji: '🧁',
            title: 'Базовий', color: '#fbd0e0', filling: '#f3b7cb',
            note: 'Повітряний бісквіт і шапочка крему', price: 65,
        }));
}
