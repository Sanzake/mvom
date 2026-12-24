import type { Customer } from "../customer/customer.type";
import type { Product } from "../product/product.type";

export type Cart = {
	id: number;
	customer: Customer;
	products: Product[];
	createdAt: Date;
	deletedAt: Date | null;
};
