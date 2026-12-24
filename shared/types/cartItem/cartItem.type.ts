import type { Cart } from "../cart/cart.type";
import type { Product } from "../product/product.type";

export type CartItem = {
	id: number;
	cart: Cart;
	product: Product;
	quantity: number;
	createdAt: Date;
	deletedAt: Date | null;
};
