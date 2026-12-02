/**
 * ПАТЕРН «ОДИНАК» (Singleton) №2.
 *
 * Журнал патернів — єдине місце, куди всі частини програми записують,
 * який патерн щойно спрацював. Якби журналів було кілька, записи
 * розсипались би по різних об'єктах, і панель на сторінці бачила б лише частину.
 *
 * Реалізація: приватне статичне поле #instance + статичний метод getInstance().
 * Конструктор захищено: повторний виклик `new` кидає помилку.
 */
export const PATTERNS = {
    singleton:       {emoji: '👑', name: 'Одинак'},
    factoryMethod:   {emoji: '🏭', name: 'Фабричний метод'},
    abstractFactory: {emoji: '🎨', name: 'Абстрактна фабрика'},
    builder:         {emoji: '🧁', name: 'Будівельник'},
    prototype:       {emoji: '🧬', name: 'Прототип'},
};

const MAX_ENTRIES = 60;

export class PatternJournal {
    static #instance = null;
    static #creating = false;

    #entries = [];
    #counts = Object.fromEntries(Object.keys(PATTERNS).map((key) => [key, 0]));
    #listeners = [];

    constructor() {
        if (!PatternJournal.#creating) {
            throw new Error('PatternJournal — одинак. Використовуйте PatternJournal.getInstance()');
        }
    }

    static getInstance() {
        if (PatternJournal.#instance === null) {
            PatternJournal.#creating = true;
            PatternJournal.#instance = new PatternJournal();
            PatternJournal.#creating = false;
        }
        return PatternJournal.#instance;
    }

    log(pattern, message) {
        if (!(pattern in PATTERNS)) {
            throw new Error(`Невідомий патерн: ${pattern}`);
        }
        this.#counts[pattern] += 1;
        this.#entries.unshift({pattern, message, time: new Date()});
        this.#entries.length = Math.min(this.#entries.length, MAX_ENTRIES);
        console.log(`${PATTERNS[pattern].emoji} [${PATTERNS[pattern].name}] ${message}`);
        this.#listeners.forEach((listener) => listener());
    }

    get entries() {
        return [...this.#entries];
    }

    get counts() {
        return {...this.#counts};
    }

    get total() {
        return Object.values(this.#counts).reduce((sum, count) => sum + count, 0);
    }

    onChange(listener) {
        this.#listeners.push(listener);
    }
}
