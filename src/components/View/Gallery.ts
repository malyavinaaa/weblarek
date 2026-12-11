import { Component } from '../base/Component';
import type { IGalleryData } from '../../types';

/**
 * Галерея каталога на главной странице: выводит карточки товаров.
 */
export class Gallery extends Component<IGalleryData> {
    constructor(container: HTMLElement) {
        super(container);
    }

    protected set items(items: HTMLElement[]) {
        this.container.replaceChildren(...items);
    }
}