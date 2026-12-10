import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import type { IModalData } from '../../types';

/**
 * Универсальное модальное окно: принимает готовый DOM-элемент.
 * Наследников не имеет — содержимое модальных окон является
 * самостоятельными компонентами.
 */
export class Modal extends Component<IModalData> {
    protected closeButtonElement: HTMLButtonElement;
    protected contentElement: HTMLElement;
    protected windowElement: HTMLElement;

    constructor(container: HTMLElement) {
        super(container);

        this.closeButtonElement = ensureElement<HTMLButtonElement>('.modal__close', this.container);
        this.contentElement = ensureElement<HTMLElement>('.modal__content', this.container);
        this.windowElement = ensureElement<HTMLElement>('.modal__container', this.container);

        // слушатели устанавливаются один раз
        this.closeButtonElement.addEventListener('click', this.close.bind(this));
        this.container.addEventListener('click', this.close.bind(this));
        this.windowElement.addEventListener('click', (event) => event.stopPropagation());
    }

    protected set content(value: HTMLElement) {
        this.contentElement.replaceChildren(value);
    }

    open(): void {
        this.container.classList.add('modal_active');
    }

    close(): void {
        this.container.classList.remove('modal_active');
        this.contentElement.replaceChildren();
    }

    render(data: IModalData): HTMLElement {
        super.render(data);
        this.open();
        return this.container;
    }
}