import {DOM} from '../DOM.js';

/**
 * ПАТЕРН «АБСТРАКТНА ФАБРИКА» (Abstract Factory).
 *
 * Абстрактні продукти: ThemeButton, ThemeBadge, ThemeDivider.
 * Абстрактна фабрика: ThemeFactory — оголошує методи створення
 * ЦІЛОГО СІМЕЙСТВА узгоджених між собою продуктів.
 *
 * Конкретні фабрики (StrawberryThemeFactory, LavenderThemeFactory,
 * VanillaThemeFactory) створюють продукти одного стилю. Клієнтський код
 * (елементи сторінки) працює лише з цими абстракціями й не знає,
 * яка тема зараз увімкнена — тому кнопка «полуничної» теми ніколи
 * не опиниться поруч із «лавандовим» бейджем.
 */

// ---------------- абстрактні продукти ----------------

export class ThemeButton {
    /**
     * @param {object} params
     * @param {string|Node|Array} params.text  вміст кнопки
     * @param {Function} [params.onClick]
     * @param {'primary'|'ghost'|'chip'} [params.variant]
     * @param {boolean} [params.active]
     */
    constructor({text, onClick, variant = 'primary', active = false, title}) {
        Object.assign(this, {text, onClick, variant, active, title});
    }

    render() {
        throw new Error(`${this.constructor.name}: метод render() не реалізовано`);
    }

    /** Спільна «заготовка» кнопки для нащадків. */
    base(familyClass, content = this.text) {
        return DOM.tag({
            name: 'button',
            class: ['btn', familyClass, `btn--${this.variant}`, this.active && 'is-active'],
            attributes: {type: 'button', title: this.title, 'aria-pressed': this.variant === 'chip' ? String(this.active) : undefined},
            on: this.onClick ? {click: this.onClick} : undefined,
            content,
        });
    }
}

export class ThemeBadge {
    constructor(text) {
        this.text = text;
    }

    render() {
        throw new Error(`${this.constructor.name}: метод render() не реалізовано`);
    }
}

export class ThemeDivider {
    render() {
        throw new Error(`${this.constructor.name}: метод render() не реалізовано`);
    }
}

// ---------------- абстрактна фабрика ----------------

export class ThemeFactory {
    key = '';
    label = '';
    icon = '';
    /** CSS-змінні теми: колір фону, акцент, текст тощо. */
    palette = {};

    createButton(params) {
        throw new Error(`${this.constructor.name}: createButton() не реалізовано`);
    }

    createBadge(text) {
        throw new Error(`${this.constructor.name}: createBadge() не реалізовано`);
    }

    createDivider() {
        throw new Error(`${this.constructor.name}: createDivider() не реалізовано`);
    }

    applyPalette(root) {
        for (const [name, value] of Object.entries(this.palette)) {
            root.style.setProperty(`--${name}`, value);
        }
        root.dataset.theme = this.key;
    }
}
