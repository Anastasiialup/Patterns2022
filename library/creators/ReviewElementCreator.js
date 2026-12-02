import {ElementCreator} from './ElementCreator.js';
import {ReviewElement} from '../elements/ReviewElement.js';

export class ReviewElementCreator extends ElementCreator {
    create(params) {
        return new ReviewElement(params);
    }
}
