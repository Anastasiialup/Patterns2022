import {ElementCreator} from './ElementCreator.js';
import {CartItemElement} from '../elements/CartItemElement.js';

export class CartItemElementCreator extends ElementCreator {
    create(params) {
        return new CartItemElement(params);
    }
}
