import type { Address } from "../address/address.type";
import type { Order } from "../order/order.type";
import type { Review } from "../review/review.type";

export type Customer = {
	id: number;
	name: string;
	phone: string;
	addresses: Address[];
	orders: Order[];
	reviews: Review[];
	createdAt: Date;
	deletedAt: Date | null;
};
