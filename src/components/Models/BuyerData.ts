import type { FormErrors, IBuyer, TPayment } from '../../types';

const errorMessages: Record<keyof IBuyer, string> = {
    payment: 'Не выбран способ оплаты',
    address: 'Укажите адрес доставки',
    email: 'Укажите электронную почту',
    phone: 'Укажите телефон'
};

export class BuyerData {
    protected payment: TPayment | null = null;
    protected address: string = '';
    protected email: string = '';
    protected phone: string = '';

    setField<K extends keyof IBuyer>(field: K, value: IBuyer[K]): void {
        Object.assign(this, { [field]: value } as Partial<IBuyer>);
    }

    getBuyer(): IBuyer {
        return {
            payment: this.payment as TPayment,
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
    }

    validate(fields?: Array<keyof IBuyer>): FormErrors {
        const errors: FormErrors = {};
        const fieldsToCheck = fields ?? ['payment', 'address', 'email', 'phone'];

        fieldsToCheck.forEach((field) => {
            const value = field === 'payment' ? this.payment : this[field];
            if (!value) {
                errors[field] = errorMessages[field];
            }
        });

        return errors;
    }
}