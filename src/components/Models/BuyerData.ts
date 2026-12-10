import type { IEvents } from '../base/Events';
import type { FormErrors, IBuyer, TPayment } from '../../types';

/**
 * Модель данных покупателя: хранит данные для оформления заказа,
 * валидирует их. Об изменениях сообщает событием buyer:changed.
 */
export class BuyerData {
    protected payment: TPayment | null = null;
    protected address: string = '';
    protected email: string = '';
    protected phone: string = '';

    constructor(protected events: IEvents) {}

    setField<K extends keyof IBuyer>(field: K, value: IBuyer[K]): void {
        Object.assign(this, { [field]: value } as Partial<IBuyer>);
        this.events.emit('buyer:changed');
    }

    getBuyer(): IBuyer {
        return {
            payment: this.payment,
            address: this.address,
            email: this.email,
            phone: this.phone
        };
    }

    clearBuyer(): void {
        this.payment = null;
        this.address = '';
        this.email = '';
        this.phone = '';
        this.events.emit('buyer:changed');
    }

    validate(): FormErrors {
        const errors: FormErrors = {};
        if (!this.payment) {
            errors.payment = 'Необходимо выбрать способ оплаты';
        }
        if (!this.email.trim()) {
            errors.email = 'Необходимо указать email';
        }
        if (!this.phone.trim()) {
            errors.phone = 'Необходимо указать телефон';
        }
        if (!this.address.trim()) {
            errors.address = 'Необходимо указать адрес';
        }
        return errors;
    }
}