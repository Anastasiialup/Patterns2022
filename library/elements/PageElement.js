/**
 * Базовий елемент сторінки (продукт Фабричного методу, як у Практикумі 01).
 *
 * Додатково реалізує ПРОТОТИП: clone(overrides) створює новий елемент того
 * самого класу з глибокою копією параметрів, у яких можна замінити окремі поля.
 */
export class PageElement {
    domElement;
    params;

    constructor(params = {}) {
        this.params = params;
    }

    build() {
        throw new Error(`${this.constructor.name}: метод build() не реалізовано`);
    }

    getDOMElement() {
        return this.domElement;
    }

    /** ПРОТОТИП: копія того ж класу, params копіюються глибоко (structuredClone). */
    clone(overrides = {}) {
        const copy = Object.create(Object.getPrototypeOf(this));
        copy.params = {...structuredClone(this.params), ...overrides};
        copy.domElement = undefined;
        return copy;
    }
}
