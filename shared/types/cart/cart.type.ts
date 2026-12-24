import type { CartItem } from "../cartItem/cartItem.type";
import type { Customer } from "../customer/customer.type";

export type Cart = {
	id: number;
	customer: Customer;
	cartItems: CartItem[];
	createdAt: Date;
	deletedAt: Date | null;
};
