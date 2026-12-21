import type { Product } from "../product/product.type";
import type { User } from "../user/user.type";

export type Vendor = {
	id: number;
	name: string;
	phone: string;
	products: Product[];
	user: User;
	createdAt: Date;
	deletedAt: Date | null;
};
