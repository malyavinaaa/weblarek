import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import type { IPageData } from '../../types';

/**
 * Корневой блок страницы: галерея каталога, счётчик корзины
 * и кнопка корзины в шапке.
 */
export class Page extends Component<IPageData> {
    protected galleryElement: HTMLElement;
    protected basketButtonElement: HTMLButtonElement;
    protected basketCounterElement: HTMLElement;

    constructor(protected events: IEvents, container: HTMLElement) {
        super(container);

        this.galleryElement = ensureElement<HTMLElement>('.gallery', this.container);
        this.basketButtonElement = ensureElement<HTMLButtonElement>('.header__basket', this.container);
        this.basketCounterElement = ensureElement<HTMLElement>('.header__basket-counter', this.container);

        // клик по иконке корзины — событие для презентера
        this.basketButtonElement.addEventListener('click', () => {
            this.events.emit('basket:open');
        });
    }

    protected set items(items: HTMLElement[]) {
        this.galleryElement.replaceChildren(...items);
    }

    protected set counter(value: number) {
        this.basketCounterElement.textContent = String(value);
    }
}