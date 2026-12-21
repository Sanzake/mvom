import type { OrderStatus } from "../../enum/orderStatus.enum";
import type { Customer } from "../customer/customer.type";
import type { Product } from "../product/product.type";

export type Order = {
	id: number;
	customer: Customer;
	status: OrderStatus;
	products: Product[];
	createdAt: Date;
	deletedAt: Date | null;
};
