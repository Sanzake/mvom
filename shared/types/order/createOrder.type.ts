import type { Product } from "../product/product.type";

export type CreateOrderReqBody = {
	productsList: Product[];
};
