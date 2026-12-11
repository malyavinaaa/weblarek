import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import type { IHeaderData } from '../../types';

/**
 * Шапка страницы: кнопка корзины и счётчик товаров в ней.
 */
export class Header extends Component<IHeaderData> {
    protected basketButtonElement: HTMLButtonElement;
    protected basketCounterElement: HTMLElement;

    constructor(protected events: IEvents, container: HTMLElement) {
        super(container);

        this.basketButtonElement = ensureElement<HTMLButtonElement>('.header__basket', this.container);
        this.basketCounterElement = ensureElement<HTMLElement>('.header__basket-counter', this.container);

        // клик по иконке корзины — событие для презентера
        this.basketButtonElement.addEventListener('click', () => {
            this.events.emit('basket:open');
        });
    }

    protected set counter(value: number) {
        this.basketCounterElement.textContent = String(value);
    }
}