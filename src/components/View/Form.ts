import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';
import type { IFormState, TFormChangedData } from '../../types';

/**
 * Абстрактный родитель форм: сеттеры valid/errors, уведомление
 * об изменении полей, обработка подтверждения.
 */
export abstract class Form<T extends IFormState> extends Component<T> {
    protected submitButtonElement: HTMLButtonElement;
    protected errorsElement: HTMLElement;

    constructor(
        protected events: IEvents,
        protected container: HTMLFormElement,
        submitEventName: string
    ) {
        super(container);

        this.submitButtonElement = ensureElement<HTMLButtonElement>('button[type="submit"]', this.container);
        this.errorsElement = ensureElement<HTMLElement>('.form__errors', this.container);

        // любое поле ввода уведомляет об изменении:
        // эмит выполняется только для известных текстовых полей
        this.container.querySelectorAll('input').forEach((input) => {
            input.addEventListener('input', () => {
                if (input.name === 'address' || input.name === 'email' || input.name === 'phone') {
                    this.events.emit<TFormChangedData>('form:changed', {
                        field: input.name,
                        value: input.value,
                    });
                }
            });
        });

        // подтверждение формы: имя события берётся из параметра конструктора
        this.container.addEventListener('submit', (event) => {
            event.preventDefault();
            this.events.emit(submitEventName);
        });
    }

    protected set valid(value: boolean) {
        this.submitButtonElement.disabled = !value;
    }

    protected set errors(value: string) {
        this.errorsElement.textContent = value;
    }
}