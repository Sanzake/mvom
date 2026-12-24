import type { Cart } from "./cart.type";

export type AddItemToCartReqBody = {
	productId: number;
	quantity: number;
};

export type AddItemToCartResBody = {
	cart: Cart;
};
