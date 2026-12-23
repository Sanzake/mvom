import { useGetProducts } from "../../hooks/useGetProducts.query";
import { ProductGrid } from "../ProductGrid/ProductGrid";

export const ProductsPage = () => {
	const { products, isLoading, error } = useGetProducts();

	if (isLoading) return <p>Loading...</p>;
	if (error) return <p>ERROR!</p>;

	return <ProductGrid products={products} />;
};
