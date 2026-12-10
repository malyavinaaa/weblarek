import { Component } from '../base/Component';
import { ensureElement } from '../../utils/utils';
import { categoryMap } from '../../utils/constants';
import type { ICardData } from '../../types';

/**
 * Устанавливает текст категории и класс-модификатор фона
 * по словарю categoryMap. Общая утилита карточек каталога
 * и подробного просмотра.
 */
export function setCategory(element: HTMLElement, value: string) {
    element.textContent = value;
    const modifier = categoryMap[value as keyof typeof categoryMap];
    element.className = 'card__category' + (modifier ? ` ${modifier}` : '');
}

/**
 * Абстрактный родитель всех карточек товара: хранит общие элементы
 * (название и цену) и их сеттеры.
 */
export abstract class Card<T extends ICardData = ICardData> extends Component<ICardData & T> {
    protected titleElement: HTMLElement;
    protected priceElement: HTMLElement;

    constructor(container: HTMLElement) {
        super(container);

        this.titleElement = ensureElement<HTMLElement>('.card__title', this.container);
        this.priceElement = ensureElement<HTMLElement>('.card__price', this.container);
    }

    protected set title(value: string) {
        this.titleElement.textContent = value;
    }

    protected set price(value: number | null) {
        this.priceElement.textContent = value === null ? 'Бесценно' : `${value} синапсов`;
    }
}