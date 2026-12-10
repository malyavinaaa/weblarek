import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import type { ISuccessData } from '../../types';

/**
 * Сообщение об успешной оплате заказа.
 */
export class Success extends Component<ISuccessData> {
    protected descriptionElement: HTMLElement;
    protected closeButtonElement: HTMLButtonElement;

    constructor(protected events: IEvents, container: HTMLElement) {
        super(container);

        this.descriptionElement = ensureElement<HTMLElement>('.order-success__description', this.container);
        this.closeButtonElement = ensureElement<HTMLButtonElement>('.order-success__close', this.container);

        this.closeButtonElement.addEventListener('click', () => {
            this.events.emit('success:close');
        });
    }

    protected set total(value: number) {
        this.descriptionElement.textContent = `Списано ${value} синапсов`;
    }
}