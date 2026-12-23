import { In, type InsertResult, type UpdateResult } from "typeorm";
import type { ProductCategory } from "../../../shared/enum/productCategory.enum";
import type { PartialProduct } from "../../../shared/types/product/partialProduct.type";
import type { Product } from "../../../shared/types/product/product.type";
import type { UpdateProductBody } from "../../../shared/types/product/updateProductBody.type";
import type { Vendor } from "../../../shared/types/vendor/vendor.type";
import productRepository from "../repository/product.repository";

const getAll = (): Promise<Product[]> => productRepository.find({relations: {vendor:true, tags: true}});

const getById = (productId: number): Promise<Product | null> =>
	productRepository.findOne({ where: { id: productId } });

const create = (
	product: PartialProduct,
	vendor: Vendor,
): Promise<InsertResult> =>
	productRepository.insert({
		name: product.name,
		vendor: vendor,
		price: product.price,
		amount: product.amount,
		category: product.category,
	});

const update = (
	productId: number,
	data: UpdateProductBody,
): Promise<UpdateResult> => productRepository.update(productId, data);

const deleteProduct = (productId: number): Promise<UpdateResult> =>
	productRepository.softDelete(productId);

const getProductsByCategory = (category: ProductCategory): Promise<Product[]> =>
	productRepository.find({ where: { category } });

const getProductsByTag = (tagId: number): Promise<Product[]> =>
	productRepository.find({
		where: { tags: { id: tagId } },
		relations: { tags: true },
	});

const getProductsByTagList = (tagList: string[]) =>
	productRepository.find({
		where: { tags: { name: In(tagList) } },
		relations: { tags: true },
	});

export default {
	getAll,
	getById,
	create,
	update,
	deleteProduct,
	getProductsByCategory,
	getProductsByTag,
	getProductsByTagList,
};
