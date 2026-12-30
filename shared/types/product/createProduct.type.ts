import type { ProductCategory } from "../../enum/productCategory.enum";

export type CreateProductReqBody = {
	product: {
		name: string;
		price: number;
		amount: number;
		category: ProductCategory;
	}
};
