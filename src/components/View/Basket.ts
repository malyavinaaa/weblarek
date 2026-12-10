import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import type { IBasketViewData } from '../../types';

/**
 * Окно корзины. Статический компонент: создаётся один раз из шаблона
 * basket, содержимое меняется через render().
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
            this.events.emit('basket:checkout');
        });
    }

    protected set items(items: HTMLElement[]) {
        if (items.length === 0) {
            this.listElement.replaceChildren('Корзина пуста');
            this.orderButtonElement.disabled = true;
        } else {
            this.listElement.replaceChildren(...items);
            this.orderButtonElement.disabled = false;
        }
    }

    protected set total(value: number) {
        this.priceElement.textContent = `${value} синапсов`;
    }
}