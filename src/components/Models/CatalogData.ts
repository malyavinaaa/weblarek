import type { IEvents } from '../base/Events';
import type { IProduct } from '../../types';

/**
 * Модель каталога товаров: хранит все товары и товар, выбранный
 * для подробного отображения. Об изменениях сообщает событиями.
 */
export class CatalogData {
    protected items: IProduct[] = [];
    protected preview: IProduct | null = null;

    constructor(protected events: IEvents) {}

    setItems(items: IProduct[]): void {
        this.items = items;
        this.events.emit('catalog:changed');
    }

    getItems(): IProduct[] {
        return this.items;
    }

    getItem(id: string): IProduct | undefined {
        return this.items.find(item => item.id === id);
    }

    setPreview(item: IProduct): void {
        this.preview = item;
        this.events.emit('preview:changed');
    }

    getPreview(): IProduct | null {
        return this.preview;
    }
}