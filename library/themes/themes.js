import {StrawberryThemeFactory} from './StrawberryTheme.js';
import {LavenderThemeFactory} from './LavenderTheme.js';
import {VanillaThemeFactory} from './VanillaTheme.js';

/** Реєстр конкретних фабрик оформлення: ключ → фабрика. */
export const THEMES = Object.freeze({
    strawberry: new StrawberryThemeFactory(),
    lavender: new LavenderThemeFactory(),
    vanilla: new VanillaThemeFactory(),
});
