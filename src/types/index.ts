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
    total: number;
    items: string[];
}

/* Ответ сервера: подтверждение оформленного заказа */
export interface IOrderResponse {
    id: string;
    total: number;
}

/* --- Типы слоя представления (View) --- */

/* Данные страницы: каталог и счётчик корзины */
export interface IPageData {
    items: HTMLElement[];
    counter: number;
}

/* Данные модального окна: DOM-элемент содержимого */
export interface IModalData {
    content: HTMLElement;
}

/* Общие данные любой карточки товара */
export interface ICardData {
    title: string;
    price: number | null;
}

/* Карточка каталога */
export interface ICardCatalogData extends ICardData {
    category: string;
    image: string;
}

/* Состояние кнопки в карточке подробного просмотра */
export interface ICardButton {
    label: string;
    disabled: boolean;
}

/* Карточка подробного просмотра */
export interface ICardPreviewData extends ICardData {
    category: string;
    image: string;
    description: string;
    button: ICardButton;
}

/* Карточка товара в корзине */
export interface ICardBasketData extends ICardData {
    index: number;
}

/* Действия карточки каталога */
export interface ICardActions {
    onClick: () => void;
}

/* Действия карточки корзины */
export interface IBasketActions {
    onRemove: () => void;
}

/* Данные окна корзины */
export interface IBasketViewData {
    items: HTMLElement[];
    total: number;
}

/* Данные формы первого шага оформления */
export interface IOrderFormData {
    payment: TPayment | null;
    address: string;
    valid: boolean;
    errors: string;
}

/* Данные формы второго шага оформления */
export interface IContactsFormData {
    email: string;
    phone: string;
    valid: boolean;
    errors: string;
}

/* Данные сообщения об успешной оплате */
export interface ISuccessData {
    total: number;
}

/* Данные события form:changed */
export interface IFormChangedData {
    field: keyof IBuyer;
    value: string;
}