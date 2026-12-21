import type { ProductCategory } from "../../enum/productCategory.enum";
import type { Product } from "./product.type";

export type GetProductsByFilterReqQuery = Partial<{
	category: ProductCategory;
	tag: string;
}>;

export type GetProductsByFilterResBody = {
	data: Product[];
};
