import {ElementCreator} from './ElementCreator.js';
import {CakePreviewElement} from '../elements/CakePreviewElement.js';

export class CakePreviewElementCreator extends ElementCreator {
    create(params) {
        return new CakePreviewElement(params);
    }
}
