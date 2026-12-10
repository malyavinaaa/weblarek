import type { IEvents } from '../base/Events';
import type { IProduct } from '../../types';

/**
 * Модель корзины: хранит выбранные товары, считает сводные данные.
 * Об изменениях сообщает событием basket:changed.
 */
export class BasketData {
    protected items: IProduct[] = [];

    constructor(protected events: IEvents) {}

    getItems(): IProduct[] {
        return this.items;
    }

    add(product: IProduct): void {
        if (!this.hasItem(product.id)) {
            this.items.push(product);
            this.events.emit('basket:changed');
        }
    }

    remove(product: IProduct): void {
        if (this.hasItem(product.id)) {
            this.items = this.items.filter(item => item.id !== product.id);
            this.events.emit('basket:changed');
        }
    }

    clear(): void {
        this.items = [];
        this.events.emit('basket:changed');
    }

    getTotalPrice(): number {
        return this.items.reduce((total, item) => total + (item.price ?? 0), 0);
    }

    getCount(): number {
        return this.items.length;
    }

    hasItem(id: string): boolean {
        return this.items.some(item => item.id === id);
    }
}