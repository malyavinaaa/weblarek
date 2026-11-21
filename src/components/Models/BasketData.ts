import type { IProduct } from '../../types';

export class BasketData {
    protected items: IProduct[] = [];

    getItems(): IProduct[] {
        return this.items;
    }

    add(product: IProduct): void {
        if (!this.hasItem(product.id)) {
            this.items.push(product);
        }
    }

    remove(product: IProduct): void {
        this.items = this.items.filter(item => item.id !== product.id);
    }

    clear(): void {
        this.items = [];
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