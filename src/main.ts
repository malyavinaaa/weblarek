import './scss/styles.scss';

import { cloneTemplate, ensureElement } from './utils/utils';
import { API_URL, CDN_URL } from './utils/constants';
import { EventEmitter } from './components/base/Events';
import { Api } from './components/base/Api';
import { AppApi } from './components/Api/AppApi';
import { CatalogData } from './components/Models/CatalogData';
import { BasketData } from './components/Models/BasketData';
import { BuyerData } from './components/Models/BuyerData';
import { Modal } from './components/View/Modal';
import { Header } from './components/View/Header';
import { Gallery } from './components/View/Gallery';
import { CardCatalog } from './components/View/CardCatalog';
import { CardPreview } from './components/View/CardPreview';
import { CardBasket } from './components/View/CardBasket';
import { Basket } from './components/View/Basket';
import { OrderForm } from './components/View/OrderForm';
import { ContactsForm } from './components/View/ContactsForm';
import { Success } from './components/View/Success';
import type { IOrderRequest, TFormChangedData } from './types';

// --- Участники приложения ---

// Единственный брокер событий на всё приложение
const events = new EventEmitter();

// Слой коммуникации: базовый клиент создаётся отдельной переменной
// и передаётся в AppApi через композицию
const baseApi = new Api(API_URL);
const api = new AppApi(baseApi);

// Модели данных
const catalogModel = new CatalogData(events);
const basketModel = new BasketData(events);
const buyerModel = new BuyerData(events);

// Представления: статические компоненты создаются один раз
const header = new Header(events, ensureElement<HTMLElement>('.header'));
const gallery = new Gallery(ensureElement<HTMLElement>('.gallery'));
const modal = new Modal(ensureElement<HTMLElement>('#modal-container'));
const preview = new CardPreview(events, cloneTemplate<HTMLElement>('#card-preview'));
const basket = new Basket(events, cloneTemplate<HTMLElement>('#basket'));
const orderForm = new OrderForm(events, cloneTemplate<HTMLFormElement>('#order'));
const contactsForm = new ContactsForm(events, cloneTemplate<HTMLFormElement>('#contacts'));
const success = new Success(events, cloneTemplate<HTMLElement>('#success'));

// Подпись цены: текст для товара без цены определяется здесь, в презентере
const formatPrice = (price: number | null): string =>
    price === null ? 'Бесценно' : `${price} синапсов`;

// --- Презентер ---

// Каталог изменился → перерисовать карточки в галерее
events.on('catalog:changed', () => {
    const cards = catalogModel.getItems().map((item) =>
        new CardCatalog(cloneTemplate<HTMLElement>('#card-catalog'), {
            onClick: () => events.emit('card:select', { id: item.id }),
        }).render({
            title: item.title,
            price: formatPrice(item.price),
            category: item.category,
            image: `${CDN_URL}${item.image}`,
        })
    );
    gallery.render({ items: cards });
});

// Выбрана карточка → сохранить товар для просмотра
// (событие preview:changed откроет модальное окно)
events.on<{ id: string }>('card:select', (data) => {
    const item = catalogModel.getItem(data.id);
    if (item) {
        catalogModel.setPreview(item);
    }
});

// Товар для просмотра изменился → показать подробную карточку
events.on('preview:changed', () => {
    const item = catalogModel.getPreview();
    if (!item) {
        return;
    }
    // состояние кнопки вычисляется здесь: карточка о корзине не знает
    const button = item.price === null
        ? { label: 'Недоступно', disabled: true }
        : basketModel.hasItem(item.id)
            ? { label: 'Удалить из корзины', disabled: false }
            : { label: 'Купить', disabled: false };
    modal.render({
        content: preview.render({
            title: item.title,
            price: formatPrice(item.price),
            category: item.category,
            image: `${CDN_URL}${item.image}`,
            description: item.description,
            button,
        }),
    });
});

// Нажата кнопка в подробной карточке: добавить или удалить товар, закрыть окно
events.on('preview:action', () => {
    const item = catalogModel.getPreview();
    if (!item || item.price === null) {
        return;
    }
    if (basketModel.hasItem(item.id)) {
        basketModel.remove(item);
    } else {
        basketModel.add(item);
    }
    modal.close();
});

// Отрисовка корзины и счётчика из текущего состояния модели.
// Используется и обработчиком basket:changed, и при запуске
const renderBasket = () => {
    const cards = basketModel.getItems().map((item, index) =>
        new CardBasket(cloneTemplate<HTMLElement>('#card-basket'), {
            onRemove: () => events.emit('basket:remove-click', { id: item.id }),
        }).render({
            title: item.title,
            price: formatPrice(item.price),
            index: index + 1,
        })
    );
    basket.render({
        items: cards,
        total: formatPrice(basketModel.getTotalPrice()),
        checkoutEnabled: basketModel.getCount() > 0,
    });
    header.render({ counter: basketModel.getCount() });
};

// Корзина изменилась → перерисовать окно корзины и счётчик
events.on('basket:changed', renderBasket);

// Нажата кнопка удаления в карточке корзины
events.on<{ id: string }>('basket:remove-click', (data) => {
    const item = basketModel.getItems().find((product) => product.id === data.id);
    if (item) {
        basketModel.remove(item);
    }
});

// Нажата иконка корзины → открыть корзину
events.on('basket:open', () => {
    modal.render({ content: basket.render() });
});

// Отрисовка обеих форм из текущего состояния модели покупателя.
// Используется и обработчиком buyer:changed, и при запуске.
// Кнопка «Оплатить» блокируется также на время отправки заказа.
const renderForms = () => {
    const buyer = buyerModel.getBuyer();
    const errors = buyerModel.validate();

    orderForm.render({
        payment: buyer.payment,
        address: buyer.address,
        valid: !errors.payment && !errors.address,
        errors: [errors.payment, errors.address].filter(Boolean).join(' '),
    });

    const contactsValid = !errors.email && !errors.phone && !buyerModel.isOrderSubmitting();
    contactsForm.render({
        email: buyer.email,
        phone: buyer.phone,
        valid: contactsValid,
        errors: [errors.email, errors.phone].filter(Boolean).join(' '),
    });
};

// Данные покупателя изменились → перерисовать формы
events.on('buyer:changed', renderForms);

// Ввод в полях форм → сохранить значение поля в модель покупателя
events.on<TFormChangedData>('form:changed', (data) => {
    buyerModel.setField(data.field, data.value);
});

// Нажата кнопка «Оформить» в корзине → первая форма оформления
events.on('basket:checkout-click', () => {
    modal.render({ content: orderForm.render() });
});

// Нажата кнопка «Далее» → вторая форма оформления
events.on('order:submit', () => {
    modal.render({ content: contactsForm.render() });
});

// Нажата кнопка «Оплатить» → собрать заказ из моделей и отправить на сервер.
// Состояние отправки хранится в модели покупателя: пока запрос выполняется,
// кнопка «Оплатить» заблокирована и повторные нажатия не отправляют заказ.
events.on('contacts:submit', () => {
    if (buyerModel.isOrderSubmitting()) {
        return;
    }
    const order: IOrderRequest = {
        ...buyerModel.getBuyer(),
        total: basketModel.getTotalPrice(),
        items: basketModel.getItems().map((item) => item.id),
    };
    buyerModel.setOrderSubmitting(true);
    api.orderProducts(order)
        .then((response) => {
            basketModel.clear();
            buyerModel.clearBuyer();
            modal.render({ content: success.render({ total: response.total }) });
        })
        .catch((error) => {
            console.log('Ошибка оформления заказа:', error);
        })
        .finally(() => {
            buyerModel.setOrderSubmitting(false);
        });
});

// Закрытие сообщения об успешной оплате
events.on('success:close', () => {
    modal.close();
});

// --- Запуск ---

// Начальная отрисовка корзины и форм из текущего состояния моделей
renderBasket();
renderForms();

// Загрузка каталога: событие catalog:changed запустит отрисовку
api.getProducts()
    .then((response) => {
        catalogModel.setItems(response.items);
    })
    .catch((error) => {
        console.log('Ошибка при получении каталога с сервера:', error);
    });