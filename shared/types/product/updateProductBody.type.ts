import type { Product } from "./product.type";

export type UpdateProductBody = Pick<
	Product,
	"name" | "price" | "amount" | "category"
>;
