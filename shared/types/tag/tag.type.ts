import type { Product } from "../product/product.type";

export type Tag = {
	id: number;
	name: string;
	products: Product[];
	createdAt: Date;
	deletedAt: Date | null;
};
