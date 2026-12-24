import type { ProductCategory } from "../../enum/productCategory.enum";
import type { Cart } from "../cart/cart.type";
import type { Order } from "../order/order.type";
import type { Review } from "../review/review.type";
import type { Tag } from "../tag/tag.type";
import type { Vendor } from "../vendor/vendor.type";

export type Product = {
	id: number;
	name: string;
	vendor: Vendor;
	price: number;
	amount: number;
	category: ProductCategory;
	tags: Tag[];
	reviews: Review[];
	orders: Order[];
	carts: Cart[];
	createdAt: Date;
	deletedAt: Date | null;
};
