export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

/* Способ оплаты заказа */
export type TPayment = 'card' | 'cash';

/* Объект ошибок валидации данных покупателя */
export type FormErrors = Partial<Record<keyof IBuyer, string>>;

/* Товар */
export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

/* Данные покупателя для оформления заказа */
export interface IBuyer {
    payment: TPayment | null;
    email: string;
    phone: string;
    address: string;
}

/* Ответ сервера: список товаров каталога */
export interface IProductsResponse {
    total: number;
    items: IProduct[];
}

/* Данные заказа, отправляемые на сервер */
export interface IOrderRequest extends IBuyer {
    payment: TPayment; // к моменту отправки заказа способ оплаты уже выбран
    total: number;
    items: string[];
}

/* Ответ сервера: подтверждение оформленного заказа */
export interface IOrderResponse {
    id: string;
    total: number;
}