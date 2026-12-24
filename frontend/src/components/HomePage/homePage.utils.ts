import { ProductCategory } from "../../../../shared/enum/productCategory.enum";
import type { Product } from "../../../../shared/types/product/product.type";

const filterProductsBySearchResult = (
	products: Product[],
	searchResult: string,
): Product[] => {
	const lowerSearchResult = searchResult.toLowerCase();
	return products.filter(
		(product) =>
			product.name.toLowerCase().includes(lowerSearchResult) ||
			product.vendor.name.toLowerCase().includes(lowerSearchResult),
	);
};
// note: filtering by name on the db level
export const filterProducts = (
	products: Product[],
	searchResult: string,
	filterCategory: ProductCategory | undefined,
): Product[] => {
	const featuredProducts = products.filter((product) => product.id > 37);
	if (!searchResult && !filterCategory) return featuredProducts;

	if (searchResult && !filterCategory)
		return filterProductsBySearchResult(products, searchResult);

	const productsFilteredByCategory =
		filterCategory && filterCategory !== ProductCategory.AllCategories ? products.filter((product) => product.category === filterCategory) : products

	if (!searchResult && productsFilteredByCategory)
		return productsFilteredByCategory;

	if (searchResult && productsFilteredByCategory) {
		return filterProductsBySearchResult(
			productsFilteredByCategory,
			searchResult,
		);
	}

    return []
};
