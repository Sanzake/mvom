import type { Address } from "../address/address.type";
import type { Cart } from "../cart/cart.type";
import type { Order } from "../order/order.type";
import type { Review } from "../review/review.type";
import type { User } from "../user/user.type";

export type Customer = {
	id: number;
	name: string;
	email: string;
	addresses: Address[];
	orders: Order[];
	reviews: Review[];
	user: User;
	cart: Cart;
	createdAt: Date;
	deletedAt: Date | null;
};
