/**
 * Директор для патерну «Будівельник».
 *
 * Знає готові «рецепти» — послідовності кроків будівельника.
 * Клієнту достатньо сказати `director.make('wedding')`, а не викликати
 * п'ять методів у правильному порядку.
 */
export class CakeDirector {
    static RECIPES = Object.freeze({
        strawberryDream: {
            label: 'Полунична мрія',
            emoji: '🍓',
            steps: (b) => b.setSponge('vanilla').setTiers(2).setCream('strawberry')
                .addDecor('strawberries').addDecor('flowers').setInscription("З любов'ю"),
        },
        birthday: {
            label: 'День народження',
            emoji: '🎉',
            steps: (b) => b.setSponge('chocolate').setTiers(1).setCream('ganache')
                .addDecor('candles').addDecor('sparkles').addDecor('cherries').setInscription('З днем народження!'),
        },
        wedding: {
            label: 'Весільний',
            emoji: '💍',
            steps: (b) => b.setSponge('redVelvet').setTiers(3).setCream('cheese')
                .addDecor('flowers').addDecor('bows').setInscription('Forever'),
        },
        lavenderCloud: {
            label: 'Лавандова хмарка',
            emoji: '🪻',
            steps: (b) => b.setSponge('lemon').setTiers(2).setCream('lavender')
                .addDecor('blueberries').addDecor('sparkles'),
        },
    });

    constructor(builder) {
        this.builder = builder;
    }

    make(recipeKey) {
        const recipe = CakeDirector.RECIPES[recipeKey];
        if (!recipe) throw new Error(`Невідомий рецепт: ${recipeKey}`);
        recipe.steps(this.builder.reset());
        return this.builder.build();
    }

    /** Збирає торт із вибору користувача в конструкторі. */
    makeFromSelection({sponge, tiers, cream, decor, inscription}) {
        this.builder.reset().setSponge(sponge).setTiers(tiers).setCream(cream);
        decor.forEach((key) => this.builder.addDecor(key));
        this.builder.setInscription(inscription);
        return this.builder.build();
    }
}
