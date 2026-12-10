import { ensureElement } from '../../utils/utils';
import { Form } from './Form';
import type { IEvents } from '../base/Events';
import type { IContactsFormData } from '../../types';

/**
 * Форма второго шага оформления: почта и телефон покупателя.
 */
export class ContactsForm extends Form<IContactsFormData> {
    protected emailInput: HTMLInputElement;
    protected phoneInput: HTMLInputElement;

    constructor(events: IEvents, container: HTMLFormElement) {
        super(events, container, 'contacts:submit');

        this.emailInput = ensureElement<HTMLInputElement>('input[name="email"]', this.container);
        this.phoneInput = ensureElement<HTMLInputElement>('input[name="phone"]', this.container);
    }

    protected set email(value: string) {
        this.emailInput.value = value;
    }

    protected set phone(value: string) {
        this.phoneInput.value = value;
    }
}