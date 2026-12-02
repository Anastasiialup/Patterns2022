/** Каталог інгредієнтів для конструктора тортів (ціни в гривнях). */

export const SPONGES = Object.freeze({
    vanilla:   {name: 'Ванільний',        color: '#fbe6c8', price: 260},
    chocolate: {name: 'Шоколадний',       color: '#8a5a4a', price: 290},
    redVelvet: {name: 'Червоний оксамит', color: '#c9505f', price: 320},
    matcha:    {name: 'Матча',            color: '#bcd5a3', price: 310},
    lemon:     {name: 'Лимонний',         color: '#f6e39c', price: 270},
});

export const CREAMS = Object.freeze({
    cheese:     {name: 'Крем-чиз',   color: '#fffaf3', price: 90},
    strawberry: {name: 'Полуничний', color: '#f8bfd0', price: 110},
    lavender:   {name: 'Лавандовий', color: '#dccbf2', price: 115},
    ganache:    {name: 'Ганаш',      color: '#6b3f35', price: 120},
});

export const DECOR = Object.freeze({
    strawberries: {name: 'Полуниця',   emoji: '🍓', price: 60},
    cherries:     {name: 'Вишні',      emoji: '🍒', price: 50},
    blueberries:  {name: 'Лохина',     emoji: '🫐', price: 55},
    flowers:      {name: 'Квіти',      emoji: '🌸', price: 70},
    bows:         {name: 'Бантики',    emoji: '🎀', price: 40},
    candles:      {name: 'Свічки',     emoji: '🕯️', price: 30},
    sparkles:     {name: 'Блискітки',  emoji: '✨', price: 25},
});

/** Множник ціни бісквіта залежно від кількості ярусів. */
export const TIER_MULTIPLIER = Object.freeze({1: 1, 2: 1.8, 3: 2.5});

export const INSCRIPTION_PRICE = 35;
export const INSCRIPTION_MAX_LENGTH = 22;
