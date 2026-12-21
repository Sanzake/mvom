import type { Product } from "../product/product.type";

export type Vendor = {
	id: number;
	name: string;
	phone: string;
	products: Product[];
	createdAt: Date;
	deletedAt: Date | null;
};
