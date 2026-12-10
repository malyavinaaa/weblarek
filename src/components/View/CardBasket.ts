import { ensureElement } from '../../utils/utils';
import { Card } from './Card';
import type { ICardBasketData, IBasketActions } from '../../types';

/**
 * Карточка товара в корзине. Динамический компонент: создаётся
 * из шаблона card-basket при перерисовке корзины.
 */
export class CardBasket extends Card<ICardBasketData> {
    protected indexElement: HTMLElement;
    protected deleteButtonElement: HTMLButtonElement;

    constructor(container: HTMLElement, protected actions?: IBasketActions) {
        super(container);

        this.indexElement = ensureElement<HTMLElement>('.basket__item-index', this.container);
        this.deleteButtonElement = ensureElement<HTMLButtonElement>('.basket__item-delete', this.container);

        if (actions?.onRemove) {
            this.deleteButtonElement.addEventListener('click', (event) => {
                event.stopPropagation();
                actions.onRemove();
            });
        }
    }

    protected set index(value: number) {
        this.indexElement.textContent = String(value);
    }
}