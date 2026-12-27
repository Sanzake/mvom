import type { OrderStatus } from "../../enum/orderStatus.enum";
import type { Customer } from "../customer/customer.type";
import type { OrderItem } from "../orderItem/orderItem.type";

export type Order = {
	id: number;
	customer: Customer;
	status: OrderStatus;
	orderItems: OrderItem[];
	createdAt: Date;
	deletedAt: Date | null;
};
