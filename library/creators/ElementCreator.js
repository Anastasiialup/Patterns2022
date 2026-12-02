import {PatternJournal} from '../core/PatternJournal.js';

/**
 * ПАТЕРН «ФАБРИЧНИЙ МЕТОД» (Factory Method) — як у Практикумі 01.
 *
 * Творець (Creator) оголошує фабричний метод create(params), а нащадки
 * вирішують, екземпляр якого класу-елемента створити. Загальний алгоритм
 * createAndAppendTo() (створити → зібрати → вставити в DOM) записаний
 * ОДИН раз тут і не залежить від конкретного типу елемента.
 */
export class ElementCreator {
    /** Фабричний метод — перевизначається в нащадках. */
    create(params) {
        throw new Error(`${this.constructor.name}: фабричний метод create() не перевизначено`);
    }

    createAndAppendTo(domElement, params) {
        const element = this.create(params);
        element.build();
        domElement.appendChild(element.getDOMElement());
        PatternJournal.getInstance().log('factoryMethod',
            `${this.constructor.name}.create() → ${element.constructor.name}`);
        return element;
    }
}
