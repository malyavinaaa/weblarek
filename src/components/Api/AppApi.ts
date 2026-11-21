import type { IApi, IOrderRequest, IOrderResponse, IProductsResponse } from '../../types';

export class AppApi {
    constructor(protected api: IApi) {}

    getProducts(): Promise<IProductsResponse> {
        return this.api.get<IProductsResponse>('/product/');
    }

    orderProducts(data: IOrderRequest): Promise<IOrderResponse> {
        return this.api.post<IOrderResponse>('/order/', data);
    }
}