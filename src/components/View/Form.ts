import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IEvents } from '../base/Events';

/**
 * Абстрактный родитель форм: сеттеры valid/errors, уведомление
 * об изменении полей, обработка подтверждения.
 */
export abstract class Form<T extends object> extends Component<T> {
    protected submitButtonElement: HTMLButtonElement;
    protected errorsElement: HTMLElement;

    constructor(
        protected events: IEvents,
        protected container: HTMLFormElement,
        protected submitEventName: string
    ) {
        super(container);

        this.submitButtonElement = ensureElement<HTMLButtonElement>('button[type="submit"]', this.container);
        this.errorsElement = ensureElement<HTMLElement>('.form__errors', this.container);

        // любое поле ввода уведомляет об изменении
        this.container.querySelectorAll('input').forEach((input) => {
            input.addEventListener('input', () => {
                this.events.emit('form:changed', {
                    field: input.name,
                    value: input.value,
                });
            });
        });

        // подтверждение формы
        this.container.addEventListener('submit', (event) => {
            event.preventDefault();
            this.events.emit(this.submitEventName);
        });
    }

    protected set valid(value: boolean) {
        this.submitButtonElement.disabled = !value;
    }

    protected set errors(value: string) {
        this.errorsElement.textContent = value;
    }
}