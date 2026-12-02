import {nextId} from './id.js';

/** Десерт із вітрини, що лежить у кошику. Підтримує ПРОТОТИП (clone). */
export class Treat {
    constructor({title, emoji, price, details}) {
        this.id = nextId();
        this.title = title;
        this.emoji = emoji;
        this.price = price;
        this.details = details;
    }

    clone() {
        return new Treat({title: this.title, emoji: this.emoji, price: this.price, details: this.details});
    }
}
