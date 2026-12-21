import type { JSONSchemaType } from "ajv";
import { ProductCategory } from "../../../shared/enum/productCategory.enum";
import type { UpdateProductReqBody } from "../../../shared/types/product/updateProduct.type";

export const updateProductBodySchema: JSONSchemaType<UpdateProductReqBody> = {
	type: "object",
	properties: {
		data: {
			type: "object",
			properties: {
				name: { type: "string", minLength: 2, maxLength: 50 },
				price: { type: "number", exclusiveMinimum: 0 },
				amount: { type: "number", minimum: 0 },
				category: { type: "string", enum: Object.values(ProductCategory) },
			},
			required: [],
			minProperties: 1,
		},
		isVendor: { type: "boolean" },
	},
	required: ["data", "isVendor"],
};
