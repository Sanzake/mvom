import type { Order } from "../order/order.type";
import type { Product } from "../product/product.type";

export interface OrderItem {
	id: number;
	order: Order;
	product: Product;
	quantity: number;
	createdAt: Date;
	deletedAt: Date | null;
}
