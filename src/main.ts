import './scss/styles.scss';

import { apiProducts } from './utils/data';
import { API_URL } from './utils/constants';
import { Api } from './components/base/Api';
import { AppApi } from './components/Api/AppApi';
import { CatalogData } from './components/Models/CatalogData';
import { BasketData } from './components/Models/BasketData';
import { BuyerData } from './components/Models/BuyerData';


// Модели данных
const catalogModel = new CatalogData();
const basketModel = new BasketData();
const buyerModel = new BuyerData();

// Слой коммуникации: экземпляр Api передаётся через композицию
const api = new AppApi(new Api(API_URL));

// Проверка модели каталога
catalogModel.setItems(apiProducts.items);
console.log('Каталог: массив товаров', catalogModel.getItems());

const [productOne, productTwo, productThree] = catalogModel.getItems();
console.log('Каталог: товар по id', catalogModel.getItem(productOne.id));

catalogModel.setPreview(productThree);
console.log('Каталог: товар для подробного отображения', catalogModel.getPreview());

// Проверка модели корзины
basketModel.add(productOne);
basketModel.add(productTwo);
basketModel.add(productOne); // повторное добавление должно игнорироваться
console.log('Корзина: список товаров', basketModel.getItems());
console.log('Корзина: количество товаров', basketModel.getCount());
console.log('Корзина: наличие товара по id', basketModel.hasItem(productOne.id), basketModel.hasItem(productThree.id));
console.log('Корзина: общая стоимость', basketModel.getTotalPrice());

basketModel.remove(productOne);
console.log('Корзина: после удаления товара', basketModel.getItems());

basketModel.clear();
console.log('Корзина: после очистки', basketModel.getItems());

// Проверка модели покупателя
buyerModel.setField('payment', 'card');
buyerModel.setField('address', 'Москва, ул. Тверская, 1');
console.log('Покупатель: частичное заполнение (только оплата и адрес)', buyerModel.getBuyer());
console.log('Покупатель: ошибки валидации при частичном заполнении', buyerModel.validate());

buyerModel.setField('email', 'julia@example.com');
buyerModel.setField('phone', '+7 999 123-45-67');
console.log('Покупатель: все данные', buyerModel.getBuyer());
console.log('Покупатель: ошибки валидации (пустой объект — ошибок нет)', buyerModel.validate());

buyerModel.clearBuyer();
console.log('Покупатель: данные после очистки', buyerModel.getBuyer());
console.log('Покупатель: ошибки валидации после очистки', buyerModel.validate());

// Получение товаров с сервера и сохранение в модель каталога
api.getProducts()
    .then((response) => {
        catalogModel.setItems(response.items);
        console.log('Каталог, полученный с сервера:', catalogModel.getItems());
    })
    .catch((error) => {
        console.log('Ошибка при получении каталога с сервера:', error);
    });