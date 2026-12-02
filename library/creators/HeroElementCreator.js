import {ElementCreator} from './ElementCreator.js';
import {HeroElement} from '../elements/HeroElement.js';

export class HeroElementCreator extends ElementCreator {
    create(params) {
        return new HeroElement(params);
    }
}
