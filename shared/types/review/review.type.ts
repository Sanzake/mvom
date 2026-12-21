import type { Customer } from "../customer/customer.type";
import type { Product } from "../product/product.type";

export type Review = {
	id: number;
	content: string;
	author: Customer;
	product: Product;
	createdAt: Date;
	deletedAt: Date | null;
};
