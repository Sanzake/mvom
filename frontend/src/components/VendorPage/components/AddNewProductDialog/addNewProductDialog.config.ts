import { number, object, string } from "yup";
import { ProductCategory } from "../../../../../../shared/enum/productCategory.enum";

export const defaultValues = {
	name: "",
	price: 0,
	amount: 0,
	category: ProductCategory.AllCategories,
};

export type AddProductForm = {
	name: string;
	price: number;
	amount: number;
	category: ProductCategory;
};

export const addProductSchema = object({
	name: string().required("Product name is required!"),
	price: number().required("Price is required!"),
	amount: number().required("Amount is required!"),
	category: string()
		.required("Category is required!")
		.oneOf(Object.values(ProductCategory)),
});

export type Props = {
	open: boolean;
	setOpen: (isOpen: boolean) => void;
};