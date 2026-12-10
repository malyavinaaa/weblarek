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
import { Page } from './components/View/Page';
import { CardCatalog } from './components/View/CardCatalog';
import { CardPreview } from './components/View/CardPreview';
import { CardBasket } from './components/View/CardBasket';
import { Basket } from './components/View/Basket';
import { OrderForm } from './components/View/OrderForm';
import { ContactsForm } from './components/View/ContactsForm';
import { Success } from './components/View/Success';
import type { IBuyer, IFormChangedData, IOrderRequest } from './types';

// --- Участники приложения ---

// Единственный брокер событий на всё приложение
const events = new EventEmitter();

// Слой коммуникации: экземпляр Api передаётся через композицию
const api = new AppApi(new Api(API_URL));

// Модели данных
const catalogModel = new CatalogData(events);
const basketModel = new BasketData(events);
const buyerModel = new BuyerData(events);

// Представления: статические компоненты создаются один раз
const page = new Page(events, document.body);
const modal = new Modal(ensureElement<HTMLElement>('#modal-container'));
const preview = new CardPreview(events, cloneTemplate<HTMLElement>('#card-preview'));
const basket = new Basket(events, cloneTemplate<HTMLElement>('#basket'));
const orderForm = new OrderForm(events, cloneTemplate<HTMLFormElement>('#order'));
const contactsForm = new ContactsForm(events, cloneTemplate<HTMLFormElement>('#contacts'));
const success = new Success(events, cloneTemplate<HTMLElement>('#success'));

// --- Презентер ---

// Каталог изменился → перерисовать карточки на главной странице
events.on('catalog:changed', () => {
    const cards = catalogModel.getItems().map((item) =>
        new CardCatalog(cloneTemplate<HTMLElement>('#card-catalog'), {
            onClick: () => events.emit('card:select', { id: item.id }),
        }).render({
            title: item.title,
            price: item.price,
            category: item.category,
            image: `${CDN_URL}${item.image}`,
        })
    );
    page.render({ items: cards });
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
            price: item.price,
            category: item.category,
            image: `${CDN_URL}${item.image}`,
            description: item.description,
            button,
        }),
    });
});

// Действие в подробной карточке: добавить или удалить товар, закрыть окно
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

// Корзина изменилась → перерисовать окно корзины и счётчик в шапке
events.on('basket:changed', () => {
    const cards = basketModel.getItems().map((item, index) =>
        new CardBasket(cloneTemplate<HTMLElement>('#card-basket'), {
            onRemove: () => events.emit('basket:remove', { id: item.id }),
        }).render({
            title: item.title,
            price: item.price,
            index: index + 1,
        })
    );
    basket.render({
        items: cards,
        total: basketModel.getTotalPrice(),
    });
    page.render({ counter: basketModel.getCount() });
});

// Нажато удаление в карточке корзины
events.on<{ id: string }>('basket:remove', (data) => {
    const item = basketModel.getItems().find((product) => product.id === data.id);
    if (item) {
        basketModel.remove(item);
    }
});

// Нажата иконка корзины → открыть корзину
events.on('basket:open', () => {
    modal.render({ content: basket.render() });
});

// Данные покупателя изменились → перерисовать формы
// (валидность и ошибки вычисляет модель, для каждой формы — только её поля)
events.on('buyer:changed', () => {
    const buyer = buyerModel.getBuyer();
    const errors = buyerModel.validate();

    orderForm.render({
        payment: buyer.payment,
        address: buyer.address,
        valid: !errors.payment && !errors.address,
        errors: [errors.payment, errors.address].filter(Boolean).join(' '),
    });

    contactsForm.render({
        email: buyer.email,
        phone: buyer.phone,
        valid: !errors.email && !errors.phone,
        errors: [errors.email, errors.phone].filter(Boolean).join(' '),
    });
});

// Ввод в полях форм → сохранить значение поля в модель покупателя
events.on<IFormChangedData>('form:changed', (data) => {
    buyerModel.setField(data.field, data.value as IBuyer[keyof IBuyer]);
});

// «Оформить» в корзине → первая форма оформления
events.on('basket:checkout', () => {
    modal.render({ content: orderForm.render() });
});

// «Далее» на первой форме → вторая форма оформления
events.on('order:submit', () => {
    modal.render({ content: contactsForm.render() });
});

// «Оплатить» → собрать заказ из моделей и отправить на сервер
events.on('contacts:submit', () => {
    const order: IOrderRequest = {
        ...buyerModel.getBuyer(),
        total: basketModel.getTotalPrice(),
        items: basketModel.getItems().map((item) => item.id),
    };
    api.orderProducts(order)
        .then((response) => {
            basketModel.clear();
            buyerModel.clearBuyer();
            modal.render({ content: success.render({ total: response.total }) });
        })
        .catch((error) => {
            console.log('Ошибка оформления заказа:', error);
        });
});

// Закрытие сообщения об успешной оплате
events.on('success:close', () => {
    modal.close();
});

// --- Запуск ---

// Загрузка каталога: событие catalog:changed запустит отрисовку
api.getProducts()
    .then((response) => {
        catalogModel.setItems(response.items);
    })
    .catch((error) => {
        console.log('Ошибка при получении каталога с сервера:', error);
    });