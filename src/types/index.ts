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

/* Данные галереи каталога */
export interface IGalleryData {
    items: HTMLElement[];
}

/* Данные шапки страницы: счётчик корзины */
export interface IHeaderData {
    counter: number;
}

/* Данные модального окна: DOM-элемент содержимого */
export interface IModalData {
    content: HTMLElement;
}

/* Общие данные любой карточки товара */
export interface ICardData {
    title: string;
    price: string;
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
    total: string;
    checkoutEnabled: boolean;
}

/* Общее состояние любой формы: доступность кнопки и текст ошибок */
export interface IFormState {
    valid: boolean;
    errors: string;
}

/* Данные формы первого шага оформления */
export interface IOrderFormData extends IFormState {
    payment: TPayment | null;
    address: string;
}

/* Данные формы второго шага оформления */
export interface IContactsFormData extends IFormState {
    email: string;
    phone: string;
}

/* Данные события form:changed: способ оплаты или текстовое поле */
export type TFormChangedData =
    | { field: 'payment'; value: TPayment }
    | { field: 'email' | 'phone' | 'address'; value: string };

/* Данные сообщения об успешной оплате */
export interface ISuccessData {
    total: number;
}