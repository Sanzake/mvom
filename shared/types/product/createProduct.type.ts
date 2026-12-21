import type { ProductCategory } from "../../enum/productCategory.enum";

export type CreateProductReqBody = {
	product: {
		name: string;
		vendorId: number;
		price: number;
		amount: number;
		category: ProductCategory;
	};
	isVendor: boolean;
};
