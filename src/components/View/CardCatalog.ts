import { ensureElement } from '../../utils/utils';
import { Card, setCategory } from './Card';
import type { ICardCatalogData, ICardActions } from '../../types';

/**
 * Карточка товара в каталоге. Динамический компонент: создаётся
 * из шаблона card-catalog на каждый рендер каталога; действия
 * пользователя передаются через коллбеки actions.
 */
export class CardCatalog extends Card<ICardCatalogData> {
    protected categoryElement: HTMLElement;
    protected imageElement: HTMLImageElement;

    constructor(container: HTMLElement, protected actions?: ICardActions) {
        super(container);

        this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);

        if (actions?.onClick) {
            this.container.addEventListener('click', actions.onClick);
        }
    }

    protected set category(value: string) {
        setCategory(this.categoryElement, value);
    }

    protected set image(value: string) {
        this.setImage(this.imageElement, value, this.titleElement.textContent ?? '');
    }
}