import { Box, Typography } from "@mui/material";
import { useState } from "react";
import type { ProductCategory } from "../../../../shared/enum/productCategory.enum";
import { useGetProducts } from "../../hooks/useGetProducts.query";
import { CategoriesGrid } from "../CategoriesGrid/CategoriesGrid";
import { ProductGrid } from "../ProductGrid/ProductGrid";
import SearchBar from "../SearchBar/SearchBar";
import { header, homePage, productsGrid } from "./homePage.style";

export const handleSearch = () => {};

export const HomePage = () => {
	const [filterCategory, setFilterCategory] = useState<ProductCategory>();

	const { products, isLoading, error } = useGetProducts();

	const productsToShow = !filterCategory
		? products.filter((product) => product.id > 37)
		: products.filter((product) => product.category === filterCategory);

	if (isLoading) return <p>Loading</p>;
	if (error) return <p>ERROR!</p>;

	return (
		<Box sx={homePage}>
			<Box sx={header}>
				<Typography variant="h2">Discover Amazing Products</Typography>
				<Typography variant="h6">
					Shop from thousands😂 of vendors in one convenient marketplace
				</Typography>
				<SearchBar />
			</Box>

			<CategoriesGrid currentCategory={filterCategory} chooseCategory={setFilterCategory} />

			<Box sx={productsGrid}>
				<Typography variant="h4">
					{!filterCategory ? "Featured products" : "Search results"}
				</Typography>
				<ProductGrid products={productsToShow} />
			</Box>
		</Box>
	);
};
