import { ensureElement } from '../../utils/utils';
import { Card, setCategory } from './Card';
import type { IEvents } from '../base/Events';
import type { ICardPreviewData } from '../../types';

/**
 * Карточка подробного просмотра товара. Статический компонент:
 * создаётся один раз, обновляется через render(). Состояние кнопки
 * приходит готовым в данных — о корзине карточка не знает.
 */
export class CardPreview extends Card<ICardPreviewData> {
    protected categoryElement: HTMLElement;
    protected imageElement: HTMLImageElement;
    protected descriptionElement: HTMLElement;
    protected buttonElement: HTMLButtonElement;

    constructor(protected events: IEvents, container: HTMLElement) {
        super(container);

        this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);
        this.descriptionElement = ensureElement<HTMLElement>('.card__text', this.container);
        this.buttonElement = ensureElement<HTMLButtonElement>('.card__button', this.container);

        this.buttonElement.addEventListener('click', () => {
            this.events.emit('preview:action');
        });
    }

    protected set category(value: string) {
        setCategory(this.categoryElement, value);
    }

    protected set image(value: string) {
        this.setImage(this.imageElement, value, this.titleElement.textContent ?? '');
    }

    protected set description(value: string) {
        this.descriptionElement.textContent = value;
    }

    protected set button(state: ICardPreviewData['button']) {
        this.buttonElement.textContent = state.label;
        this.buttonElement.disabled = state.disabled;
    }
}