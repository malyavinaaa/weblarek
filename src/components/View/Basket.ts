import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import type { IBasketViewData } from '../../types';

/**
 * Окно корзины. Статический компонент: создаётся один раз из шаблона
 * basket. Надпись «Корзина пуста» показывают стили заготовки,
 * когда список не содержит дочерних элементов.
 */
export class Basket extends Component<IBasketViewData> {
    protected listElement: HTMLElement;
    protected priceElement: HTMLElement;
    protected orderButtonElement: HTMLButtonElement;

    constructor(protected events: IEvents, container: HTMLElement) {
        super(container);

        this.listElement = ensureElement<HTMLElement>('.basket__list', this.container);
        this.priceElement = ensureElement<HTMLElement>('.basket__price', this.container);
        this.orderButtonElement = ensureElement<HTMLButtonElement>('.basket__button', this.container);

        this.orderButtonElement.addEventListener('click', () => {
            this.events.emit('basket:checkout-click');
        });
    }

    protected set items(items: HTMLElement[]) {
        this.listElement.replaceChildren(...items);
    }

    protected set total(value: string) {
        this.priceElement.textContent = value;
    }

    protected set checkoutEnabled(value: boolean) {
        this.orderButtonElement.disabled = !value;
    }
}