/**
 * Допоміжний клас для створення DOM-елементів (за прикладом із Практикуму 01).
 *
 * Розширено порівняно з оригіналом:
 *  - `content` може бути рядком, числом, вузлом або масивом (масиви — вкладені);
 *    рядки додаються як текст (textContent), а не через innerHTML — це захищає
 *    від XSS, коли текст вводить користувач (наприклад, напис на торті);
 *  - `html` — для довіреної розмітки (SVG-орнаменти теми);
 *  - `style` — CSS-властивості та CSS-змінні (`--color`);
 *  - `on` — обробники подій.
 */
export class DOM {
    static tag(params) {
        const element = document.createElement(params.name);

        const classes = typeof params.class === 'string' ? [params.class] : (params.class ?? []);
        classes.filter(Boolean).forEach((cls) => element.classList.add(cls));

        if (params.attributes !== undefined) {
            for (const [attrName, value] of Object.entries(params.attributes)) {
                if (value === undefined || value === null || value === false) continue;
                element.setAttribute(attrName, value === true ? '' : value);
            }
        }
        if (params.style !== undefined) {
            for (const [property, value] of Object.entries(params.style)) {
                element.style.setProperty(property, value);
            }
        }
        if (params.on !== undefined) {
            for (const [eventName, handler] of Object.entries(params.on)) {
                element.addEventListener(eventName, handler);
            }
        }
        if (params.html !== undefined) {
            element.innerHTML = params.html; // лише для довіреної розмітки!
        }
        DOM.#append(element, params.content);
        return element;
    }

    static #append(element, content) {
        if (content === undefined || content === null || content === false) return;
        if (Array.isArray(content)) {
            content.forEach((item) => DOM.#append(element, item));
            return;
        }
        if (content instanceof Node) {
            element.appendChild(content);
            return;
        }
        element.appendChild(document.createTextNode(String(content)));
    }
}
