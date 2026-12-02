/*
 * SWEET TOOTH — лабораторна робота №4 (РРПС)
 * Лупашина Анастасія, ІПЗм-26-1
 *
 * Клієнтський код: тут патерни працюють РАЗОМ.
 *  👑 Одинак            — Atelier (кошик + тема), PatternJournal
 *  🏭 Фабричний метод   — creators/*: Hero, Review, CartItem, CakePreview
 *  🎨 Абстрактна фабрика — themes/*: кнопки, бейджі, роздільники в одному стилі
 *  🧁 Будівельник       — CakeBuilder + CakeDirector (конструктор торта)
 *  🧬 Прототип          — DessertRegistry (вітрина), clone() у кошику
 */
import {DOM} from './library/DOM.js';
import {Atelier} from './library/core/Atelier.js';
import {PATTERNS, PatternJournal} from './library/core/PatternJournal.js';
import {HeroElementCreator} from './library/creators/HeroElementCreator.js';
import {ReviewElementCreator} from './library/creators/ReviewElementCreator.js';
import {CartItemElementCreator} from './library/creators/CartItemElementCreator.js';
import {CakePreviewElementCreator} from './library/creators/CakePreviewElementCreator.js';
import {createDefaultRegistry} from './library/prototypes/DessertRegistry.js';
import {CakeBuilder} from './library/builders/CakeBuilder.js';
import {CakeDirector} from './library/builders/CakeDirector.js';
import {CREAMS, DECOR, INSCRIPTION_MAX_LENGTH, SPONGES} from './library/models/ingredients.js';

// ======================= дані =======================

const SECTIONS = [
    {anchor: 'themes', pattern: 'abstractFactory'},
    {anchor: 'showcase', pattern: 'prototype'},
    {anchor: 'constructor', pattern: 'builder'},
    {anchor: 'cart', pattern: 'singleton'},
    {anchor: 'reviews', pattern: 'factoryMethod'},
];

/** Вітрина: [ключ прототипу, що змінити в копії]. */
const MENU = [
    ['macaron', {title: 'Малина', color: '#f7a8c0', filling: '#fff0f4', note: 'Малиновий конфітюр і білий шоколад'}],
    ['macaron', {title: 'Лаванда', color: '#d9c8f2', note: 'Ганаш з лавандою та медом'}],
    ['macaron', {title: 'Фісташка', color: '#cfe3b5', filling: '#fdf6e9', note: 'Сицилійська фісташка', price: 52}],
    ['macaron', {title: 'Солона карамель', color: '#f1d3a8', filling: '#a86b45', note: 'Карамель з дрібкою солі'}],
    ['eclair', {title: 'Полуниця', note: 'Полуничний мус і свіжі ягоди'}],
    ['eclair', {title: 'Шоколад', color: '#7a4a3c', note: 'Бельгійський шоколад 70%', price: 80}],
    ['cupcake', {title: 'Red Velvet', color: '#fff6f1', filling: '#c9505f', note: 'Червоний оксамит і крем-чиз', price: 70}],
    ['cupcake', {title: 'Ванільна хмаринка', color: '#fdf0d8', filling: '#f6c9a8', note: 'Мадагаскарська ваніль'}],
];

const REVIEWS = [
    {author: 'Софія', role: 'замовила весільний торт', avatar: '👰', rating: 5,
        text: 'Торт був такий гарний, що гості спершу фотографували, а потім уже їли. Три яруси, квіти — мрія!'},
    {author: 'Варвара', role: 'постійна клієнтка', avatar: '🎓', rating: 5,
        text: 'Беру лавандові макарони перед кожною сесією. Подобається, що в кошику можна одним кліком повторити замовлення.'},
    {author: 'Олексій', role: 'сюрприз для мами', avatar: '🌷', rating: 4,
        text: 'Зібрав торт у конструкторі за дві хвилини: «Полунична мрія», ще й з написом. Мама в захваті.'},
];

// ======================= патерни =======================

const atelier = Atelier.getInstance();             // 👑
const journal = PatternJournal.getInstance();      // 👑
journal.log('singleton', `new Atelier() === Atelier.getInstance() → ${new Atelier() === atelier}`);

const registry = createDefaultRegistry();          // 🧬
const director = new CakeDirector(new CakeBuilder()); // 🧁

/** Поточний вибір у конструкторі торта (стан UI, не сам торт). */
let selection = {
    sponge: 'vanilla', tiers: 2, cream: 'strawberry',
    decor: ['strawberries', 'flowers'], inscription: "З любов'ю",
};

/** Клієнт фабричного методу — як client() у Практикумі 01. */
function client(creator, container, params) {
    return creator.createAndAppendTo(container, params);
}

// ======================= розмітка =======================

const app = document.getElementById('app');

function section({anchor, pattern, title, lead}) {
    const body = DOM.tag({name: 'div', class: ['section__body', `section__body--${anchor}`]});
    const root = DOM.tag({
        name: 'section',
        class: 'section',
        attributes: {id: anchor},
        content: [
            DOM.tag({name: 'header', class: 'section__head', content: [
                DOM.tag({name: 'span', class: 'pattern-tag', content: `${PATTERNS[pattern].emoji} ${PATTERNS[pattern].name}`}),
                DOM.tag({name: 'h2', class: 'section__title', content: title}),
                DOM.tag({name: 'p', class: 'section__lead', content: lead}),
            ]}),
            body,
        ],
    });
    app.appendChild(root);
    return body;
}

function renderPage() {
    app.replaceChildren();

    client(new HeroElementCreator(), app, {
        badge: 'Лабораторна робота №4',
        title: 'SWEET',
        accent: 'TOOTH',
        subtitle: 'Кондитерська вашої мрії',
        sections: SECTIONS,
    });

    renderShowcase(section({
        anchor: 'showcase', pattern: 'prototype', title: 'Вітрина',
        lead: 'Усі вісім карток — клони трьох еталонів (макарон, еклер, капкейк) зі зміненим смаком і кольором.',
    }));

    renderConstructor(section({
        anchor: 'constructor', pattern: 'builder', title: 'Конструктор торта',
        lead: 'Збирайте торт крок за кроком: бісквіт → яруси → крем → декор → напис. Або оберіть готовий рецепт директора.',
    }));

    section({
        anchor: 'cart', pattern: 'singleton', title: 'Кошик',
        lead: 'Один кошик на всю сторінку: і вітрина, і конструктор звертаються до Atelier.getInstance().',
    }).id = 'cart-body';
    renderCart();

    const reviews = section({
        anchor: 'reviews', pattern: 'factoryMethod', title: 'Відгуки',
        lead: 'Шапка, відгуки, рядки кошика та превʼю торта створюються творцями (ElementCreator) з фабричним методом create().',
    });
    REVIEWS.forEach((review) => client(new ReviewElementCreator(), reviews, review));

    app.appendChild(DOM.tag({
        name: 'footer',
        class: 'footer',
        content: [
            atelier.themeFactory.createDivider().render(),
            DOM.tag({name: 'p', content: `© 2026 ${atelier.owner} · ${atelier.group} · РРПС, ЛР №4 «Породжуючі патерни»`}),
        ],
    }));
}

// ---------- 🧬 вітрина ----------

function renderShowcase(container) {
    MENU.forEach(([key, overrides]) => {
        const element = registry.create(key, overrides);
        element.build();
        container.appendChild(element.getDOMElement());
    });
}

// ---------- 🧁 конструктор ----------

let previewBox = null;

function renderConstructor(container) {
    const theme = atelier.themeFactory;
    container.replaceChildren();

    const chips = (entries, isActive, onPick, label = (item) => item.name) =>
        DOM.tag({name: 'div', class: 'chips', content: entries.map(([key, item]) =>
            theme.createButton({
                text: label(item, key),
                variant: 'chip',
                active: isActive(key),
                onClick: () => { onPick(key); renderConstructor(container); },
            }).render())});

    const swatch = (item) => [DOM.tag({name: 'span', class: 'swatch', style: {'--swatch': item.color}}), item.name];

    const step = (number, title, control) => DOM.tag({name: 'div', class: 'step', content: [
        DOM.tag({name: 'span', class: 'step__number', content: number}),
        DOM.tag({name: 'div', class: 'step__body', content: [DOM.tag({name: 'h4', content: title}), control]}),
    ]});

    const inscription = DOM.tag({
        name: 'input',
        class: 'input',
        attributes: {
            type: 'text', value: selection.inscription, maxlength: INSCRIPTION_MAX_LENGTH,
            placeholder: 'Напис на торті (необовʼязково)', 'aria-label': 'Напис на торті',
        },
        on: {input: (event) => { selection.inscription = event.target.value; schedulePreview(); }},
    });

    const presets = Object.entries(CakeDirector.RECIPES).map(([key, recipe]) =>
        theme.createButton({
            text: `${recipe.emoji} ${recipe.label}`,
            variant: 'ghost',
            title: `director.make('${key}')`,
            onClick: () => {
                const cake = director.make(key);
                selection = {...cake.toJSON()};
                renderConstructor(container);
            },
        }).render());

    previewBox = DOM.tag({name: 'div', class: 'stage__preview'});

    container.append(
        DOM.tag({name: 'div', class: ['builder', 'glass'], content: [
            DOM.tag({name: 'div', class: 'presets', content: [
                DOM.tag({name: 'span', class: 'hint', content: 'Готові рецепти (CakeDirector):'}),
                DOM.tag({name: 'div', class: 'chips', content: presets}),
            ]}),
            step(1, 'Бісквіт', chips(Object.entries(SPONGES), (k) => k === selection.sponge,
                (k) => { selection.sponge = k; }, swatch)),
            step(2, 'Кількість ярусів', chips([[1, {name: '1'}], [2, {name: '2'}], [3, {name: '3'}]],
                (k) => Number(k) === selection.tiers, (k) => { selection.tiers = Number(k); })),
            step(3, 'Крем', chips(Object.entries(CREAMS), (k) => k === selection.cream,
                (k) => { selection.cream = k; }, swatch)),
            step(4, 'Декор', chips(Object.entries(DECOR), (k) => selection.decor.includes(k),
                (k) => {
                    selection.decor = selection.decor.includes(k)
                        ? selection.decor.filter((d) => d !== k)
                        : [...selection.decor, k];
                }, (item) => `${item.emoji} ${item.name}`)),
            step(5, 'Напис', inscription),
        ]}),
        DOM.tag({name: 'div', class: ['stage', 'glass'], content: [
            previewBox,
            theme.createButton({
                text: 'Додати торт у кошик 💗',
                onClick: () => {
                    const cake = director.makeFromSelection(selection);
                    atelier.addToCart(cake);
                    toast(`${cake.title} уже в кошику 🎀`);
                },
            }).render(),
        ]}),
    );
    renderPreview();
}

function renderPreview() {
    if (!previewBox) return;
    const cake = director.makeFromSelection(selection);
    previewBox.replaceChildren();
    client(new CakePreviewElementCreator(), previewBox, cake.toJSON());
}

let previewTimer;
function schedulePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(renderPreview, 250);
}

// ---------- 👑 кошик ----------

function renderCart() {
    const container = document.getElementById('cart-body');
    if (!container) return;
    const theme = atelier.themeFactory;
    container.replaceChildren();

    const items = atelier.cart;
    if (items.length === 0) {
        container.appendChild(DOM.tag({name: 'div', class: ['cart', 'cart--empty', 'glass'], content: [
            DOM.tag({name: 'span', class: 'cart__icon', content: '🛍️'}),
            DOM.tag({name: 'p', content: 'Кошик поки порожній: оберіть десерт на вітрині або зберіть власний торт.'}),
        ]}));
        return;
    }

    const list = DOM.tag({name: 'ul', class: 'cart__list'});
    items.forEach((item) => client(new CartItemElementCreator(), list, {
        id: item.id, emoji: item.emoji, title: item.title, details: item.details, price: item.price,
    }));

    container.appendChild(DOM.tag({name: 'div', class: ['cart', 'glass'], content: [
        list,
        theme.createDivider().render(),
        DOM.tag({name: 'div', class: 'cart__footer', content: [
            DOM.tag({name: 'div', class: 'cart__total', content: [
                DOM.tag({name: 'span', content: `Разом (${items.length} шт.)`}),
                DOM.tag({name: 'strong', content: `${atelier.total} ₴`}),
            ]}),
            DOM.tag({name: 'div', class: 'chips', content: [
                theme.createButton({text: 'Очистити', variant: 'ghost', onClick: () => atelier.clearCart()}).render(),
                theme.createButton({
                    text: 'Оформити замовлення',
                    onClick: () => {
                        const total = atelier.total;
                        atelier.clearCart();
                        toast(`Дякуємо! Замовлення на ${total} ₴ передано кондитерці 💗`);
                    },
                }).render(),
            ]}),
        ]}),
    ]}));
}

// ======================= журнал патернів =======================

const journalRoot = document.getElementById('journal');
let journalOpen = false;
let journalQueued = false;

function renderJournal() {
    journalQueued = false;
    const counts = journal.counts;
    journalRoot.classList.toggle('is-open', journalOpen);
    journalRoot.replaceChildren(...[
        DOM.tag({
            name: 'button',
            class: 'journal__toggle',
            attributes: {type: 'button', 'aria-expanded': String(journalOpen)},
            on: {click: () => { journalOpen = !journalOpen; renderJournal(); }},
            content: ['📜 Журнал патернів ', DOM.tag({name: 'span', class: 'journal__count', content: journal.total})],
        }),
        journalOpen && DOM.tag({name: 'div', class: 'journal__panel', content: [
            DOM.tag({name: 'div', class: 'journal__stats', content: Object.entries(PATTERNS).map(([key, meta]) =>
                DOM.tag({name: 'span', class: 'journal__stat', attributes: {title: meta.name}, content: [
                    meta.emoji, ' ', DOM.tag({name: 'b', content: counts[key]}),
                ]}))}),
            DOM.tag({name: 'ol', class: 'journal__list', content: journal.entries.map((entry) =>
                DOM.tag({name: 'li', attributes: {'data-pattern': entry.pattern}, content: [
                    DOM.tag({name: 'span', class: 'journal__tag', content: `${PATTERNS[entry.pattern].emoji} ${PATTERNS[entry.pattern].name}`}),
                    DOM.tag({name: 'span', class: 'journal__msg', content: entry.message}),
                    DOM.tag({name: 'time', content: entry.time.toLocaleTimeString('uk-UA')}),
                ]}))}),
        ]}),
    ].filter(Boolean));
}

journal.onChange(() => {
    if (journalQueued) return;
    journalQueued = true;
    queueMicrotask(renderJournal);
});

// ======================= toast =======================

function toast(message) {
    const node = DOM.tag({name: 'div', class: 'toast', content: message});
    document.getElementById('toasts').appendChild(node);
    setTimeout(() => node.classList.add('is-leaving'), 2600);
    setTimeout(() => node.remove(), 3100);
}

// ======================= старт =======================

atelier.on('theme', renderPage);
atelier.on('cart', renderCart);

atelier.themeFactory.applyPalette(document.documentElement);
renderPage();
renderJournal();
