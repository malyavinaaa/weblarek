import { ensureAllElements, ensureElement } from '../../utils/utils';
import { Form } from './Form';
import type { IEvents } from '../base/Events';
import type { IOrderFormData, TFormChangedData } from '../../types';

/**
 * Форма первого шага оформления: способ оплаты и адрес доставки.
 */
export class OrderForm extends Form<IOrderFormData> {
    protected paymentButtons: HTMLButtonElement[];
    protected addressInput: HTMLInputElement;

    constructor(events: IEvents, container: HTMLFormElement) {
        super(events, container, 'order:submit');

        this.paymentButtons = ensureAllElements<HTMLButtonElement>('.order__buttons .button_alt', this.container);
        this.addressInput = ensureElement<HTMLInputElement>('input[name="address"]', this.container);

        // выбор способа оплаты: эмит только для допустимых значений из разметки
        this.paymentButtons.forEach((button) => {
            button.addEventListener('click', () => {
                if (button.name === 'card' || button.name === 'cash') {
                    this.events.emit<TFormChangedData>('form:changed', {
                        field: 'payment',
                        value: button.name,
                    });
                }
            });
        });
    }

    protected set payment(value: string | null) {
        this.paymentButtons.forEach((button) => {
            button.classList.toggle('button_alt-active', button.name === value);
        });
    }

    protected set address(value: string) {
        this.addressInput.value = value;
    }
}